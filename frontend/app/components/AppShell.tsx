"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import Footer from "./footer";
import Navbar from "./Navbar";

type AppShellProps = {
  children: ReactNode;
};

export default function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const isReader = pathname?.includes("/reader") ?? false;

  return (
    <>
      {!isReader ? (
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-control focus:bg-primary focus:px-4 focus:py-3 focus:text-base focus:font-semibold focus:text-on-primary focus:shadow-card"
        >
          Skip to content
        </a>
      ) : null}
      {!isReader ? <Navbar key={pathname ?? "root"} /> : null}
      <main
        id="main-content"
        tabIndex={-1}
        className={isReader ? "h-dvh" : "min-h-screen"}
      >
        <div className={isReader ? "h-full" : "px-5 pt-8 md:px-8"}>{children}</div>
      </main>
      {!isReader ? <Footer /> : null}
    </>
  );
}
