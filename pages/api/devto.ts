import type { NextApiRequest, NextApiResponse } from 'next';

interface Article {
  id: number;
  title: string;
  description: string;
  url: string;
  published_at: string;
  public_reactions_count: number;
  tag_list: string[];
  reading_time_minutes: number;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Article[] | { error: string }>
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const username = req.query.username as string || 'dnyaneshwarshekade';
    const page = req.query.page as string || '1';
    const apiKey = process.env.DEV_COMMUNITY_API_KEY;

    const headers: HeadersInit = {
      'Accept': 'application/json',
    };

    if (apiKey) {
      headers['api-key'] = apiKey;
    }

    const response = await fetch(
      `https://dev.to/api/articles?username=${username}&page=${page}&per_page=30`,
      { headers }
    );

    if (!response.ok) {
      throw new Error(`Dev.to API error: ${response.status}`);
    }

    const articles: Article[] = await response.json();

    res.status(200).json(articles);
  } catch (error) {
    console.error('Dev.to API error:', error);
    res.status(500).json({ error: 'Failed to fetch Dev.to articles' });
  }
}

