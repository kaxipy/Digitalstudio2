import PortfolioView from '@/components/PortfolioView';
import { PROJECTS } from '@/lib/projects';
import { fetchRepos } from '@/lib/github';

export const metadata = { title: 'ნამუშევრები | Portfolio Procjects' };

// Server-side fetching: the GitHub list is loaded on the server (cached for an hour).
export default async function PortfolioPage() {
  const repos = await fetchRepos();
  return <PortfolioView projects={PROJECTS} repos={repos} />;
}
