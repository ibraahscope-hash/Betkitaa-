import type { VercelRequest, VercelResponse } from '@vercel/node';
import { sql } from '../_lib/db';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { id } = req.query;

    // Get single tipster
    if (id) {
      const tipsters = await sql`
        SELECT t.*,
          (SELECT COUNT(*) FROM betslips WHERE tipster_id = t.id) as total_slips,
          (SELECT COUNT(*) FROM betslips WHERE tipster_id = t.id AND status = 'won') as won_slips
        FROM tipsters t
        WHERE t.id = ${id} AND t.status = 'active'
      `;

      if (tipsters.length === 0) {
        return res.status(404).json({ error: 'Tipster not found' });
      }

      // Get last 10 results
      const results = await sql`
        SELECT result FROM tipster_results 
        WHERE tipster_id = ${id}
        ORDER BY created_at DESC
        LIMIT 10
      `;

      return res.status(200).json({ 
        tipster: { 
          ...tipsters[0], 
          last_results: results.map((r: any) => r.result) 
        } 
      });
    }

    // Get all tipsters
    const tipsters = await sql`
      SELECT t.*,
        (SELECT COUNT(*) FROM betslips WHERE tipster_id = t.id) as total_slips,
        (SELECT COUNT(*) FROM betslips WHERE tipster_id = t.id AND status = 'won') as won_slips
      FROM tipsters t
      WHERE t.status = 'active'
      ORDER BY t.followers DESC, t.win_rate DESC
    `;

    // Get last 10 results for each tipster
    const tipstersWithResults = await Promise.all(
      tipsters.map(async (tipster: any) => {
        const results = await sql`
          SELECT result FROM tipster_results 
          WHERE tipster_id = ${tipster.id}
          ORDER BY created_at DESC
          LIMIT 10
        `;
        return { 
          ...tipster, 
          last_results: results.map((r: any) => r.result) 
        };
      })
    );

    return res.status(200).json({ tipsters: tipstersWithResults });
  } catch (error) {
    console.error('Tipsters API error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
