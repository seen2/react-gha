export interface NavigationItem {
  label: string
  href: string
}

export interface SocialLink {
  name: string
  href: string
}

export interface Project {
  title: string
  category: string
  description: string
  href: string
  image?: string
  imageAlt?: string
  tone: 'lime' | 'blue' | 'coral'
}

export interface ExperienceEntry {
  employer: string
  employerUrl: string
  title: string
  period: string
  projects: string[]
}

export interface EducationEntry {
  degree: string
  institution: string
  institutionUrl: string
  period: string
}

export interface PortfolioData {
  name: string
  monogram: string
  role: string
  email: string
  navigation: NavigationItem[]
  hero: {
    eyebrow: string
    headline: string
    introduction: string
    image: string
    imageAlt: string
  }
  about: {
    eyebrow: string
    heading: string
    paragraphs: string[]
  }
  experience: ExperienceEntry[]
  education: EducationEntry[]
  highlights: { value: string; label: string }[]
  skills: { name: string; items: string[] }[]
  projects: Project[]
  contact: {
    eyebrow: string
    heading: string
    description: string
  }
  socialLinks: SocialLink[]
}

export const portfolio: PortfolioData = {
  name: 'Lokpati Tiwari',
  monogram: 'LT',
  role: 'Full-Stack Software Engineer',
  email: 'tiwarietc@gmail.com',
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'GitHub', href: 'https://github.com/seen2' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/lokpati-tiwari' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    eyebrow: 'Full-Stack Software Engineering · AI/ML & Agent Systems · Azure',
    headline: 'Engineering intelligent systems, from model to production.',
    introduction:
      'I build scalable full-stack applications and AI-driven systems across Java, Spring Boot, React, TypeScript, LangGraph, vector databases, and Azure.',
    image: '/images/lokpati-tiwari.jpg',
    imageAlt: 'Portrait of Lokpati Tiwari',
  },
  about: {
    eyebrow: 'About Lokpati',
    heading: 'Strong foundations. Thoughtful software. Systems built for production.',
    paragraphs: [
      'I am a Full-Stack Software Engineer specializing in Java, Spring Boot, React, TypeScript, and Node.js. Currently at MetLife, I architect and deliver enterprise software solutions for the IDI and GCA platforms within high-reliability insurance environments.',
      'Grounded in engineering mathematics and machine learning fundamentals, I build and deploy production AI systems—spanning generative AI model development, model fine-tuning, LangChain and LangGraph agent orchestration, and vector databases on Azure. Combining sound mathematical modeling with system design, clean API engineering, and observability, I turn complex requirements into dependable, end-to-end software.',
    ],
  },
  experience: [
    {
      employer: 'MetLife',
      employerUrl: 'https://www.metlife.com/',
      title: 'Software Engineer · Full-Stack Developer',
      period: '2025 – Present',
      projects: ['GCA / CDF Enterprise Platform', 'IDI Application Suite'],
    },
    {
      employer: 'Infosys Limited',
      employerUrl: 'https://www.infosys.com/',
      title: 'Associate Consultant · Full-Stack Developer',
      period: '2023 – 2025',
      projects: [
        'Digital Communication: Configure, Price, Quote (CPQ)',
        'Amex Lounge Management System',
      ],
    },
    {
      employer: 'Tata Consultancy Services',
      employerUrl: 'https://www.tcs.com/',
      title: 'Systems Engineer · Full-Stack Developer',
      period: '2021 – 2023',
      projects: [
        'Insurance & Banking Core Solutions',
        'Claims Processing Application',
      ],
    },
  ],
  education: [
    {
      degree: 'MicroMasters® Program in Statistics and Data Science (6.86x: Machine Learning with Python)',
      institution: 'MITx',
      institutionUrl: 'https://courses.edx.org/certificates/91739000e3d446c69a6c858b127e0121',
      period: 'Sep 2023 – Dec 2023',
    },
    {
      degree: 'Bachelor of Technology (B.Tech)',
      institution: 'Maulana Abul Kalam Azad University of Technology (WBUT), Kolkata',
      institutionUrl: 'https://makautwb.ac.in/',
      period: '2016 – 2020',
    },
  ],
  highlights: [
    { value: 'Full-Stack', label: 'Enterprise web & API architecture' },
    { value: 'AI & ML', label: 'Model creation, tuning & agent orchestration' },
    { value: 'Cloud & Azure', label: 'Scalable deployment & observability' },
  ],
  skills: [
    {
      name: 'Languages',
      items: ['Java', 'TypeScript', 'JavaScript', 'Python', 'SQL', 'PL/SQL'],
    },
    {
      name: 'Frontend & Mobile',
      items: ['React', 'Next.js', 'React Native', 'Expo', 'Flutter', 'Redux', 'Context API'],
    },
    {
      name: 'Backend & APIs',
      items: ['Spring Boot', 'Node.js', 'REST APIs', 'JWT Authentication'],
    },
    {
      name: 'Data & Cloud',
      items: ['Microsoft Azure', 'Vector Databases', 'MongoDB', 'PostgreSQL / SQL', 'Vercel'],
    },
    {
      name: 'AI, ML & Agent Systems',
      items: [
        'Generative AI Model Development',
        'Model Fine-Tuning',
        'LangChain & LangGraph',
        'Multi-Agent Orchestration',
        'GitHub Copilot (GH-300 / GH-600)',
      ],
    },
    {
      name: 'Engineering Foundations',
      items: [
        'Engineering Mathematics',
        'System Design',
        'Design Patterns',
        'Data Structures & Algorithms',
        'Git & GitHub',
        'CI/CD & SDLC',
        'Agile / JIRA',
        'Linux',
      ],
    },
  ],
  projects: [
    {
      title: 'Full-Stack Task Manager',
      category: 'Next.js · TypeScript',
      description:
        'End-to-end task management web application featuring type-safe state handling, clean component architecture, and responsive UI.',
      href: 'https://github.com/seen2/next-ts-todo',
      tone: 'lime',
    },
    {
      title: 'Cross-Platform Mobile Task App',
      category: 'React Native · TypeScript',
      description:
        'Native mobile productivity application built with React Native and TypeScript, optimized for smooth mobile interactions and offline-first state.',
      href: 'https://github.com/seen2/rn-ts-todo',
      image: '/images/react-icon.svg',
      imageAlt: 'React logo',
      tone: 'blue',
    },
    {
      title: 'Data Structures & Algorithms Library',
      category: 'Python · Computer Science',
      description:
        'Clean, well-documented Python implementations of foundational data structures—including trees, graphs, and traversal algorithms.',
      href: 'https://github.com/seen2/Python/tree/master/DataStructure',
      image: '/images/data-structure-tree.png',
      imageAlt: 'Tree diagram illustrating a computer science data structure',
      tone: 'coral',
    },
  ],
  contact: {
    eyebrow: 'Open to Engineering Opportunities',
    heading: 'Let’s build intelligent systems that work in production.',
    description:
      'Available for software engineering roles and technical collaborations in full-stack development, AI/ML model engineering, agent systems, and Azure cloud architecture.',
  },
  socialLinks: [
    { name: 'GitHub', href: 'https://github.com/seen2' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/lokpati-tiwari' },
  ],
}