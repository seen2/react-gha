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
  name: 'Alex Morgan',
  monogram: 'AM',
  role: 'Creative developer',
  email: 'hello@example.com',
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    eyebrow: 'Demo portfolio / sample content',
    headline: 'A little more thought in every pixel.',
    introduction: 'I shape useful digital experiences with clear ideas, thoughtful details, and code that lasts.',
    image: '/images/demo-portrait.jpg',
    imageAlt: 'Portrait photo used for this sample portfolio',
  },
  about: {
    eyebrow: 'A bit about the approach',
    heading: 'Make it clear. Make it useful. Make it feel like someone cared.',
    paragraphs: [
      'This sample profile brings product thinking, visual design, and front-end craft into one place. The best work starts by understanding the people on the other side of the screen.',
      'Every name, project, metric, and destination here is demo content. The page is intentionally data-driven, so a real portfolio can make it its own without rebuilding the structure.',
    ],
  },
  highlights: [
    { value: '03', label: 'sample projects' },
    { value: '04', label: 'skill groups' },
    { value: '01', label: 'editable template' },
  ],
  skills: [
    { name: 'Product', items: ['Product thinking', 'User journeys', 'Prototyping'] },
    { name: 'Design', items: ['Interface design', 'Design systems', 'Accessibility'] },
    { name: 'Front end', items: ['TypeScript', 'React', 'CSS architecture'] },
    { name: 'Workflow', items: ['Git', 'Testing', 'Performance'] },
  ],
  projects: [
    {
      title: 'Fieldnotes',
      category: 'Product design / Dashboard',
      description: 'A calmer analytics workspace that turns busy reporting into a few useful next steps.',
      image: '/images/fieldnotes-dashboard.jpg',
      imageAlt: 'Laptop displaying an analytics dashboard with charts and metrics',
      tone: 'lime',
    },
    {
      title: 'Orbit identity',
      category: 'Visual identity / Art direction',
      description: 'A flexible visual language for a fictional creative studio, from first sketch to launch.',
      image: '/images/orbit-branding.jpg',
      imageAlt: 'Hands arranging printed visual design references on a desk',
      tone: 'blue',
    },
    {
      title: 'Common Ground',
      category: 'Web experience / Development',
      description: 'A welcoming digital home for a community program built around local connections.',
      image: '/images/studio-web.jpg',
      imageAlt: 'Bright workspace with a laptop displaying code',
      tone: 'coral',
    },
  ],
  contact: {
    eyebrow: 'Have something in mind?',
    heading: 'Let’s make the next good thing.',
    description: 'This contact destination is sample content. Swap in your email and profiles before publishing your portfolio.',
  },
  socialLinks: [
    { name: 'GitHub', href: 'https://github.com/' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { name: 'Dribbble', href: 'https://dribbble.com/' },
  ],
}