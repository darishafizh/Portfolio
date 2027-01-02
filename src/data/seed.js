// Seed data untuk portfolio (menggantikan database Supabase).
// Edit file ini untuk mengubah isi website.

export const services = [
  {
    "id": "service-1",
    "title": "Web Development",
    "slug": "web-development",
    "icon": "◈",
    "description": "Building responsive, modern web applications with clean architecture and efficient backend systems. From landing pages to full-stack management platforms.",
    "tools": "Laravel · React · JavaScript · jQuery · Bootstrap · Tailwind CSS",
    "approach": "I build responsive, maintainable web applications from concept to deployment. With hands-on experience in full-stack development — from building monitoring dashboards for government agencies to creating inventory management systems — I focus on clean architecture, efficient backend logic, and intuitive user interfaces.",
    "deliverables": "A fully functional web application with clean, well-documented code, responsive design, and optimized performance. Deliverables include the source code, technical documentation, deployment guide, and database schema. Built with scalability in mind using MVC architecture and SOLID principles.",
    "tech_stack": [
      "Laravel",
      "React",
      "JavaScript",
      "jQuery",
      "Bootstrap",
      "Tailwind CSS",
      "MySQL",
      "REST API",
      "Git"
    ],
    "cta_text": "Have a web development project in mind?",
    "sort_order": 1
  },
  {
    "id": "service-2",
    "title": "Mobile Development",
    "slug": "mobile-development",
    "icon": "◇",
    "description": "Developing native and cross-platform Android applications with modern architecture, API integration, and ML-powered features.",
    "tools": "Kotlin · Flutter · Firebase · Room Database · REST API",
    "approach": "I develop Android applications that solve real-world problems — from healthcare monitoring to smart nutrition tracking. Trained through Bangkit Academy (Google, GoTo & Traveloka), I focus on clean architecture, API integration, and incorporating machine learning models to create intelligent mobile experiences.",
    "deliverables": "A production-ready mobile application with clean architecture, API integration, and polished UI/UX. Deliverables include the source code, APK/AAB build files, technical documentation, and deployment guidance. Built following SOLID principles for easy maintenance and future feature expansion.",
    "tech_stack": [
      "Kotlin",
      "Flutter",
      "Firebase",
      "Room Database",
      "REST API",
      "ML Integration",
      "Figma",
      "Git"
    ],
    "cta_text": "Have a mobile app idea? Let's build it together.",
    "sort_order": 2
  },
  {
    "id": "service-3",
    "title": "UI/UX Design",
    "slug": "ui-ux-design",
    "icon": "⧫",
    "description": "Designing accessible, user-centered interfaces through research, prototyping, and usability testing.",
    "tools": "Figma · User Research · Prototyping · Wireframing",
    "approach": "I design with users in mind — starting from research and discovery, moving through wireframing and prototyping, and validating with usability testing. As both a designer and developer, I understand technical constraints and create designs that are not only beautiful but also implementable and scalable.",
    "deliverables": "A complete design package including user research findings, wireframes, high-fidelity prototypes in Figma, and a reusable design system. All assets are documented for seamless developer handoff, with interaction specifications and responsive breakpoint guidelines.",
    "tech_stack": [
      "Figma",
      "User Research",
      "Wireframing",
      "Prototyping",
      "Usability Testing",
      "Design System",
      "Information Architecture"
    ],
    "cta_text": "Need a design that puts your users first?",
    "sort_order": 3
  },
  {
    "id": "service-4",
    "title": "Data Analytics",
    "slug": "data-analytics",
    "icon": "◎",
    "description": "Turning raw data into actionable insights through statistical analysis, visualization, and machine learning integration.",
    "tools": "Python · SQL · Looker · Power BI · ML Integration",
    "approach": "I analyze data to uncover actionable insights that drive better decisions. With training from Bangkit Academy and hands-on experience integrating ML models into applications, I bridge the gap between raw data and practical outcomes — from statistical analysis and visualization to building intelligent data-driven features.",
    "deliverables": "Comprehensive analysis reports with data visualizations, statistical findings, and actionable recommendations. For dashboard projects, you receive interactive visual interfaces with real-time data monitoring. Deliverables include cleaned datasets, analysis documentation, and implementation guides.",
    "tech_stack": [
      "Python",
      "SQL",
      "MySQL",
      "ML Integration",
      "Looker Studio",
      "Power BI",
      "Chart.js",
      "Data Visualization"
    ],
    "cta_text": "Ready to unlock the value hidden in your data?",
    "sort_order": 4
  }
]

export const projects = [
  {
    "id": "project-1",
    "title": "Monev KNMP (Kampung Nelayan Merah Putih)",
    "slug": "monev-knmp",
    "category": "web",
    "label": "Professional Experience",
    "organization": "Ministry of Marine Affairs & Fisheries · Programmer Intern",
    "description": "Built a web-based monitoring and evaluation system for the Kampung Nelayan Merah Putih national program. Features real-time progress tracking across regions, multi-level reporting dashboards, and data aggregation from provincial sources for presidential priority program oversight.",
    "image_url": "/images/portfolio-web-knmp.png",
    "tech_stack": [
      "Laravel",
      "Bootstrap",
      "jQuery/AJAX",
      "MySQL"
    ],
    "sort_order": 1
  },
  {
    "id": "project-2",
    "title": "Monev WBK Biro Perencanaan KKP",
    "slug": "monev-wbk",
    "category": "web",
    "label": "Professional Experience",
    "organization": "Ministry of Marine Affairs & Fisheries · Programmer Intern",
    "description": "Built a monitoring & evaluation dashboard tracking WBK (Corruption-Free Zone) reform progress across 9 aspects. Features KPI summary cards, semester-based tracking, year filtering, role-based access, and Excel/PDF export.",
    "image_url": "/images/portfolio-web-wbk.png",
    "tech_stack": [
      "Laravel",
      "Bootstrap",
      "jQuery/AJAX",
      "Chart.js",
      "Maatwebsite Excel",
      "DomPDF",
      "Vite",
      "MySQL"
    ],
    "sort_order": 2
  },
  {
    "id": "project-3",
    "title": "Dashboard Pohon Kinerja — Biro Perencanaan KKP",
    "slug": "pohon-kinerja",
    "category": "web",
    "label": "Professional Experience",
    "organization": "Ministry of Marine Affairs & Fisheries · Programmer Intern",
    "description": "Built a performance tree management dashboard for Indonesia's Ministry of Marine Affairs and Fisheries, featuring role-based authentication, interactive tree table and org-chart views, hierarchical cascading filters, and full CRUD with real-time Firestore sync.",
    "image_url": "/images/portfolio-web-pohon-kinerja.png",
    "tech_stack": [
      "HTML",
      "Bootstrap",
      "Javascript",
      "Firebase"
    ],
    "sort_order": 3
  },
  {
    "id": "project-4",
    "title": "ImuNaku — Web Dashboard",
    "slug": "imunaku-web",
    "category": "web",
    "label": "Thesis Project",
    "organization": "Final Year Project · Backend & Dashboard",
    "description": "Built the web-based admin dashboard and REST API backend for the ImuNaku vaccination tracking system. Features Posyandu cadre management, community vaccination data oversight, immunization schedule management, and reporting tools with export capabilities.",
    "image_url": "/images/portfolio-web-imunaku.jpg",
    "tech_stack": [
      "Laravel",
      "Bootstrap",
      "REST API",
      "MySQL"
    ],
    "sort_order": 4
  },
  {
    "id": "project-5",
    "title": "Investigation System",
    "slug": "investigation-system",
    "category": "web",
    "label": "Professional Experience",
    "organization": "PT. Sava Jaya Anugerah · Full-stack Web Developer Intern",
    "description": "Developed an investigation tracking system for managing inspection cases from initiation to resolution. Features case lifecycle management, evidence documentation, team assignment workflows, status tracking dashboards, and automated report generation.",
    "image_url": "/images/portfolio-web-investigate.png",
    "tech_stack": [
      "Laravel",
      "Bootstrap",
      "jQuery/AJAX",
      "MySQL",
      "MVC"
    ],
    "sort_order": 5
  },
  {
    "id": "project-6",
    "title": "Inventory Management System",
    "slug": "inventory-management",
    "category": "web",
    "label": "Professional Experience",
    "organization": "PT. Sava Jaya Anugerah · Full-stack Web Developer Intern",
    "description": "Built a comprehensive inventory management system with real-time stock tracking, automated low-stock alerts, multi-warehouse support, procurement request workflows, and detailed inventory reporting with export to Excel functionality.",
    "image_url": "/images/portfolio-web-inventory.png",
    "tech_stack": [
      "Laravel",
      "Bootstrap",
      "jQuery/AJAX",
      "MySQL",
      "MVC"
    ],
    "sort_order": 6
  },
  {
    "id": "project-7",
    "title": "Lay's Cake — Sales Management System",
    "slug": "lays-cake",
    "category": "web",
    "label": "Academic Project",
    "organization": "Personal Project · Full-stack Development",
    "description": "Built a Laravel-based sales management system for a bakery business featuring multi-period reporting (daily, weekly, monthly, yearly), real-time stock monitoring with low-stock alerts, interactive dashboards, and multi-role user access management.",
    "image_url": "/images/portfolio-web-layscake.jpg",
    "tech_stack": [
      "Laravel",
      "Bootstrap",
      "jQuery/AJAX",
      "MySQL",
      "Chart.js"
    ],
    "sort_order": 7
  },
  {
    "id": "project-18",
    "title": "Samudra PKPN",
    "slug": "samudra-pkpn",
    "category": "web",
    "label": "Professional Experience",
    "organization": "National-Scale Integrated Monitoring & Evaluation Web System",
    "description": "Unified the monitoring of 10 national priority programs in one web system, with S-curve construction progress tracking, interactive spatial maps, a macroeconomic Decision Support System for regional clustering, and fisheries production output tracking.",
    "image_url": null,
    "tech_stack": [
      "Laravel",
      "MySQL",
      "Tailwind CSS",
      "Alpine.js",
      "Leaflet.js"
    ],
    "sort_order": 8
  },
  {
    "id": "project-8",
    "title": "Ranting",
    "slug": "ranting",
    "category": "mobile",
    "label": "Research Collaboration",
    "organization": "Faculty Research · Application Developer",
    "description": "An impactful Android app empowering parents to proactively monitor their child's growth and detect potential stunting. Integrating a 98%-accurate ML API, it features instant risk assessments, tailored nutrition advice, visual growth trackers, and full offline support for reliable access anywhere.",
    "image_url": "/images/portfolio-mobile-ranting.jpg",
    "tech_stack": [
      "Kotlin",
      "ML Integration",
      "REST API",
      "Room Database"
    ],
    "sort_order": 1
  },
  {
    "id": "project-9",
    "title": "ImuNaku — Vaccination Tracking App",
    "slug": "imunaku-mobile",
    "category": "mobile",
    "label": "Thesis Project",
    "organization": "Final Year Project · Mobile Application",
    "description": "A comprehensive vaccination tracking mobile app for parents to monitor their child's immunization status. Features smart scheduling with push notifications, Early Warning System for missed vaccinations, vaccination history records, and integration with Posyandu health data via REST API.",
    "image_url": "/images/portfolio-mobile-imunaku.jpg",
    "tech_stack": [
      "Kotlin",
      "Room Database",
      "REST API",
      "Push Notifications"
    ],
    "sort_order": 2
  },
  {
    "id": "project-10",
    "title": "ASING! (Awas Stunting) — Maternal Monitoring",
    "slug": "asing",
    "category": "mobile",
    "label": "Bangkit Academy Capstone",
    "organization": "Bangkit Academy · Team Project",
    "description": "An ML-powered food classification app for maternal nutrition monitoring. Mothers take photos of meals to automatically track calorie and nutrient intake, receive personalized dietary recommendations, and monitor weight gain throughout pregnancy to prevent stunting.",
    "image_url": "/images/portfolio-mobile-asing.jpg",
    "tech_stack": [
      "Kotlin",
      "TensorFlow Lite",
      "Camera API",
      "Firebase"
    ],
    "sort_order": 3
  },
  {
    "id": "project-11",
    "title": "Cashflow",
    "slug": "cashflow",
    "category": "mobile",
    "label": "Personal Project",
    "organization": "Personal Project · Mobile Application",
    "description": "A personal finance app for tracking income, expenses, and multiple wallets. Key features include monthly budget planning, expense categorization, interactive spending analytics, and secure local data storage, all wrapped in a modern glassmorphism UI.",
    "image_url": "/images/portfolio-mobile-cashflow.jpeg",
    "tech_stack": [
      "Flutter",
      "Dart",
      "Shared Preferences",
      "FL Chart",
      "Cupertino Icons"
    ],
    "sort_order": 4
  },
  {
    "id": "project-12",
    "title": "Portion Craft",
    "slug": "portion-craft",
    "category": "mobile",
    "label": "Personal Project",
    "organization": "Personal Project · Mobile Application",
    "description": "A meal planning and recipe management app for creating, organizing, and scheduling daily meals. Features local storage for saving recipes with detailed ingredients and cooking steps, alongside a customizable meal planner to help users track and manage their diet portions effectively.",
    "image_url": "/images/portfolio-mobile-portion-craft.jpeg",
    "tech_stack": [
      "Flutter",
      "Riverpod",
      "Hive Database",
      "GoRouter",
      "Material Design",
      "Flex Color Scheme"
    ],
    "sort_order": 5
  },
  {
    "id": "project-13",
    "title": "GoBran",
    "slug": "gobran",
    "category": "uiux",
    "label": "Design Project",
    "organization": "UI/UX Design Project",
    "description": "An AI-powered personal carbon footprint tracker that transforms daily climate actions into a gamified, rewarding experience. Designed with an intuitive \"less effort, more impact\" approach, it features challenge-based rewards and social sharing to help users build sustainable green habits toward the 2060 net-zero emission goal.",
    "image_url": "/images/portfolio-uiux-gobran.jpg",
    "tech_stack": [
      "Figma",
      "Gamification",
      "Prototyping",
      "User Flow"
    ],
    "sort_order": 1
  },
  {
    "id": "project-14",
    "title": "KNMP 2026 Location Distribution Dashboard",
    "slug": "knmp-2026-dashboard",
    "category": "data",
    "label": "Professional Experience",
    "organization": "Ministry of Marine Affairs & Fisheries · Programmer Intern",
    "description": "An interactive web dashboard visualizing the distribution of 1,269 candidate KNMP (Advanced Fisheries Village) locations across 37 provinces in Indonesia, featuring an interactive clustered map, multi-filter analytics, and province-level distribution charts.",
    "image_url": "/images/portfolio-data-knmp-2026.png",
    "tech_stack": [
      "HTML",
      "CSS",
      "Javascript",
      "Leaflet.js",
      "Chart.js",
      "Python"
    ],
    "sort_order": 1
  },
  {
    "id": "project-15",
    "title": "Dashboard RKA-KL KKP TA 2026",
    "slug": "rka-kl-dashboard",
    "category": "data",
    "label": "Professional Experience",
    "organization": "Ministry of Marine Affairs & Fisheries · Programmer Intern",
    "description": "Built an interactive budget analytics dashboard for Indonesia's Ministry of Marine Affairs and Fisheries, visualizing ~59,000 rows of RKA-KL budget data. Features multi-select filtering across 9 categories, dynamic charts, detail table with CSV export, and browser-based Excel upload for non-developer data updates using client-side processing.",
    "image_url": "/images/portfolio-web-rka-kl.png",
    "tech_stack": [
      "HTML",
      "CSS",
      "Javascript",
      "Chart.Js",
      "Sheet JS",
      "Vite",
      "Python"
    ],
    "sort_order": 2
  },
  {
    "id": "project-16",
    "title": "DSS Budidaya Tematik",
    "slug": "dss-budidaya-tematik",
    "category": "data",
    "label": "Professional Experience",
    "organization": "Ministry of Marine Affairs & Fisheries · Programmer Intern",
    "description": "Built a geospatial decision support dashboard for Indonesia's Ministry of Marine Affairs and Fisheries, visualizing 500+ kabupaten/kota to identify optimal aquaculture locations. Features interactive Leaflet map with clustering and 5 heatmap modes, commodity & island filtering, gap analysis sidebar, kecamatan-level KDMP drill-down, dynamic Chart.js analytics, sortable data table with Excel/PDF export, and client-side data processing.",
    "image_url": "/images/portfolio-web-dss-budidaya-tematik.png",
    "tech_stack": [
      "HTML",
      "CSS",
      "Javascript",
      "Leaflet.js",
      "Chart.js",
      "Sheet JS",
      "jsPDF"
    ],
    "sort_order": 3
  },
  {
    "id": "project-17",
    "title": "Looker Monitoring KNMP",
    "slug": "looker-knmp",
    "category": "data",
    "label": "Professional Experience",
    "organization": "Ministry of Marine Affairs & Fisheries · Data Analytics",
    "description": "Designed and built an interactive Looker Studio dashboard for monitoring the Kampung Nelayan Merah Putih (KNMP) national program. Features real-time KPI tracking, regional progress comparison charts, geographic data mapping, and automated reporting for program stakeholders and decision-makers.",
    "image_url": "/images/portfolio-data-knmp.png",
    "tech_stack": [
      "Looker Studio",
      "Data Visualization",
      "SQL",
      "Google Sheets"
    ],
    "sort_order": 4
  }
]

export const experiences = [
  {
    "id": "experience-1",
    "company": "Ministry of Marine Affairs & Fisheries",
    "role": "Programmer Intern",
    "period": "Nov 2025 – Present",
    "location": "Jakarta",
    "description": "Led development of web-based monitoring systems for Presidential priority programs and disaster rehabilitation",
    "image_url": "/images/portfolio-kkp.jpg",
    "image_style": null,
    "sort_order": 1
  },
  {
    "id": "experience-2",
    "company": "PT. Sava Jaya Anugerah",
    "role": "Full-stack Web Developer Intern",
    "period": "Sep – Dec 2024",
    "location": "Bekasi",
    "description": "Built Inventory and Investigation systems with Laravel, Bootstrap, jQuery/AJAX to improve asset tracking workflows",
    "image_url": "/images/portfolio-sja.png",
    "image_style": null,
    "sort_order": 2
  },
  {
    "id": "experience-3",
    "company": "Compunova",
    "role": "Frontend Developer & UI/UX Designer",
    "period": "Mar 2023 – Present",
    "location": "Purwakarta",
    "description": "Designed and implemented responsive interfaces for 3+ client projects using Figma, Bootstrap, and Tailwind",
    "image_url": "/images/Compunova-Logo.png",
    "image_style": {
      "objectFit": "contain",
      "backgroundColor": "#ffffff",
      "padding": "30px"
    },
    "sort_order": 3
  }
]

export const skills = [
  {
    "id": "skill-1",
    "category": "Languages & Frameworks",
    "items": [
      "Laravel",
      "JavaScript",
      "C#",
      "HTML",
      "CSS",
      "Bootstrap",
      "MySQL",
      "Tailwind CSS",
      "REST API",
      "SQL",
      "Python"
    ],
    "sort_order": 1
  },
  {
    "id": "skill-2",
    "category": "Mobile Development",
    "items": [
      "Kotlin",
      "Flutter",
      "Dart",
      "Firebase",
      "Room Database",
      "API Integrated",
      "ML Integrated"
    ],
    "sort_order": 2
  },
  {
    "id": "skill-3",
    "category": "Design & Analytics",
    "items": [
      "Figma",
      "UI/UX Design",
      "User Research",
      "Python",
      "SQL",
      "Looker",
      "Power BI"
    ],
    "sort_order": 3
  },
  {
    "id": "skill-4",
    "category": "Tools & Methods",
    "items": [
      "Git",
      "Postman",
      "Trello",
      "Jira",
      "Agile / Scrum",
      "SOLID Principles",
      "MVC Architecture",
      "OOP"
    ],
    "sort_order": 4
  }
]

const bySort = (a, b) => a.sort_order - b.sort_order

export const getServices = () => [...services].sort(bySort)
export const getSkills = () => [...skills].sort(bySort)
export const getExperiences = () => [...experiences].sort(bySort)
export const getServiceBySlug = (slug) => services.find((s) => s.slug === slug) || null
export const getProjectsByCategory = (category) =>
  projects.filter((p) => p.category === category).sort(bySort)

// Cerita singkat di bagian About. Satu string = satu paragraf.
export const aboutStory = [
  'I am a software developer and data analyst from Purwakarta, Indonesia. I studied Software Engineering Technology at Politeknik Enjinering Indorama (2021 – 2025) and earned a Bachelor of Applied Computer Science with a GPA of 3.39 out of 4.00.',
  'Campus life taught me to lead. I served on the Student Executive Board, chaired the Software Engineering Technology Student Association after a year in its cadre affairs division, and headed student resource development at the Journalist Student Activity Unit.',
  'I keep learning through selected cohorts: Android development at Bangkit Academy by Google, GoTo and Traveloka, cross-platform apps with Flutter at IDCamp by Indosat Ooredoo Hutchison, and data science at Coding Camp powered by DBS Foundation.',
  'At work, I have designed interfaces at Compunova since 2023, interned as a full-stack web developer at PT. Sava Jaya Anugerah, and now build national-scale monitoring systems at the Ministry of Marine Affairs and Fisheries.',
]

// Pengalaman kerja di bagian Experience. Satu item = satu perusahaan.
export const workHistory = [
  {
    id: 'work-kkp',
    place: 'Ministry of Marine Affairs & Fisheries',
    location: 'Bureau of Planning · Jakarta',
    roles: [
      { role: 'Full Stack Web Developer & Data Analyst', period: 'Jun 2026 – Present' },
      {
        role: 'Programmer Intern',
        period: 'Nov 2025 – May 2026',
        points: [
          'Centralized tracking of Presidential priority programs (KNMP, Thematic Aquaculture, BINS) and the Integrity Zone (WBK) with web-based monitoring and evaluation systems, improving visibility and transparency.',
          'Accelerated data analysis and improved planning accuracy with dashboards for KNMP location distribution, thematic aquaculture planning and ministry budget realization.',
        ],
      },
    ],
  },
  {
    id: 'work-sja',
    place: 'PT. Sava Jaya Anugerah',
    location: 'Bekasi',
    roles: [
      {
        role: 'Full-stack Web Developer Intern',
        period: 'Sep 2024 – Dec 2024',
        points: [
          'Developed an Inventory Management System with Bootstrap, Laravel and jQuery AJAX to improve client asset tracking and reporting.',
          'Developed an Investigation System to optimize company operations in handling policy investigations.',
          'Gathered and analyzed requirements in client meetings, keeping features aligned with business needs.',
          'Defined project specifications with the team and delivered on time, resulting in a faster deployment cycle.',
        ],
      },
    ],
  },
  {
    id: 'work-compunova',
    place: 'Compunova',
    location: 'Purwakarta',
    roles: [
      {
        role: 'Frontend Developer & UI/UX Designer',
        period: 'Mar 2023 – Present',
        points: [
          'Designed and developed responsive web and mobile interfaces for 3+ client projects with Figma, Bootstrap and Tailwind CSS.',
          'Ran user testing and iterative design improvements, enhancing usability and client satisfaction.',
          'Worked with backend developers on business logic integration and consistent design across platforms.',
          'Conducted user interviews and requirement gathering for accurate feature implementation.',
        ],
      },
    ],
  },
]

// Statistik proyek dihitung dari daftar projects di atas.
const projectCategories = [
  { key: 'web', label: 'Web' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'data', label: 'Data' },
  { key: 'uiux', label: 'UI/UX' },
]

export const projectStats = {
  total: projects.length,
  categories: projectCategories.map((category) => ({ ...category, count: getProjectsByCategory(category.key).length })),
}
