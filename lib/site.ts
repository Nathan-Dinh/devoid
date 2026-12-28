// The creator details were not supplied, so the placeholders stay explicit.
// Replace creator, githubUrl, and contactEmail with the real values.
export const siteConfig = {
  name: 'Devoid',
  creator: '[Your Name]',
  githubUrl: null as string | null,
  contactEmail: null as string | null,
  tagline: 'Customize the Descent. Survive the Depths.',
  description:
    'A top-down pixel-art roguelike with deep narrative lore where players configure dungeon generation parameters before every run.',
} as const

export const navLinks = [
  { label: 'Sandbox', href: '#sandbox' },
  { label: 'Pillars', href: '#pillars' },
  { label: 'Dev Log', href: '#devlog' },
  { label: 'Gallery', href: '#gallery' },
] as const
