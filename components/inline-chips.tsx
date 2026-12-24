import Image from "next/image";
import { cx } from "@/lib/cx";

// Small pills set inline in a sentence, used by the home and About intros.

/** Placeholder mark used wherever a real logo/photo isn't supplied yet. */
function PlaceholderMark({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-accent-base font-body font-medium text-text-inverse",
        className
      )}
    >
      {label}
    </span>
  );
}

/** Text pill set inline in a sentence. */
export function Chip({
  variant,
  label,
  showLogo,
}: {
  variant: "light" | "dark";
  label: string;
  showLogo?: boolean;
}) {
  return (
    <span
      className={cx(
        "-mt-0.5 inline-flex items-center gap-1.5 rounded-pill px-3 py-1 align-middle text-small font-body font-medium leading-[24px]",
        variant === "light"
          ? "border border-line-subtle bg-bg-surface text-text-primary"
          : "bg-text-primary text-text-inverse"
      )}
    >
      {showLogo && <PlaceholderMark label={label[0]} className="h-[20px] w-[20px] text-[10px]" />}
      {label}
    </span>
  );
}

// Inline pill with a small square photo ahead of the label. Negative
// vertical margin keeps the pill from pushing the paragraph's line boxes
// apart or overlapping the lines above and below it.
export function ImageChip({ label, src }: { label: string; src: string }) {
  return (
    <span className="-my-1 inline-flex items-center gap-2 whitespace-nowrap rounded-pill border border-line-subtle bg-bg-surface py-[3px] pl-[3px] pr-3 align-middle text-small font-body font-medium leading-none text-text-primary">
      <span aria-hidden="true" className="relative block h-[24px] w-[24px] shrink-0 overflow-hidden rounded-[6px]">
        <Image src={src} alt="" fill sizes="24px" className="object-cover" />
      </span>
      {label}
    </span>
  );
}
