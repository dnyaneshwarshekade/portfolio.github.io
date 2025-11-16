import type { NextApiRequest, NextApiResponse } from 'next';
import fs from 'fs';
import path from 'path';

interface DribbbleShot {
  id: number;
  title: string;
  description: string;
  html_url: string;
  images: {
    normal: string;
    hidpi: string;
    two_x: string;
  };
  tags: string[];
  published_at: string;
  updated_at: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<DribbbleShot[] | { error: string }>
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const accessToken = process.env.DRIBBBLE_ACCESS_TOKEN;

    if (!accessToken) {
      // Return cached data if no token
      const filePath = path.join(process.cwd(), 'public', 'cached', 'dribbbleShots.json');
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const cached = JSON.parse(fileContents);
      return res.status(200).json(cached || []);
    }

    const response = await fetch(
      'https://api.dribbble.com/v2/user/shots',
      {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Accept': 'application/json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Dribbble API error: ${response.status}`);
    }

    const shots: DribbbleShot[] = await response.json();

    res.status(200).json(shots);
  } catch (error) {
    console.error('Dribbble API error:', error);
    // Fallback to cached data
    try {
      const filePath = path.join(process.cwd(), 'public', 'cached', 'dribbbleShots.json');
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const cached = JSON.parse(fileContents);
      res.status(200).json(cached || []);
    } catch {
      res.status(500).json({ error: 'Failed to fetch Dribbble shots' });
    }
  }
}

