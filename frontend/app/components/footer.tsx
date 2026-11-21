"use client";

import Link from "next/link";
import { APP_DESCRIPTION, APP_NAME, APP_TAGLINE, globalNavigation } from "./navigation";
import { BrandLogo, PageContainer } from "./ui";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-academic-gold/30 bg-deep-green text-ivory">
      <PageContainer variant="wide" className="py-10 md:py-14">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3">
              <BrandLogo size={44} className="shrink-0" />
              <span className="type-card text-ivory">{APP_NAME}</span>
            </div>
            <p className="type-secondary mt-4 max-w-md text-ivory opacity-80">
              {APP_DESCRIPTION}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="type-caption font-semibold uppercase tracking-[0.16em] text-academic-gold">
              Explore
            </h2>
            <ul className="mt-4 flex flex-col gap-2">
              {globalNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="type-nav inline-flex min-h-11 items-center text-ivory opacity-90 transition-colors duration-fast ease-academic hover:text-academic-gold hover:opacity-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="type-caption font-semibold uppercase tracking-[0.16em] text-academic-gold">
              Institutional identity
            </h2>
            <div className="mt-4 h-0.5 w-12 bg-academic-gold" aria-hidden="true" />
            <p className="type-secondary mt-4 text-ivory opacity-80">
              An initiative of PanAfrican State.
            </p>
            <p className="type-caption mt-3 text-academic-gold">{APP_TAGLINE}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-ivory/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="type-caption text-ivory opacity-80">
            © {year} {APP_NAME}. All rights reserved.
          </p>
          <p className="type-caption text-academic-gold">
            African knowledge, academic excellence.
          </p>
        </div>
      </PageContainer>
    </footer>
  );
}
