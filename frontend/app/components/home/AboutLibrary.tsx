import { Landmark } from "lucide-react";
import { PageContainer, SectionContainer } from "@/app/components/ui";

export function AboutLibrary() {
  return (
    <SectionContainer className="bg-deep-green text-ivory">
      <PageContainer className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.5fr)] lg:items-center lg:gap-14">
        <div className="max-w-[70ch]">
          <p className="type-caption font-semibold uppercase tracking-[0.18em] text-academic-gold">
            About the library
          </p>
          <h2 className="type-h2 mt-4 text-ivory">
            Knowledge Rooted in Africa. Open to the World.
          </h2>
          <div className="mt-5 h-0.5 w-16 bg-academic-gold" aria-hidden="true" />
          <p className="type-body mt-6 text-ivory/90">
            Pan-African Library is a growing digital knowledge platform dedicated to making
            educational resources and intellectual exploration more accessible. Rooted in
            Pan-African ideals, the library brings together learning, literature, philosophy,
            politics, and languages in a space designed to encourage curiosity, understanding, and
            lifelong education.
          </p>
          <p className="type-card mt-6 font-semibold text-academic-gold">
            An initiative of PanAfrican State.
          </p>
        </div>

        <div
          className="relative hidden min-h-[16rem] overflow-hidden rounded-panel border border-academic-gold/40 bg-white/5 p-8 lg:block"
          aria-hidden="true"
        >
          <div className="absolute -right-12 -top-12 size-48 rounded-full border border-academic-gold/20" />
          <div className="absolute bottom-6 left-6 right-6 h-px bg-academic-gold/30" />
          <div className="flex h-full items-center justify-center">
            <div className="flex size-28 items-center justify-center rounded-full border border-academic-gold/50 bg-ivory/5">
              <Landmark className="size-12 text-academic-gold" />
            </div>
          </div>
        </div>
      </PageContainer>
    </SectionContainer>
  );
}
