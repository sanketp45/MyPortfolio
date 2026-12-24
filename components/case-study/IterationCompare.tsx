"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { cx } from "@/lib/cx";

export interface IterationColumn {
  tag: string;
  /** What this iteration does, in a few words. */
  title: string;
  src: string;
  alt: string;
  /** object-position that puts the changed part in the crop, e.g. "50% 100%". */
  focus: string;
  /** The change, against the iteration before. */
  change: string;
  /** Why it was dropped, or why it stayed. */
  verdict: string;
  chosen?: boolean;
}

const LABEL = "font-mono text-[14px] font-medium uppercase leading-[1.4] tracking-[0.06em]";
const BODY = "mt-[4px] font-body text-[16px] leading-[1.5] tracking-[-0.01em] text-case-ink";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-case-green";

/**
 * A link that opens the iterations beside each other in a pop-up: screen,
 * change and verdict line up across columns (subgrid). On phones it's a
 * bottom sheet, with the iterations swiped sideways.
 */
export default function IterationCompare({ columns }: { columns: IterationColumn[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const titleId = useId();

  // The page behind stays put while the pop-up is open.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const { overflow, scrollbarGutter } = root.style;
    if (window.innerWidth > root.clientWidth) root.style.scrollbarGutter = "stable";
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = overflow;
      root.style.scrollbarGutter = scrollbarGutter;
    };
  }, [open]);

  const close = () => dialogRef.current?.close();

  return (
    <div>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          dialogRef.current?.showModal();
          setOpen(true);
        }}
        className={cx(
          "group inline-flex cursor-pointer items-center gap-[8px] rounded-[4px] font-body text-[16px] font-medium leading-[1.5] text-case-green underline decoration-case-green/40 underline-offset-[5px] transition-colors hover:decoration-case-green",
          FOCUS
        )}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="5" width="4.5" height="14" rx="1.5" />
          <rect x="9.75" y="5" width="4.5" height="14" rx="1.5" />
          <rect x="16.5" y="5" width="4.5" height="14" rx="1.5" />
        </svg>
        Compare all three iterations
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        // The panel fills the dialog, so a click on the dialog itself is the backdrop.
        onClick={(e) => e.target === e.currentTarget && close()}
        className={cx(
          "m-0 mt-auto w-full max-w-none overflow-hidden rounded-t-[24px] bg-bg-surface p-0 text-case-ink shadow-[0_24px_64px_rgba(17,17,15,0.24)] backdrop:bg-black/50",
          "max-h-[92dvh] sm:m-auto sm:w-[min(1040px,calc(100vw-48px))] sm:rounded-[24px]",
          "transition-[opacity,translate] duration-200 ease-out starting:open:translate-y-[24px] starting:open:opacity-0 motion-reduce:transition-none"
        )}
      >
        <div className="flex max-h-[92dvh] flex-col">
          <div className="flex shrink-0 items-start justify-between gap-[16px] px-[20px] pb-[16px] pt-[20px] sm:px-[32px] sm:pt-[28px]">
            <div>
              <h2 id={titleId} className="font-display text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] sm:text-[24px]">
                Three iterations at a glance
              </h2>
              <p className="mt-[4px] font-body text-[16px] leading-[1.5] text-case-muted">
                What moved each time was where you set the share or priority.
              </p>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={close}
              className={cx("flex h-[44px] w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-case-ink/[0.06] transition-colors hover:bg-case-ink/[0.12]", FOCUS)}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div className="min-h-0 overflow-y-auto overscroll-contain pb-[24px] sm:px-[32px] sm:pb-[32px]">
            <ol
              className={cx(
                "grid gap-x-[12px] max-sm:snap-x max-sm:snap-mandatory max-sm:auto-cols-[82%] max-sm:grid-flow-col max-sm:overflow-x-auto max-sm:scroll-px-[20px] max-sm:px-[20px]",
                "grid-rows-[repeat(4,auto)] sm:grid-cols-3 sm:gap-x-[16px]"
              )}
            >
              {columns.map((col) => (
                <li
                  key={col.tag}
                  className={cx(
                    "row-span-4 grid snap-start grid-rows-subgrid gap-y-[16px] rounded-[20px] border p-[16px] sm:p-[20px]",
                    col.chosen ? "border-case-green bg-case-green/[0.05]" : "border-case-ink/[0.12]"
                  )}
                >
                  <div>
                    <p className={cx(LABEL, col.chosen ? "text-case-green" : "text-case-muted")}>{col.tag}</p>
                    <h3 className="mt-[4px] font-display text-[18px] font-semibold leading-[1.3] tracking-[-0.01em]">{col.title}</h3>
                  </div>
                  <div className="relative aspect-[375/470] w-full overflow-hidden rounded-[12px] bg-bg-surface shadow-[0_0_0_1px_rgba(17,17,15,0.1)]">
                    <Image src={col.src} alt={col.alt} fill unoptimized className="object-cover" style={{ objectPosition: col.focus }} />
                  </div>
                  <div>
                    <p className={cx(LABEL, "text-case-muted")}>What changed</p>
                    <p className={BODY}>{col.change}</p>
                  </div>
                  <div>
                    <p className={cx(LABEL, col.chosen ? "text-case-green" : "text-case-purple")}>{col.chosen ? "Why it stayed" : "Why I moved on"}</p>
                    <p className={BODY}>{col.verdict}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </dialog>
    </div>
  );
}
