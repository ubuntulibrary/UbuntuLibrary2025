import { ArrowRight } from "lucide-react";
import { Button, PageContainer, SectionContainer, SectionHeading } from "@/app/components/ui";

export function HomeCallToAction() {
  return (
    <SectionContainer spacing="compact" className="border-t border-line bg-secondary">
      <PageContainer className="text-center">
        <div className="mx-auto max-w-2xl">
          <SectionHeading
            title="Begin Your Learning Journey"
            description="Explore the educational resources currently available in Pan-African Library."
            align="center"
            accent
          />
          <Button href="/high-school" size="lg" className="mt-6">
            Browse High School Books
            <ArrowRight className="size-5" aria-hidden="true" />
          </Button>
        </div>
      </PageContainer>
    </SectionContainer>
  );
}
