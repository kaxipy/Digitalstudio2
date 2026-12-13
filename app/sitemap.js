import { SITE_URL } from '@/lib/config';
import { PROJECTS } from '@/lib/projects';

export default function sitemap() {
  const pages = ['', '/portfolio', '/pricing', '/contact', ...PROJECTS.map((p) => `/portfolio/${p.slug}`)];
  return pages.map((path) => ({ url: `${SITE_URL}${path}` }));
}
