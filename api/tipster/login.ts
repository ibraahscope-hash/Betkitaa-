import type { VercelRequest, VercelResponse } from '@vercel/node';
import { sql } from '../_lib/db';
import { verifyPassword, generateToken } from '../_lib/auth';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const accounts = await sql`
      SELECT ta.*, t.name, t.username, t.avatar, t.verified, t.win_rate
      FROM tipster_accounts ta
      JOIN tipsters t ON ta.tipster_id = t.id
      WHERE ta.email = ${email} AND ta.status = 'active' AND t.status = 'active'
    `;

    if (accounts.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const account = accounts[0];
    const isValid = await verifyPassword(password, account.password_hash);

    if (!isValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateToken({
      id: account.id,
      tipster_id: account.tipster_id,
      email: account.email,
      type: 'tipster'
    });

    return res.status(200).json({
      success: true,
      token,
      tipster: {
        id: account.tipster_id,
        name: account.name,
        username: account.username,
        avatar: account.avatar,
        verified: account.verified,
        win_rate: account.win_rate
      }
    });
  } catch (error) {
    console.error('Tipster login error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
