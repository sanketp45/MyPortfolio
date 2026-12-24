export interface WorkTimelineItem {
  year: string;
  title: string;
  description: string;
  image?: string;
  href: string;
  locked?: boolean;
  lockedLabel?: string;
}

// Every card follows one pattern: the title names the project, the
// description says the specific thing it made possible, in one plain line.
// Keep new entries to the same shape.
export const DEFAULT_WORK_ITEMS: WorkTimelineItem[] = [
  {
    year: "2026",
    title: "Multiple nominees for FDs at one of India’s largest NBFCs",
    description: "Letting FD customers add up to four nominees, not just one.",
    image: "/images/work-fd-nominee.png",
    href: "/nominee",
  },
  {
    year: "2026",
    title: "Redesigning the investment page for India’s largest NBFC",
    description: "Bringing stocks, mutual funds and FDs into one portfolio view.",
    image: "/images/work-investment-mall.png",
    href: "https://sanketportfilio.framer.website/page-3",
  },
  {
    year: "2025",
    title: "Revamping one of the largest onboarding experiences for a brokerage app",
    description: "Helping more people finish opening a demat account.",
    image: "/images/work-onboarding.png",
    href: "https://www.figma.com/proto/8X7BNkulDMD1z9VXLPtUsC/Sanket-Patil-s-team-library?node-id=2318-75&p=f&t=afEcBM4yDrcXiTlK-0&scaling=min-zoom&content-scaling=fixed&page-id=2318%3A75",
  },
  {
    year: "2024",
    title: "Enhancing the IPO listing experience for India’s largest NBFC",
    description: "Putting the key facts of an IPO on one screen.",
    image: "/images/work-ipo.png",
    href: "https://medium.com/@patilsanket199/case-study-revolutionising-the-ipo-listing-experience-for-abc-firm-7e8c67c9a363",
  },
];
