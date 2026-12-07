import { treatments } from "@/lib/content";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { ConcernList } from "@/components/ConcernList";
import { TreatmentsMedia } from "@/components/TreatmentsMedia";
import { Accordion } from "@/components/Accordion";

/** Heading at hero size with the statement beneath, matching Our approach. */
function Intro() {
  return (
    <div>
      <h2
        id={`${treatments.id}-heading`}
        className="font-display text-[48px] font-light leading-[0.98] tracking-[-0.01em] text-cocoa md:text-[72px]"
      >
        {treatments.heading}
      </h2>
      <p className="mt-6 max-w-[34ch] text-[18px] leading-[1.55] text-ink/72 md:mt-8 md:text-[20px]">
        {treatments.intro}
      </p>
    </div>
  );
}

/** The one picture, then the concerns as rows that open: the phone and tablet layout. */
function List() {
  return (
    <>
      <div className="mt-12 sm:max-w-[480px]">
        <TreatmentsMedia sizes="(min-width: 640px) 480px, 100vw" />
      </div>
      <div className="mt-8 text-ink">
        <Accordion
          items={treatments.items.map((t) => ({ title: t.name, body: t.line }))}
          titleClassName="font-display text-cocoa text-[28px] font-normal leading-tight"
        />
      </div>
    </>
  );
}

export function Treatments() {
  return (
    <Section id={treatments.id}>
      <div className="lg:hidden">
        <Intro />
        <List />
        <div className="mt-10">
          <Button href={treatments.cta.href} label={treatments.cta.label} />
        </div>
      </div>
      <div className="hidden lg:block">
        <ConcernList
          items={treatments.items}
          intro={<Intro />}
          after={<Button href={treatments.cta.href} label={treatments.cta.label} />}
        />
      </div>
    </Section>
  );
}
