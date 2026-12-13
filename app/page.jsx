import HomeView from '@/components/HomeView';
import { PROJECTS } from '@/lib/projects';

// Server component: picks the data, the client component handles language + animations.
export default function HomePage() {
  return <HomeView projects={PROJECTS} />;
}
