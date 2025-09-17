import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '../../../src/lib/prisma';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const where:any = {};
  if (req.query.city) where.city = String(req.query.city);
  if (req.query.propertyType) where.propertyType = String(req.query.propertyType);
  if (req.query.status) where.status = String(req.query.status);
  const buyers = await prisma.buyer.findMany({ where, orderBy: { updatedAt: 'desc' }});
  // produce CSV
  const headers = ['fullName','email','phone','city','propertyType','bhk','purpose','budgetMin','budgetMax','timeline','source','notes','tags','status'];
  const rows = buyers.map(b => headers.map(h => {
    const v = (b as any)[h];
    if (Array.isArray(v)) return '"' + v.join(',') + '"';
    return '"' + (v ?? '') + '"';
  }).join(','));
  res.setHeader('Content-Type','text/csv');
  res.setHeader('Content-Disposition','attachment; filename=buyers.csv');
  res.send(headers.join(',') + '\n' + rows.join('\n'));
}
