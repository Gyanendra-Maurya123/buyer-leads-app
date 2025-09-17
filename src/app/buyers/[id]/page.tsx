import React from 'react';
import { prisma } from '../../../lib/prisma';

export default async function Page({ params }: { params: { id: string } }) {
  const id = params.id;
  const buyer = await prisma.buyer.findUnique({ where: { id }});
  if (!buyer) return <div>Not found</div>;
  const history = await prisma.buyerHistory.findMany({ where: { buyerId: id }, orderBy: { changedAt: 'desc' }, take: 5 });
  return (
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h2>View Lead</h2>
        <div>
          <a className="btn" href={`/buyers/${id}/edit`}>Edit</a>
          <a className="btn ghost" href="/buyers" style={{marginLeft:8}}>Back</a>
        </div>
      </div>

      <div style={{marginTop:12}}>
        <table className="table">
          <tbody>
            <tr><th>Full name</th><td>{buyer.fullName}</td></tr>
            <tr><th>Phone</th><td>{buyer.phone}</td></tr>
            <tr><th>Email</th><td>{buyer.email ?? '-'}</td></tr>
            <tr><th>City</th><td>{buyer.city}</td></tr>
            <tr><th>Property</th><td>{buyer.propertyType}</td></tr>
            <tr><th>BHK</th><td>{buyer.bhk ?? '-'}</td></tr>
            <tr><th>Budget</th><td>{buyer.budgetMin ?? '-'} - {buyer.budgetMax ?? '-'}</td></tr>
            <tr><th>Timeline</th><td>{buyer.timeline}</td></tr>
            <tr><th>Status</th><td>{buyer.status}</td></tr>
            <tr><th>Tags</th><td>{buyer.tags ?? '-'}</td></tr>
            <tr><th>Notes</th><td>{buyer.notes ?? '-'}</td></tr>
            <tr><th>UpdatedAt</th><td>{new Date(buyer.updatedAt).toLocaleString()}</td></tr>
          </tbody>
        </table>
      </div>

      <h3 style={{marginTop:18}}>History (last 5)</h3>
      <ul>
        {history.map(h=>(
          <li key={h.id} className="small">{new Date(h.changedAt).toLocaleString()}: {h.diff}</li>
        ))}
      </ul>
    </div>
  );
}
