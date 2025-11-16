import type { NextApiRequest, NextApiResponse } from 'next';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  homepage: string | null;
  language: string | null;
  updated_at: string;
}

interface Project {
  name: string;
  summary: string;
  stars: number;
  forks: number;
  link: {
    github: string;
    web: string;
  };
  language?: string;
  updatedAt?: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Project[] | { error: string }>
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const username = 'dnyaneshwarshekade';
    const token = process.env.GITHUB_TOKEN;
    
    const headers: HeadersInit = {
      'Accept': 'application/vnd.github.v3+json',
    };
    
    if (token) {
      headers['Authorization'] = `token ${token}`;
    }

    const response = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`,
      { headers }
    );

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }

    const repos: GitHubRepo[] = await response.json();

    const projects: Project[] = repos
      .filter((repo) => repo.stargazers_count > 0 || repo.forks_count > 0)
      .map((repo) => ({
        name: repo.name,
        summary: repo.description || 'No description available',
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        link: {
          github: repo.html_url,
          web: repo.homepage || '',
        },
        language: repo.language || undefined,
        updatedAt: repo.updated_at,
      }))
      .sort((a, b) => b.stars - a.stars);

    res.status(200).json(projects);
  } catch (error) {
    console.error('GitHub API error:', error);
    res.status(500).json({ error: 'Failed to fetch GitHub projects' });
  }
}

