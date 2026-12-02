// French content for src/data/case-studies.ts. Keyed by project slug; each
// entry is a complete CaseStudyContent. Missing slugs fall back to English.
import type { CaseStudyContent } from "../case-studies";

export const caseStudiesFr: Record<string, CaseStudyContent> = {
  "romania-ukrainian-interop": {
    title: "Services interopérables pour les réfugiés",
    eyebrow: "Services numériques inclusifs et interopérables",
    practices: ["Intégration de services", "e-Services aux citoyens"],
    lede:
      "Comment la Roumanie a réuni la protection sociale, l’éducation et l’emploi des réfugiés ukrainiens sur une plateforme multilingue unique : un programme financé par la Banque mondiale, et un modèle depuis cité par l’UE.",
    summary:
      "Protection sociale, éducation et emploi des réfugiés ukrainiens, réunis sur une seule plateforme multilingue. Un compte, réutilisé d’une institution à l’autre.",
    metaDescription:
      "La Roumanie a réuni protection sociale, éducation et emploi des réfugiés ukrainiens sur une plateforme multilingue et interopérable, financée par la Banque mondiale.",
    metrics: [
      { value: "3", label: "Domaines de service, un seul parcours" },
      { value: "1", label: "Compte, réutilisé entre institutions" },
      { value: "3", label: "Langues · UA RO EN, traduction par IA" },
      { value: "UE", label: "Citée comme référence de réponse aux crises" },
    ],
    problem: {
      heading: "Le problème",
      paragraphs: [
        "Des centaines de milliers de personnes arrivant d’Ukraine se sont heurtées à un paysage de services conçu pour d’autres. Les prestations en espèces, la scolarisation et le placement professionnel relevaient d’institutions différentes, chacune avec ses propres procédures, formulaires et système informatique. Aucun n’étant conçu pour un usage multilingue ni pour une gestion de dossiers partagée.",
        "Les formulaires n’existaient qu’en roumain et les institutions improvisaient avec des traducteurs bénévoles. Des politiques généreuses existaient, mais les personnes pour qui elles avaient été écrites ne pouvaient pas y accéder.",
      ],
    },
    solution: {
      heading: "Notre réponse",
      intro:
        "Nous avons commencé par les processus, pas par le logiciel. Les parcours des trois domaines ont été cartographiés avec le personnel de terrain et reconstruits autour d’une règle : l’identité et les données de base sont saisies une seule fois, puis réutilisées en toute sécurité par chaque institution.",
      figCaption: "Le flux du service",
      figFrom: "Accueil fragmenté",
      figTo: "Un guichet unique inclusif",
      steps: [
        { title: "Cartographier", text: "Les trois domaines parcourus de bout en bout avec les institutions qui les gèrent." },
        { title: "Repenser", text: "Le parcours reconstruit du point de vue du réfugié, sans doublons ni étapes inutiles." },
        { title: "Saisie unique", text: "Identité et données de base saisies une seule fois, puis réutilisées en toute sécurité." },
        { title: "Un guichet unique", text: "Prestations, places scolaires et emplois accessibles depuis un seul compte, sur tout appareil." },
        { title: "Dossier clos", text: "Orienté vers la bonne institution, suivi jusqu’à la prestation." },
      ],
      beneathLabel: "Présent à chaque étape",
      layers: [
        {
          title: "Couche de traduction par IA",
          text: "Formulaires, notifications et messages rendus en UA, RO ou EN, sans interprète intermédiaire.",
          icon: "translation",
        },
        {
          title: "Dossier partagé entre institutions",
          text: "Un seul dossier d’une institution à l’autre. Les ONG et le personnel de terrain peuvent agir au nom de la personne.",
          icon: "case-rails",
        },
      ],
    },
    results: {
      heading: "Le résultat",
      outcomes: [
        { title: "Un point d’entrée, en service", text: "Trois domaines de service accessibles depuis un seul compte multilingue." },
        { title: "La traduction comme infrastructure", text: "La langue prise en charge par la plateforme, pas par des interprètes improvisés." },
        { title: "Reconnu au niveau européen", text: "Une réponse inclusive qui a renforcé les systèmes nationaux au lieu de les contourner." },
      ],
    },
    impact: {
      heading: "L’impact : une solution durable à une crise qui perdure",
      items: [
        { title: "Moins de charge administrative", figure: "burden" },
        { title: "Accès plus rapide aux droits", figure: "speed" },
        { title: "Des institutions qui agissent comme une seule", figure: "institutions" },
      ],
    },
    apply: {
      heading: "Où le modèle s’applique aussi",
      body:
        "La crise a révélé la fragmentation. Elle ne l’a pas créée. Tout événement de vie qui traverse plusieurs institutions se heurte au même mur. Le modèle du guichet unique tient, et seuls les services derrière lui changent.",
      figCaption: "Le modèle du guichet unique",
      pattern: {
        users: "Citoyen · Réfugié · Travailleur social d’ONG",
        core: "Un compte + couche de traduction par IA",
        services: ["Prestations", "Écoles", "Emploi"],
      },
      uses: [
        { title: "Déplacements et migrations", text: "Une capacité permanente, prête avant la prochaine vague d’arrivées.", icon: "migration" },
        { title: "Protection sociale au sens large", text: "Un dossier par ménage, pas par institution.", icon: "social-protection" },
        { title: "Services publics multilingues", text: "Langues minoritaires et de la diaspora prises en charge par défaut.", icon: "multilingual" },
      ],
    },
    cta: {
      heading: "Parlons-en.",
      body:
        "Pour tout service qui traverse les frontières administratives et linguistiques, Arxia l’a construit de bout en bout : refonte des processus, plateforme et déploiement en situation de crise.",
    },
    videoTitle: "Services interopérables pour les réfugiés : le cas en 80 secondes",
    videoDescription:
      "Un court film sur la façon dont la Roumanie a reconstruit les parcours des réfugiés en protection sociale, éducation et emploi autour d’un seul compte et d’une couche de traduction par IA.",
  },
  "icglr-regional-data-sharing": {
    title: "Un standard de données pour la région des Grands Lacs",
    eyebrow: "Interopérabilité régionale des données",
    practices: ["Standards de données", "Interopérabilité"],
    lede:
      "Comment les douze États membres de la CIRGL en sont venus à partager une architecture de données auditable pour les minerais, du site minier à l’exportation : un programme financé par l’Union européenne et contracté par l’intermédiaire d’IMPACT, dans lequel Arxia a dirigé le travail technique.",
    summary:
      "Douze pays, un même langage de données pour les minerais. Un standard commun qui permet de suivre une cargaison de la mine au certificat, adopté par tous les États membres de la CIRGL.",
    metaDescription:
      "Comment les 12 États de la CIRGL ont adopté un standard de données auditable pour les minerais, de la mine à l’export, avec Arxia en chef de file technique.",
    metrics: [
      { value: "12", label: "États membres, un standard" },
      { value: "1", label: "Modèle de données, de la mine à l’exportation" },
      { value: "2", label: "Ans comme chef de file technique" },
      { value: "EN · FR", label: "Standard et formation bilingues" },
    ],
    problem: {
      heading: "Le problème",
      paragraphs: [
        "Chacun des douze États membres de la CIRGL enregistrait les données sur les minerais à sa manière, avec des définitions différentes d’un site minier, d’une licence et d’une cargaison. La chaîne de traçabilité ne pouvait pas être reconstituée au passage d’une frontière, et les certificats d’exportation reposaient sur des chiffres qu’aucun tiers ne pouvait vérifier.",
        "Les rapports régionaux revenaient à concilier des tableurs qui n’avaient jamais été conçus pour s’accorder. Sans modèle commun, aucun effort national ne produisait une traçabilité que la région puisse garantir.",
      ],
    },
    solution: {
      heading: "Comment nous l’avons résolu",
      intro:
        "Nous sommes partis du standard de données, pas du logiciel. Chaque entité du cycle de vie minier a été formellement spécifiée, avec ses attributs, ses types, ses règles de validation et son comportement au fil du cycle, puis intégrée à une plateforme qui suit le standard au lieu de le coder en dur.",
      figCaption: "Du standard au déploiement",
      figFrom: "Douze définitions",
      figTo: "Un standard",
      steps: [
        { title: "Gouverner", text: "Une politique de partage des données pour la base régionale, avec les rôles du Secrétariat et de chaque autorité nationale." },
        { title: "Modéliser", text: "Un modèle sémantique pour toute la chaîne de traçabilité : sites miniers, licences, lots, acteurs et exportation." },
        { title: "Publier", text: "Des schémas lisibles par machine, une spécification OpenAPI et un contexte JSON-LD, en anglais et en français." },
        { title: "Connecter", text: "Une couche d’interopérabilité reliant les bases nationales à une plateforme régionale de rapportage par API." },
        { title: "Adopter", text: "Validé avec les États membres, adopté à Brazzaville en avril 2026, avec un manuel de localisation pour chaque pays." },
      ],
      beneathLabel: "Présent à chaque étape",
      layers: [
        {
          title: "Conception pilotée par le standard",
          text: "L’application lit son modèle de données dans les schémas publiés et évolue avec le standard, sans reprogrammation manuelle.",
          icon: "standard",
        },
        {
          title: "Registres auditables",
          text: "Enregistrements immuables et versionnés, journaux d’audit en ajout seul et historique des modifications infalsifiable.",
          icon: "audit",
        },
      ],
    },
    results: {
      heading: "Le résultat",
      outcomes: [
        { title: "Un standard, adopté", text: "La référence commune de la région pour les données sur les minerais, adoptée par les douze États membres." },
        { title: "Une solution prête à déployer", text: "Une base de données nationale de référence avec collecte mobile hors connexion, déployable pays par pays." },
        { title: "Des trajectoires de migration documentées", text: "Burundi et Zambie évalués, avec des étapes ordonnées pour quitter leurs systèmes existants." },
      ],
    },
    impact: {
      heading: "L’impact : des minerais traçables dans toute une région",
      items: [
        { title: "Une transformation numérique accélérée", figure: "speed" },
        { title: "La traçabilité des minerais, de la mine à l’exportation", figure: "traceability" },
        { title: "De meilleurs outils contre l’exploitation minière illégale", figure: "verification" },
      ],
    },
    apply: {
      heading: "Où d’autre l’architecture s’applique",
      body:
        "Les données nationales fragmentées ne sont pas qu’un problème minier. Le rapportage climatique, la traçabilité agricole, le commerce et la santé publique se heurtent au même mur, et la même couche neutre y répond. Le standard change. L’architecture, non.",
      figCaption: "La couche neutre",
      pattern: {
        users: "Organisme régional · Régulateurs · Financeurs",
        core: "Standard commun + validation de conformité",
        services: ["Pays", "Pays", "Acteur privé"],
      },
      uses: [
        { title: "Climat et environnement", text: "Des données MRV qui résistent à la vérification.", icon: "climate" },
        { title: "Agriculture et systèmes alimentaires", text: "Une origine traçable d’une frontière à l’autre.", icon: "agriculture" },
        { title: "Commerce et douanes", text: "Un seul enregistrement, accepté à chaque frontière.", icon: "trade" },
        { title: "Santé publique et statistiques", text: "Des indicateurs comparables, déclarés une seule fois.", icon: "health" },
      ],
    },
    cta: {
      heading: "Parlons-en.",
      body:
        "Pour toute région qui construit une infrastructure de données partagée, Arxia l’a réalisée de bout en bout : le standard, la plateforme et le déploiement dans chaque pays.",
    },
    videoTitle: "One Chain : le cas de la CIRGL en 90 secondes",
    videoDescription:
      "Un court film sur la façon dont douze pays des Grands Lacs ont remplacé douze manières d’enregistrer les minerais par un seul standard de données partagé et vérifiable.",
  },
};
