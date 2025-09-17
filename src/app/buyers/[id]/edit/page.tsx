'use client';
import React, { useEffect, useState } from 'react';

export default function EditPage({ params }: any) {
  const id = params.id;
  const [data, setData] = useState<any>(null);
  const [msg, setMsg] = useState<string|null>(null);

  useEffect(()=>{
    fetch(`/api/buyers/${id}`).then(r=>r.json()).then(setData);
  },[id]);

  if (!data) return <div>Loading...</div>;

  async function onSubmit(e:any){
    e.preventDefault();
    setMsg(null);
    const form = new FormData(e.target);
    const body:any = {};
    form.forEach((v,k)=>{ body[k]=v; });
    body.tags = (body.tags || '').split(',').map((t:string)=>t.trim()).filter(Boolean);
    const res = await fetch(`/api/buyers/${id}`, { method:'PUT', headers:{'content-type':'application/json'}, body: JSON.stringify(body) });
    const j = await res.json();
    if (!res.ok) setMsg('Error: '+(j.error || JSON.stringify(j)));
    else setMsg('Saved');
  }

  return (
    <div>
      <h2>Edit</h2>
      <form onSubmit={onSubmit} style={{marginTop:12}}>
        <input type="hidden" name="updatedAt" defaultValue={data.updatedAt} />
        <div className="form-row">
          <label>Full name</label>
          <input name="fullName" defaultValue={data.fullName}/>
        </div>
        <div className="form-row">
          <label>Phone</label>
          <input name="phone" defaultValue={data.phone}/>
        </div>
        <div className="form-row">
          <label>Notes</label>
          <textarea name="notes" defaultValue={data.notes || ''}/>
        </div>
        <div className="form-row">
          <label>Tags</label>
          <input name="tags" defaultValue={(data.tags || '')}/>
        </div>
        <div style={{marginTop:12}}>
          <button className="btn" type="submit">Save</button>
          <a className="btn ghost" href={`/buyers/${id}`} style={{marginLeft:8}}>Cancel</a>
        </div>
      </form>
      {msg && <p className="notice">{msg}</p>}
    </div>
  );
}
