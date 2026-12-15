import type { Profile } from '../types'

// Live Google Doc — edit the doc, no redeploy needed.
export const RESUME_URL =
  'https://docs.google.com/document/d/1HGfgif30Edgy8WVwuetdDwqsoJqQM-zfslUn0jbyC1c/preview'

export const profile: Profile = {
  name: 'Mayank Jhunjhunwala',
  title: 'Senior Fullstack Engineer',
  tagline: 'I build things because they need to exist.',
  location: 'Kolkata, India',
  email: 'jjmayank98@gmail.com',
  shortBio: 'Senior Software Engineer · 6 years · React, Next.js, TypeScript, Node.js · Frontend lead at Merkle (Dentsu) · Ex-Microsoft Bing Ads, PwC · Author of a Next.js book · Open to international remote roles.',
  bio: `I'm a Senior Software Engineer based in Kolkata with six years of experience building and scaling high-performance web applications across e-commerce, adtech, hospitality, and defence. At Merkle (Dentsu) I lead frontend delivery on enterprise client platforms and the development tribe's AI initiatives, including an internal code quality analyser built on Claude. Previously I rebuilt the Leading Hotels of the World platform as its sole fullstack engineer.

I started at 3.5 LPA and grew 7x in my first five years — not through a plan, but by consistently shipping things that mattered and staying curious enough to keep learning.

I write technical content, wrote a book on Next.js and React, publish open-source ESLint plugins, and build products outside of work, like Wohna, a rental marketplace in production with real Stripe payments. I'm looking for international remote roles or contracts where I'm treated as a peer, not cheap labour.`,
  availability: 'Open to international remote roles and contracts·',
  socials: [
    {
      platform: 'LinkedIn',
      url: 'https://www.linkedin.com/in/mayankc137/',
      handle: 'mayankc137',
    },
    {
      platform: 'GitHub',
      url: 'https://github.com/Manku27',
      handle: 'Manku27',
    },
    {
      platform: 'Gmail',
      url: 'mailto:jjmayank98@gmail.com',
      handle: 'jjmayank98@gmail.com',
    },
    {
      platform: 'YouTube',
      url: 'https://www.youtube.com/@mankuDevJS',
      handle: '@mankuDevJS',
    },
    {
      platform: 'Medium',
      url: 'https://medium.com/@jjmayank98',
      handle: '@jjmayank98',
    },
    {
      platform: 'WhatsApp',
      url: 'https://wa.me/917477367506',
      handle: '+91 7477367506',
    },
    {
      platform: 'Discord',
      url: 'https://discord.com/users/mank.you',
      handle: 'mank.you',
    },
  ],
  skills: [
    {
      category: 'Languages',
      items: ['TypeScript', 'JavaScript (ES6+)', 'Python', 'HTML5', 'CSS3'],
    },
    {
      category: 'Frameworks & Libraries',
      items: ['React', 'Next.js', 'Redux Toolkit', 'Node.js', 'React Native', 'Radix UI', 'Tailwind CSS', 'next-intl'],
    },
    {
      category: 'CMS & Cloud',
      items: ['Contentful', 'Cloudinary', 'AEM', 'AWS (AppSync, Lambda)', 'Vercel', 'Azure', 'Neon (Postgres, Object Storage)'],
    },
    {
      category: 'Tooling',
      items: ['ESLint (custom plugins)', 'Husky', 'CI/CD', 'PWA architecture', 'Vitest', 'React Testing Library'],
    },
    {
      category: 'Data & Integrations',
      items: ['Drizzle ORM', 'IndexedDB', 'Zod', 'NextAuth', 'Stripe', 'Ably (realtime)'],
    },
    {
      category: 'AI & Agents',
      items: ['Claude', 'AWS Bedrock AgentCore', 'Multi-agent orchestration'],
    },
  ],
}
