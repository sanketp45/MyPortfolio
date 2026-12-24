"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { cx } from "@/lib/cx";
import ScreenRow, { type CaseScreen } from "./ScreenRow";

export interface ScreenTab {
  label: string;
  screens: CaseScreen[];
}

/** One row of screens per nomination type, switched with a pill tab bar. */
export default function ScreenTabs({ tabs, label }: { tabs: ScreenTab[]; label: string }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent) {
    const next = {
      ArrowRight: (active + 1) % tabs.length,
      ArrowLeft: (active - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    buttons.current[next]?.focus();
  }

  return (
    <div className="grid gap-[16px]">
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="inline-flex gap-[4px] justify-self-start rounded-full bg-case-ink/[0.06] p-[4px]"
      >
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={cx(
              "cursor-pointer rounded-full px-[16px] py-[8px] font-body text-[14px] font-medium leading-[1.4] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-case-green",
              i === active ? "bg-bg-surface text-case-ink shadow-[0_1px_3px_rgba(17,17,15,0.14)]" : "text-case-muted hover:text-case-ink"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <div key={tab.label} role="tabpanel" id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} hidden={i !== active}>
          <ScreenRow screens={tab.screens} label={`${tab.label} screens`} />
        </div>
      ))}
    </div>
  );
}
