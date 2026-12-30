import Link from "next/link";

type ButtonProps = {
  href: string;
  label: string;
  /** Shown below the md breakpoint instead of label, when set. */
  labelShort?: string;
  /** Ink on light surfaces; paper on walnut; walnut is filled brown, for the cream pop-up. */
  tone?: "ink" | "paper" | "walnut";
};

/**
 * The site's only button: an outlined pill with small letterspaced capitals
 * that fills on hover, in the manner of centremarsea.com.
 */
export function Button({ href, label, labelShort, tone = "ink" }: ButtonProps) {
  const colours =
    tone === "paper"
      ? "border-paper/80 text-paper pointer-hover:border-paper pointer-hover:bg-paper pointer-hover:text-walnut"
      : tone === "walnut"
        ? "border-walnut bg-walnut text-paper pointer-hover:bg-paper pointer-hover:text-walnut"
        : "border-walnut/70 text-ink pointer-hover:border-walnut pointer-hover:bg-walnut pointer-hover:text-paper";
  // The pop-up's longer label is set tighter on phones so it stays on one line.
  const fit =
    tone === "walnut"
      ? "px-4 text-center text-[12px] tracking-[0.04em] md:px-8 md:text-[13px] md:tracking-[0.12em]"
      : "px-8 text-[13px] tracking-[0.12em]";
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full border-[1.5px] py-4 font-semibold uppercase transition-colors duration-200 ${fit} ${colours}`}
    >
      {labelShort ? (
        <>
          <span className="md:hidden">{labelShort}</span>
          <span className="hidden md:inline">{label}</span>
        </>
      ) : (
        label
      )}
    </Link>
  );
}
