import type { NextApiRequest, NextApiResponse } from 'next';
import { InstagramMedia } from 'types/Sections';

// This is a simplified example. In a real implementation, you would:
// 1. Use Instagram Basic Display API or Graph API with proper authentication
// 2. Store access tokens securely (environment variables)
// 3. Implement token refresh logic

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<InstagramMedia[]>
) {
  try {
    // Replace with your Instagram access token
    const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
    
    if (!accessToken) {
      throw new Error('Instagram access token not found');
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
    // Return empty array instead of error to handle gracefully on client
    res.status(200).json([]);
  }
}