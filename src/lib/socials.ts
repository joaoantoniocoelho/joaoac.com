export type SocialIconName =
  'x' | 'instagram' | 'linkedin' | 'github' | 'youtube' | 'tiktok' | 'email' | 'rss';

export type Social = { icon: SocialIconName; label: string; href: string };

export const X_URL = 'https://x.com/joaoac_dev';
export const INSTAGRAM_URL = 'https://instagram.com/joaoac_dev';

// The order here is the order they show up everywhere on the site.
export const SOCIALS: readonly Social[] = [
  { icon: 'x', label: 'x', href: X_URL },
  { icon: 'instagram', label: 'instagram', href: INSTAGRAM_URL },
  { icon: 'linkedin', label: 'linkedin', href: 'https://linkedin.com/in/joaoac' },
  { icon: 'github', label: 'github', href: 'https://github.com/joaoantoniocoelho' },
  { icon: 'youtube', label: 'youtube', href: 'https://www.youtube.com/@joaoac_dev' },
  { icon: 'tiktok', label: 'tiktok', href: 'https://www.tiktok.com/@joaoac_dev' },
];
