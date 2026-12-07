import Link from "next/link";
import { treatments } from "@/lib/content";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { ConcernList } from "@/components/ConcernList";
import { TreatmentsMedia } from "@/components/TreatmentsMedia";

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

/** The one picture, then the concerns as a list of links: the phone and tablet layout. */
function List() {
  return (
    <>
      <div className="mt-12 sm:max-w-[480px]">
        <TreatmentsMedia sizes="(min-width: 640px) 480px, 100vw" />
      </div>
      <ul className="mt-8 border-t border-walnut/20 text-ink">
        {treatments.items.map((t, i) => (
          <li key={t.name} className="border-b border-walnut/20">
            <Link href={t.href} className="block py-5">
              <span className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-1 font-sans text-[13px] text-walnut">
                  {i + 1}
                </span>
                <span className="font-display text-[28px] font-normal leading-tight text-cocoa">
                  {t.name}
                </span>
              </span>
              <span className="mt-2 block pl-5 text-[15px] leading-[1.55] text-ink/72">
                {t.line}
              </span>
            </Link>
          </li>
        ))}
      </ul>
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
