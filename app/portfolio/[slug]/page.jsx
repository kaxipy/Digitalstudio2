import { notFound } from 'next/navigation';
import ProjectDetail from '@/components/ProjectDetail';
import { PROJECTS, getProject } from '@/lib/projects';

// Pre-render /portfolio/barbershop and /portfolio/cafe-bakery; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  return { title: project ? project.title : 'Portfolio' };
}

// Dynamic route: /portfolio/[slug]
export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return <ProjectDetail project={project} />;
}
