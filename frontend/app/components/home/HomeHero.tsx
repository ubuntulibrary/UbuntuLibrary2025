import { ArrowRight, BookOpen, Compass, Library } from "lucide-react";
import { APP_NAME } from "@/app/components/navigation";
import { BrandLogo, Button, PageContainer, SectionContainer } from "@/app/components/ui";

export function HomeHero() {
  return (
    <SectionContainer spacing="none" className="border-b border-line bg-page">
      <PageContainer className="grid gap-10 py-12 md:py-16 lg:grid-cols-2 lg:items-center lg:gap-14 lg:py-20">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-academic-gold" aria-hidden="true" />
            <p className="type-caption font-semibold uppercase tracking-[0.18em] text-gold-text">
              AN INITIATIVE OF PANAFRICAN STATE
            </p>
          </div>

          <h1 className="type-hero mt-5 text-ink">African Knowledge. Boundless Possibilities.</h1>

          <p className="type-body mt-6 max-w-[62ch] text-ink-secondary">
            Discover educational resources, explore African intellectual heritage, and engage with
            the ideas, literature, and languages that shape our continent and its future.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/high-school" size="lg" className="w-full sm:w-auto">
              Explore High School Books
              <ArrowRight className="size-5" aria-hidden="true" />
            </Button>
            <Button href="#collections" size="lg" variant="outline" className="w-full sm:w-auto">
              Browse Collections
            </Button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md lg:max-w-xl">
          <div className="relative min-h-[18rem] overflow-hidden rounded-panel border border-academic-gold/60 bg-deep-green p-6 text-ivory shadow-card sm:min-h-[22rem] lg:min-h-[26rem]">
            <div
              className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full border border-academic-gold/20"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-14 -left-14 size-52 rotate-45 border border-academic-gold/20"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute right-0 top-1/2 h-px w-24 bg-academic-gold/30"
              aria-hidden="true"
            />

            <div className="relative z-10 flex items-start justify-between gap-4">
              <div>
                <p className="type-caption font-semibold uppercase tracking-[0.2em] text-academic-gold">
                  Digital Library
                </p>
                <p className="type-card mt-1 text-ivory">{APP_NAME}</p>
              </div>
              <Library className="size-6 shrink-0 text-academic-gold" aria-hidden="true" />
            </div>

            <div className="relative z-10 flex min-h-[11rem] items-center justify-center py-6 sm:min-h-[14rem]">
              <div className="flex size-36 items-center justify-center rounded-full border border-academic-gold/50 bg-ivory p-3 shadow-card sm:size-48 lg:size-56">
                <BrandLogo size={192} priority className="size-full" />
              </div>
            </div>

            <div className="relative z-10 border-t border-academic-gold/40 pt-4">
              <div className="flex items-center justify-between gap-3">
                <p className="type-caption text-ivory/90">Knowledge, heritage, opportunity</p>
                <div className="flex items-center gap-2 text-academic-gold" aria-hidden="true">
                  <BookOpen className="size-4" />
                  <Compass className="size-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </SectionContainer>
  );
}
