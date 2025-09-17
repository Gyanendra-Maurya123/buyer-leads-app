import React from 'react';
import { prisma } from '../../lib/prisma';

type Props = { searchParams?: Record<string,string|null> };

export default async function Page({ searchParams }: Props) {
  const page = Number(searchParams?.page || 1);
  const pageSize = 10;
  const skip = (page-1)*pageSize;

  const where: any = {};
  if (searchParams?.city) where.city = searchParams.city;
  if (searchParams?.propertyType) where.propertyType = searchParams.propertyType;
  if (searchParams?.status) where.status = searchParams.status;
  if (searchParams?.timeline) where.timeline = searchParams.timeline;
  if (searchParams?.q) {
    const q = String(searchParams.q);
    where.OR = [
      { fullName: { contains: q, mode: 'insensitive' }},
      { phone: { contains: q }},
      { email: { contains: q, mode: 'insensitive' }},
    ];
  }

  const [total, buyers] = await Promise.all([
    prisma.buyer.count({ where }),
    prisma.buyer.findMany({ where, orderBy: { updatedAt: 'desc' }, skip, take: pageSize })
  ]);

  return (
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
        <h2 style={{margin:0}}>Leads</h2>
        <a className="btn" href="/buyers/new">+ New Lead</a>
      </div>

      <p className="small">Showing {(skip+1)} - {(skip + buyers.length)} of {total}</p>

      <div style={{overflowX:'auto'}} className="card">
        <table className="table">
          <thead><tr>
            <th>Name</th><th>Phone</th><th>City</th><th>Property</th><th>Budget</th><th>Timeline</th><th>Status</th><th>UpdatedAt</th><th>Action</th>
          </tr></thead>
          <tbody>
            {buyers.map(b=>(
              <tr key={b.id}>
                <td>{b.fullName}</td>
                <td>{b.phone}</td>
                <td>{b.city}</td>
                <td>{b.propertyType}</td>
                <td>{b.budgetMin ?? '-'} - {b.budgetMax ?? '-'}</td>
                <td>{b.timeline}</td>
                <td>{b.status}</td>
                <td>{new Date(b.updatedAt).toLocaleString()}</td>
                <td><a className="btn ghost" href={`/buyers/${b.id}`}>View</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{marginTop:12}} className="pager small">
        {Array.from({length: Math.max(1, Math.ceil(total / pageSize))}, (_,i)=>(
          <a key={i} href={`/buyers?page=${i+1}`}>{i+1}</a>
        ))}
      </div>
    </div>
  );
}
