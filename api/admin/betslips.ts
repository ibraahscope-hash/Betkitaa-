import type { VercelRequest, VercelResponse } from '@vercel/node';
import { sql } from '../_lib/db';
import { authenticateAdmin } from '../_lib/auth';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const admin = authenticateAdmin(req);
  if (!admin) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    // GET - List all betslips
    if (req.method === 'GET') {
      const slips = await sql`
        SELECT b.*, 
          t.name as tipster_name, 
          t.username as tipster_username,
          t.avatar as tipster_avatar
        FROM betslips b
        JOIN tipsters t ON b.tipster_id = t.id
        ORDER BY b.created_at DESC
      `;

      const slipsWithSelections = await Promise.all(
        slips.map(async (slip: any) => {
          const selections = await sql`
            SELECT * FROM betslip_selections WHERE betslip_id = ${slip.id}
          `;
          return { ...slip, selections };
        })
      );

      return res.status(200).json({ betslips: slipsWithSelections });
    }

    // PUT - Update betslip status (mark as won/lost/void)
    if (req.method === 'PUT') {
      const { id, status } = req.body;

      if (!id || !status) {
        return res.status(400).json({ error: 'ID and status are required' });
      }

      const updated = await sql`
        UPDATE betslips 
        SET status = ${status}, updated_at = NOW()
        WHERE id = ${id}
        RETURNING *
      `;

      if (updated.length === 0) {
        return res.status(404).json({ error: 'Betslip not found' });
      }

      // Update tipster's win rate and add to results
      const slip = updated[0];
      if (status === 'won' || status === 'lost') {
        // Add to tipster results
        await sql`
          INSERT INTO tipster_results (tipster_id, result)
          VALUES (${slip.tipster_id}, ${status === 'won' ? 'W' : 'L'})
        `;

        // Recalculate win rate
        const stats = await sql`
          SELECT 
            COUNT(CASE WHEN status = 'won' THEN 1 END) as won,
            COUNT(*) as total
          FROM betslips 
          WHERE tipster_id = ${slip.tipster_id} 
            AND status IN ('won', 'lost')
        `;

        const winRate = stats[0].total > 0 
          ? (parseInt(stats[0].won) / parseInt(stats[0].total) * 100)
          : 0;

        await sql`
          UPDATE tipsters 
          SET win_rate = ${winRate}, updated_at = NOW()
          WHERE id = ${slip.tipster_id}
        `;
      }

      return res.status(200).json({ success: true, betslip: updated[0] });
    }

    // DELETE - Remove betslip
    if (req.method === 'DELETE') {
      const { id } = req.query;

      if (!id) {
        return res.status(400).json({ error: 'Betslip ID is required' });
      }

      await sql`DELETE FROM betslips WHERE id = ${id}`;
      return res.status(200).json({ success: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('Admin betslips error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
