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
  image: string
  imageAlt: string
  tone: 'lime' | 'blue' | 'coral'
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
  name: 'Sintu Tiwari',
  monogram: 'ST',
  role: 'Software Engineer',
  email: 'imailtiwari@gmail.com',
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    eyebrow: 'AI/ML / Full stack / Azure',
    headline: 'Engineering intelligent systems, end to end.',
    introduction: 'I connect engineering mathematics and machine learning with backend services, frontend products, agent orchestration, and production-ready Azure infrastructure.',
    image: '/images/demo-portrait.jpg',
    imageAlt: 'Portrait of Sintu Tiwari',
  },
  about: {
    eyebrow: 'Engineering across the stack',
    heading: 'Strong foundations. Thoughtful software. Systems ready for production.',
    paragraphs: [
      'I work across software engineering, applied AI/ML, and the mathematics behind reliable systems. Foundations in linear algebra, probability, optimization, and numerical methods help me reason about models, algorithms, and engineering trade-offs.',
      'I build backend services and frontend applications, orchestrate AI agents and tools, and deploy cloud workloads on Azure. The project cards below are representative concepts; replace them with verified case studies from your own work.',
    ],
  },
  highlights: [
    { value: 'AI/ML', label: 'applied intelligence' },
    { value: 'E2E', label: 'full-stack engineering' },
    { value: 'Azure', label: 'cloud infrastructure' },
  ],
  skills: [
    { name: 'Engineering mathematics', items: ['Linear algebra', 'Probability & statistics', 'Optimization & numerical methods'] },
    { name: 'AI / ML', items: ['Machine learning', 'Model evaluation', 'LLM applications'] },
    { name: 'Full stack engineering', items: ['Backend services & APIs', 'Frontend applications', 'System integration'] },
    { name: 'Agents & Azure', items: ['AI agent orchestration', 'Azure cloud infrastructure', 'Deployment & observability'] },
  ],
  projects: [
    {
      title: 'Agentic Knowledge Assistant',
      category: 'AI/ML / Agent orchestration',
      description: 'Illustrative case study: coordinate specialized agents, scoped tools, and backend services to handle multi-step knowledge workflows.',
      image: '/images/fieldnotes-dashboard.jpg',
      imageAlt: 'Laptop displaying an analytics dashboard with charts and metrics',
      tone: 'lime',
    },
    {
      title: 'Azure Model Gateway',
      category: 'AI/ML / Azure infrastructure',
      description: 'Illustrative case study: serve versioned models behind secure APIs with evaluation gates, deployment automation, and observability.',
      image: '/images/orbit-branding.jpg',
      imageAlt: 'Hands arranging printed visual design references on a desk',
      tone: 'blue',
    },
    {
      title: 'Engineering Computation Studio',
      category: 'Engineering mathematics / Full stack',
      description: 'Illustrative case study: explore numerical simulations and optimization runs through an interactive, data-rich web application.',
      image: '/images/studio-web.jpg',
      imageAlt: 'Bright workspace with a laptop displaying code',
      tone: 'coral',
    },
  ],
  contact: {
    eyebrow: 'Open to engineering opportunities',
    heading: 'Let’s build intelligent systems that work in production.',
    description: 'Interested in software engineering roles and collaborations across AI/ML, agent workflows, full-stack systems, and Azure infrastructure.',
  },
  socialLinks: [
    { name: 'GitHub', href: 'https://github.com/' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { name: 'Dribbble', href: 'https://dribbble.com/' },
  ],
}