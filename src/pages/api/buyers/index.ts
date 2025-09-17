import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '../../../src/lib/prisma';
import { createBuyerSchema } from '../../../src/lib/validators';
import { z } from 'zod';

// Simple in-memory rate limit per IP
const RATE_LIMIT: Record<string, {count:number, ts:number}> = {};

function rateLimit(ip: string) {
  const now = Date.now();
  const entry = RATE_LIMIT[ip] ?? {count:0, ts: now};
  if (now - entry.ts > 60000) { entry.count = 0; entry.ts = now; }
  entry.count += 1;
  RATE_LIMIT[ip] = entry;
  return entry.count <= 30; // allow 30 req/min
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'local';
  if (!rateLimit(String(ip))) return res.status(429).json({ error: 'rate_limited' });

  if (req.method === 'POST') {
    try {
      const parsed = createBuyerSchema.parse(req.body);
      // attach demo owner
      const ownerId = 'demo-user-id';
      const b = await prisma.buyer.create({ data: { ...parsed, ownerId }});
      await prisma.buyerHistory.create({ data: { buyerId: b.id, changedBy: ownerId, diff: { created: parsed } }});
      return res.status(201).json(b);
    } catch (e: any) {
      if (e?.errors) return res.status(400).json({ error: e.errors });
      return res.status(400).json({ error: String(e) });
    }
  }

  // For export/list: simple filtered export if ?export=1
  if (req.method === 'GET') {
    const q = String(req.query.q || '');
    const where:any = {};
    if (q) where.OR = [{ fullName: { contains: q }}, {phone: { contains: q }}, {email: { contains: q }}];
    const buyers = await prisma.buyer.findMany({ where, orderBy: { updatedAt: 'desc' }});
    return res.status(200).json(buyers);
  }

  res.setHeader('Allow', ['GET','POST']);
  res.status(405).end('Method not allowed');
}
