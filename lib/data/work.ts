import type { WorkExperience, ConsultingEngagement, Project, Certification, Award, Education } from '../types'

export const workExperience: WorkExperience[] = [
  {
    id: 'merkle-dentsu',
    company: 'Merkle',
    companyDescription: 'Merkle, a Dentsu Company',
    role: 'Senior Software Engineer',
    period: 'April 2025 – Present',
    location: 'Remote',
    current: true,
    bullets: [
      'Frontend lead on Tory Burch and development tribe lead on org-wide AI initiatives. Previously sole fullstack engineer on the Leading Hotels of the World (LHW) platform rebuild.',
      'Tory Burch (Next.js + AEM): currently leading frontend from the India team, using Turborepo to make the app CMS agnostic.',
      'LHW: rebuilt the web platform from the ground up — new codebase, fresh UX, expanded feature set. Sole engineer responsible for the full technical stack while other engineers focused on single domains.',
      'LHW frontend: architected in Next.js and TypeScript on Contentful CMS — multilingual support, component architecture, and automated content authoring workflows.',
      'LHW backend: integrated a multi-system backend across AWS AppSync, a property management system (PMS), and SynXis for real-time pricing and availability data.',
      'LHW assets: designed Cloudinary-based Digital Asset Management workflows with Contentful content delivery, deployed on Vercel.',
      'LHW analytics and payments: owned GTM implementation and full analytics instrumentation, and owned the payments module end to end.',
      'AIEO: led the development tribe in this org-wide workshop on implementing billable AI agents across the SDLC — identified high-impact use cases and architected automated solutions to improve operational efficiency and open new revenue streams.',
      'Code Quality Analyser: built on Claude to generate SonarQube-style reports, now being built into an internal tool for use across projects in the org.',
      'NXT24: led the Innovators house team (Pune) in the annual 24-hour hackathon. Built a multi-agent orchestrator solo in Python on AWS Bedrock AgentCore.',
    ],
  },
  {
    id: 'tech-mahindra-microsoft',
    company: 'Tech Mahindra',
    companyDescription: 'Tech Mahindra. Project: Microsoft — Bing Ads platform',
    role: 'Senior Software Engineer',
    period: 'September 2023 – March 2025',
    location: 'Remote',
    bullets: [
      'Worked on the React frontend for risk and enforcement modules within Microsoft\'s Bing Ads platform — a large-scale, high-traffic adtech system serving millions of advertisers globally.',
      'Performance: cut first-load time by 40% through strategic code-splitting and lazy loading.',
      'DevOps: reduced CI pipeline build times by 20% through build configuration improvements.',
      'Rendering: improved load time of a graph-based component by up to 50% by virtualising it.',
      'Quality: introduced Husky pre-commit hooks and full TypeScript coverage for the Redux layer, enforcing type safety across the team codebase.',
    ],
  },
  {
    id: 'pwc',
    company: 'PwC India',
    companyDescription: 'Global professional services firm',
    role: 'Technology Consultant',
    period: 'September 2021 – September 2023',
    location: 'Remote',
    bullets: [
      'Led frontend development across D2C, B2C, and B2B e-commerce platforms for a major Indian retail conglomerate, and a suite of government digitisation projects.',
      'Delivered Next.js storefronts with device-specific experiences across web and mobile, and mentored junior engineers through implementation.',
      'Built and shipped cross-platform iOS and Android apps using React Native.',
      'Designed an optimistic update strategy for cart interactions, eliminating concurrency bugs and enabling real-time cross-device sync.',
      'Engineered a custom NextAuth.js integration to meet enterprise authentication requirements.',
      'Served as primary technical liaison with senior stakeholders.',
    ],
  },
  {
    id: 'infosys',
    company: 'Infosys',
    companyDescription: 'Global IT services firm',
    role: 'System Engineer',
    period: 'November 2020 – August 2021',
    location: 'Hybrid',
    bullets: [
      'Developed automation scripts for the Finacle Treasury banking platform.',
    ],
  },
]

export const consultingEngagements: ConsultingEngagement[] = []

export const projects: Project[] = [
  {
    id: 'wohna',
    name: 'Wohna',
    description: 'Marketplace connecting landlords and renters, in production with real Stripe payments, Sproof-signed tenancy contracts and bookings. More than 20k visitors worldwide in 5 months of production.',
    details: [
      'Built end to end: search and discovery, booking flow, landlord dashboard, OTP and Google OAuth, Stripe payments with webhooks and idempotent refunds, Sproof e-signing for legally binding cross-border tenancy agreements, a realtime chat system and a computer-vision classifier for automated floor-plan detection.',
      'Designed a multi-tenant rules system that handles conflicting landlord requirements as data, not branching code.',
      'Currently migrating the legacy backend into this codebase one domain at a time (bookings, payments, search, chat, user data), verifying each piece against production before cutover.',
    ],
    featured: true,
    url: 'https://wohna.eu',
    tech: ['Next.js', 'TypeScript', 'Neon Postgres', 'Neon Object Storage', 'Stripe', 'Sproof', 'Drizzle', 'Ably'],
    highlights: ['20k+ visitors in 5 months'],
  },
  {
    id: 'vishuddha-comics',
    name: 'Vishuddha Comics',
    description: 'Platform to read and discover indie comics. Always free for readers.',
    url: 'https://vishuddhacomics.in',
    tech: ['Next.js', 'Neon', 'Cloudinary'],
  },
  {
    id: 'eslint-plugin-contentful-migrations',
    name: 'eslint-plugin-contentful-migrations',
    description: 'Enforces GraphQL resolver annotations on Contentful + Cloudinary migration scripts. 75+ downloads.',
    url: 'https://www.npmjs.com/package/eslint-plugin-contentful-migrations',
    tech: ['ESLint', 'TypeScript'],
    highlights: ['75+ downloads'],
  },
  {
    id: 'pk-chai',
    name: 'PK Chai',
    description: 'Ordering system for a Kolkata eatery handling midnight delivery across 4 college hostels. Mobile-first admin panel with 30-minute slot batching and hostel-block grouping. Real users, real revenue.',
    url: 'https://pk-chai.vercel.app/',
    tech: ['Next.js', 'Neon DB', 'Tailwind CSS'],
  },
  {
    id: 'field-ops-pwa',
    name: 'Field Operations PWA',
    description: 'Offline-first PWA for mission-critical data capture in low-connectivity environments. Built on IndexedDB for local storage with background sync to a Node.js / MySQL backend — zero data loss during network intermittency. Includes live system monitoring dashboards and digitised form-capture workflows.',
    tech: ['PWA', 'IndexedDB', 'Node.js', 'MySQL'],
  },
  {
    id: 'eslint-plugin-redux-tsc',
    name: 'eslint-plugin-redux-tsc',
    description: 'Enforces typed Redux hooks for IntelliSense and type safety. 250+ downloads.',
    url: 'https://www.npmjs.com/package/eslint-plugin-redux-tsc',
    tech: ['ESLint', 'TypeScript', 'Node.js'],
    highlights: ['250+ downloads'],
  },
]

export const certifications: Certification[] = [
  { id: 'optimizely', name: 'Optimizely SaaS CMS Developer Certification', issuer: 'Optimizely' },
  { id: 'contentful', name: 'Contentful Certified Professional', issuer: 'Contentful' },
  { id: 'cloudinary', name: 'Cloudinary Certified Implementation Specialist', issuer: 'Cloudinary' },
  { id: 'azure', name: 'Microsoft Azure Fundamentals', issuer: 'Microsoft' },
]

export const awards: Award[] = [
  { id: 'merkle-make-it-real', name: 'Make it Real', issuer: 'Merkle' },
  { id: 'techm-pat', name: 'Pat on the back', issuer: 'Tech Mahindra' },
  { id: 'pwc-aab', name: 'Above and Beyond', issuer: 'PwC India' },
  { id: 'pwc-spot', name: 'Spot Award', issuer: 'PwC India' },
  { id: 'pwc-aab-team', name: 'Above and Beyond (Team)', issuer: 'PwC India' },
]

export const education: Education[] = [
  {
    id: 'jadavpur',
    institution: 'Jadavpur University',
    institutionDescription: 'One of India\'s top public engineering universities',
    degree: 'Bachelor of Engineering — Electrical Engineering',
    period: '2016 – 2020',
    location: 'Kolkata, India',
  },
]
