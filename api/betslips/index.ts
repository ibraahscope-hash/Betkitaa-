import type { VercelRequest, VercelResponse } from '@vercel/node';
import { sql } from '../_lib/db';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { tipster_id, status, is_free } = req.query;

    let query = `
      SELECT b.*, 
        t.name as tipster_name, 
        t.username as tipster_username,
        t.avatar as tipster_avatar,
        t.verified as tipster_verified,
        t.win_rate as tipster_win_rate
      FROM betslips b
      JOIN tipsters t ON b.tipster_id = t.id
      WHERE t.status = 'active'
    `;

    const conditions: string[] = [];
    const params: any[] = [];

    if (tipster_id) {
      conditions.push(`b.tipster_id = $${params.length + 1}`);
      params.push(tipster_id);
    }

    if (status) {
      conditions.push(`b.status = $${params.length + 1}`);
      params.push(status);
    }

    if (is_free === 'true') {
      conditions.push(`b.is_free = true`);
    }

    // Get betslips with kickoff in future or recent
    const betslips = await sql`
      SELECT b.*, 
        t.name as tipster_name, 
        t.username as tipster_username,
        t.avatar as tipster_avatar,
        t.verified as tipster_verified,
        t.win_rate as tipster_win_rate
      FROM betslips b
      JOIN tipsters t ON b.tipster_id = t.id
      WHERE t.status = 'active'
      ORDER BY b.kickoff_time ASC
    `;

    // Get selections for each betslip
    const betslipsWithSelections = await Promise.all(
      betslips.map(async (slip: any) => {
        const selections = await sql`
          SELECT * FROM betslip_selections WHERE betslip_id = ${slip.id}
        `;
        return { ...slip, selections };
      })
    );

    return res.status(200).json({ betslips: betslipsWithSelections });
  } catch (error) {
    console.error('Betslips API error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
