export const identity = {
  name: 'Houssam Mikh',
  email: 'houssammikh.pro@gmail.com',
  linkedin: 'https://www.linkedin.com/in/houssam-mikh/',
  github: 'https://github.com/Houssam-Mikh'
};

export const locales = {
  en: {
    locale: 'en_US', skip: 'Skip to content', navigation: 'Main navigation', home: 'Home',
    nav: ['Work', 'Experience', 'About', 'Contact'], language: 'Choose language',
    location: 'Casablanca, Morocco', role: 'Software Engineer', specialty: 'Full-Stack Developer',
    intro: 'At Oracle, I built tools that gave people two ways to run cloud operations: through a self-service interface and through conversation.',
    academic: { label: 'Academic project · 2022', title: 'University canteen tickets', body: 'I built a ticketing application for students and canteen staff. Students could buy tickets online, and staff could verify them at the entrance. The public backend includes the Spring Boot ticket and student services.', link: 'Explore the source on GitHub' },
    workAction: 'Explore my work', download: 'Download CV', work: 'Selected work',
    workCaption: 'Engineering case studies', caseAction: 'Read case study', back: 'All work',
    experience: 'Experience', company: 'Oracle · Casablanca', team: 'Oracle Analytics Cloud',
    roles: [
      ['Aug 2025 – Jul 2026', 'Junior Software Engineer', 'Junior Member of Technical Staff', 'Built full-stack cloud tools and REST endpoints. Migrated several backend modules to a new version of an internal SDK, resolving Maven dependency conflicts and compatibility issues.'],
      ['Feb 2025 – Jul 2025', 'Software Engineering Intern', 'Research Assistant', 'Added views and reusable components to an internal React application. Updated Go modules for cluster deployments and tested the resulting artifacts locally with Docker.']
    ],
    about: 'About me', aboutTitle: 'From design to delivery.',
    aboutText: 'My background is in software quality. I earned my master’s at the Faculty of Sciences Dhar El Mahraz in Fes. At Oracle, I worked with QA through development testing, code review and release, and used production logs to investigate reported issues.',
    skills: 'Technical skills',
    skillRows: [
      ['Languages', 'Java, JavaScript, TypeScript, Go, Python'],
      ['Backend', 'Spring Boot, Kotlin, Java EE (JEE), Node.js, REST/SOAP web services, microservices'],
      ['Frontend', 'React, Angular'],
      ['Databases', 'Oracle Database, MySQL, PostgreSQL, Hibernate/JPA'],
      ['Cloud & DevOps', 'Oracle Cloud Infrastructure (OCI), Kubernetes, Docker, CI/CD'],
      ['Testing & Methods', 'JUnit, Mockito, code review, Agile (Scrum & Kanban)'],
      ['Development Tools', 'Git, Maven, Bitbucket, GitHub'],
      ['AI', 'Model Context Protocol (MCP), OCI Generative AI Agents']
    ],
    contact: 'Get in touch.', contactCopy: 'For software engineering roles and conversations about my work.',
    diagram: 'Illustrative diagram', detail: 'Engineering case study', next: 'Next case study',
    missing: 'Page unavailable', recover: 'Return to the portfolio',
    stories: [
      {
        slug: 'cloud-self-service', key: 'cloud', title: 'Self-service cloud operations',
        type: 'Full-stack engineering', tech: 'Java / React / REST APIs',
        summary: 'Replacing manual cloud procedures with actions people could run from a React interface.',
        diagramSteps: ['React interface', 'Java API', 'Cloud operation'],
        sections: [
          ['The problem', 'Some cloud operations depended on manual procedures. Someone who needed an action performed had to work through those steps. The opportunity was to make the operation itself available as a feature.'],
          ['What I built', 'I developed Java APIs for the operations and React interfaces where users could initiate them. My contribution covered both ends of the interaction, from the action a user could select to the backend service that carried it out.'],
          ['What changed for users', 'The resulting tools gave users a self-service path. They could use the interface to perform supported operations that had previously required manual intervention.'],
          ['How I delivered features at Oracle', 'My feature work followed a cycle of technical design, implementation, JUnit and Mockito tests, and validation in a development environment. I worked with QA to resolve reported issues before release. The team used code review and CI/CD and shipped monthly.']
        ]
      },
      {
        slug: 'chatbot-tools', key: 'mcp', title: 'Backend tools for a chatbot',
        type: 'AI integration', tech: 'MCP / Backend integration',
        summary: 'Giving an internal chatbot access to dozens of operations the backend already supported.',
        diagramSteps: ['Internal chatbot', 'MCP server', 'Backend operations'],
        sections: [
          ['The problem', 'The backend already supported the operations users needed. They could reach those capabilities through the application interface. The team wanted to make them available in an internal chatbot as well.'],
          ['My contribution', 'I built the Model Context Protocol (MCP) server that exposed existing backend operations as tools. My work was the connection between the chatbot and the services that performed the actions.'],
          ['How the pieces fit', 'The chatbot provides the conversational interface. The MCP server makes the available tools accessible to it, and the backend performs the requested operation. This gave existing backend capabilities a second entry point.'],
          ['What changed for users', 'Through the chatbot, users could execute dozens of supported backend operations. For those actions, the application interface was no longer their only option.']
        ]
      }
    ]
  },
  fr: {
    locale: 'fr_FR', skip: 'Aller au contenu', navigation: 'Navigation principale', home: 'Accueil',
    nav: ['Projets', 'Expérience', 'À propos', 'Contact'], language: 'Choisir la langue',
    location: 'Casablanca, Maroc', role: 'Ingénieur logiciel', specialty: 'Développeur full-stack',
    intro: 'Chez Oracle, j’ai développé des outils permettant de lancer des opérations cloud depuis une interface en libre-service ou un chatbot.',
    academic: { label: 'Projet universitaire · 2022', title: 'Billetterie du restaurant universitaire', body: 'J’ai développé une application qui permettait aux étudiants d’acheter leurs tickets en ligne et au personnel de les vérifier à l’entrée du restaurant. Le dépôt public contient notamment les services Spring Boot de gestion des tickets et des étudiants.', link: 'Voir le code sur GitHub' },
    workAction: 'Voir mes projets', download: 'Télécharger le CV', work: 'Projets choisis',
    workCaption: 'Études de cas', caseAction: 'Lire l’étude de cas', back: 'Tous les projets',
    experience: 'Expérience', company: 'Oracle · Casablanca', team: 'Oracle Analytics Cloud',
    roles: [
      ['Août 2025 – juil. 2026', 'Ingénieur logiciel junior', 'Junior Member of Technical Staff', 'J’ai développé des outils de gestion du cloud et des API REST. J’ai aussi migré plusieurs modules backend vers une nouvelle version d’un SDK interne et résolu les conflits de dépendances Maven et les incompatibilités.'],
      ['Févr. 2025 – juil. 2025', 'Stagiaire ingénieur logiciel', 'Research Assistant', 'J’ai ajouté des vues et des composants réutilisables à une application React interne. J’ai mis à jour des modules Go destinés aux clusters de l’équipe et testé les artefacts en local avec Docker.']
    ],
    about: 'À propos', aboutTitle: 'De la conception à la livraison.',
    aboutText: 'Titulaire d’un master spécialisé en qualité du logiciel de la Faculté des sciences Dhar El Mahraz à Fès, je m’intéresse autant au comportement d’un outil qu’à sa conception. Chez Oracle, j’ai suivi mes fonctionnalités jusqu’à leur livraison avec la QA et utilisé les journaux de production pour diagnostiquer des anomalies.',
    skills: 'Compétences techniques',
    skillRows: [
      ['Langages', 'Java, JavaScript, TypeScript, Go, Python'],
      ['Backend', 'Spring Boot, Kotlin, Java EE (JEE), Node.js, web services REST/SOAP, microservices'],
      ['Frontend', 'React, Angular'],
      ['Bases de données', 'Oracle Database, MySQL, PostgreSQL, Hibernate/JPA'],
      ['Cloud & DevOps', 'Oracle Cloud Infrastructure (OCI), Kubernetes, Docker, CI/CD'],
      ['Tests & méthodes', 'JUnit, Mockito, revue de code, Agile (Scrum & Kanban)'],
      ['Outils de développement', 'Git, Maven, Bitbucket, GitHub'],
      ['IA', 'Model Context Protocol (MCP), OCI Generative AI Agents']
    ],
    contact: 'Échangeons.', contactCopy: 'Pour un poste en développement logiciel ou pour discuter de mes projets.',
    diagram: 'Schéma de principe', detail: 'Étude de cas', next: 'Étude de cas suivante',
    missing: 'Page introuvable', recover: 'Revenir au portfolio',
    stories: [
      {
        slug: 'cloud-self-service', key: 'cloud', title: 'Le cloud en libre-service',
        type: 'Développement full-stack', tech: 'Java / React / API REST',
        summary: 'Remplacer des procédures manuelles par des opérations cloud accessibles depuis une interface React.',
        diagramSteps: ['Interface React', 'API Java', 'Opération cloud'],
        sections: [
          ['Le besoin', 'Certaines opérations cloud exigeaient une intervention manuelle. Pour effectuer une action, il fallait suivre les étapes d’une procédure. L’objectif était de rendre cette action directement accessible dans l’application.'],
          ['Ma contribution', 'J’ai développé les API Java nécessaires à ces opérations et les interfaces React permettant de les lancer. Mon travail couvrait à la fois l’action proposée à l’utilisateur et le service backend chargé de l’exécuter.'],
          ['Le résultat', 'Grâce aux outils en libre-service, les utilisateurs pouvaient lancer eux-mêmes les opérations prises en charge depuis l’interface. Celles-ci nécessitaient auparavant une intervention manuelle.'],
          ['Mon travail de livraison chez Oracle', 'Après la conception et le développement, j’écrivais des tests avec JUnit et Mockito et je vérifiais le comportement en environnement de développement. Je corrigeais les anomalies signalées avec la QA avant la livraison. L’équipe pratiquait la revue de code et utilisait des pipelines CI/CD pour ses livraisons mensuelles.']
        ]
      },
      {
        slug: 'chatbot-tools', key: 'mcp', title: 'Des outils backend pour un chatbot',
        type: 'Intégration IA', tech: 'MCP / Intégration backend',
        summary: 'Rendre des dizaines d’opérations backend existantes accessibles depuis un chatbot interne.',
        diagramSteps: ['Chatbot interne', 'Serveur MCP', 'Opérations backend'],
        sections: [
          ['Le besoin', 'Les utilisateurs accédaient aux opérations du backend depuis l’interface de l’application. L’équipe voulait leur permettre de les exécuter également depuis un chatbot interne.'],
          ['Ma contribution', 'J’ai développé le serveur MCP (Model Context Protocol) qui expose les opérations existantes sous forme d’outils. Mon rôle consistait à relier le chatbot aux services chargés d’exécuter ces actions.'],
          ['Le fonctionnement', 'Le chatbot fournit l’interface de conversation. Le serveur MCP lui donne accès aux outils disponibles et le backend exécute l’opération demandée. Les mêmes capacités disposent ainsi d’un deuxième point d’entrée.'],
          ['Le résultat', 'Les utilisateurs pouvaient exécuter des dizaines d’opérations backend depuis le chatbot. Pour ces actions, ils avaient désormais le choix entre la conversation et l’interface de l’application.']
        ]
      }
    ]
  }
};

