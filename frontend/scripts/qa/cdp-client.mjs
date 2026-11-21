import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function launchChrome() {
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "pal-phase10-chrome-"));
  const chrome = spawn(
    "/usr/bin/google-chrome",
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--remote-allow-origins=*",
      "--remote-debugging-port=0",
      `--user-data-dir=${userDataDir}`,
      "about:blank",
    ],
    { stdio: "ignore" },
  );

  let port = null;
  for (let attempt = 0; attempt < 80; attempt += 1) {
    const portFile = path.join(userDataDir, "DevToolsActivePort");
    if (fs.existsSync(portFile)) {
      port = Number(fs.readFileSync(portFile, "utf8").split("\n")[0]);
      break;
    }
    await wait(100);
  }
  if (!port) {
    chrome.kill("SIGKILL");
    fs.rmSync(userDataDir, { recursive: true, force: true });
    throw new Error("Chrome DevTools port not ready");
  }

  const targets = await fetch(`http://127.0.0.1:${port}/json/list`).then((response) => response.json());
  const pageTarget = targets.find((target) => target.type === "page");
  if (!pageTarget) {
    chrome.kill("SIGKILL");
    fs.rmSync(userDataDir, { recursive: true, force: true });
    throw new Error("Chrome page target not found");
  }

  const websocket = new WebSocket(pageTarget.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    websocket.addEventListener("open", resolve, { once: true });
    websocket.addEventListener("error", reject, { once: true });
  });

  const pending = new Map();
  const listeners = new Map();
  let nextId = 0;

  websocket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(`${message.error.code}: ${message.error.message}`));
      else resolve(message.result);
      return;
    }
    if (message.method && listeners.has(message.method)) {
      for (const listener of listeners.get(message.method)) listener(message.params);
    }
  });

  function send(method, params = {}) {
    const id = ++nextId;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      websocket.send(JSON.stringify({ id, method, params }));
      setTimeout(() => {
        if (pending.has(id)) {
          pending.delete(id);
          reject(new Error(`CDP timeout: ${method}`));
        }
      }, 30000);
    });
  }

  function on(method, listener) {
    if (!listeners.has(method)) listeners.set(method, new Set());
    listeners.get(method).add(listener);
    return () => listeners.get(method)?.delete(listener);
  }

  async function close() {
    try {
      websocket.close();
    } catch {}
    chrome.kill("SIGTERM");
    await wait(500);
    if (!chrome.killed) chrome.kill("SIGKILL");
    fs.rmSync(userDataDir, { recursive: true, force: true });
  }

  return { send, on, close, port };
}

export function collectConsole(cdp, sink) {
  const removers = [
    cdp.on("Runtime.consoleAPICalled", (params) => {
      if (["error", "warning"].includes(params.type)) {
        sink.push({
          source: "console",
          type: params.type,
          text: params.args.map((arg) => arg.value ?? arg.description ?? "").join(" "),
        });
      }
    }),
    cdp.on("Runtime.exceptionThrown", (params) => {
      sink.push({
        source: "exception",
        type: "error",
        text: params.exceptionDetails.text || params.exceptionDetails.exception?.description || "",
      });
    }),
    cdp.on("Log.entryAdded", (params) => {
      if (["error", "warning"].includes(params.entry.level)) {
        sink.push({
          source: "log",
          type: params.entry.level,
          text: params.entry.text,
          url: params.entry.url,
        });
      }
    }),
    cdp.on("Network.loadingFailed", (params) => {
      sink.push({
        source: "network",
        type: "error",
        text: params.errorText,
        requestId: params.requestId,
      });
    }),
  ];
  return () => removers.forEach((remove) => remove());
}

export async function evaluate(cdp, expression) {
  const result = await cdp.send("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  if (result.exceptionDetails) {
    throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  }
  return result.result.value;
}

export async function navigate(cdp, url, timeout = 30000) {
  let resolveLoad;
  const load = new Promise((resolve) => {
    resolveLoad = resolve;
  });
  const remove = cdp.on("Page.loadEventFired", resolveLoad);
  await cdp.send("Page.navigate", { url });
  await Promise.race([
    load,
    new Promise((_, reject) => setTimeout(() => reject(new Error(`Navigation timeout: ${url}`)), timeout)),
  ]);
  remove();
  await evaluate(cdp, "new Promise(resolve => setTimeout(resolve, 350))");
}
