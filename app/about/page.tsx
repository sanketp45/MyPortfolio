import Image from "next/image";
import { Panel } from "@/components/panel";
import JourneyTimeline, { type JourneyEntry } from "@/components/journey-timeline";
import { cx } from "@/lib/cx";
import { BUTTON_PRIMARY, BUTTON_SECONDARY } from "@/components/cta-styles";
import { LINKEDIN_URL, MAILTO, RESUME_URL } from "@/lib/site-links";
import { ImageChip } from "@/components/inline-chips";
import CozyShelf from "@/components/cozy-shelf";
import MadridTifo from "@/components/madrid-tifo";
import { SectionHeading, SECTION_CONTENT_GAP, SECTION_PAD } from "@/components/section-heading";

const NEW_TAB_PROPS = {
  target: "_blank" as const,
  rel: "noopener noreferrer",
};

const CTA_BUTTON = BUTTON_PRIMARY;
const SECONDARY_BUTTON = BUTTON_SECONDARY;

// From the resume, newest first. Bullets are the three or four key lines
// per role, trimmed from the resume wording.
const JOURNEY: JourneyEntry[] = [
  {
    dateRange: "Jul 2024 – Present",
    shortRange: "24 – Now",
    company: "Bajaj Finserv",
    role: "Product Designer",
    employmentType: "Client location",
    summary:
      "Designing across the consumer investment platform: fixed deposits, mutual funds, and stocks (including IPOs and F&O), on both app and web.",
    bullets: [
      "Contributed to the BFL and BFSL onboarding revamp, where work on the KYC flow drove a 30% increase in task completion.",
      "Designed screens across fixed deposits, mutual funds, stocks, IPOs, and F&O, on app and web.",
      "Supported A/B tests across FD, stocks, and IPOs with design variants and performance reads.",
      "Built and reused shared design system components across products.",
    ],
  },
  {
    dateRange: "Dec 2023 – Mar 2024",
    shortRange: "23 – 24",
    company: "Procreator Global Design Agency",
    role: "Associate UI/UX Designer",
    employmentType: "Agency",
    summary: "Client projects at a design agency, from requirements to production-ready UI.",
    bullets: [
      "Turned client requirements and user stories into pixel-perfect UI.",
      "Managed brand colour guidelines across the platform.",
      "Ran surveys and competitor analysis to inform design decisions.",
    ],
  },
  {
    dateRange: "Jul 2021 – Mar 2023",
    shortRange: "21 – 23",
    company: "Rapid Innovation",
    role: "Associate UI/UX Designer",
    employmentType: "Remote",
    summary: "Product design for NFT and DeFi blockchain projects.",
    bullets: [
      "Defined user requirements and experience goals for NFT and DeFi projects with PMs and engineers.",
      "Created wireframes, personas, prototypes, and high fidelity designs in Figma.",
      "Built and maintained design systems, style guides, and UI libraries.",
    ],
  },
];

export default function AboutPage() {
  return (
    <main className="flex flex-1 flex-col">
      {/* A few lines and a portrait. Colleges, dates, and the rest of the
          detail live in the resume. */}
      <section className="bg-bg-canvas">
        <Panel className="mt-5 bg-bg-surface">
          <div
            className={cx(
              "flex flex-col-reverse items-start gap-[28px] min-[900px]:flex-row min-[900px]:items-center min-[900px]:justify-between min-[900px]:gap-[48px]",
              SECTION_PAD
            )}
          >
            <div className="min-w-0 flex-1">
              <h1
                className="font-display font-bold text-accent-base"
                style={{ fontSize: "clamp(38px, 5.5vw, 68px)", lineHeight: 1.1, letterSpacing: "-0.02em" }}
              >
                From engineering
                <br />to design.
              </h1>
              <div className="mt-[24px] grid gap-[12px] font-body text-[20px] leading-[1.9] text-text-primary">
                <p>
                  After college I worked as a developer for about ten months. I kept thinking about the people using the software
                  more than the code behind it, so I left, studied design through courses, and got my first design job in 2021.
                </p>
                <p>
                  On the side I&apos;m building <ImageChip label="Footsy" src="/images/footsy-icon.png" />, a step tracker with a
                  ring of moons you spin to look back at your days, and a weekly race to see whether you or your friend walks more.
                </p>
                <p>
                  These days I&apos;m in Pune, with four plants on my office desk. When I close Figma I&apos;m usually reading,
                  mostly fiction, and ideally <ImageChip label="next to a lake" src="/photos/away-kindle-lake.jpg" />.
                </p>
              </div>
              <div className="mt-[32px] flex flex-wrap gap-4">
                <a href={RESUME_URL} {...NEW_TAB_PROPS} className={CTA_BUTTON}>
                  View resume
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a href={LINKEDIN_URL} {...NEW_TAB_PROPS} className={SECONDARY_BUTTON}>
                  LinkedIn
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
            <Image
              src="/photos/myimage.jpg"
              alt="Portrait of Sanket Sugaonkar"
              width={400}
              height={400}
              sizes="(min-width: 900px) 320px, 160px"
              preload
              className="aspect-square w-[160px] shrink-0 rounded-[20px] bg-line-subtle object-cover min-[900px]:w-[clamp(240px,25vw,340px)]"
            />
          </div>
        </Panel>
      </section>

      {/* Journey timeline */}
      <section className="bg-bg-canvas">
        <Panel className="mt-5 bg-bg-surface">
          <div className={SECTION_PAD}>
            <SectionHeading
              wide
              title="My journey"
              subtitle="Computer engineer by training, designer since 2021. From blockchain products to the screens where people decide what to do with their savings."
            />
            <div className={SECTION_CONTENT_GAP}>
              <JourneyTimeline entries={JOURNEY} />
            </div>
          </div>
        </Panel>
      </section>

      {/* Reading: the bookshelf */}
      <section className="bg-bg-canvas">
        <Panel className="mt-5 bg-bg-surface">
          <div className={SECTION_PAD}>
            <SectionHeading
              wide
              title="On my shelf"
              subtitle="Mostly fiction, one book at a time, with the odd book on habits or design in between."
            />
            <div className={SECTION_CONTENT_GAP}>
              <CozyShelf />
            </div>
          </div>
        </Panel>
      </section>

      {/* Real Madrid: a card tifo in a 3D stand, after Tifoista */}
      <section className="bg-bg-canvas">
        <Panel className="mt-5 bg-bg-surface">
          <div className={SECTION_PAD}>
            <SectionHeading
              wide
              title="Hala Madrid"
              subtitle="Real Madrid, first and last."
            />
            <div className={SECTION_CONTENT_GAP}>
              <MadridTifo />
            </div>
          </div>
        </Panel>
      </section>

      {/* Closing CTA: one action, email. */}
      <section className="bg-bg-canvas">
        <Panel className="mt-5 bg-bg-surface">
          <div className={SECTION_PAD}>
            <SectionHeading
              wide
              title={<>If you are building something people trust with their money, or their time, let&apos;s talk.</>}
              subtitle="The work I care about is the unglamorous kind. Flows people finish, numbers they understand, tools that remove a step. If that is what you are building, I would like to hear about it."
            />
            <a href={MAILTO} className={cx(CTA_BUTTON, "mt-[28px]")}>
              Email me
            </a>
          </div>
        </Panel>
      </section>
    </main>
  );
}
