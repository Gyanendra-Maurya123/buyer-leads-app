import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '../../../src/lib/prisma';
import { createBuyerSchema } from '../../../src/lib/validators';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const id = String(req.query.id);
  const ownerId = 'demo-user-id';
  if (req.method === 'GET') {
    const b = await prisma.buyer.findUnique({ where: { id }});
    if (!b) return res.status(404).json({ error: 'not found' });
    return res.status(200).json(b);
  }

  if (req.method === 'PUT') {
    const existing = await prisma.buyer.findUnique({ where: { id }});
    if (!existing) return res.status(404).json({ error: 'not found' });
    if (existing.ownerId !== ownerId) return res.status(403).json({ error: 'forbidden' });
    // concurrency check
    const clientUpdated = req.body.updatedAt;
    if (clientUpdated && new Date(clientUpdated).getTime() !== new Date(existing.updatedAt).getTime()) {
      return res.status(409).json({ error: 'stale' });
    }
    try {
      const parsed = createBuyerSchema.parse(req.body);
      const updated = await prisma.buyer.update({ where: { id }, data: parsed });
      await prisma.buyerHistory.create({ data: { buyerId: id, changedBy: ownerId, diff: { before: existing, after: updated } }});
      return res.status(200).json(updated);
    } catch (e:any) {
      return res.status(400).json({ error: String(e) });
    }
  }

  if (req.method === 'DELETE') {
    const existing = await prisma.buyer.findUnique({ where: { id }});
    if (!existing) return res.status(404).json({ error: 'not found' });
    if (existing.ownerId !== ownerId) return res.status(403).json({ error: 'forbidden' });
    await prisma.buyer.delete({ where: { id }});
    return res.status(204).end();
  }

  res.setHeader('Allow', ['GET','PUT','DELETE']);
  res.status(405).end('Method not allowed');
}
