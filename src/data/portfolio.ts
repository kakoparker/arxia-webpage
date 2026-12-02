
// ─────────────────────────────────────────────────────────────────────────────
// Portfolio — 66 projects, tagged by domain of expertise.
//
// Source of truth: the CRM portfolio (BornglobalCRM, workspace "arxia").
// Last synced December 2026: every verified-or-unverified CRM entry that is
// not a programme umbrella, a candidate or a "client TBC" placeholder has a
// card here, and years, clients and figures follow the CRM record.
//
// Every project carries a stable `slug` and a `domain`
// (`data | process | intelligence`). The legacy `category` / `categoryLabel`
// fields are kept for backcompat with /portfolio and the home Portfolio
// section, which still group by the older, finer-grained category list.
//
// The `vertical` tag (govtech | industries) was dropped when the Industries
// vertical was retired. The private-sector work was retained: it still
// evidences the same Data / Process / Intelligence capability that the
// government offer is built on.
//
// Distribution by domain:
//   data          → 12
//   process       → 33
//   intelligence  → 21
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Coarse capability tag kept from the earlier three-division IA. The site now
 * presents eight domains of expertise; these tags are only used to slice the
 * portfolio internally and are independent of the `category` grouping that
 * /portfolio renders. Retagging to the eight domains is a separate pass.
 */
export type PortfolioCapability = "data" | "process" | "intelligence";

export interface PortfolioProject {
  slug: string;
  title: string;
  domain: PortfolioCapability;
  description: string;
  client: string;
  country: string;
  year: string;
  featured?: boolean;
  /** @deprecated use `domain`. Kept for legacy /portfolio grouping. */
  category: string;
  /** @deprecated */
  categoryLabel: string;
}

export const portfolioProjects: PortfolioProject[] = [
  // ── Process (Digital Government, 7) ───────────────────────
  {
    slug: "senegal-goin-digital",
    title: "Digital Transformation of Senegal – Goin' Digital",
    domain: "process",
    description:
      "Consultancy for the digital transformation of the Government of Senegal, enabling adoption of the GovStack framework aligned with the national strategy New Deal Technologique.",
    client: "GIZ (consortium led by GOPA)",
    country: "Senegal",
    year: "2025–2026",
    featured: true,
    category: "digital-government",
    categoryLabel: "Digital Government",
  },
  {
    slug: "ethiopia-input-output",
    title: "Input-Output Coefficient Digital Platform – Ethiopia",
    domain: "process",
    description:
      "Consultancy and implementation of Input-Output Coefficient mechanism as digital platform using the Workflow Building Block under the GovStack framework.",
    client: "GIZ / Ministry of Industry of Ethiopia",
    country: "Ethiopia",
    year: "2025",
    category: "digital-government",
    categoryLabel: "Digital Government",
  },
  {
    slug: "govstack-adoption-africa",
    title: "GovStack Adoption Training – Multi-Country (Africa)",
    domain: "process",
    description:
      "Training for the adoption of GovStack to governments in five African countries.",
    client: "GIZ / ITU",
    country: "Somalia, Djibouti, Kenya, Senegal, Ethiopia",
    year: "2025",
    category: "digital-government",
    categoryLabel: "Digital Government",
  },
  {
    slug: "senegal-bpmn-senum",
    title: "BPMN Process Modeling & Coaching – SENUM Senegal",
    domain: "process",
    description:
      "Business process modeling, public service redesign and implementation coaching focused on BPMN 2.0 and pilot implementation using Camunda 7 BPM.",
    client: "GIZ / Société Sénégal Numérique S.A. (SENUM)",
    country: "Senegal",
    year: "2025",
    category: "digital-government",
    categoryLabel: "Digital Government",
  },
  {
    slug: "rwanda-web-accessibility",
    title: "Web Accessibility Standardization – Rwanda",
    domain: "process",
    description:
      "Large-scale web accessibility standardization with 5 certified WCAG experts auditing and fixing accessibility across the government's website portfolio.",
    client: "GIZ / Government of Rwanda",
    country: "Rwanda",
    year: "2025",
    category: "digital-government",
    categoryLabel: "Digital Government",
  },
  {
    slug: "rwanda-workflow-platform",
    title: "Workflow Platform Selection – Government of Rwanda",
    domain: "process",
    description:
      "Identification, benchmarking and selection of process workflow platform for G2G processes digitalization.",
    client: "GIZ / RISA",
    country: "Rwanda",
    year: "2023",
    category: "digital-government",
    categoryLabel: "Digital Government",
  },
  {
    slug: "romania-egov-strategy",
    title: "e-Government Strategy of Romania (EGOV)",
    domain: "process",
    description:
      "Consultancy for Romania's e-Government strategy, including policy review, process redesign for 36 \"Life Events\", and capacity building for 16 central public institutions.",
    client: "General Secretariat of the Government of Romania (consortium led by Ernst & Young)",
    country: "Romania",
    year: "2020",
    category: "digital-government",
    categoryLabel: "Digital Government",
  },

  // ── Data (Interoperability + Data Governance, 8) ──────────
  {
    slug: "cambodia-dpi",
    title: "Digital Social Protection Platform Architecture – Cambodia",
    domain: "data",
    description:
      "Consultancy for the Digital Social Protection Platform Architecture of Cambodia and Pub/Sub Implementation integrating X-Road, following GovStack architecture approach.",
    client: "GIZ / Swiss Tropical and Public Health Institute (Swiss TPH)",
    country: "Cambodia",
    year: "2025",
    featured: true,
    category: "interoperability",
    categoryLabel: "Interoperability and Standardization",
  },
  {
    slug: "icglr-regional-data-sharing",
    title: "Regional Data Sharing Platform Architecture – ICGLR",
    domain: "data",
    description:
      "Developed the technical architecture and requirements specification for the regional data sharing platform to be used by 12 member states of ICGLR.",
    client: "European Union (via IMPACT) / GIZ / ICGLR",
    country: "Regional (ICGLR – 12 member states)",
    year: "2024–2026",
    featured: true,
    category: "interoperability",
    categoryLabel: "Interoperability and Standardization",
  },
  {
    slug: "rwanda-mining-standard",
    title: "Mining & Minerals Data Sharing Standard – Rwanda",
    domain: "data",
    description:
      "Development of the Rwanda mining and minerals sharing standard, technical interoperability model for RMB systems (GIMCS, DMTS), and audit of current systems.",
    client: "GIZ / Rwanda Mining Board (RMB)",
    country: "Rwanda",
    year: "2025",
    category: "interoperability",
    categoryLabel: "Interoperability and Standardization",
  },
  {
    slug: "rwanda-risa-icglr",
    title: "Software Architecture for RISA & ICGLR – Rwanda",
    domain: "data",
    description:
      "Acceleration of GovStack adoption in Rwanda with emphasis on Workflow Building Block and Consent Building Block.",
    client: "GIZ / RISA / ICGLR",
    country: "Rwanda",
    year: "2024–2026",
    category: "interoperability",
    categoryLabel: "Interoperability and Standardization",
  },
  {
    slug: "romania-ukrainian-interop",
    title: "Interoperable Refugee Services",
    domain: "data",
    description:
      "National inter-institutional interoperability framework and digitalization of service delivery for Ukrainian refugees in Romania.",
    client: "World Bank / Chancellery of the Prime Minister of Romania",
    country: "Romania",
    year: "2023",
    featured: true,
    category: "interoperability",
    categoryLabel: "Interoperability and Standardization",
  },
  {
    slug: "rwanda-integration-coaching",
    title: "Software Integration Architecture & TYPO3 Coaching – RISA Rwanda",
    domain: "data",
    description:
      "Coaching of RISA's technical personnel in software integration architecture and in TYPO3 development for the government's websites. 10 RISA specialists trained. Delivered with Evolve Ltd.",
    client: "GIZ / RISA",
    country: "Rwanda",
    year: "2019–2020",
    category: "interoperability",
    categoryLabel: "Interoperability and Standardization",
  },
  {
    slug: "icglr-data-sharing-policy",
    title: "Data Sharing Policy & Technical Standard – ICGLR",
    domain: "data",
    description:
      "Development of data sharing policy, technical standard, semantic data model and technical transposition for ICGLR and 12 member countries.",
    client: "European Union / IMPACT / ICGLR",
    country: "Regional (ICGLR – 12 member countries)",
    year: "2025",
    category: "data-governance",
    categoryLabel: "Data Governance",
  },
  {
    slug: "rwanda-consent-governance",
    title: "Consent Governance & Personal Data Protection – Rwanda",
    domain: "data",
    description:
      "Development of Consent Governance & Personal Data Protection Agreements prototype based on GovStack Consent Building Block.",
    client: "GIZ / RISA",
    country: "Rwanda",
    year: "2024",
    category: "data-governance",
    categoryLabel: "Data Governance",
  },

  // ── Process (Public Procurement, 3) ───────────────────────
  {
    slug: "uganda-ppda",
    title: "PPDA Digital Transformation Strategy – Uganda",
    domain: "process",
    description:
      "Support for Uganda's Public Procurement and Disposal Authority to plan its digital transformation strategy implementation.",
    client: "GIZ / PPDA",
    country: "Uganda",
    year: "2023",
    category: "public-procurement",
    categoryLabel: "Public Procurement",
  },
  {
    slug: "romania-public-procurement",
    title: "Digital Public Procurement System – Romania",
    domain: "process",
    description:
      "Process redesign and implementation of digital public procurement system for planning, execution and audit.",
    client: "European Union / Cluj IT Cluster",
    country: "Romania",
    year: "2022",
    category: "public-procurement",
    categoryLabel: "Public Procurement",
  },
  {
    slug: "romania-eprocurement-platform",
    title: "E-Procurement Web Platform – Romania",
    domain: "process",
    description:
      "Web platform for public institutions providing workflows for the entire procurement lifecycle. Implemented by 100+ public institutions.",
    client: "Arxia (own product)",
    country: "Romania",
    year: "2016",
    featured: true,
    category: "public-procurement",
    categoryLabel: "Public Procurement",
  },

  // ── Process (Web Development, 5) ──────────────────────────
  {
    slug: "icglr-websites",
    title: "ICGLR Websites Reimplementation & Training",
    domain: "process",
    description:
      "Reimplementation of ICGLR websites and training of content managers.",
    client: "ICGLR",
    country: "Regional (ICGLR)",
    year: "2025",
    category: "web-development",
    categoryLabel: "Web Development",
  },
  {
    slug: "somalia-websites",
    title: "Government of Somalia Websites – Training & Development",
    domain: "process",
    description:
      "Training and development support for the websites of the Government of Somalia. Arxia subcontracted by TYPO3 GmbH.",
    client: "ITU / TYPO3 GmbH",
    country: "Somalia",
    year: "2024–2025",
    category: "web-development",
    categoryLabel: "Web Development",
  },
  {
    slug: "risa-cms-govstack",
    title: "GovStack CMS Building Block – RISA Rwanda Websites",
    domain: "process",
    description:
      "Consultancy, training, implementation support and guidelines for RISA Rwanda websites using GovStack CMS Building Block approach. Includes TYPO3 CMS upgrade, new UX/UI and Web Accessibility guidelines.",
    client: "GIZ / Rwanda Information Society Authority (RISA)",
    country: "Rwanda",
    year: "2024",
    category: "web-development",
    categoryLabel: "Web Development",
  },
  {
    slug: "rwanda-government-portals",
    title: "Government Web Portals & Digital Infrastructure – Rwanda",
    domain: "process",
    description:
      "Design and deployment of the multi-tenant architecture of the government's shared web platform, holding 250+ government websites and 5,000+ pages. Included TYPO3 modernisation, the GovStack CMS building block, accessibility remediation and training for RISA's technical staff.",
    client: "GIZ / RISA",
    country: "Rwanda",
    year: "2024–2026",
    featured: true,
    category: "web-development",
    categoryLabel: "Web Development",
  },

  // ── Process (Web Development, 4) ───────────────────────
  {
    slug: "nanotec-portal",
    title: "Nanotec Portal & Intranet Support",
    domain: "process",
    description:
      "Continuous evolution of a TYPO3 enterprise portal that is at once a B2B webshop, product catalogue, build-to-order configurator and PIM for about 440,000 products.",
    client: "Nanotec Electronic GmbH & Co. KG",
    country: "Germany / EU",
    year: "2024–2026",
    category: "web-development",
    categoryLabel: "Web Development",
  },
  {
    slug: "philips-speech-portal",
    title: "Philips Speech Portal & Intranet Support",
    domain: "process",
    description:
      "Continuous evolution and maintenance of the Philips Dictation platform: 60+ country sites in 5 languages served from one TYPO3 instance and one design system, with a partner portal and intranets.",
    client: "Speech Processing Solutions (Philips)",
    country: "Austria",
    year: "2021–2026",
    category: "web-development",
    categoryLabel: "Web Development",
  },
  {
    slug: "stockli-websites",
    title: "Müllex & Stöckli Websites – Switzerland",
    domain: "process",
    description:
      "Presentation websites and e-catalogues for the Stöckli Group.",
    client: "Stöckli Group",
    country: "Switzerland",
    year: "",
    category: "web-development",
    categoryLabel: "Web Development",
  },
  {
    slug: "audi-planner",
    title: "AUDI Showroom & Garage Interactive Planner",
    domain: "process",
    description:
      "Web platform for interactive 2D and 3D planning of showrooms and garage areas, built on PlanningWiz technology (an Arxia spinoff).",
    client: "AUDI",
    country: "Germany",
    year: "",
    category: "web-development",
    categoryLabel: "Web Development",
  },

  // ── Intelligence (2) ──────────────────────────────────────
  {
    slug: "mbaza-chatbot",
    title: "Mbaza Chatbot – AI/NLP Virtual Assistant – Rwanda",
    domain: "intelligence",
    description:
      "Implementation of a multi-channel AI NLP-based virtual assistant for government communication with the citizens, including those who are not literate. Channels: Web, Mobile app, USSD, Voice call in local language.",
    client: "GIZ / Rwanda Biomedical Center",
    country: "Rwanda",
    year: "2021–2022",
    featured: true,
    category: "artificial-intelligence",
    categoryLabel: "Artificial Intelligence",
  },
  {
    slug: "digital-maturity-tool",
    title: "Digital Maturity Assessment Tool",
    domain: "intelligence",
    description:
      "Implementation of an AI-based digital maturity assessment and strategy development tool for public administration institutions, rolled out in Norway and in Romania targeting city halls.",
    client: "Government institutions",
    country: "Romania / Norway",
    year: "2024–2025",
    category: "artificial-intelligence",
    categoryLabel: "Artificial Intelligence",
  },

  // ── Intelligence (10) ──────────────────────────────────
  {
    slug: "bpo-chile-automation",
    title: "BPO Back Office Automation",
    domain: "intelligence",
    description:
      "We developed an AI Agent that automated 90% of the processes of Telecom BPOs in Chile, reducing 90% of their backoffice processes for client verification and assessment.",
    client: "15 BPO companies",
    country: "Chile",
    year: "2024",
    category: "artificial-intelligence",
    categoryLabel: "Artificial Intelligence",
  },
  {
    slug: "ozmo-ai-acceleration",
    title: "AI Acceleration Program + AI Workshop for Software Company",
    domain: "intelligence",
    description:
      "Conducted 3-month AI Acceleration program for Software company transforming their Marketing, Administration and Sales departments.",
    client: "OZMO GLOBAL SERVICES",
    country: "Chile / Colombia",
    year: "2025",
    category: "artificial-intelligence",
    categoryLabel: "Artificial Intelligence",
  },
  {
    slug: "sigse-ai-acceleration",
    title: "AI Acceleration Program + AI Workshop for Consultancy Company",
    domain: "intelligence",
    description:
      "Conducted 3-month AI Acceleration program transforming their marketing, bid management and operations departments.",
    client: "SIGSE",
    country: "Angola",
    year: "2024",
    category: "artificial-intelligence",
    categoryLabel: "Artificial Intelligence",
  },
  {
    slug: "fawe-uganda-ai-acceleration",
    title: "AI Acceleration Program – FAWE Uganda",
    domain: "intelligence",
    description:
      "AI Ignite Workshop and AI Acceleration Program putting practical, responsible Agentic AI into the hands of a non-profit team advancing girls' education.",
    client: "FAWE Uganda (Forum for African Women Educationalists)",
    country: "Uganda",
    year: "2026",
    category: "artificial-intelligence",
    categoryLabel: "Artificial Intelligence",
  },
  {
    slug: "bancom-ai-workshop",
    title: "AI Workshop and Roadmap for Executives and Board Members",
    domain: "intelligence",
    description:
      "AI Workshop IGNITE program for the executives and department leads. As well as a separate one for the board members.",
    client: "Bancom",
    country: "Perú",
    year: "2025",
    category: "artificial-intelligence",
    categoryLabel: "Artificial Intelligence",
  },
  {
    slug: "itstudio-ai-acceleration",
    title: "AI Acceleration Program + Workshop",
    domain: "intelligence",
    description:
      "Accelerated marketing, bid management and operations departments in a 90-day program.",
    client: "ITStudio",
    country: "Perú",
    year: "2025",
    category: "artificial-intelligence",
    categoryLabel: "Artificial Intelligence",
  },
  {
    slug: "altlegal-ai-agent",
    title: "AI Agent for Legal Support Consultancy and Implementation",
    domain: "intelligence",
    description:
      "Consultancy and implementation support of solution oriented assessing tenders around Chilean regulation using Generative AI for evaluation.",
    client: "Altlegal",
    country: "Chile",
    year: "2024",
    category: "artificial-intelligence",
    categoryLabel: "Artificial Intelligence",
  },
  {
    slug: "lima-ai-workshop",
    title: "AI Workshop and Roadmap",
    domain: "intelligence",
    description:
      "AI Workshop for opportunity discovery and roadmapping of potential implementations of AI solutions in more than 10 departments of the university.",
    client: "Universidad de Lima",
    country: "Perú",
    year: "2024",
    category: "artificial-intelligence",
    categoryLabel: "Artificial Intelligence",
  },
  {
    slug: "chiletec-ai-training",
    title: "Training for IT Companies: Building AI Agents for Day-to-Day Work",
    domain: "intelligence",
    description:
      "Short training program for development of AI Agents for day-to-day work.",
    client: "Chiletec",
    country: "Chile",
    year: "2024",
    category: "artificial-intelligence",
    categoryLabel: "Artificial Intelligence",
  },
  {
    slug: "falabella-ai",
    title: "Workshop and Consultancy for Implementation of AI Solution",
    domain: "intelligence",
    description:
      "Consultancy and workshop training for implementation of AI solutions for the largest retail chain on their corporate office in Perú.",
    client: "Falabella",
    country: "Perú",
    year: "2025",
    category: "artificial-intelligence",
    categoryLabel: "Artificial Intelligence",
  },
  {
    slug: "grant-prep-automation",
    title: "Automation of Grant Preparation for Consultancy Company",
    domain: "intelligence",
    description:
      "Implementation of an AI-based grant proposition development workflow and of a financial reporting tool for grant-funded projects.",
    client: "National consultancy company",
    country: "Romania",
    year: "2026",
    category: "artificial-intelligence",
    categoryLabel: "Artificial Intelligence",
  },

  // ── Process (Electronic Invoicing, 1) ─────────────────────
  {
    slug: "car-einvoicing",
    title: "Electronic Invoicing & Transaction Reporting – Central African Republic",
    domain: "process",
    description:
      "Consultancy and implementation for electronic invoicing and commercial transaction reporting.",
    client: "Subcontracted",
    country: "Central African Republic",
    year: "2025",
    featured: true,
    category: "electronic-invoicing",
    categoryLabel: "Electronic Invoicing",
  },

  // ── Data (Mining & Minerals, 2) ────────────────────────
  {
    slug: "zambia-mining-data",
    title: "Digital Maturity Assessment – Mining & Minerals – Zambia",
    domain: "data",
    description:
      "Assessment of digital maturity and data management in mining and minerals domains in preparation of the National Minerals Database implementation.",
    client: "GIZ",
    country: "Zambia",
    year: "2025",
    category: "data-governance",
    categoryLabel: "Data Governance",
  },
  {
    slug: "burundi-mining-data",
    title: "Digital Maturity Assessment – Mining & Minerals – Burundi",
    domain: "data",
    description:
      "Assessment of digital maturity and data management in mining and minerals in Burundi for the ICGLR Regional Minerals Database.",
    client: "GIZ",
    country: "Burundi",
    year: "2025",
    category: "data-governance",
    categoryLabel: "Data Governance",
  },

  // ── Process (Business Strategy, 1) ─────────────────────
  {
    slug: "uganda-it-bpo-strategy",
    title: "IT & BPO Export Value Proposition – Uganda",
    domain: "process",
    description:
      "Support for redevelopment of the export value proposition of Uganda's IT & BPO sectors and assessment of export maturity level. Financed by UKTP.",
    client: "UN / International Trade Centre (ITC)",
    country: "Uganda",
    year: "2025",
    category: "business-strategy",
    categoryLabel: "Business Strategy & Consulting",
  },

  // ── Added from the CRM portfolio (sync of December 2026) ─────────
  {
    slug: "senegal-health-interoperability",
    title: "National & Health Sector Interoperability Frameworks – Senegal",
    domain: "data",
    description:
      "Definition of Senegal's national interoperability framework, with the principles, rules and reference architecture every public institution will follow, and of a sectoral framework that adapts them to health data and services.",
    client: "GIZ (consortium led by GOPA)",
    country: "Senegal",
    year: "2026",
    category: "interoperability",
    categoryLabel: "Interoperability and Standardization",
  },
  {
    slug: "rwanda-dpi-guidelines",
    title: "National DPI Guidelines – Rwanda",
    domain: "process",
    description:
      "Drafting of Rwanda's National DPI Guidelines (principles, standards and safeguards), the DPI classification framework, the dependency map of DPI building blocks with sequencing priorities, and interoperability guidelines with API specifications in OpenAPI 3.0.",
    client: "Gates Foundation / Genesis Analytics",
    country: "Rwanda",
    year: "2026",
    category: "digital-government",
    categoryLabel: "Digital Government",
  },
  {
    slug: "cambodia-social-protection-assessment",
    title: "Digital Transformation Assessment of the Social Protection Sector – Cambodia",
    domain: "process",
    description:
      "Assessment of the digital transformation of Cambodia's social protection sector.",
    client: "GIZ / GFA Consulting Group",
    country: "Cambodia",
    year: "2026",
    category: "digital-government",
    categoryLabel: "Digital Government",
  },
  {
    slug: "govstack-situational-assessment",
    title: "GovStack 5-Year Situational Assessment",
    domain: "process",
    description:
      "Five-year situational assessment of the GovStack initiative.",
    client: "GIZ / GovStack",
    country: "Multi-country",
    year: "2026",
    category: "digital-government",
    categoryLabel: "Digital Government",
  },
  {
    slug: "botswana-bidpa-strategy",
    title: "Digital Transformation Strategy – BIDPA, Botswana",
    domain: "process",
    description:
      "Development of a digital transformation strategy for the Botswana Institute for Development Policy Analysis (BIDPA).",
    client: "TECMO / BIDPA",
    country: "Botswana",
    year: "2026",
    category: "digital-government",
    categoryLabel: "Digital Government",
  },
  {
    slug: "uganda-eservices-study",
    title: "e-Services Study & Funding Plan – Uganda",
    domain: "process",
    description:
      "Study of Uganda's public e-services and preparation of a funding plan for their development.",
    client: "European Union / DT Global",
    country: "Uganda",
    year: "2026",
    category: "digital-government",
    categoryLabel: "Digital Government",
  },
  {
    slug: "cote-divoire-ai-sandboxes",
    title: "AI Regulatory Sandboxes for Sectoral AI Adoption – Côte d'Ivoire",
    domain: "intelligence",
    description:
      "Design of AI regulatory sandboxes to support the adoption of AI across sectors in Côte d'Ivoire.",
    client: "World Bank / Salience Consulting",
    country: "Côte d'Ivoire",
    year: "2026",
    category: "artificial-intelligence",
    categoryLabel: "Artificial Intelligence",
  },
  {
    slug: "burundi-websites-diploma-registry",
    title: "Government & University Websites and National Diploma Registry – Burundi",
    domain: "process",
    description:
      "Government and university websites on TYPO3, and a national diploma registry for Burundi.",
    client: "European Union",
    country: "Burundi",
    year: "2026",
    category: "web-development",
    categoryLabel: "Web Development",
  },
  {
    slug: "eu-einvoicing-standards",
    title: "European e-Invoicing & e-Procurement Standards (CEN · ASRO)",
    domain: "data",
    description:
      "A decade of direct contribution to the European standards for electronic public procurement and e-invoicing through CEN and ASRO. Member of the European Commission's eInvoicing Technical Advisory Group (Digital Europe Programme, 2022–2025), lead of the eInvoicing Working Group of Romania's National Committee for Digital Transformation (2020), and rapporteur for Romania on e-invoicing standard adoption with DG GROW (2019–2020).",
    client: "European Commission / CEN / ASRO",
    country: "European Union",
    year: "2015–2025",
    category: "electronic-invoicing",
    categoryLabel: "Electronic Invoicing",
  },
  {
    slug: "caja-cusco-ai-workshop",
    title: "AI Accelerator Workshop – Caja Cusco",
    domain: "intelligence",
    description:
      "AI Accelerator workshop for Caja Cusco, a municipal savings and credit bank.",
    client: "Caja Cusco (CMAC Cusco)",
    country: "Perú",
    year: "2026",
    category: "artificial-intelligence",
    categoryLabel: "Artificial Intelligence",
  },
  {
    slug: "caja-cusco-ai-starter",
    title: "AI Accelerator STARTER – Caja Cusco",
    domain: "intelligence",
    description:
      "AI Accelerator STARTER programme across three departments of Caja Cusco.",
    client: "Caja Cusco (CMAC Cusco)",
    country: "Perú",
    year: "2026",
    category: "artificial-intelligence",
    categoryLabel: "Artificial Intelligence",
  },
  {
    slug: "caja-cusco-ai-governance",
    title: "AI Governance Consultancy – Caja Cusco",
    domain: "intelligence",
    description:
      "Consultancy on AI governance for Caja Cusco.",
    client: "Caja Cusco (CMAC Cusco)",
    country: "Perú",
    year: "2026",
    category: "artificial-intelligence",
    categoryLabel: "Artificial Intelligence",
  },
  {
    slug: "grupo-scp-ai-governance",
    title: "AI Governance & Diagnostic – Grupo SCP",
    domain: "intelligence",
    description:
      "AI governance and diagnostic engagement for Grupo SCP.",
    client: "Grupo SCP",
    country: "Perú",
    year: "2026",
    category: "artificial-intelligence",
    categoryLabel: "Artificial Intelligence",
  },
  {
    slug: "coinrefri-ai-workshop",
    title: "AI Accelerator Workshop – Coinrefri",
    domain: "intelligence",
    description:
      "AI Accelerator workshop for Coinrefri.",
    client: "Coinrefri",
    country: "Perú",
    year: "2026",
    category: "artificial-intelligence",
    categoryLabel: "Artificial Intelligence",
  },
  {
    slug: "coinrefri-ai-ignite",
    title: "AI IGNITE – Coinrefri Air",
    domain: "intelligence",
    description:
      "AI IGNITE programme for Coinrefri Air.",
    client: "Coinrefri",
    country: "Perú",
    year: "2026",
    category: "artificial-intelligence",
    categoryLabel: "Artificial Intelligence",
  },
  {
    slug: "talento-digital-ai-training",
    title: "AI in SENCE Training Plans – Talento Digital",
    domain: "intelligence",
    description:
      "AI component in the SENCE training plans of Talento Digital para Chile, delivered with Dyatec.",
    client: "Fundación Chile / Dyatec",
    country: "Chile",
    year: "2026",
    category: "artificial-intelligence",
    categoryLabel: "Artificial Intelligence",
  },
  {
    slug: "el-salvador-eu-market-access",
    title: "EU Market Access & Matchmaking for IT Companies – El Salvador",
    domain: "process",
    description:
      "EU market access and matchmaking support for ten Salvadoran IT companies, within the EU-funded Ilamatepec project implemented by ITC.",
    client: "European Union / International Trade Centre (ITC)",
    country: "El Salvador",
    year: "2026",
    category: "business-strategy",
    categoryLabel: "Business Strategy & Consulting",
  },
  {
    slug: "parkinson-schweiz-platform",
    title: "Parkinson Schweiz – Trilingual Patient-Organisation Platform",
    domain: "process",
    description:
      "Development and maintenance of the whole web platform of Parkinson Schweiz in German, French and Italian: counselling content, the Parkinfon hotline, online consultation, a self-help group finder, a classified-ads marketplace, events, shop, membership and donations.",
    client: "Parkinson Schweiz",
    country: "Switzerland",
    year: "2020–2026",
    category: "web-development",
    categoryLabel: "Web Development",
  },
  {
    slug: "brinel-design-system",
    title: "BRINEL | IQANTO – Corporate Website on a UI Design System",
    domain: "process",
    description:
      "Relaunch on a UI design system (component library, grid, type and colour, reusable content elements), extended continuously since. The system carried the full rebrand from Net BRINEL to BRINEL | IQANTO without a second relaunch. Bilingual Romanian and English.",
    client: "BRINEL | IQANTO",
    country: "Romania",
    year: "2022–2026",
    category: "web-development",
    categoryLabel: "Web Development",
  },
  {
    slug: "remystahl-relaunch",
    title: "Remystahl – Relaunch & Product Catalogue",
    domain: "process",
    description:
      "Full TYPO3 relaunch on a reusable UI design system, built around a filterable product catalogue, with downloads, certifications, news, careers and quote requests in German, English, French and Turkish.",
    client: "Remystahl",
    country: "Germany",
    year: "2026",
    category: "web-development",
    categoryLabel: "Web Development",
  },
  {
    slug: "stiftung-buehl-website",
    title: "Stiftung Bühl – Foundation Website",
    domain: "process",
    description:
      "TYPO3 website for the foundation, with job listings, an availability checker for school and training places, news and events, donations, holiday-home rental, newsletter and annual reports.",
    client: "Stiftung Bühl",
    country: "Switzerland",
    year: "2021–2025",
    category: "web-development",
    categoryLabel: "Web Development",
  },
  {
    slug: "rcg-education-platforms",
    title: "Educational Platforms for Students (TYPO3 + Moodle)",
    domain: "process",
    description:
      "Five TYPO3 + Moodle platforms supporting internships, continuous learning and entrepreneurship for students in tourism and food services, with online internship contracts, timesheets and journals, a virtual library and courses, job offers, a forum and a Lean Canvas business-plan tool.",
    client: "RCG Consulting",
    country: "Romania",
    year: "2022–2023",
    category: "web-development",
    categoryLabel: "Web Development",
  },
  {
    slug: "arxia-accessibility-websites",
    title: "Accessibility Audit Websites – EN 301 549 Conformance",
    domain: "process",
    description:
      "Two TYPO3 sites for Arxia's accessibility-audit services, built and audited to EN 301 549 V3.2.1 and WCAG 2.1 A + AA. Their full Accessibility Conformance Reports (VPAT 2.5Rev) are published, with every applicable criterion rated Supports.",
    client: "Arxia (own product)",
    country: "Romania",
    year: "2025",
    category: "web-development",
    categoryLabel: "Web Development",
  },
];

export const featuredProjects = portfolioProjects.filter((p) => p.featured);

// ─────────────────────────────────────────────────────────────────────────────
// Localization — overlay translated text. English is the structural source;
// es/fr overlays carry title / description / categoryLabel / client / country
// keyed by stable project slug. Missing entries fall back to English.
// ─────────────────────────────────────────────────────────────────────────────
import { portfolioEs, type PortfolioOverlay } from "./i18n/portfolio.es";
import { portfolioFr } from "./i18n/portfolio.fr";
import { CASE_STUDY_SLUGS, hasCaseStudy } from "./case-study-links";

const PORTFOLIO_OVERLAYS: Record<string, Record<string, PortfolioOverlay>> = {
  es: portfolioEs,
  fr: portfolioFr,
};

function localizeProject(p: PortfolioProject, locale: string): PortfolioProject {
  if (locale === "en") return p;
  const ov = PORTFOLIO_OVERLAYS[locale]?.[p.slug];
  if (!ov) return p;
  return {
    ...p,
    title: ov.title ?? p.title,
    description: ov.description ?? p.description,
    categoryLabel: ov.categoryLabel ?? p.categoryLabel,
    client: ov.client ?? p.client,
    country: ov.country ?? p.country,
  };
}

export function getProjects(locale: string = "en"): PortfolioProject[] {
  return locale === "en"
    ? portfolioProjects
    : portfolioProjects.map((p) => localizeProject(p, locale));
}

/**
 * Featured projects, case studies first: a project with a full case study page
 * is the strongest proof we have, so it leads every featured row.
 */
export function getFeaturedProjects(locale: string = "en"): PortfolioProject[] {
  const featured = getProjects(locale).filter((p) => p.featured);
  // Case studies lead in their own order (CASE_STUDY_SLUGS), so the homepage
  // lead is chosen there, not by where a project sits in this list.
  const caseOrder = (slug: string) => CASE_STUDY_SLUGS.indexOf(slug);
  return [
    ...featured
      .filter((p) => hasCaseStudy(p.slug))
      .sort((a, b) => caseOrder(a.slug) - caseOrder(b.slug)),
    ...featured.filter((p) => !hasCaseStudy(p.slug)),
  ];
}

export function getProject(
  slug: string,
  locale: string = "en"
): PortfolioProject | undefined {
  const p = portfolioProjects.find((p) => p.slug === slug);
  return p ? localizeProject(p, locale) : undefined;
}

export function projectsByDomain(
  d: PortfolioCapability,
  locale: string = "en"
): PortfolioProject[] {
  return getProjects(locale).filter((p) => p.domain === d);
}
