// ─────────────────────────────────────────────────────────────────────────────
// Case studies — the in-depth landing pages behind featured portfolio projects.
//
// A case study is keyed by its portfolio project's `slug`, so the project card
// (title, client, country, year, category) stays the single source for those
// facts and the case study only adds the long-form story. Every project with a
// case study is a *featured project*: it leads the homepage portfolio strip,
// opens the /portfolio page, and lives at /portfolio/<slug>.
//
// Content is written in English here; es/fr carry complete translations of the
// same shape in ./i18n/case-studies.{es,fr}.ts. A missing translation falls
// back to English.
// ─────────────────────────────────────────────────────────────────────────────

import {
  CASE_STUDY_SLUGS,
  caseStudyHref,
  formatDuration,
  hasCaseStudy,
  videoPoster,
} from "./case-study-links";
import { caseStudiesEs } from "./i18n/case-studies.es";
import { caseStudiesFr } from "./i18n/case-studies.fr";

/** A YouTube video shown on the first screen of the case study. */
export interface CaseStudyVideo {
  youtubeId: string;
  /** Shorts are 9:16; regular uploads 16:9. Sets the player frame. */
  orientation: "vertical" | "landscape";
  /** ISO 8601, for the VideoObject schema. */
  uploadDate: string;
  durationSeconds: number;
}

export type CaseStudyIcon =
  | "translation"
  | "case-rails"
  | "migration"
  | "social-protection"
  | "multilingual"
  | "standard"
  | "audit"
  | "climate"
  | "agriculture"
  | "trade"
  | "health";

/** The line drawings of the impact section (three per case study). */
export type ImpactFigure = "burden" | "speed" | "institutions" | "traceability" | "verification";

export interface CaseStudyContent {
  /** Short display title (the project's catalogue title is longer). */
  title: string;
  /** Kind of work, shown above the title: "Inclusive and interoperable digital services". */
  eyebrow: string;
  /** Practice tags: "Service integration", "Citizen e-services". */
  practices: string[];
  lede: string;
  /** One or two sentences for the featured-project plates. */
  summary: string;
  metaDescription: string;
  metrics: { value: string; label: string }[];
  problem: { heading: string; paragraphs: string[] };
  solution: {
    heading: string;
    intro: string;
    figCaption: string;
    /** Reads "from → to" across the top of the workflow figure. */
    figFrom: string;
    figTo: string;
    steps: { title: string; text: string }[];
    beneathLabel: string;
    layers: { title: string; text: string; icon: CaseStudyIcon }[];
  };
  results: { heading: string; outcomes: { title: string; text: string }[] };
  impact: { heading: string; items: { title: string; figure: ImpactFigure }[] };
  apply: {
    heading: string;
    body: string;
    figCaption: string;
    /** The gateway pattern: who comes in, the shared core, the services behind it. */
    pattern: { users: string; core: string; services: string[] };
    uses: { title: string; text: string; icon: CaseStudyIcon }[];
  };
  cta: { heading: string; body: string };
  videoTitle: string;
  /** Short description of the video for screen readers and the schema. */
  videoDescription: string;
}

export interface CaseStudy {
  /** Same slug as the portfolio project it expands. */
  slug: string;
  /** ISO date the case study was published; used for schema + sitemap. */
  publishedAt: string;
  video?: CaseStudyVideo;
  content: CaseStudyContent;
}

// ─────────────────────────────────────────────────────────────────────────────

const caseStudies: CaseStudy[] = [
  {
    slug: "romania-ukrainian-interop",
    publishedAt: "2026-10-06",
    video: {
      youtubeId: "fUgdNnoQV_k",
      orientation: "vertical",
      uploadDate: "2026-10-06T03:07:51-07:00",
      durationSeconds: 82,
    },
    content: {
      title: "Interoperable Refugee Services",
      eyebrow: "Inclusive and interoperable digital services",
      practices: ["Service integration", "Citizen e-services"],
      lede:
        "How Romania brought social protection, education and employment for Ukrainian refugees onto a single multilingual platform: a World Bank–financed programme, and a model the EU has since cited.",
      summary:
        "Social protection, education and employment for Ukrainian refugees, brought onto one multilingual platform. One account, reused across agencies.",
      metaDescription:
        "How Romania brought social protection, education and employment for Ukrainian refugees onto one multilingual, interoperable platform, financed by the World Bank.",
      metrics: [
        { value: "3", label: "Service domains, one journey" },
        { value: "1", label: "Account, reused across agencies" },
        { value: "3", label: "Languages · UA RO EN, AI translation" },
        { value: "EU", label: "Cited as a crisis response reference" },
      ],
      problem: {
        heading: "The problem",
        paragraphs: [
          "Hundreds of thousands of people arriving from Ukraine met a service landscape built for someone else. Cash benefits, school enrolment and job placement sat with different institutions, each with its own process, forms and IT system. None was designed for multilingual use or joined-up case management.",
          "Forms were in Romanian only and institutions improvised with volunteer translators. Generous policies existed, but the people they were written for could not reach them.",
        ],
      },
      solution: {
        heading: "How we solved it",
        intro:
          "We started with the processes, not the software. Journeys in all three domains were mapped with front-line staff and rebuilt around one rule: identity and basic data are captured once, then reused securely across every institution.",
        figCaption: "The service workflow",
        figFrom: "Fragmented intake",
        figTo: "One inclusive gateway",
        steps: [
          { title: "Map", text: "Three domains walked end to end with the institutions that run them." },
          { title: "Redesign", text: "The journey rebuilt from the refugee’s side, with duplication and dead steps cut." },
          { title: "Register once", text: "Identity and basic data captured a single time, then reused securely." },
          { title: "One gateway", text: "Benefits, school places and jobs reached from one account, any device." },
          { title: "Case closed", text: "Routed to the right institution, tracked to delivery." },
        ],
        beneathLabel: "Running beneath every step",
        layers: [
          {
            title: "AI translation layer",
            text: "Forms, notifications and messages rendered in UA, RO or EN, with no interpreter in the middle.",
            icon: "translation",
          },
          {
            title: "Cross-agency case rails",
            text: "One case file across institutions. NGOs and front-line staff can act on a person’s behalf.",
            icon: "case-rails",
          },
        ],
      },
      results: {
        heading: "The result",
        outcomes: [
          { title: "One entry point, in service", text: "Three service areas reachable from a single multilingual account." },
          { title: "Translation as infrastructure", text: "Language handled by the platform, not by improvised interpreters." },
          { title: "Recognised at EU level", text: "An inclusive response that strengthened national systems, not bypassed them." },
        ],
      },
      impact: {
        heading: "The impact: a sustainable solution to an ongoing crisis",
        items: [
          { title: "Lower administrative burden", figure: "burden" },
          { title: "Faster route to entitlements", figure: "speed" },
          { title: "Institutions working as one", figure: "institutions" },
        ],
      },
      apply: {
        heading: "Where else the pattern applies",
        body:
          "The crisis exposed the fragmentation. It did not create it. Any life event crossing several agencies meets the same wall. The gateway pattern holds, and only the services behind it change.",
        figCaption: "The gateway pattern",
        pattern: {
          users: "Citizen · Refugee · NGO caseworker",
          core: "One account + AI translation layer",
          services: ["Benefits", "Schools", "Employment"],
        },
        uses: [
          { title: "Displacement & migration", text: "Standing capacity, ready before the next arrival wave.", icon: "migration" },
          { title: "Social protection at large", text: "One case file per household, not per agency.", icon: "social-protection" },
          { title: "Multilingual public services", text: "Minority and diaspora languages served by default.", icon: "multilingual" },
        ],
      },
      cta: {
        heading: "Let’s talk.",
        body:
          "For any service that crosses agency and language boundaries, Arxia has built this end to end: process redesign, platform and rollout under crisis conditions.",
      },
      videoTitle: "Interoperable Refugee Services: the case in 80 seconds",
      videoDescription:
        "A short film on how Romania rebuilt refugee journeys across social protection, education and employment around one account and an AI translation layer.",
    },
  },
  {
    // Sources: the ICGLR use-case two-pager (Sep 2026), the IMPACT contracts
    // DS-2024-01, DS-2024-02 and ARXIA-2025-02 (EU-funded, contracted by
    // IMPACT), CRM entries DPI-001/003/011, and the Brazzaville adoption news.
    // IMPACT's written authorisation to publish is on file (confirmed by
    // Carlos, 2026-12-02). Add `video` once ONE CHAIN is on YouTube.
    slug: "icglr-regional-data-sharing",
    publishedAt: "2026-12-02",
    content: {
      title: "One Data Standard for the Great Lakes Region",
      eyebrow: "Regional data interoperability",
      practices: ["Data standards", "Interoperability"],
      lede:
        "How the twelve member states of the ICGLR came to share one auditable data architecture for minerals, from mine site to export: an EU-funded programme, contracted through IMPACT, in which Arxia led the technical work.",
      summary:
        "Twelve countries, one data language for minerals. A shared standard that lets a shipment be traced from the mine to the certificate, adopted by every ICGLR member state.",
      metaDescription:
        "How the 12 ICGLR member states adopted one auditable data standard for minerals, from mine to export, with Arxia as technical lead in an EU-funded programme.",
      metrics: [
        { value: "12", label: "Member states, one standard" },
        { value: "1", label: "Data model, from mine to export" },
        { value: "2", label: "Years as technical lead" },
        { value: "EN · FR", label: "Bilingual standard and training" },
      ],
      problem: {
        heading: "The problem",
        paragraphs: [
          "Twelve ICGLR member states each recorded minerals data their own way, with different definitions of a mine site, a licence and a shipment. The chain of custody could not be reconstructed across a border, and export certificates rested on figures no external party could verify.",
          "Regional reporting meant reconciling spreadsheets that were never designed to fit together. Without a shared model, no amount of national effort produced traceability the region could stand behind.",
        ],
      },
      solution: {
        heading: "How we solved it",
        intro:
          "We started with the data standard, not the software. Every entity in the mining lifecycle was formally specified, with its attributes, types, validation rules and lifecycle behaviour, then built into a platform that follows the standard instead of hard-coding it.",
        figCaption: "From standard to rollout",
        figFrom: "Twelve definitions",
        figTo: "One standard",
        steps: [
          { title: "Govern", text: "A data-sharing policy for the regional database, with the roles of the Secretariat and of each national authority." },
          { title: "Model", text: "One semantic model for the full chain of custody: mine sites, licences, lots, actors and export." },
          { title: "Publish", text: "Machine-readable schemas, an OpenAPI specification and a JSON-LD context, in English and French." },
          { title: "Connect", text: "An interoperability layer linking national databases to a regional reporting platform over API." },
          { title: "Adopt", text: "Validated with the member states, adopted in Brazzaville in April 2026, with a localisation manual for each country." },
        ],
        beneathLabel: "Built into every step",
        layers: [
          {
            title: "Standard-driven design",
            text: "The application reads its data model from the published schemas and changes with the standard, without manual recoding.",
            icon: "standard",
          },
          {
            title: "Auditable lifecycle records",
            text: "Immutable, version-tagged records, append-only audit logs and a tamper-evident change history.",
            icon: "audit",
          },
        ],
      },
      results: {
        heading: "The result",
        outcomes: [
          { title: "A standard, adopted", text: "The region's shared reference for minerals data, adopted by all twelve member states." },
          { title: "A build ready for rollout", text: "A reference national database with offline-first mobile collection, deployable country by country." },
          { title: "Migration paths documented", text: "Burundi and Zambia assessed, with sequenced routes off their legacy systems." },
        ],
      },
      impact: {
        heading: "The impact: traceable minerals across a region",
        items: [
          { title: "Accelerated digital transformation", figure: "speed" },
          { title: "Mineral traceability, mine to export", figure: "traceability" },
          { title: "A stronger hand against illegal mining", figure: "verification" },
        ],
      },
      apply: {
        heading: "Where else the architecture applies",
        body:
          "Fragmented national data is not only a mining problem. Climate reporting, agricultural traceability, trade and public health hit the same wall, and the same neutral layer answers it. The standard changes. The architecture does not.",
        figCaption: "The neutral layer",
        pattern: {
          users: "Regional body · Regulators · Financiers",
          core: "Shared standard + conformance validation",
          services: ["Country", "Country", "Private actor"],
        },
        uses: [
          { title: "Climate & environment", text: "MRV data that survives verification.", icon: "climate" },
          { title: "Agriculture & food systems", text: "Origin traceable across borders.", icon: "agriculture" },
          { title: "Trade & customs", text: "One record, accepted at every border.", icon: "trade" },
          { title: "Public health & statistics", text: "Comparable indicators, reported once.", icon: "health" },
        ],
      },
      cta: {
        heading: "Let’s talk.",
        body:
          "For any region building shared data infrastructure, Arxia has delivered it end to end: the standard, the platform and the country rollout.",
      },
      videoTitle: "One Chain: the ICGLR case in 90 seconds",
      videoDescription:
        "A short film on how twelve Great Lakes countries replaced twelve ways of recording minerals with one shared, verifiable data standard.",
    },
  },
];

// ─────────────────────────────────────────────────────────────────────────────

const CONTENT_OVERLAYS: Record<string, Record<string, CaseStudyContent>> = {
  es: caseStudiesEs,
  fr: caseStudiesFr,
};

function localize(cs: CaseStudy, locale: string): CaseStudy {
  if (locale === "en") return cs;
  const content = CONTENT_OVERLAYS[locale]?.[cs.slug];
  return content ? { ...cs, content } : cs;
}

/** Slugs of every project that has a case study page. */
export const caseStudySlugs: string[] = caseStudies.map((c) => c.slug);

// Client components read the slug list from case-study-links.ts so they don't
// bundle this module's content. Fail loudly if the two ever disagree.
if (
  caseStudySlugs.length !== CASE_STUDY_SLUGS.length ||
  caseStudySlugs.some((s) => !CASE_STUDY_SLUGS.includes(s))
) {
  throw new Error(
    "case-study-links.ts CASE_STUDY_SLUGS is out of sync with case-studies.ts",
  );
}

export { hasCaseStudy, caseStudyHref, videoPoster, formatDuration };

export function getCaseStudy(slug: string, locale: string = "en"): CaseStudy | undefined {
  const cs = caseStudies.find((c) => c.slug === slug);
  return cs ? localize(cs, locale) : undefined;
}

/** All case studies, in the order they should be featured. */
export function getCaseStudies(locale: string = "en"): CaseStudy[] {
  return caseStudies.map((c) => localize(c, locale));
}


