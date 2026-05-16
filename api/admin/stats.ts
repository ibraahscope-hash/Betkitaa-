import type { VercelRequest, VercelResponse } from '@vercel/node';
import { sql } from '../_lib/db';
import { authenticateAdmin } from '../_lib/auth';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const admin = authenticateAdmin(req);
  if (!admin) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Total tipsters
    const tipsterCount = await sql`SELECT COUNT(*) as count FROM tipsters WHERE status = 'active'`;
    
    // Total betslips
    const slipCount = await sql`SELECT COUNT(*) as count FROM betslips`;
    
    // Total users (from neon_auth)
    let userCount = [{ count: 0 }];
    try {
      userCount = await sql`SELECT COUNT(*) as count FROM neon_auth."user"`;
    } catch {
      // Table might not exist yet
    }
    
    // Recent purchases
    const purchaseStats = await sql`
      SELECT 
        COUNT(*) as total_purchases,
        COALESCE(SUM(amount), 0) as total_revenue
      FROM purchases 
      WHERE status = 'completed'
    `;
    
    // Slips by status
    const slipsByStatus = await sql`
      SELECT status, COUNT(*) as count 
      FROM betslips 
      GROUP BY status
    `;
    
    // Recent activity
    const recentSlips = await sql`
      SELECT b.*, t.name as tipster_name, t.username as tipster_username
      FROM betslips b
      JOIN tipsters t ON b.tipster_id = t.id
      ORDER BY b.created_at DESC
      LIMIT 5
    `;

    // Win rate stats
    const winStats = await sql`
      SELECT 
        COUNT(CASE WHEN status = 'won' THEN 1 END) as won,
        COUNT(CASE WHEN status = 'lost' THEN 1 END) as lost,
        COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending
      FROM betslips
    `;

    return res.status(200).json({
      stats: {
        tipsters: parseInt(tipsterCount[0].count),
        betslips: parseInt(slipCount[0].count),
        users: parseInt(userCount[0].count),
        purchases: parseInt(purchaseStats[0].total_purchases),
        revenue: parseFloat(purchaseStats[0].total_revenue) || 0,
        slipsByStatus: slipsByStatus.reduce((acc: any, s: any) => {
          acc[s.status] = parseInt(s.count);
          return acc;
        }, {}),
        winStats: {
          won: parseInt(winStats[0].won) || 0,
          lost: parseInt(winStats[0].lost) || 0,
          pending: parseInt(winStats[0].pending) || 0
        }
      },
      recentSlips
    });
  } catch (error) {
    console.error('Admin stats error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
