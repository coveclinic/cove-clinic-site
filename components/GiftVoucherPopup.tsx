"use client";

import { useEffect, useRef } from "react";
import { giftVoucher } from "@/lib/content";
import { Button } from "@/components/Button";
import { DrawingMark } from "@/components/DrawingMark";

const DELAY_MS = 1000;
const CLOSED_KEY = "cove-new-year-closed";

/**
 * A large walnut card over the page, opened as a
 * modal dialog a second after arrival. It only closes with the X (or Escape, for keyboard users);
 * closing it is remembered for the rest of the visit, so it does not return
 * on every page.
 */
export function GiftVoucherPopup() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!giftVoucher.show) return;
    if (sessionStorage.getItem(CLOSED_KEY)) return;
    const timer = window.setTimeout(() => ref.current?.showModal(), DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  if (!giftVoucher.show) return null;

  const close = () => {
    sessionStorage.setItem(CLOSED_KEY, "1");
    ref.current?.close();
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="gift-voucher-heading"
      onCancel={() => sessionStorage.setItem(CLOSED_KEY, "1")}
      className="m-auto w-[calc(100%-32px)] max-w-[640px] overflow-visible bg-transparent p-0 text-white backdrop:bg-ink/60"
    >
      <div className="relative overflow-hidden rounded-card bg-walnut px-7 pb-10 pt-28 md:px-14 md:pb-14 md:pt-36">
        <DrawingMark
          tone="walnut"
          markClassName="translate-x-[16%] translate-y-[8%]"
          className="absolute -left-8 -top-8 size-32 md:-left-10 md:-top-10 md:size-44"
        />
        <button
          type="button"
          onClick={close}
          aria-label={giftVoucher.closeLabel}
          className="absolute right-4 top-4 grid size-12 place-items-center rounded-full border border-white/40 text-white transition-colors duration-200 pointer-hover:bg-white pointer-hover:text-walnut"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M3 3l10 10M13 3L3 13" />
          </svg>
        </button>
        <h2
          id="gift-voucher-heading"
          className="font-display text-[40px] font-light leading-[1.02] text-white text-balance md:text-[56px]"
        >
          {giftVoucher.heading}
        </h2>
        <p className="mt-5 max-w-[44ch] text-[17px] leading-[1.6] text-white/85 md:mt-6 md:text-[19px]">
          {giftVoucher.body}
        </p>
        <div className="mt-8 md:mt-10">
          <Button href={giftVoucher.cta.href} label={giftVoucher.cta.label} tone="paper" />
        </div>
      </div>
    </dialog>
  );
}
