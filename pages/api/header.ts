import type { NextApiRequest, NextApiResponse } from 'next';
import fs from 'fs';
import path from 'path';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const filePath = path.join(process.cwd(), 'public', 'data', 'header.json');
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const headerData = JSON.parse(fileContents);
    res.status(200).json(headerData);
  } catch (error) {
    console.error('Header data error:', error);
    res.status(500).json({ error: 'Failed to load header data' });
  }
}

