export type Language = "en" | "fr";

export type ProjectTypeId = "showcase" | "ecommerce" | "booking" | "saas";

export type TierId = "bronze" | "silver" | "gold";

export type BudgetValue = "unsure" | TierId;

export type ProjectId = "tbr" | "algerieposte" | "auraclinic";

export interface ProjectMeta {
  id: ProjectId;
  title: string;
  url: string;
  stack: string;
  screenshots: string[];
}

export const PROJECTS_META: Record<ProjectId, ProjectMeta> = {
  tbr: {
    id: "tbr",
    title: "TBR.ManagingSystem",
    url: "tbr.codillylab.dz/calendar",
    stack: "Next.js · Supabase · Tailwind · Slick-Pay",
    screenshots: [
      "/projects/tbr/salon-showcase.webp",
      "/projects/tbr/slot-selection.webp",
    ],
  },
  algerieposte: {
    id: "algerieposte",
    title: "Algeria Post HR System",
    url: "hr-portal.internal/attendance",
    stack: "Next.js · PostgreSQL · Role-Based Access",
    screenshots: [
      "/projects/algerieposte/attendance-records.webp",
      "/projects/algerieposte/leave-requests.webp",
      "/projects/algerieposte/attendance-summary.webp",
    ],
  },
  auraclinic: {
    id: "auraclinic",
    title: "AuraClinic Platform",
    url: "auraclinic.app/reception",
    stack: "Next.js · Tailwind · Bilingual UI",
    screenshots: [
      "/projects/auraclinic/clinical-encounters.webp",
      "/projects/auraclinic/appointments-schedule.webp",
      "/projects/auraclinic/patient-overview.webp",
    ],
  },
};

export const PROJECT_TYPE_IDS: ProjectTypeId[] = [
  "showcase",
  "ecommerce",
  "booking",
  "saas",
];

export const TIER_IDS: TierId[] = ["bronze", "silver", "gold"];

export const PROJECT_IDS: ProjectId[] = [
  "tbr",
  "algerieposte",
  "auraclinic",
];

export const TIER_TO_PROJECT_TYPE: Record<TierId, ProjectTypeId> = {
  bronze: "showcase",
  silver: "ecommerce",
  gold: "saas",
};

export interface Dictionary {
  a11y: {
    homeAria: string;
    primaryNavAria: string;
    footerNavAria: string;
    langSwitcherAria: string;
    projectTypeGroupAria: string;
    projectScreensAria: string;
    dismissTierAria: string;
    closeModalAria: string;
  };
  nav: {
    work: string;
    pricing: string;
    process: string;
    quote: string;
    cta: string;
  };
  hero: {
    line1: string;
    line2: string;
    subTitle: string;
    subCopy: string;
    kpis: [
      { value: string; label: string },
      { value: string; label: string },
      { value: string; label: string }
    ];
    nextTitle: string;
    nextSteps: [string, string, string];
    statusAvailable: string;
    whatsapp: string;
    whatsappGreeting: string;
    copyEmail: string;
    copied: string;
  };
  quote: {
    formTitle: string;
    stepCounter: (step: 1 | 2) => string;
    tierBadges: Record<TierId, string>;
    step1Prompt: string;
    projectTypes: Record<ProjectTypeId, { title: string; desc: string }>;
    btnNextStep2: string;
    btnBack: string;
    lblName: string;
    lblEmail: string;
    lblPhone: string;
    lblBudget: string;
    lblNotes: string;
    placeholders: {
      name: string;
      email: string;
      phone: string;
      notes: string;
    };
    errNameText: string;
    errEmailText: string;
    validationErrorAnnouncement: string;
    submitErrorFallback: string;
    budgetOptions: Record<BudgetValue, string>;
    btnSubmit: string;
    formFootnote: string;
    confTitle: string;
    confSub: string;
    confWa: string;
    confReset: string;
    recapLabels: {
      project: string;
      budget: string;
      contact: string;
    };
    whatsappRecapIntro: string;
  };
  work: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewDetails: string;
    modalCta: string;
    modalClose: string;
    projects: Record<
      ProjectId,
      {
        cardDesc: string;
        cardTags: string[];
        ariaLabel: string;
        category: string;
        highlight: string;
        description: string;
        modalTags: string[];
        screenLabels: string[];
      }
    >;
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    popularBadge: string;
    tiers: Record<
      TierId,
      {
        label: string;
        price: string;
        delivery: string;
        features: string[];
        cta: string;
      }
    >;
  };
  process: {
    eyebrow: string;
    title: string;
    steps: [
      { num: string; title: string; desc: string },
      { num: string; title: string; desc: string },
      { num: string; title: string; desc: string }
    ];
  };
  footer: {
    copyright: string;
    work: string;
    pricing: string;
    process: string;
  };
}

export const dictionaries: Record<Language, Dictionary> = {
  en: {
    a11y: {
      homeAria: "codillylab home",
      primaryNavAria: "Primary navigation",
      footerNavAria: "Footer navigation",
      langSwitcherAria: "Language switcher",
      projectTypeGroupAria: "Project type",
      projectScreensAria: "Project screenshots",
      dismissTierAria: "Remove selected package",
      closeModalAria: "Close modal",
    },
    nav: {
      work: "Work",
      pricing: "Pricing",
      process: "Process",
      quote: "Quote",
      cta: "Get a free quote",
    },
    hero: {
      line1: "WEBSITES AND APPS",
      line2: "THAT BRING IN CLIENTS.",
      subTitle: "HAVE A PROJECT? LET'S TALK.",
      subCopy: "Tell me what you need. Receive an itemized quote within 24 hours.",
      kpis: [
        { value: "10+", label: "Shipped Projects" },
        { value: "<24h", label: "Reply Time" },
        { value: "2+", label: "Years Experience" },
      ],
      nextTitle: "What happens next:",
      nextSteps: [
        "Itemized quote (<24h)",
        "Quick 15-min call",
        "Kickoff & milestones",
      ],
      statusAvailable: "Available for new projects",
      whatsapp: "WhatsApp",
      whatsappGreeting: "Hello codillylab, I would like to discuss a project.",
      copyEmail: "Copy Email",
      copied: "Copied!",
    },
    quote: {
      formTitle: "Get a free quote",
      stepCounter: (step) => `Step ${step} of 2`,
      tierBadges: {
        bronze: "Selected: Bronze Showcase · $350",
        silver: "Selected: Silver E-commerce · Starting at $750",
        gold: "Selected: Gold Custom Web App · Custom Quote",
      },
      step1Prompt: "What type of project are you building?",
      projectTypes: {
        showcase: {
          title: "Showcase Website (Vitrine)",
          desc: "Company profile, landing page, or local business site",
        },
        ecommerce: {
          title: "E-commerce / Online Store",
          desc: "Product catalog, cart, Slick-Pay & COD checkout",
        },
        booking: {
          title: "Booking / Management App",
          desc: "Appointments, staff scheduling, or internal operations",
        },
        saas: {
          title: "Custom SaaS / Web App",
          desc: "Multi-tenant platform, custom APIs, and dashboards",
        },
      },
      btnNextStep2: "Continue to Step 2 →",
      btnBack: "← Back",
      lblName: "Your Name *",
      lblEmail: "Email Address *",
      lblPhone: "WhatsApp / Phone (Optional)",
      lblBudget: "Estimated Budget (Optional)",
      lblNotes: "Project Details & Notes",
      placeholders: {
        name: "Karim Benali",
        email: "contact@atelierbenali.dz",
        phone: "+213 550 00 00 00",
        notes: "Briefly describe your goals, timeline, or reference sites...",
      },
      errNameText: "Please enter your name.",
      errEmailText: "Please enter a valid email address.",
      validationErrorAnnouncement: "Please fix the highlighted errors.",
      submitErrorFallback:
        "Unable to send your quote request. Please try again or email yacine.silem.dev@gmail.com directly.",
      budgetOptions: {
        unsure: "Not sure yet",
        bronze: "Bronze · $350",
        silver: "Silver · Starting at $750",
        gold: "Gold · Custom Quote",
      },
      btnSubmit: "Request Free Quote →",
      formFootnote: "Free evaluation · No commitment · Replies in <24 hours",
      confTitle: "Quote request received.",
      confSub:
        "I'll review your brief and reply with an itemized breakdown within 24 hours.",
      confWa: "Fast-track on WhatsApp →",
      confReset: "Start another quote",
      recapLabels: {
        project: "Project:",
        budget: "Budget:",
        contact: "Contact:",
      },
      whatsappRecapIntro: "Hello codillylab, I just submitted a quote request.",
    },
    work: {
      eyebrow: "SELECTED WORK",
      title: "Engineered for real operations",
      subtitle:
        "Production web apps, internal enterprise tools, and storefronts built with clean architecture and measurable utility.",
      viewDetails: "View details",
      modalCta: "Build something similar →",
      modalClose: "Close",
      projects: {
        tbr: {
          cardDesc:
            "Multi-tenant salon & barbershop booking SaaS with Slick-Pay checkout, staff calendars, and automated conflict prevention.",
          cardTags: ["Multi-Tenant SaaS", "Zero Double-Bookings"],
          ariaLabel: "View details for TBR.ManagingSystem",
          category: "MULTI-TENANT SAAS",
          highlight:
            "Automated slot locking prevents double-bookings across multiple staff chairs.",
          description:
            "A multi-tenant booking and operations platform engineered for salons and barbershops. Includes dedicated tenant storefronts, real-time staff calendar conflict prevention, client history, and Slick-Pay online checkout.",
          modalTags: [
            "Multi-Tenant SaaS",
            "Zero Double-Bookings",
            "Slick-Pay Ready",
          ],
          screenLabels: [
            "Service selection & booking showcase",
            "Date & time slot picker",
          ],
        },
        algerieposte: {
          cardDesc:
            "Internal web platform automating employee leave approvals, attendance tracking, and role-based HR reporting.",
          cardTags: ["Enterprise Workflow", "Apprenticeship"],
          ariaLabel: "View details for Algeria Post HR System",
          category: "ENTERPRISE WORKFLOW",
          highlight:
            "Streamlined internal leave approvals and attendance reporting during apprenticeship.",
          description:
            "Developed during a Software Development Apprenticeship at Algérie Poste. Automates employee leave requests, multi-level supervisor approvals, attendance tracking, and structured HR reporting.",
          modalTags: ["Enterprise Workflow", "Apprenticeship", "Role-Based Access"],
          screenLabels: [
            "Attendance records & personnel ledger",
            "Leave & absence request management",
            "Attendance analytics dashboard",
          ],
        },
        auraclinic: {
          cardDesc:
            "Bilingual clinic management and patient scheduling dashboard prototype designed for fast reception workflows.",
          cardTags: ["Interactive Demo", "Bilingual UI"],
          ariaLabel: "View details for AuraClinic Platform",
          category: "INTERACTIVE DEMO",
          highlight:
            "Fast keyboard-friendly reception scheduling with bilingual interface support.",
          description:
            "An interactive clinic management and patient scheduling prototype focused on minimizing reception wait times, organizing doctor calendars, and supporting seamless bilingual workflows.",
          modalTags: ["Interactive Demo", "Bilingual UI", "Scheduling"],
          screenLabels: [
            "Clinical encounters, notes & prescriptions",
            "Appointments & multi-provider schedule",
            "Patient medical overview & follow-up",
          ],
        },
      },
    },
    pricing: {
      eyebrow: "TRANSPARENT PRICING",
      title: "Fixed-price packages with zero hidden costs",
      subtitle:
        "Select a package to pre-fill your quote request above, or ask for a tailored scope.",
      popularBadge: "POPULAR",
      tiers: {
        bronze: {
          label: "Bronze · Showcase Site",
          price: "$350",
          delivery: "Delivery: 5–7 days",
          features: [
            "Responsive multi-section showcase site",
            "Contact form + direct WhatsApp CTA",
            "Technical SEO & fast load setup",
            "Deployment & domain configuration",
          ],
          cta: "Choose Bronze →",
        },
        silver: {
          label: "Silver · E-Commerce",
          price: "Starting at $750",
          delivery: "Delivery: 10–14 days",
          features: [
            "Full product catalog, variants & cart",
            "Slick-Pay online checkout & COD setup",
            "Admin dashboard for orders & inventory",
            "WhatsApp order notifications",
          ],
          cta: "Choose Silver →",
        },
        gold: {
          label: "Gold · Custom Web App",
          price: "Custom Quote",
          delivery: "Timeline by scope",
          features: [
            "Tailored SaaS or booking architecture",
            "Multi-tenant roles, auth & database",
            "Custom APIs & payment integrations",
            "Milestone demos & dedicated handover",
          ],
          cta: "Request Quote →",
        },
      },
    },
    process: {
      eyebrow: "HOW IT WORKS",
      title: "A clear path from brief to launch",
      steps: [
        {
          num: "01",
          title: "Brief & Quote",
          desc: "Within 24h · Scope breakdown, clear deliverables, and a fixed price with no surprises.",
        },
        {
          num: "02",
          title: "Design & Build",
          desc: "Milestone demos · Live preview links so you can test every screen before final sign-off.",
        },
        {
          num: "03",
          title: "Launch & Handover",
          desc: "Full ownership · Production deployment, repository transfer, and post-launch support.",
        },
      ],
    },
    footer: {
      copyright: "© 2026 codillylab · Boumerdès, Algeria",
      work: "Work",
      pricing: "Pricing",
      process: "Process",
    },
  },
  fr: {
    a11y: {
      homeAria: "Accueil codillylab",
      primaryNavAria: "Navigation principale",
      footerNavAria: "Navigation pied de page",
      langSwitcherAria: "Sélecteur de langue",
      projectTypeGroupAria: "Type de projet",
      projectScreensAria: "Captures d'écran du projet",
      dismissTierAria: "Retirer le forfait sélectionné",
      closeModalAria: "Fermer la fenêtre",
    },
    nav: {
      work: "Projets",
      pricing: "Tarifs",
      process: "Processus",
      quote: "Devis",
      cta: "Devis gratuit",
    },
    hero: {
      line1: "SITES WEB ET APPS",
      line2: "QUI APPORTENT DES CLIENTS.",
      subTitle: "UN PROJET EN TÊTE ? PARLONS-EN.",
      subCopy: "Décrivez votre besoin. Recevez un devis détaillé sous 24 heures.",
      kpis: [
        { value: "10+", label: "Projets livrés" },
        { value: "<24h", label: "Délai de réponse" },
        { value: "2+", label: "Ans d'expérience" },
      ],
      nextTitle: "La suite en 3 étapes :",
      nextSteps: [
        "Devis détaillé (<24h)",
        "Appel rapide de 15 min",
        "Lancement & jalons",
      ],
      statusAvailable: "Disponible pour nouveaux projets",
      whatsapp: "WhatsApp",
      whatsappGreeting: "Bonjour codillylab, je souhaite discuter d'un projet.",
      copyEmail: "Copier l'email",
      copied: "Copié !",
    },
    quote: {
      formTitle: "Demander un devis gratuit",
      stepCounter: (step) => `Étape ${step} sur 2`,
      tierBadges: {
        bronze: "Sélectionné : Bronze Vitrine · 30\u00A0000\u00A0DA",
        silver: "Sélectionné : Silver E-commerce · À partir de 49\u00A0999\u00A0DA",
        gold: "Sélectionné : Gold App sur mesure · Sur devis",
      },
      step1Prompt: "Quel type de projet souhaitez-vous réaliser ?",
      projectTypes: {
        showcase: {
          title: "Site Vitrine",
          desc: "Présentation d'entreprise, page d'atterrissage ou commerce local",
        },
        ecommerce: {
          title: "Boutique E-commerce",
          desc: "Catalogue produits, panier, paiement Slick-Pay & paiement à la livraison",
        },
        booking: {
          title: "App de Réservation / Gestion",
          desc: "Rendez-vous, planning d'équipe ou gestion interne",
        },
        saas: {
          title: "SaaS / Application Web sur mesure",
          desc: "Plateforme multi-tenant, APIs personnalisées et tableaux de bord",
        },
      },
      btnNextStep2: "Continuer vers l'étape 2 →",
      btnBack: "← Retour",
      lblName: "Votre nom *",
      lblEmail: "Adresse email *",
      lblPhone: "WhatsApp / Téléphone (Optionnel)",
      lblBudget: "Budget estimé (Optionnel)",
      lblNotes: "Détails du projet",
      placeholders: {
        name: "Karim Benali",
        email: "contact@atelierbenali.dz",
        phone: "+213 550 00 00 00",
        notes: "Décrivez brièvement vos objectifs, vos délais ou des sites de référence...",
      },
      errNameText: "Veuillez saisir votre nom.",
      errEmailText: "Veuillez saisir une adresse email valide.",
      validationErrorAnnouncement: "Veuillez corriger les erreurs signalées.",
      submitErrorFallback:
        "Impossible d'envoyer votre demande. Veuillez réessayer ou écrire à yacine.silem.dev@gmail.com.",
      budgetOptions: {
        unsure: "Pas encore défini",
        bronze: "Bronze · 30\u00A0000\u00A0DA",
        silver: "Silver · À partir de 49\u00A0999\u00A0DA",
        gold: "Gold · Sur devis",
      },
      btnSubmit: "Demander mon devis gratuit →",
      formFootnote: "Évaluation gratuite · Sans engagement · Réponse en <24h",
      confTitle: "Demande de devis reçue.",
      confSub:
        "J'étudie votre besoin et vous envoie un devis détaillé sous 24 heures.",
      confWa: "Accélérer sur WhatsApp →",
      confReset: "Nouvelle demande",
      recapLabels: {
        project: "Projet :",
        budget: "Budget :",
        contact: "Contact :",
      },
      whatsappRecapIntro: "Bonjour codillylab, je viens d'envoyer une demande de devis.",
    },
    work: {
      eyebrow: "PROJETS SÉLECTIONNÉS",
      title: "Conçus pour des opérations réelles",
      subtitle:
        "Applications web en production, outils internes et boutiques conçus avec une architecture propre et fiable.",
      viewDetails: "Voir les détails",
      modalCta: "Créer un projet similaire →",
      modalClose: "Fermer",
      projects: {
        tbr: {
          cardDesc:
            "SaaS multi-tenant de réservation pour salons & barbershops avec paiement Slick-Pay et prévention des doublons.",
          cardTags: ["SaaS Multi-Tenant", "Zéro Double Réservation"],
          ariaLabel: "Voir les détails pour TBR.ManagingSystem",
          category: "SAAS MULTI-TENANT",
          highlight:
            "Le verrouillage automatique des créneaux empêche tout double rendez-vous entre collaborateurs.",
          description:
            "Plateforme multi-tenant de réservation et de gestion conçue pour les salons et barbershops. Inclut des vitrines dédiées, la gestion des plannings en temps réel, l'historique client et le paiement en ligne Slick-Pay.",
          modalTags: [
            "SaaS Multi-Tenant",
            "Zéro Double Réservation",
            "Prêt pour Slick-Pay",
          ],
          screenLabels: [
            "Sélection des prestations et vitrine",
            "Choix de la date et du créneau",
          ],
        },
        algerieposte: {
          cardDesc:
            "Plateforme web interne automatisant les demandes de congés, le suivi de présence et les rapports RH.",
          cardTags: ["Workflow Entreprise", "Apprentissage"],
          ariaLabel: "Voir les détails pour Algeria Post HR System",
          category: "WORKFLOW ENTREPRISE",
          highlight:
            "Validation interne des congés et suivi des présences optimisés durant l'apprentissage.",
          description:
            "Développé lors d'un apprentissage en développement logiciel à Algérie Poste. Automatise les demandes de congés, les validations hiérarchiques, le suivi des présences et les rapports RH structurés.",
          modalTags: [
            "Workflow Entreprise",
            "Apprentissage",
            "Contrôle d'accès par rôle",
          ],
          screenLabels: [
            "Registre de présence et personnel",
            "Gestion des demandes de congés",
            "Tableau de bord analytique de présence",
          ],
        },
        auraclinic: {
          cardDesc:
            "Prototype bilingue de gestion de clinique et de prise de rendez-vous pensé pour la rapidité à l'accueil.",
          cardTags: ["Démo Interactive", "Interface Bilingue"],
          ariaLabel: "Voir les détails pour AuraClinic Platform",
          category: "DÉMO INTERACTIVE",
          highlight:
            "Planification rapide à l'accueil pensée pour le clavier avec interface bilingue fluide.",
          description:
            "Prototype interactif de gestion de clinique et de prise de rendez-vous conçu pour réduire l'attente à l'accueil, organiser les agendas médicaux et fluidifier les échanges bilingues.",
          modalTags: ["Démo Interactive", "Interface Bilingue", "Planification"],
          screenLabels: [
            "Consultations, notes et ordonnances",
            "Rendez-vous et agenda multi-praticiens",
            "Dossier patient et suivi médical",
          ],
        },
      },
    },
    pricing: {
      eyebrow: "TARIFS TRANSPARENTS",
      title: "Forfaits clairs, sans frais cachés",
      subtitle:
        "Choisissez un forfait pour pré-remplir votre demande de devis ci-dessus.",
      popularBadge: "POPULAIRE",
      tiers: {
        bronze: {
          label: "Bronze · Site Vitrine",
          price: "30\u00A0000\u00A0DA",
          delivery: "Livraison : 5–7 jours",
          features: [
            "Site vitrine responsive multi-sections",
            "Formulaire de contact + bouton WhatsApp",
            "SEO technique & chargement rapide",
            "Déploiement & configuration du domaine",
          ],
          cta: "Choisir Bronze →",
        },
        silver: {
          label: "Silver · E-Commerce",
          price: "À partir de 49\u00A0999\u00A0DA",
          delivery: "Livraison : 10–14 jours",
          features: [
            "Catalogue complet, variantes & panier",
            "Paiement Slick-Pay & paiement à la livraison",
            "Tableau de bord commandes & stock",
            "Notifications de commandes WhatsApp",
          ],
          cta: "Choisir Silver →",
        },
        gold: {
          label: "Gold · App Web sur mesure",
          price: "Sur devis",
          delivery: "Délai selon périmètre",
          features: [
            "Architecture SaaS ou réservation dédiée",
            "Rôles multi-tenant, auth & base de données",
            "APIs personnalisées & paiements",
            "Démos par jalons & passation complète",
          ],
          cta: "Demander un devis →",
        },
      },
    },
    process: {
      eyebrow: "COMMENT ÇA MARCHE",
      title: "Un parcours simple du brief au lancement",
      steps: [
        {
          num: "01",
          title: "Brief & Devis",
          desc: "Sous 24h · Découpage clair du projet et prix fixe sans surprise.",
        },
        {
          num: "02",
          title: "Design & Développement",
          desc: "Démos par jalons · Liens de prévisualisation en direct pour valider chaque étape.",
        },
        {
          num: "03",
          title: "Lancement & Passation",
          desc: "Propriété totale · Mise en ligne, transfert du code et support post-lancement.",
        },
      ],
    },
    footer: {
      copyright: "© 2026 codillylab · Boumerdès, Algérie",
      work: "Projets",
      pricing: "Tarifs",
      process: "Processus",
    },
  },
};
