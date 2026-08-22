-- ============================================
-- PORTFOLIO DATABASE SCHEMA + SEED DATA
-- Run this in your Supabase SQL Editor
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- SERVICES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS services (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  icon TEXT NOT NULL DEFAULT '◈',
  description TEXT NOT NULL DEFAULT '',
  tools TEXT NOT NULL DEFAULT '',
  approach TEXT NOT NULL DEFAULT '',
  deliverables TEXT NOT NULL DEFAULT '',
  tech_stack TEXT[] NOT NULL DEFAULT '{}',
  cta_text TEXT NOT NULL DEFAULT 'Get In Touch',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- PROJECTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS projects (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('web', 'mobile', 'uiux', 'data')),
  label TEXT NOT NULL DEFAULT '',
  organization TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  tech_stack TEXT[] NOT NULL DEFAULT '{}',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- EXPERIENCES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS experiences (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  company TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT '',
  period TEXT NOT NULL DEFAULT '',
  location TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  image_style JSONB DEFAULT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- SKILLS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS skills (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  category TEXT NOT NULL,
  items TEXT[] NOT NULL DEFAULT '{}',
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- ============================================
-- SEED DATA: SERVICES
-- ============================================
INSERT INTO services (title, slug, icon, description, tools, approach, deliverables, tech_stack, cta_text, sort_order) VALUES
(
  'Web Development',
  'web-development',
  '◈',
  'Building responsive, modern web applications with clean architecture and efficient backend systems. From landing pages to full-stack management platforms.',
  'Laravel · React · JavaScript · jQuery · Bootstrap · Tailwind CSS',
  'I build responsive, maintainable web applications from concept to deployment. With hands-on experience in full-stack development — from building monitoring dashboards for government agencies to creating inventory management systems — I focus on clean architecture, efficient backend logic, and intuitive user interfaces.',
  'A fully functional web application with clean, well-documented code, responsive design, and optimized performance. Deliverables include the source code, technical documentation, deployment guide, and database schema. Built with scalability in mind using MVC architecture and SOLID principles.',
  ARRAY['Laravel', 'React', 'JavaScript', 'jQuery', 'Bootstrap', 'Tailwind CSS', 'MySQL', 'REST API', 'Git'],
  'Have a web development project in mind?',
  1
),
(
  'Mobile Development',
  'mobile-development',
  '◇',
  'Developing native and cross-platform Android applications with modern architecture, API integration, and ML-powered features.',
  'Kotlin · Flutter · Firebase · Room Database · REST API',
  'I develop Android applications that solve real-world problems — from healthcare monitoring to smart nutrition tracking. Trained through Bangkit Academy (Google, GoTo & Traveloka), I focus on clean architecture, API integration, and incorporating machine learning models to create intelligent mobile experiences.',
  'A production-ready mobile application with clean architecture, API integration, and polished UI/UX. Deliverables include the source code, APK/AAB build files, technical documentation, and deployment guidance. Built following SOLID principles for easy maintenance and future feature expansion.',
  ARRAY['Kotlin', 'Flutter', 'Firebase', 'Room Database', 'REST API', 'ML Integration', 'Figma', 'Git'],
  'Have a mobile app idea? Let''s build it together.',
  2
),
(
  'UI/UX Design',
  'ui-ux-design',
  '⧫',
  'Designing accessible, user-centered interfaces through research, prototyping, and usability testing.',
  'Figma · User Research · Prototyping · Wireframing',
  'I design with users in mind — starting from research and discovery, moving through wireframing and prototyping, and validating with usability testing. As both a designer and developer, I understand technical constraints and create designs that are not only beautiful but also implementable and scalable.',
  'A complete design package including user research findings, wireframes, high-fidelity prototypes in Figma, and a reusable design system. All assets are documented for seamless developer handoff, with interaction specifications and responsive breakpoint guidelines.',
  ARRAY['Figma', 'User Research', 'Wireframing', 'Prototyping', 'Usability Testing', 'Design System', 'Information Architecture'],
  'Need a design that puts your users first?',
  3
),
(
  'Data Analytics',
  'data-analytics',
  '◎',
  'Turning raw data into actionable insights through statistical analysis, visualization, and machine learning integration.',
  'Python · SQL · Looker · Power BI · ML Integration',
  'I analyze data to uncover actionable insights that drive better decisions. With training from Bangkit Academy and hands-on experience integrating ML models into applications, I bridge the gap between raw data and practical outcomes — from statistical analysis and visualization to building intelligent data-driven features.',
  'Comprehensive analysis reports with data visualizations, statistical findings, and actionable recommendations. For dashboard projects, you receive interactive visual interfaces with real-time data monitoring. Deliverables include cleaned datasets, analysis documentation, and implementation guides.',
  ARRAY['Python', 'SQL', 'MySQL', 'ML Integration', 'Looker Studio', 'Power BI', 'Chart.js', 'Data Visualization'],
  'Ready to unlock the value hidden in your data?',
  4
);

-- ============================================
-- SEED DATA: PROJECTS
-- ============================================

-- Web Development Projects
INSERT INTO projects (title, slug, category, label, organization, description, image_url, tech_stack, sort_order) VALUES
('Monev KNMP (Kampung Nelayan Merah Putih)', 'monev-knmp', 'web', 'Professional Experience', 'Ministry of Marine Affairs & Fisheries · Programmer Intern', 'Built a web-based monitoring and evaluation system for the Kampung Nelayan Merah Putih national program. Features real-time progress tracking across regions, multi-level reporting dashboards, and data aggregation from provincial sources for presidential priority program oversight.', '/images/portfolio-web-knmp.png', ARRAY['Laravel', 'Bootstrap', 'jQuery/AJAX', 'MySQL'], 1),
('Monev WBK Biro Perencanaan KKP', 'monev-wbk', 'web', 'Professional Experience', 'Ministry of Marine Affairs & Fisheries · Programmer Intern', 'Built a monitoring & evaluation dashboard tracking WBK (Corruption-Free Zone) reform progress across 9 aspects. Features KPI summary cards, semester-based tracking, year filtering, role-based access, and Excel/PDF export.', '/images/portfolio-web-wbk.png', ARRAY['Laravel', 'Bootstrap', 'jQuery/AJAX', 'Chart.js', 'Maatwebsite Excel', 'DomPDF', 'Vite', 'MySQL'], 2),
('Dashboard Pohon Kinerja — Biro Perencanaan KKP', 'pohon-kinerja', 'web', 'Professional Experience', 'Ministry of Marine Affairs & Fisheries · Programmer Intern', 'Built a performance tree management dashboard for Indonesia''s Ministry of Marine Affairs and Fisheries, featuring role-based authentication, interactive tree table and org-chart views, hierarchical cascading filters, and full CRUD with real-time Firestore sync.', '/images/portfolio-web-pohon-kinerja.png', ARRAY['HTML', 'Bootstrap', 'Javascript', 'Firebase'], 3),
('ImuNaku — Web Dashboard', 'imunaku-web', 'web', 'Thesis Project', 'Final Year Project · Backend & Dashboard', 'Built the web-based admin dashboard and REST API backend for the ImuNaku vaccination tracking system. Features Posyandu cadre management, community vaccination data oversight, immunization schedule management, and reporting tools with export capabilities.', '/images/portfolio-web-imunaku.jpg', ARRAY['Laravel', 'Bootstrap', 'REST API', 'MySQL'], 4),
('Investigation System', 'investigation-system', 'web', 'Professional Experience', 'PT. Sava Jaya Anugerah · Full-stack Web Developer Intern', 'Developed an investigation tracking system for managing inspection cases from initiation to resolution. Features case lifecycle management, evidence documentation, team assignment workflows, status tracking dashboards, and automated report generation.', '/images/portfolio-web-investigate.png', ARRAY['Laravel', 'Bootstrap', 'jQuery/AJAX', 'MySQL', 'MVC'], 5),
('Inventory Management System', 'inventory-management', 'web', 'Professional Experience', 'PT. Sava Jaya Anugerah · Full-stack Web Developer Intern', 'Built a comprehensive inventory management system with real-time stock tracking, automated low-stock alerts, multi-warehouse support, procurement request workflows, and detailed inventory reporting with export to Excel functionality.', '/images/portfolio-web-inventory.png', ARRAY['Laravel', 'Bootstrap', 'jQuery/AJAX', 'MySQL', 'MVC'], 6),
('Lay''s Cake — Sales Management System', 'lays-cake', 'web', 'Academic Project', 'Personal Project · Full-stack Development', 'Built a Laravel-based sales management system for a bakery business featuring multi-period reporting (daily, weekly, monthly, yearly), real-time stock monitoring with low-stock alerts, interactive dashboards, and multi-role user access management.', '/images/portfolio-web-layscake.jpg', ARRAY['Laravel', 'Bootstrap', 'jQuery/AJAX', 'MySQL', 'Chart.js'], 7);

-- Mobile Development Projects
INSERT INTO projects (title, slug, category, label, organization, description, image_url, tech_stack, sort_order) VALUES
('Ranting', 'ranting', 'mobile', 'Research Collaboration', 'Faculty Research · Application Developer', 'An impactful Android app empowering parents to proactively monitor their child''s growth and detect potential stunting. Integrating a 98%-accurate ML API, it features instant risk assessments, tailored nutrition advice, visual growth trackers, and full offline support for reliable access anywhere.', '/images/portfolio-mobile-ranting.jpg', ARRAY['Kotlin', 'ML Integration', 'REST API', 'Room Database'], 1),
('ImuNaku — Vaccination Tracking App', 'imunaku-mobile', 'mobile', 'Thesis Project', 'Final Year Project · Mobile Application', 'A comprehensive vaccination tracking mobile app for parents to monitor their child''s immunization status. Features smart scheduling with push notifications, Early Warning System for missed vaccinations, vaccination history records, and integration with Posyandu health data via REST API.', '/images/portfolio-mobile-imunaku.jpg', ARRAY['Kotlin', 'Room Database', 'REST API', 'Push Notifications'], 2),
('ASING! (Awas Stunting) — Maternal Monitoring', 'asing', 'mobile', 'Bangkit Academy Capstone', 'Bangkit Academy · Team Project', 'An ML-powered food classification app for maternal nutrition monitoring. Mothers take photos of meals to automatically track calorie and nutrient intake, receive personalized dietary recommendations, and monitor weight gain throughout pregnancy to prevent stunting.', '/images/portfolio-mobile-asing.jpg', ARRAY['Kotlin', 'TensorFlow Lite', 'Camera API', 'Firebase'], 3),
('Cashflow', 'cashflow', 'mobile', 'Personal Project', 'Personal Project · Mobile Application', 'A personal finance app for tracking income, expenses, and multiple wallets. Key features include monthly budget planning, expense categorization, interactive spending analytics, and secure local data storage, all wrapped in a modern glassmorphism UI.', '/images/portfolio-mobile-cashflow.jpeg', ARRAY['Flutter', 'Dart', 'Shared Preferences', 'FL Chart', 'Cupertino Icons'], 4),
('Portion Craft', 'portion-craft', 'mobile', 'Personal Project', 'Personal Project · Mobile Application', 'A meal planning and recipe management app for creating, organizing, and scheduling daily meals. Features local storage for saving recipes with detailed ingredients and cooking steps, alongside a customizable meal planner to help users track and manage their diet portions effectively.', '/images/portfolio-mobile-portion-craft.jpeg', ARRAY['Flutter', 'Riverpod', 'Hive Database', 'GoRouter', 'Material Design', 'Flex Color Scheme'], 5);

-- UI/UX Design Projects
INSERT INTO projects (title, slug, category, label, organization, description, image_url, tech_stack, sort_order) VALUES
('GoBran', 'gobran', 'uiux', 'Design Project', 'UI/UX Design Project', 'An AI-powered personal carbon footprint tracker that transforms daily climate actions into a gamified, rewarding experience. Designed with an intuitive "less effort, more impact" approach, it features challenge-based rewards and social sharing to help users build sustainable green habits toward the 2060 net-zero emission goal.', '/images/portfolio-uiux-gobran.jpg', ARRAY['Figma', 'Gamification', 'Prototyping', 'User Flow'], 1);

-- Data Analytics Projects
INSERT INTO projects (title, slug, category, label, organization, description, image_url, tech_stack, sort_order) VALUES
('KNMP 2026 Location Distribution Dashboard', 'knmp-2026-dashboard', 'data', 'Professional Experience', 'Ministry of Marine Affairs & Fisheries · Programmer Intern', 'An interactive web dashboard visualizing the distribution of 1,269 candidate KNMP (Advanced Fisheries Village) locations across 37 provinces in Indonesia, featuring an interactive clustered map, multi-filter analytics, and province-level distribution charts.', '/images/portfolio-data-knmp-2026.png', ARRAY['HTML', 'CSS', 'Javascript', 'Leaflet.js', 'Chart.js', 'Python'], 1),
('Dashboard RKA-KL KKP TA 2026', 'rka-kl-dashboard', 'data', 'Professional Experience', 'Ministry of Marine Affairs & Fisheries · Programmer Intern', 'Built an interactive budget analytics dashboard for Indonesia''s Ministry of Marine Affairs and Fisheries, visualizing ~59,000 rows of RKA-KL budget data. Features multi-select filtering across 9 categories, dynamic charts, detail table with CSV export, and browser-based Excel upload for non-developer data updates using client-side processing.', '/images/portfolio-web-rka-kl.png', ARRAY['HTML', 'CSS', 'Javascript', 'Chart.Js', 'Sheet JS', 'Vite', 'Python'], 2),
('DSS Budidaya Tematik', 'dss-budidaya-tematik', 'data', 'Professional Experience', 'Ministry of Marine Affairs & Fisheries · Programmer Intern', 'Built a geospatial decision support dashboard for Indonesia''s Ministry of Marine Affairs and Fisheries, visualizing 500+ kabupaten/kota to identify optimal aquaculture locations. Features interactive Leaflet map with clustering and 5 heatmap modes, commodity & island filtering, gap analysis sidebar, kecamatan-level KDMP drill-down, dynamic Chart.js analytics, sortable data table with Excel/PDF export, and client-side data processing.', '/images/portfolio-web-dss-budidaya-tematik.png', ARRAY['HTML', 'CSS', 'Javascript', 'Leaflet.js', 'Chart.js', 'Sheet JS', 'jsPDF'], 3),
('Looker Monitoring KNMP', 'looker-knmp', 'data', 'Professional Experience', 'Ministry of Marine Affairs & Fisheries · Data Analytics', 'Designed and built an interactive Looker Studio dashboard for monitoring the Kampung Nelayan Merah Putih (KNMP) national program. Features real-time KPI tracking, regional progress comparison charts, geographic data mapping, and automated reporting for program stakeholders and decision-makers.', '/images/portfolio-data-knmp.png', ARRAY['Looker Studio', 'Data Visualization', 'SQL', 'Google Sheets'], 4);

-- ============================================
-- SEED DATA: EXPERIENCES
-- ============================================
INSERT INTO experiences (company, role, period, location, description, image_url, image_style, sort_order) VALUES
('Ministry of Marine Affairs & Fisheries', 'Programmer Intern', 'Nov 2025 – Present', 'Jakarta', 'Led development of web-based monitoring systems for Presidential priority programs and disaster rehabilitation', '/images/portfolio-kkp.jpg', NULL, 1),
('PT. Sava Jaya Anugerah', 'Full-stack Web Developer Intern', 'Sep – Dec 2024', 'Bekasi', 'Built Inventory and Investigation systems with Laravel, Bootstrap, jQuery/AJAX to improve asset tracking workflows', '/images/portfolio-sja.png', NULL, 2),
('Compunova', 'Frontend Developer & UI/UX Designer', 'Mar 2023 – Present', 'Purwakarta', 'Designed and implemented responsive interfaces for 3+ client projects using Figma, Bootstrap, and Tailwind', '/images/Compunova-Logo.png', '{"objectFit": "contain", "backgroundColor": "#ffffff", "padding": "30px"}', 3);

-- ============================================
-- SEED DATA: SKILLS
-- ============================================
INSERT INTO skills (category, items, sort_order) VALUES
('Languages & Frameworks', ARRAY['Laravel', 'JavaScript', 'C#', 'HTML', 'CSS', 'Bootstrap', 'MySQL', 'Tailwind CSS', 'REST API', 'SQL', 'Python'], 1),
('Mobile Development', ARRAY['Kotlin', 'Flutter', 'Dart', 'Firebase', 'Room Database', 'API Integrated', 'ML Integrated'], 2),
('Design & Analytics', ARRAY['Figma', 'UI/UX Design', 'User Research', 'Python', 'SQL', 'Looker', 'Power BI'], 3),
('Tools & Methods', ARRAY['Git', 'Postman', 'Trello', 'Jira', 'Agile / Scrum', 'SOLID Principles', 'MVC Architecture', 'OOP'], 4);

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================
-- Enable RLS on all tables
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Allow public read" ON services FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON projects FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON experiences FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON skills FOR SELECT USING (true);

-- Allow authenticated users full access (for admin CRUD)
CREATE POLICY "Allow authenticated full access" ON services FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated full access" ON projects FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated full access" ON experiences FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated full access" ON skills FOR ALL USING (auth.role() = 'authenticated');
