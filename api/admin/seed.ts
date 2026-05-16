import type { VercelRequest, VercelResponse } from '@vercel/node';
import { sql } from '../_lib/db';
import { hashPassword } from '../_lib/auth';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Check if admin already exists
    const existing = await sql`SELECT id FROM admin_users LIMIT 1`;
    
    if (existing.length > 0) {
      return res.status(400).json({ error: 'Admin already exists. Use login instead.' });
    }

    // Create default super admin
    const passwordHash = await hashPassword('admin123');
    
    const admin = await sql`
      INSERT INTO admin_users (email, password_hash, name, role, status)
      VALUES ('admin@betkitaa.com', ${passwordHash}, 'Super Admin', 'super_admin', 'active')
      RETURNING id, email, name, role
    `;

    return res.status(201).json({
      success: true,
      message: 'Default admin created',
      admin: admin[0],
      credentials: {
        email: 'admin@betkitaa.com',
        password: 'admin123'
      }
    });
  } catch (error) {
    console.error('Seed admin error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
