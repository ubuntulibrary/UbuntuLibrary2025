"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { APP_NAME, APP_TAGLINE, globalNavigation } from "./navigation";
import { BrandLogo, Button } from "./ui";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById("mobile-menu-toggle")?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const isActive = (href: string) => {
    if (!pathname) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-card shadow-card">
      <div className="mx-auto flex h-16 w-full max-w-[var(--layout-wide)] items-center justify-between gap-3 px-5 md:h-20 md:px-8">
        <Link
          href="/"
          className="flex min-h-11 min-w-0 items-center gap-3 rounded-control"
          aria-label={`${APP_NAME} home`}
        >
          <BrandLogo size={44} priority className="shrink-0" />
          <span className="hidden min-w-0 flex-col leading-tight sm:flex">
            <span className="type-card truncate text-ink">{APP_NAME}</span>
            <span className="type-caption truncate text-gold-text">{APP_TAGLINE}</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {globalNavigation.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`type-nav inline-flex min-h-11 items-center rounded-control px-3 py-2 transition-colors duration-fast ease-academic ${
                  active
                    ? "bg-primary font-semibold text-on-primary"
                    : "text-ink-secondary hover:bg-subtle hover:text-ink"
                }`}
              >
                <span
                  className={
                    active
                      ? "border-b-2 border-gold pb-0.5"
                      : "border-b-2 border-transparent pb-0.5"
                  }
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <Button
          id="mobile-menu-toggle"
          type="button"
          variant="ghost"
          size="md"
          className="!w-11 !px-0 lg:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((current) => !current)}
        >
          {open ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </Button>
      </div>

      <div
        id="mobile-navigation"
        aria-hidden={!open}
        inert={!open}
        className={`absolute inset-x-0 top-full overflow-hidden border-b border-line bg-card shadow-card transition-[max-height,opacity,transform] duration-base ease-academic lg:hidden ${
          open
            ? "max-h-[30rem] translate-y-0 opacity-100"
            : "pointer-events-none max-h-0 -translate-y-1 opacity-0"
        }`}
      >
        <nav aria-label="Mobile navigation" className="px-5 pb-4 pt-2 md:px-8">
          <ul className="mx-auto flex w-full max-w-[var(--layout-page)] flex-col gap-1">
            {globalNavigation.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    tabIndex={open ? 0 : -1}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-12 items-center rounded-control border-l-4 px-4 py-3 type-nav transition-colors duration-fast ease-academic ${
                      active
                        ? "border-gold bg-primary font-semibold text-on-primary"
                        : "border-transparent text-ink-secondary hover:bg-subtle hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
