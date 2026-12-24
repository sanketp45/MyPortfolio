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

export interface ProblemShift {
  aspect: string;
  before: string;
  after: string;
}

/** What the step was, beside what it has to become. */
function ShiftTable({ rows }: { rows: ProblemShift[] }) {
  const head = "pb-[12px] text-left font-mono text-[14px] font-medium uppercase leading-[1.4] tracking-[0.06em]";
  const cell = "border-t border-case-ink/[0.14] py-[14px] align-top font-body text-[16px] leading-[1.5]";
  return (
    <table className="w-full table-fixed border-collapse">
      <thead>
        <tr>
          <th scope="col" className={cx(head, "w-[26%]")}>
            <span className="sr-only">Part of the step</span>
          </th>
          <th scope="col" className={cx(head, "pr-[16px] text-case-muted")}>Before</th>
          <th scope="col" className={cx(head, "text-case-green")}>Needs to be</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.aspect}>
            <th scope="row" className={cx(cell, "pr-[12px] text-left font-medium text-case-ink")}>{row.aspect}</th>
            <td className={cx(cell, "pr-[16px] text-case-muted")}>{row.before}</td>
            <td className={cx(cell, "font-medium text-case-ink")}>{row.after}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/**
 * One sentence split into tagged parts, read top to bottom: numbered steps
 * joined by a hairline, so the order is never in question.
 */
export default function ProblemStatement({
  intro,
  shift,
  parts,
}: {
  intro?: string[];
  shift?: ProblemShift[];
  parts: ProblemPart[];
}) {
  return (
    <CaseSection id="case-problem" icon={<ProblemIcon width={20} height={20} />} title="Problem Statement">
      {intro && intro.length > 0 && (
        <div className={cx(CASE_BODY_CLASS, CASE_BODY_STACK)}>
          {intro.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      )}
      {shift && <ShiftTable rows={shift} />}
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
