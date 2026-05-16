import type { VercelRequest, VercelResponse } from '@vercel/node';
import { sql } from '../_lib/db';
import { authenticateAdmin, hashPassword } from '../_lib/auth';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const admin = authenticateAdmin(req);
  if (!admin) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    // GET - List all tipsters
    if (req.method === 'GET') {
      const tipsters = await sql`
        SELECT t.*, 
          (SELECT COUNT(*) FROM betslips WHERE tipster_id = t.id) as total_slips,
          (SELECT COUNT(*) FROM betslips WHERE tipster_id = t.id AND status = 'won') as won_slips
        FROM tipsters t 
        ORDER BY t.created_at DESC
      `;
      return res.status(200).json({ tipsters });
    }

    // POST - Create new tipster
    if (req.method === 'POST') {
      const { name, username, bio, avatar, email, password } = req.body;

      if (!name || !username || !email || !password) {
        return res.status(400).json({ error: 'Name, username, email and password are required' });
      }

      // Check if username exists
      const existing = await sql`SELECT id FROM tipsters WHERE username = ${username}`;
      if (existing.length > 0) {
        return res.status(400).json({ error: 'Username already exists' });
      }

      // Create tipster
      const tipsterResult = await sql`
        INSERT INTO tipsters (name, username, bio, avatar, verified, status)
        VALUES (${name}, ${username}, ${bio || null}, ${avatar || null}, false, 'active')
        RETURNING *
      `;

      const tipster = tipsterResult[0];

      // Create tipster account
      const passwordHash = await hashPassword(password);
      await sql`
        INSERT INTO tipster_accounts (tipster_id, email, password_hash, status)
        VALUES (${tipster.id}, ${email}, ${passwordHash}, 'active')
      `;

      return res.status(201).json({ success: true, tipster });
    }

    // PUT - Update tipster
    if (req.method === 'PUT') {
      const { id, name, username, bio, avatar, verified, status } = req.body;

      if (!id) {
        return res.status(400).json({ error: 'Tipster ID is required' });
      }

      const updated = await sql`
        UPDATE tipsters 
        SET name = COALESCE(${name}, name),
            username = COALESCE(${username}, username),
            bio = COALESCE(${bio}, bio),
            avatar = COALESCE(${avatar}, avatar),
            verified = COALESCE(${verified}, verified),
            status = COALESCE(${status}, status),
            updated_at = NOW()
        WHERE id = ${id}
        RETURNING *
      `;

      if (updated.length === 0) {
        return res.status(404).json({ error: 'Tipster not found' });
      }

      return res.status(200).json({ success: true, tipster: updated[0] });
    }

    // DELETE - Remove tipster
    if (req.method === 'DELETE') {
      const { id } = req.query;

      if (!id) {
        return res.status(400).json({ error: 'Tipster ID is required' });
      }

      await sql`DELETE FROM tipsters WHERE id = ${id}`;
      return res.status(200).json({ success: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('Tipsters API error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
