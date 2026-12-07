import type { ReactNode } from "react";
import type { treatments } from "@/lib/content";
import { TreatmentsMedia } from "@/components/TreatmentsMedia";

type Item = (typeof treatments.items)[number];

/**
 * One fixed picture (or looping video) on the left; the heading, intro and
 * the concerns themselves on the right, each with its line, set as open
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
        <ul className="mt-12 text-ink">
          {items.map((t, i) => (
            <li key={t.name} className="py-3">
              <span className="flex items-start gap-1.5">
                <span aria-hidden="true" className="mt-1.5 shrink-0 font-sans text-[13px] tabular-nums text-walnut">
                  {i + 1}
                </span>
                <span className="font-display text-[40px] font-light leading-[1.05] text-cocoa md:text-[46px]">
                  {t.name}
                </span>
              </span>
              <span className="mt-2 block max-w-[38ch] pl-4 text-[15px] leading-[1.55] text-ink/72">
                {t.line}
              </span>
            </li>
          ))}
        </ul>
        {after ? <div className="mt-10">{after}</div> : null}
      </div>
    </div>
  );
}
