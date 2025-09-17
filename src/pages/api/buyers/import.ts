import type { NextApiRequest, NextApiResponse } from 'next';
import { parse } from 'csv-parse/sync';
import { prisma } from '../../../src/lib/prisma';
import { createBuyerSchema } from '../../../src/lib/validators';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();
  const body = String(req.body?.csv || '');
  let records;
  try {
    records = parse(body, { columns: true, skip_empty_lines: true });
  } catch (e:any) {
    return res.status(400).json({ error: 'invalid csv: ' + String(e) });
  }
  if (records.length > 200) return res.status(400).json({ error: 'max 200 rows allowed' });

  const errors = [];
  const valid = [];
  for (let i=0;i<records.length;i++){
    const row = records[i];
    try {
      // normalize fields: split tags by comma
      if (typeof row.tags === 'string') row.tags = row.tags.split(',').map((t:string)=>t.trim()).filter(Boolean);
      const parsed = createBuyerSchema.parse(row);
      valid.push(parsed);
    } catch (e:any) {
      errors.push({ row: i+1, error: e?.message || JSON.stringify(e) });
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  // transactionally insert
  const ownerId = 'demo-user-id';
  const tx = await prisma.$transaction(async (prismaTx) => {
    const created = [];
    for (const v of valid) {
      const b = await prismaTx.buyer.create({ data: { ...v, ownerId }});
      await prismaTx.buyerHistory.create({ data: { buyerId: b.id, changedBy: ownerId, diff: { created: v } }});
      created.push(b);
    }
    return created;
  });

  return res.status(201).json({ inserted: tx.length });
}
