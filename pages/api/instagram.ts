import type { NextApiRequest, NextApiResponse } from 'next';
import { InstagramMedia } from 'types/Sections';
import fs from 'fs';
import path from 'path';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<InstagramMedia[] | { error: string }>
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
    
    if (!accessToken) {
      // Return cached data if no token
      const filePath = path.join(process.cwd(), 'public', 'cached', 'instagramMedia.json');
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const cached = JSON.parse(fileContents);
      return res.status(200).json(cached?.data || []);
    }
    
    // Fetch media from Instagram Graph API
    const response = await fetch(
      `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,permalink,thumbnail_url,timestamp&access_token=${accessToken}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch from Instagram API');
    }
    
    const data = await response.json();
    
    // Transform the data to match your InstagramMedia type
    const media: InstagramMedia[] = data.data.map((item: any) => ({
      id: item.id,
      media_type: item.media_type,
      media_url: item.media_url,
      permalink: item.permalink,
      caption: item.caption || '',
      timestamp: item.timestamp
    }));
    
    res.status(200).json(media);
  } catch (error) {
    console.error('Instagram API error:', error);
    // Fallback to cached data
    try {
      const filePath = path.join(process.cwd(), 'public', 'cached', 'instagramMedia.json');
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const cached = JSON.parse(fileContents);
      res.status(200).json(cached?.data || []);
    } catch {
      res.status(500).json({ error: 'Failed to fetch Instagram media' });
    }
  }
}