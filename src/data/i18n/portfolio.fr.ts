// French text overlay for src/data/portfolio.ts. Same shape as the ES file.
// Carries title + localized categoryLabel + description + client + country
// for all 66 projects.
import type { PortfolioOverlay } from "./portfolio.es";

const C = {
  digitalGovernment: "Gouvernement numérique",
  interoperability: "Interopérabilité et Standardisation",
  publicProcurement: "Commande publique",
  webDevelopment: "Développement web",
  ai: "Intelligence Artificielle",
  einvoicing: "Facturation Électronique",
  dataGovernance: "Gouvernance des Données",
  business: "Stratégie et Conseil en Affaires",
};

export const portfolioFr: Record<string, PortfolioOverlay> = {
  "senegal-goin-digital": {
    title: "Transformation numérique du Sénégal – Goin' Digital",
    description:
      "Conseil pour la transformation numérique du Gouvernement du Sénégal, facilitant l'adoption du cadre GovStack en cohérence avec la stratégie nationale New Deal Technologique.",
    categoryLabel: C.digitalGovernment,
    client: "GIZ (consortium dirigé par GOPA)",
    country: "Sénégal",
  },
  "ethiopia-input-output": {
    title: "Plateforme numérique des coefficients Input-Output – Éthiopie",
    description:
      "Conseil et mise en œuvre du mécanisme de coefficients Input-Output sous forme de plateforme numérique, à l'aide du Workflow Building Block du cadre GovStack.",
    categoryLabel: C.digitalGovernment,
    client: "GIZ / Ministère de l'Industrie d'Éthiopie",
    country: "Éthiopie",
  },
  "govstack-adoption-africa": {
    title: "Formation à l'adoption de GovStack – Multi-pays (Afrique)",
    description:
      "Formation à l'adoption de GovStack destinée aux gouvernements de cinq pays africains.",
    categoryLabel: C.digitalGovernment,
    client: "GIZ / UIT",
    country: "Somalie, Djibouti, Kenya, Sénégal, Éthiopie",
  },
  "senegal-bpmn-senum": {
    title: "Modélisation de processus BPMN et coaching – SENUM Sénégal",
    description:
      "Modélisation des processus métier, refonte des services publics et coaching à la mise en œuvre, axés sur le BPMN 2.0 et une implémentation pilote avec Camunda 7 BPM.",
    categoryLabel: C.digitalGovernment,
    client: "GIZ / Société Sénégal Numérique S.A. (SENUM)",
    country: "Sénégal",
  },
  "rwanda-web-accessibility": {
    title: "Standardisation de l'accessibilité web – Rwanda",
    description:
      "Standardisation de l'accessibilité web à grande échelle avec 5 experts certifiés WCAG chargés d'auditer et de corriger l'accessibilité sur l'ensemble des sites web du gouvernement.",
    categoryLabel: C.digitalGovernment,
    client: "GIZ / Gouvernement du Rwanda",
    country: "Rwanda",
  },
  "rwanda-workflow-platform": {
    title: "Sélection d'une plateforme de workflow – Gouvernement du Rwanda",
    description:
      "Identification, analyse comparative et sélection d'une plateforme de workflow pour la numérisation des processus G2G.",
    categoryLabel: C.digitalGovernment,
    client: "GIZ / RISA",
    country: "Rwanda",
  },
  "romania-egov-strategy": {
    title: "Stratégie d'e-gouvernement de la Roumanie (EGOV)",
    description:
      "Conseil pour la stratégie d'e-gouvernement de la Roumanie, comprenant la révision des politiques, la refonte des processus pour 36 « événements de vie » et le renforcement des capacités de 16 institutions publiques centrales.",
    categoryLabel: C.digitalGovernment,
    client: "Secrétariat général du Gouvernement de Roumanie (consortium dirigé par Ernst & Young)",
    country: "Roumanie",
  },
  "cambodia-dpi": {
    title: "Architecture de plateforme numérique de protection sociale – Cambodge",
    description:
      "Conseil pour l'architecture de la plateforme numérique de protection sociale du Cambodge et mise en œuvre du Pub/Sub avec intégration de X-Road, selon l'approche d'architecture de GovStack.",
    categoryLabel: C.interoperability,
    client: "GIZ / Institut tropical et de santé publique suisse (Swiss TPH)",
    country: "Cambodge",
  },
  "icglr-regional-data-sharing": {
    title: "Architecture de plateforme régionale d'échange de données – CIRGL",
    description:
      "Élaboration de l'architecture technique et du cahier des charges de la plateforme régionale d'échange de données destinée aux 12 États membres de la CIRGL.",
    categoryLabel: C.interoperability,
    client: "Union européenne (via IMPACT) / GIZ / CIRGL",
    country: "Régional (CIRGL, 12 États membres)",
  },
  "rwanda-mining-standard": {
    title: "Standard d'échange de données pour les mines et minerais – Rwanda",
    description:
      "Élaboration du standard d'échange de données sur les mines et les minerais du Rwanda, du modèle technique d'interopérabilité pour les systèmes du RMB (GIMCS, DMTS) et de l'audit des systèmes existants.",
    categoryLabel: C.interoperability,
    client: "GIZ / Rwanda Mining Board (RMB)",
    country: "Rwanda",
  },
  "rwanda-risa-icglr": {
    title: "Architecture logicielle pour RISA et CIRGL – Rwanda",
    description:
      "Accélération de l'adoption de GovStack au Rwanda, en mettant l'accent sur le Workflow Building Block et le Consent Building Block.",
    categoryLabel: C.interoperability,
    client: "GIZ / RISA / CIRGL",
    country: "Rwanda",
  },
  "romania-ukrainian-interop": {
    title: "Services interopérables pour les réfugiés",
    description:
      "Cadre national d'interopérabilité interinstitutionnelle et numérisation de la prestation de services pour les réfugiés ukrainiens en Roumanie.",
    categoryLabel: C.interoperability,
    client: "Banque mondiale / Chancellerie du Premier ministre de Roumanie",
    country: "Roumanie",
  },
  "rwanda-integration-coaching": {
    title: "Coaching en architecture d'intégration logicielle et TYPO3 – RISA Rwanda",
    description:
      "Coaching du personnel technique de RISA en architecture d'intégration logicielle et en développement TYPO3 pour les sites web du gouvernement. 10 spécialistes de RISA formés. Réalisé avec Evolve Ltd.",
    categoryLabel: C.interoperability,
    client: "GIZ / RISA",
    country: "Rwanda",
  },
  "icglr-data-sharing-policy": {
    title: "Politique et standard technique d'échange de données – CIRGL",
    description:
      "Élaboration de la politique d'échange de données, du standard technique, du modèle sémantique de données et de sa transposition technique pour la CIRGL et ses 12 pays membres.",
    categoryLabel: C.dataGovernance,
    client: "Union européenne / IMPACT / CIRGL",
    country: "Régional (CIRGL, 12 pays membres)",
  },
  "rwanda-consent-governance": {
    title: "Gouvernance du consentement et protection des données personnelles – Rwanda",
    description:
      "Développement d'un prototype de gouvernance du consentement et d'accords de protection des données personnelles fondé sur le Consent Building Block de GovStack.",
    categoryLabel: C.dataGovernance,
    client: "GIZ / RISA",
    country: "Rwanda",
  },
  "uganda-ppda": {
    title: "Stratégie de transformation numérique de la PPDA – Ouganda",
    description:
      "Accompagnement de l'Autorité de la commande et de la cession publiques (PPDA) de l'Ouganda dans la planification de la mise en œuvre de sa stratégie de transformation numérique.",
    categoryLabel: C.publicProcurement,
    client: "GIZ / PPDA",
    country: "Ouganda",
  },
  "romania-public-procurement": {
    title: "Système numérique de commande publique – Roumanie",
    description:
      "Refonte des processus et mise en œuvre d'un système numérique de commande publique pour la planification, l'exécution et l'audit.",
    categoryLabel: C.publicProcurement,
    client: "Union européenne / Cluj IT Cluster",
    country: "Roumanie",
  },
  "romania-eprocurement-platform": {
    title: "Plateforme web d'e-procurement – Roumanie",
    description:
      "Plateforme web pour les institutions publiques offrant des workflows couvrant l'ensemble du cycle de vie de la commande. Mise en œuvre par plus de 100 institutions publiques.",
    categoryLabel: C.publicProcurement,
    client: "Arxia (produit propre)",
    country: "Roumanie",
  },
  "icglr-websites": {
    title: "Réimplémentation et formation des sites web de la CIRGL",
    description:
      "Réimplémentation des sites web de la CIRGL et formation des gestionnaires de contenu.",
    categoryLabel: C.webDevelopment,
    client: "CIRGL",
    country: "Régional (CIRGL)",
  },
  "somalia-websites": {
    title: "Sites web du Gouvernement de Somalie – Formation et développement",
    description:
      "Formation et appui au développement pour les sites web du Gouvernement de Somalie. Arxia sous-traitée par TYPO3 GmbH.",
    categoryLabel: C.webDevelopment,
    client: "UIT / TYPO3 GmbH",
    country: "Somalie",
  },
  "risa-cms-govstack": {
    title: "Building Block CMS de GovStack – Sites RISA Rwanda",
    description:
      "Conseil, formation, appui à la mise en œuvre et lignes directrices pour les sites web de RISA Rwanda selon l'approche du CMS Building Block de GovStack. Comprend la mise à niveau du CMS TYPO3 ainsi que de nouvelles lignes directrices UX/UI et d'accessibilité web.",
    categoryLabel: C.webDevelopment,
    client: "GIZ / Rwanda Information Society Authority (RISA)",
    country: "Rwanda",
  },
  "rwanda-government-portals": {
    title: "Portails web gouvernementaux et infrastructure numérique – Rwanda",
    description:
      "Conception et déploiement de l'architecture multitenant de la plateforme web partagée du gouvernement, qui héberge plus de 250 sites web gouvernementaux et plus de 5 000 pages. Comprend la modernisation de TYPO3, le building block CMS de GovStack, la remédiation de l'accessibilité et la formation du personnel technique de RISA.",
    categoryLabel: C.webDevelopment,
    client: "GIZ / RISA",
    country: "Rwanda",
  },
  "nanotec-portal": {
    title: "Support du portail et de l'intranet Nanotec",
    description:
      "Évolution continue d'un portail d'entreprise TYPO3 qui est à la fois boutique en ligne B2B, catalogue produits, configurateur sur commande et PIM pour environ 440 000 produits.",
    categoryLabel: C.webDevelopment,
    client: "Nanotec Electronic GmbH & Co. KG",
    country: "Allemagne / UE",
  },
  "philips-speech-portal": {
    title: "Support du portail et de l'intranet Philips Speech",
    description:
      "Évolution et maintenance continues de la plateforme Philips Dictation : plus de 60 sites pays en 5 langues servis depuis une seule instance TYPO3 et un seul système de design, avec portail partenaires et intranets.",
    categoryLabel: C.webDevelopment,
    client: "Speech Processing Solutions (Philips)",
    country: "Autriche",
  },
  "stockli-websites": {
    title: "Sites web Müllex et Stöckli – Suisse",
    description:
      "Sites web de présentation et catalogues électroniques pour le Groupe Stöckli.",
    categoryLabel: C.webDevelopment,
    client: "Stöckli Group",
    country: "Suisse",
  },
  "audi-planner": {
    title: "Planificateur interactif du showroom et de l'atelier AUDI",
    description:
      "Plateforme web pour la planification interactive en 2D et 3D des showrooms et des espaces d'atelier, fondée sur la technologie PlanningWiz (une spinoff d'Arxia).",
    categoryLabel: C.webDevelopment,
    client: "AUDI",
    country: "Allemagne",
  },
  "mbaza-chatbot": {
    title: "Mbaza Chatbot – Assistant virtuel IA/TAL – Rwanda",
    description:
      "Mise en œuvre d'un assistant virtuel multicanal fondé sur l'IA et le TAL pour la communication du gouvernement avec les citoyens, y compris les personnes non alphabétisées. Canaux : web, application mobile, USSD et appel vocal en langue locale.",
    categoryLabel: C.ai,
    client: "GIZ / Rwanda Biomedical Center",
    country: "Rwanda",
  },
  "digital-maturity-tool": {
    title: "Outil d'évaluation de la maturité numérique",
    description:
      "Mise en œuvre d'un outil fondé sur l'IA pour l'évaluation de la maturité numérique et l'élaboration de stratégies au sein des institutions de l'administration publique, déployé en Norvège et en Roumanie auprès des mairies.",
    categoryLabel: C.ai,
    client: "Institutions gouvernementales",
    country: "Roumanie / Norvège",
  },
  "bpo-chile-automation": {
    title: "Automatisation du back office BPO",
    description:
      "Nous avons développé un agent d'IA qui a automatisé 90 % des processus des BPO de télécommunications au Chili, réduisant de 90 % leurs processus de back office de vérification et d'évaluation des clients.",
    categoryLabel: C.ai,
    client: "15 entreprises de BPO",
    country: "Chili",
  },
  "ozmo-ai-acceleration": {
    title: "Programme d'Accélération IA + Atelier IA pour entreprise logicielle",
    description:
      "Réalisation d'un programme d'Accélération IA de 3 mois pour une entreprise logicielle, transformant ses départements Marketing, Administration et Ventes.",
    categoryLabel: C.ai,
    client: "OZMO GLOBAL SERVICES",
    country: "Chili / Colombie",
  },
  "fawe-uganda-ai-acceleration": {
    title: "Programme d'Accélération IA – FAWE Ouganda",
    description:
      "Atelier AI Ignite et Programme d'Accélération IA mettant une IA agentique pratique et responsable entre les mains d'une organisation à but non lucratif qui fait progresser l'éducation des filles.",
    categoryLabel: C.ai,
    client: "FAWE Ouganda (Forum des éducatrices africaines)",
    country: "Ouganda",
  },
  "sigse-ai-acceleration": {
    title: "Programme d'Accélération IA + Atelier IA pour cabinet de conseil",
    description:
      "Réalisation d'un programme d'Accélération IA de 3 mois ayant transformé ses départements marketing, gestion des appels d'offres et opérations.",
    categoryLabel: C.ai,
    client: "SIGSE",
    country: "Angola",
  },
  "bancom-ai-workshop": {
    title: "Atelier IA et feuille de route pour dirigeants et conseil d'administration",
    description:
      "Programme d'atelier IA IGNITE pour les dirigeants et les responsables de département, ainsi qu'une session distincte pour les membres du conseil d'administration.",
    categoryLabel: C.ai,
    client: "Bancom",
    country: "Pérou",
  },
  "itstudio-ai-acceleration": {
    title: "Programme d'Accélération IA + Atelier",
    description:
      "Accélération des départements marketing, gestion des appels d'offres et opérations dans le cadre d'un programme de 90 jours.",
    categoryLabel: C.ai,
    client: "ITStudio",
    country: "Pérou",
  },
  "altlegal-ai-agent": {
    title: "Agent d'IA pour le conseil et la mise en œuvre du support juridique",
    description:
      "Conseil et appui à la mise en œuvre d'une solution destinée à évaluer les appels d'offres dans le cadre de la réglementation chilienne, à l'aide de l'IA générative pour l'évaluation.",
    categoryLabel: C.ai,
    client: "Altlegal",
    country: "Chili",
  },
  "lima-ai-workshop": {
    title: "Atelier IA et feuille de route",
    description:
      "Atelier IA pour l'identification d'opportunités et l'élaboration de feuilles de route en vue d'implémentations potentielles de solutions d'IA dans plus de 10 départements de l'université.",
    categoryLabel: C.ai,
    client: "Universidad de Lima",
    country: "Pérou",
  },
  "chiletec-ai-training": {
    title: "Formation pour entreprises TI : Construction d'agents d'IA pour le quotidien",
    description:
      "Programme de formation court pour le développement d'agents d'IA destinés au travail quotidien.",
    categoryLabel: C.ai,
    client: "Chiletec",
    country: "Chili",
  },
  "falabella-ai": {
    title: "Atelier et conseil pour la mise en œuvre d'une solution d'IA",
    description:
      "Conseil et atelier de formation pour la mise en œuvre de solutions d'IA destinées à la plus grande chaîne de distribution, dans son siège social au Pérou.",
    categoryLabel: C.ai,
    client: "Falabella",
    country: "Pérou",
  },
  "grant-prep-automation": {
    title: "Automatisation de la préparation de subventions pour cabinet de conseil",
    description:
      "Mise en œuvre d'un workflow fondé sur l'IA pour l'élaboration de propositions de subventions et d'un outil de reporting financier pour les projets financés par subvention.",
    categoryLabel: C.ai,
    client: "Cabinet de conseil national",
    country: "Roumanie",
  },
  "car-einvoicing": {
    title: "Facturation électronique et déclaration des transactions – République centrafricaine",
    description:
      "Conseil et mise en œuvre de la facturation électronique et de la déclaration des transactions commerciales.",
    categoryLabel: C.einvoicing,
    client: "En sous-traitance",
    country: "République centrafricaine",
  },
  "zambia-mining-data": {
    title: "Évaluation de la maturité numérique – Mines et Minerais – Zambie",
    description:
      "Évaluation de la maturité numérique et de la gestion des données dans les domaines des mines et des minerais, en préparation de la mise en œuvre de la Base de données nationale des minerais.",
    categoryLabel: C.dataGovernance,
    client: "GIZ",
    country: "Zambie",
  },
  "burundi-mining-data": {
    title: "Évaluation de la maturité numérique – Mines et Minerais – Burundi",
    description:
      "Évaluation de la maturité numérique et de la gestion des données sur les mines et les minerais au Burundi pour la Base de données régionale des minerais de la CIRGL.",
    categoryLabel: C.dataGovernance,
    client: "GIZ",
    country: "Burundi",
  },
  "uganda-it-bpo-strategy": {
    title: "Proposition de valeur d'exportation TI et BPO – Ouganda",
    description:
      "Accompagnement pour la refonte de la proposition de valeur à l'export des secteurs TI et BPO de l'Ouganda et évaluation de leur niveau de maturité à l'export. Financé par UKTP.",
    categoryLabel: C.business,
    client: "ONU / Centre du commerce international (ITC)",
    country: "Ouganda",
  },
  "senegal-health-interoperability": {
    title: "Cadres d'interopérabilité national et du secteur de la santé – Sénégal",
    description:
      "Définition du cadre national d'interopérabilité du Sénégal, avec les principes, les règles et l'architecture de référence que suivra chaque institution publique, et d'un cadre sectoriel qui les adapte aux données et services de santé.",
    categoryLabel: C.interoperability,
    client: "GIZ (consortium dirigé par GOPA)",
    country: "Sénégal",
  },
  "rwanda-dpi-guidelines": {
    title: "Lignes directrices nationales sur les DPI – Rwanda",
    description:
      "Rédaction des lignes directrices nationales sur les DPI du Rwanda (principes, normes et garde-fous), du cadre de classification des DPI, de la carte des dépendances entre building blocks avec priorités de séquencement, et des lignes directrices d'interopérabilité avec spécifications d'API en OpenAPI 3.0.",
    categoryLabel: C.digitalGovernment,
    client: "Fondation Gates / Genesis Analytics",
    country: "Rwanda",
  },
  "cambodia-social-protection-assessment": {
    title: "Évaluation de la transformation numérique du secteur de la protection sociale – Cambodge",
    description:
      "Évaluation de la transformation numérique du secteur de la protection sociale du Cambodge.",
    categoryLabel: C.digitalGovernment,
    client: "GIZ / GFA Consulting Group",
    country: "Cambodge",
  },
  "govstack-situational-assessment": {
    title: "Évaluation de situation sur 5 ans de GovStack",
    description:
      "Évaluation de situation sur cinq ans de l'initiative GovStack.",
    categoryLabel: C.digitalGovernment,
    client: "GIZ / GovStack",
    country: "Multipays",
  },
  "botswana-bidpa-strategy": {
    title: "Stratégie de transformation numérique – BIDPA, Botswana",
    description:
      "Élaboration d'une stratégie de transformation numérique pour le Botswana Institute for Development Policy Analysis (BIDPA).",
    categoryLabel: C.digitalGovernment,
    client: "TECMO / BIDPA",
    country: "Botswana",
  },
  "uganda-eservices-study": {
    title: "Étude des e-services et plan de financement – Ouganda",
    description:
      "Étude des e-services publics de l'Ouganda et préparation d'un plan de financement pour leur développement.",
    categoryLabel: C.digitalGovernment,
    client: "Union européenne / DT Global",
    country: "Ouganda",
  },
  "cote-divoire-ai-sandboxes": {
    title: "Bacs à sable réglementaires pour l'adoption sectorielle de l'IA – Côte d'Ivoire",
    description:
      "Conception de bacs à sable réglementaires pour accompagner l'adoption de l'IA dans plusieurs secteurs en Côte d'Ivoire.",
    categoryLabel: C.ai,
    client: "Banque mondiale / Salience Consulting",
    country: "Côte d'Ivoire",
  },
  "burundi-websites-diploma-registry": {
    title: "Sites web gouvernementaux et universitaires et registre national des diplômes – Burundi",
    description:
      "Sites web gouvernementaux et universitaires sur TYPO3, et registre national des diplômes pour le Burundi.",
    categoryLabel: C.webDevelopment,
    client: "Union européenne",
    country: "Burundi",
  },
  "eu-einvoicing-standards": {
    title: "Normes européennes de facturation et de marchés publics électroniques (CEN · ASRO)",
    description:
      "Une décennie de contribution directe aux normes européennes de marchés publics électroniques et de facturation électronique, via le CEN et l'ASRO. Membre du groupe consultatif technique eInvoicing de la Commission européenne (programme pour une Europe numérique, 2022–2025), responsable du groupe de travail eInvoicing du Comité national pour la transformation numérique de la Roumanie (2020) et rapporteur pour la Roumanie sur l'adoption de la norme de facturation électronique auprès de la DG GROW (2019–2020).",
    categoryLabel: C.einvoicing,
    client: "Commission européenne / CEN / ASRO",
    country: "Union européenne",
  },
  "caja-cusco-ai-workshop": {
    title: "Atelier AI Accelerator – Caja Cusco",
    description:
      "Atelier AI Accelerator pour Caja Cusco, caisse municipale d'épargne et de crédit.",
    categoryLabel: C.ai,
    client: "Caja Cusco (CMAC Cusco)",
    country: "Pérou",
  },
  "caja-cusco-ai-starter": {
    title: "AI Accelerator STARTER – Caja Cusco",
    description:
      "Programme AI Accelerator STARTER dans trois départements de Caja Cusco.",
    categoryLabel: C.ai,
    client: "Caja Cusco (CMAC Cusco)",
    country: "Pérou",
  },
  "caja-cusco-ai-governance": {
    title: "Conseil en gouvernance de l'IA – Caja Cusco",
    description:
      "Conseil en gouvernance de l'IA pour Caja Cusco.",
    categoryLabel: C.ai,
    client: "Caja Cusco (CMAC Cusco)",
    country: "Pérou",
  },
  "grupo-scp-ai-governance": {
    title: "Gouvernance et diagnostic IA – Grupo SCP",
    description:
      "Mission de gouvernance et de diagnostic IA pour Grupo SCP.",
    categoryLabel: C.ai,
    client: "Grupo SCP",
    country: "Pérou",
  },
  "coinrefri-ai-workshop": {
    title: "Atelier AI Accelerator – Coinrefri",
    description:
      "Atelier AI Accelerator pour Coinrefri.",
    categoryLabel: C.ai,
    client: "Coinrefri",
    country: "Pérou",
  },
  "coinrefri-ai-ignite": {
    title: "AI IGNITE – Coinrefri Air",
    description:
      "Programme AI IGNITE pour Coinrefri Air.",
    categoryLabel: C.ai,
    client: "Coinrefri",
    country: "Pérou",
  },
  "talento-digital-ai-training": {
    title: "L'IA dans les plans de formation SENCE – Talento Digital",
    description:
      "Volet IA des plans de formation SENCE de Talento Digital para Chile, réalisé avec Dyatec.",
    categoryLabel: C.ai,
    client: "Fundación Chile / Dyatec",
    country: "Chili",
  },
  "el-salvador-eu-market-access": {
    title: "Accès au marché de l'UE et mise en relation pour entreprises IT – Salvador",
    description:
      "Accompagnement à l'accès au marché de l'UE et mise en relation pour dix entreprises IT salvadoriennes, dans le cadre du projet Ilamatepec financé par l'UE et mis en œuvre par l'ITC.",
    categoryLabel: C.business,
    client: "Union européenne / Centre du commerce international (ITC)",
    country: "Salvador",
  },
  "parkinson-schweiz-platform": {
    title: "Parkinson Suisse – Plateforme trilingue d'une organisation de patients",
    description:
      "Développement et maintenance de l'ensemble de la plateforme web de Parkinson Suisse en allemand, français et italien : contenus de conseil, ligne Parkinfon, consultation en ligne, recherche de groupes d'entraide, petites annonces, événements, boutique, adhésions et dons.",
    categoryLabel: C.webDevelopment,
    client: "Parkinson Suisse",
    country: "Suisse",
  },
  "brinel-design-system": {
    title: "BRINEL | IQANTO – Site corporate sur un système de design UI",
    description:
      "Refonte sur un système de design UI (bibliothèque de composants, grille, typographie et couleur, éléments de contenu réutilisables), enrichi en continu depuis. Le système a porté le changement de marque complet de Net BRINEL à BRINEL | IQANTO sans seconde refonte. Bilingue roumain et anglais.",
    categoryLabel: C.webDevelopment,
    client: "BRINEL | IQANTO",
    country: "Roumanie",
  },
  "remystahl-relaunch": {
    title: "Remystahl – Refonte et catalogue produits",
    description:
      "Refonte complète sous TYPO3 sur un système de design UI réutilisable, autour d'un catalogue produits filtrable, avec téléchargements, certifications, actualités, carrières et demandes de devis en allemand, anglais, français et turc.",
    categoryLabel: C.webDevelopment,
    client: "Remystahl",
    country: "Allemagne",
  },
  "stiftung-buehl-website": {
    title: "Stiftung Bühl – Site web de la fondation",
    description:
      "Site web TYPO3 de la fondation, avec offres d'emploi, vérification des places disponibles en école et en formation, actualités et événements, dons, location d'une maison de vacances, newsletter et rapports annuels.",
    categoryLabel: C.webDevelopment,
    client: "Stiftung Bühl",
    country: "Suisse",
  },
  "rcg-education-platforms": {
    title: "Plateformes éducatives pour étudiants (TYPO3 + Moodle)",
    description:
      "Cinq plateformes TYPO3 + Moodle au service des stages, de la formation continue et de l'entrepreneuriat des étudiants du tourisme et de la restauration, avec contrats de stage en ligne, feuilles de temps et journaux, bibliothèque et cours virtuels, offres d'emploi, forum et outil de business plan Lean Canvas.",
    categoryLabel: C.webDevelopment,
    client: "RCG Consulting",
    country: "Roumanie",
  },
  "arxia-accessibility-websites": {
    title: "Sites web d'audit d'accessibilité – Conformité EN 301 549",
    description:
      "Deux sites TYPO3 pour les services d'audit d'accessibilité d'Arxia, construits et audités selon EN 301 549 V3.2.1 et WCAG 2.1 A + AA. Leurs rapports de conformité d'accessibilité complets (VPAT 2.5Rev) sont publiés, tous les critères applicables étant évalués Supports.",
    categoryLabel: C.webDevelopment,
    client: "Arxia (produit propre)",
    country: "Roumanie",
  },
};
