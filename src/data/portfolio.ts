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
  role: 'Full-stack Software Engineer',
  email: 'tiwarietc@gmail.com',
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    eyebrow: 'Software Engineer / AI & ML / Azure / Systems',
    headline: 'Engineering intelligent systems, from model to production.',
    introduction: 'Software Engineer building full-stack applications and intelligent systems across Java, Spring Boot, React, TypeScript, LangChain, LangGraph, Azure, and vector databases.',
    image: '/images/lokpati-tiwari.jpg',
    imageAlt: 'Portrait of Lokpati Tiwari',
  },
  about: {
    eyebrow: 'About Lokpati',
    heading: 'Strong foundations. Thoughtful software. Systems ready for production.',
    paragraphs: [
      'I am a Software Engineer who builds full-stack applications with Java, Spring Boot, React, TypeScript, JavaScript, and Node.js. At MetLife, I worked on the IDI/GCA project and progressed into a Software Engineer role, delivering practical software within an enterprise insurance environment.',
      'I work across engineering mathematics and AI/ML, with hands-on knowledge of LangChain and LangGraph, Azure infrastructure, vector databases, model tuning, and generative AI model creation. I also apply system design, design patterns, SDLC, Agile practices, API engineering, cloud deployment, and observability to build reliable systems end to end.',
    ],
  },
  experience: [
    {
      employer: 'MetLife',
      employerUrl: 'https://www.metlife.com/',
      title: 'Software Engineer · Full-stack Developer',
      period: '2025–Present',
      projects: ['GCA/CDF', 'IDI project' ],
    },
    {
      employer: 'Infosys Limited',
      employerUrl: 'https://www.infosys.com/',
      title: 'Associate Consultant · Full-stack Developer',
      period: '2023–2025',
      projects: ['Digital Communication: Configure Process and Quotation (CPQ)', 'Amex Lounge System'],
    },
    {
      employer: 'Tata Consultancy Services',
      employerUrl: 'https://www.tcs.com/',
      title: 'System Engineer · Full-stack Developer',
      period: '2021–2023',
      projects: ['Insurance and Banking', 'Claims Application'],
    },
  ],
  education: [
    {
      degree: 'Micro Master, 6.86x: Machine Learning with Python',
      institution: 'MITx Courses',
      institutionUrl: 'https://courses.edx.org/certificates/91739000e3d446c69a6c858b127e0121',
      period: 'Sep 2023 – Dec 2023',
    },
    {
      degree: 'Bachelor of Technology - BTech',
      institution: 'West Bengal University of Technology, Kolkata',
      institutionUrl: 'https://makautwb.ac.in/',
      period: '2016–2020',
    },
  ],
  highlights: [
    { value: 'Full stack', label: 'web & enterprise applications' },
    { value: 'AI / ML', label: 'agents, tuning & generative AI' },
    { value: 'Azure', label: 'infrastructure & cloud systems' },
  ],
  skills: [
    { name: 'Languages', items: ['Java', 'JavaScript', 'TypeScript', 'Python'] },
    { name: 'Web & backend', items: ['Spring Boot', 'React', 'Next.js', 'Node.js', 'REST APIs', 'JWT'] },
    { name: 'Mobile & state', items: ['React Native', 'Expo', 'Redux', 'Context API', 'Flutter', 'Bootstrap'] },
    { name: 'Data & cloud', items: ['MongoDB', 'SQL', 'PL/SQL', 'Azure', 'Vector databases', 'Vercel'] },
    { name: 'Engineering foundations', items: ['Engineering mathematics', 'System design', 'Design patterns', 'Data structures & algorithms', 'OOP', 'SDLC', 'Agile'] },
    { name: 'AI & tools', items: ['AI/ML', 'LangChain', 'LangGraph', 'Agent orchestration', 'Model tuning', 'Generative AI model creation', 'GH-300', 'GH-600', 'GitHub Copilot', 'Git & GitHub', 'JIRA', 'Linux', 'VS Code'] },
  ],
  projects: [
    {
      title: 'Full Stack Web Development',
      category: 'Next.js / TypeScript',
      description: 'A full-stack Todo application built with Next.js and TypeScript.',
      href: 'https://github.com/seen2/next-ts-todo',
      tone: 'lime',
    },
    {
      title: 'Mobile App Development',
      category: 'React Native / TypeScript',
      description: 'A mobile Todo application built with React Native and TypeScript.',
      href: 'https://github.com/seen2/rn-ts-todo',
      image: '/images/react-icon.svg',
      imageAlt: 'React logo',
      tone: 'blue',
    },
    {
      title: 'Data Structure',
      category: 'Python / Data structures & algorithms',
      description: 'Python implementations and examples of common data structures.',
      href: 'https://github.com/seen2/Python/tree/master/DataStructure',
      image: '/images/data-structure-tree.png',
      imageAlt: 'Tree diagram illustrating a computer science data structure',
      tone: 'coral',
    },
  ],
  contact: {
    eyebrow: 'Open to engineering opportunities',
    heading: 'Let’s build intelligent systems that work in production.',
    description: 'Interested in software engineering roles and collaborations across full-stack development, AI/ML, agent systems, Azure infrastructure, and generative AI.',
  },
  socialLinks: [
    { name: 'GitHub', href: 'https://github.com/seen2' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/lokpati-tiwari' },
  ],
}