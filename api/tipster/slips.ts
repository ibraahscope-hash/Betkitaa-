import type { VercelRequest, VercelResponse } from '@vercel/node';
import { sql } from '../_lib/db';
import { authenticateTipster } from '../_lib/auth';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const tipster = authenticateTipster(req);
  if (!tipster) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    // GET - List tipster's slips
    if (req.method === 'GET') {
      const slips = await sql`
        SELECT * FROM betslips 
        WHERE tipster_id = ${tipster.tipster_id}
        ORDER BY created_at DESC
      `;

      const slipsWithSelections = await Promise.all(
        slips.map(async (slip: any) => {
          const selections = await sql`
            SELECT * FROM betslip_selections WHERE betslip_id = ${slip.id}
          `;
          return { ...slip, selections };
        })
      );

      return res.status(200).json({ slips: slipsWithSelections });
    }

    // POST - Create new slip
    if (req.method === 'POST') {
      const { 
        title, 
        description, 
        booking_code, 
        bookmaker, 
        total_odds, 
        stake_amount,
        potential_win,
        price, 
        is_free, 
        kickoff_time,
        selections 
      } = req.body;

      if (!title || !bookmaker || !total_odds || !kickoff_time) {
        return res.status(400).json({ 
          error: 'Title, bookmaker, total odds and kickoff time are required' 
        });
      }

      // Create betslip
      const slipResult = await sql`
        INSERT INTO betslips (
          tipster_id, title, description, booking_code, bookmaker, 
          total_odds, stake_amount, potential_win, price, is_free, kickoff_time, status
        )
        VALUES (
          ${tipster.tipster_id}, ${title}, ${description || null}, 
          ${booking_code || null}, ${bookmaker}, ${total_odds},
          ${stake_amount || null}, ${potential_win || null},
          ${price || 0}, ${is_free || false}, ${kickoff_time}, 'pending'
        )
        RETURNING *
      `;

      const slip = slipResult[0];

      // Add selections if provided
      if (selections && Array.isArray(selections)) {
        for (const sel of selections) {
          await sql`
            INSERT INTO betslip_selections (
              betslip_id, match_name, league, prediction, odds, match_time
            )
            VALUES (
              ${slip.id}, ${sel.match_name}, ${sel.league || null},
              ${sel.prediction}, ${sel.odds}, ${sel.match_time || null}
            )
          `;
        }
      }

      // Fetch complete slip with selections
      const completeSelections = await sql`
        SELECT * FROM betslip_selections WHERE betslip_id = ${slip.id}
      `;

      return res.status(201).json({ 
        success: true, 
        slip: { ...slip, selections: completeSelections } 
      });
    }

    // PUT - Update slip
    if (req.method === 'PUT') {
      const { 
        id, 
        title, 
        description, 
        booking_code, 
        bookmaker, 
        total_odds,
        stake_amount,
        potential_win,
        price, 
        is_free, 
        kickoff_time,
        status,
        selections 
      } = req.body;

      if (!id) {
        return res.status(400).json({ error: 'Slip ID is required' });
      }

      // Verify ownership
      const existing = await sql`
        SELECT * FROM betslips WHERE id = ${id} AND tipster_id = ${tipster.tipster_id}
      `;

      if (existing.length === 0) {
        return res.status(404).json({ error: 'Slip not found' });
      }

      const updated = await sql`
        UPDATE betslips 
        SET title = COALESCE(${title}, title),
            description = COALESCE(${description}, description),
            booking_code = COALESCE(${booking_code}, booking_code),
            bookmaker = COALESCE(${bookmaker}, bookmaker),
            total_odds = COALESCE(${total_odds}, total_odds),
            stake_amount = COALESCE(${stake_amount}, stake_amount),
            potential_win = COALESCE(${potential_win}, potential_win),
            price = COALESCE(${price}, price),
            is_free = COALESCE(${is_free}, is_free),
            kickoff_time = COALESCE(${kickoff_time}, kickoff_time),
            status = COALESCE(${status}, status),
            updated_at = NOW()
        WHERE id = ${id}
        RETURNING *
      `;

      // Update selections if provided
      if (selections && Array.isArray(selections)) {
        // Delete old selections
        await sql`DELETE FROM betslip_selections WHERE betslip_id = ${id}`;
        
        // Add new selections
        for (const sel of selections) {
          await sql`
            INSERT INTO betslip_selections (
              betslip_id, match_name, league, prediction, odds, match_time, result
            )
            VALUES (
              ${id}, ${sel.match_name}, ${sel.league || null},
              ${sel.prediction}, ${sel.odds}, ${sel.match_time || null},
              ${sel.result || 'pending'}
            )
          `;
        }
      }

      const completeSelections = await sql`
        SELECT * FROM betslip_selections WHERE betslip_id = ${id}
      `;

      return res.status(200).json({ 
        success: true, 
        slip: { ...updated[0], selections: completeSelections } 
      });
    }

    // DELETE - Remove slip
    if (req.method === 'DELETE') {
      const { id } = req.query;

      if (!id) {
        return res.status(400).json({ error: 'Slip ID is required' });
      }

      // Verify ownership
      const existing = await sql`
        SELECT * FROM betslips WHERE id = ${id} AND tipster_id = ${tipster.tipster_id}
      `;

      if (existing.length === 0) {
        return res.status(404).json({ error: 'Slip not found' });
      }

      await sql`DELETE FROM betslips WHERE id = ${id}`;
      return res.status(200).json({ success: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('Tipster slips API error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
