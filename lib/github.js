import { GITHUB_USER } from './config';

// Server-side fetch. Returns an array of repos, or null if GitHub could not be reached.
export async function fetchRepos() {
  try {
    const res = await fetch(`https://api.github.com/users/${encodeURIComponent(GITHUB_USER)}/repos?sort=pushed&per_page=20`, {
      headers: { Accept: 'application/vnd.github+json' },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data
      .filter((r) => !r.fork && !r.archived)
      .slice(0, 6)
      .map((r) => ({ id: r.id, name: r.name, description: r.description, language: r.language, url: r.html_url }));
  } catch {
    return null;
  }
}
