import type { ReactNode } from "react";
import type { treatments } from "@/lib/content";
import { TreatmentsMedia } from "@/components/TreatmentsMedia";
import { Accordion } from "@/components/Accordion";

type Item = (typeof treatments.items)[number];

/**
 * One fixed picture (or looping video) on the left; the heading, intro and
 * the concerns on the right as rows that open to show their line, set as open
 * lines of type with a small raised number, in the manner of Marsea's list.
 * Desktop only; the tiles are the mobile layout.
 */
export function ConcernList({
  items,
  intro,
  after,
}: {
  items: Item[];
  /** Heading and statement, rendered above the list. */
  intro: ReactNode;
  /** Anything after the list, such as the pill. */
  after?: ReactNode;
}) {
  return (
    <div className="grid grid-cols-12 gap-x-12">
      <div className="col-span-6 self-start lg:sticky lg:top-[112px]">
        <TreatmentsMedia sizes="50vw" />
      </div>

      <div className="col-span-6 col-start-7 self-center lg:pl-[10%]">
        {intro}
        <div className="mt-12 text-ink">
          <Accordion
            items={items.map((t) => ({ title: t.name, body: t.line }))}
            titleClassName="font-display text-cocoa text-[36px] font-light leading-[1.05] md:text-[40px]"
          />
        </div>
        {after ? <div className="mt-10">{after}</div> : null}
      </div>
    </div>
  );
}
