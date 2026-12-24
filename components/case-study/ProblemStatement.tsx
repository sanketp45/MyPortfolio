import { cx } from "@/lib/cx";
import CaseSection from "./CaseSection";
import { ProblemIcon } from "./icons";
import { CASE_BODY_CLASS, CASE_BODY_STACK } from "./styles";

export interface ProblemPart {
  text: string;
  /** The part's role in the sentence, e.g. Trigger, Change, Need, Goal. */
  tag: string;
  accent?: boolean;
}

/**
 * One sentence split into tagged parts, read top to bottom: numbered steps
 * joined by a hairline, so the order is never in question.
 */
export default function ProblemStatement({ intro, parts }: { intro?: string[]; parts: ProblemPart[] }) {
  return (
    <CaseSection id="case-problem" icon={<ProblemIcon width={20} height={20} />} title="Problem Statement">
      {intro && intro.length > 0 && (
        <div className={cx(CASE_BODY_CLASS, CASE_BODY_STACK)}>
          {intro.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      )}
      <ol className="flex flex-col">
        {parts.map((part, i) => (
          <li key={part.tag} className="relative flex gap-[16px] pb-[28px] last:pb-0 md:gap-[20px]">
            {i < parts.length - 1 && (
              <span aria-hidden="true" className="absolute bottom-0 left-[15.5px] top-[32px] w-px bg-case-ink/[0.14]" />
            )}
            <span
              aria-hidden="true"
              className={cx(
                "flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full border font-mono text-[14px] font-medium",
                part.accent ? "border-case-green bg-case-green text-white" : "border-case-ink/[0.14] text-case-ink"
              )}
            >
              {i + 1}
            </span>
            <div className="min-w-0 pt-[5px]">
              <p
                className={cx(
                  "font-mono text-[14px] font-medium uppercase leading-[1.5] tracking-[0.06em]",
                  part.accent ? "text-case-green" : "text-case-muted"
                )}
              >
                {part.tag}
              </p>
              <p
                className={cx(
                  "mt-[4px] font-display text-[18px] font-semibold leading-[1.4] tracking-[-0.02em] md:text-[20px]",
                  part.accent ? "text-case-green" : "text-case-ink"
                )}
              >
                {part.text}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </CaseSection>
  );
}
