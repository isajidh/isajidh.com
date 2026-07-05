export type Project = {
  title: string;
  excerpt: string;
  category: 'Optimizely' | 'Technology' | 'Development';
  year: string;
  href: string;
};

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const profile = {
  name: 'Graham',
  subtitle: 'Optimizely, technology, and development.',
  intro:
    'I write about building practical, content-driven websites with a clean visual system and a strong focus on useful interactions.',
  topics: ['Optimizely', 'Technology', 'Development'],
};

export const projects: Project[] = [
  {
    title: 'Reusable Template Engine',
    excerpt: 'A configurable portfolio structure powered by external content and site settings.',
    category: 'Development',
    year: '2026',
    href: '/projects',
  },
  {
    title: 'Optimizely Workflow Notes',
    excerpt: 'Practical notes and implementation patterns for working with Optimizely projects.',
    category: 'Optimizely',
    year: '2026',
    href: '/projects',
  },
  {
    title: 'Frontend Content Systems',
    excerpt: 'A study of how to separate content, configuration, and presentation layers.',
    category: 'Technology',
    year: '2025',
    href: '/projects',
  },
];

export const testimonials = [
  {
    quote:
      'Thoughtful, structured, and dependable — the kind of work that makes a project easier to maintain.',
    name: 'Ibrar Hussain',
    title: 'Colleague',
    company: 'Engineering Team',
  },
];
