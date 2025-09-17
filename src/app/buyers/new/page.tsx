'use client';
import React, { useState } from 'react';

export default function NewBuyer() {
  const [form, setForm] = useState({ fullName:'', email:'', phone:'', city:'Chandigarh', propertyType:'Apartment', bhk:'1', purpose:'Buy', budgetMin:'', budgetMax:'', timeline:'0-3m', source:'Website', notes:'', tags:'' });
  const [msg, setMsg] = useState<string| null>(null);

  function onChange(e: any){
    setForm({...form, [e.target.name]: e.target.value});
  }

  async function submit(e: any){
    e.preventDefault();
    setMsg(null);
    const body = {...form, tags: form.tags.split(',').map((t:string)=>t.trim()).filter(Boolean)};
    const res = await fetch('/api/buyers', { method: 'POST', headers: {'content-type':'application/json'}, body: JSON.stringify(body) });
    const j = await res.json();
    if (!res.ok) setMsg('Error: ' + (j.error || JSON.stringify(j)));
    else setMsg('Created lead ' + j.id);
  }

  return (
    <div>
      <h2>Create Lead</h2>
      <form onSubmit={submit} style={{marginTop:12}}>
        <div className="form-row">
          <label>Full name</label>
          <input name="fullName" value={form.fullName} onChange={onChange} required/>
        </div>
        <div className="form-row">
          <label>Email</label>
          <input name="email" value={form.email} onChange={onChange}/>
        </div>
        <div className="form-row">
          <label>Phone</label>
          <input name="phone" value={form.phone} onChange={onChange} required/>
        </div>
        <div className="form-row">
          <label>City</label>
          <select name="city" value={form.city} onChange={onChange}>
            <option>Chandigarh</option><option>Mohali</option><option>Zirakpur</option><option>Panchkula</option><option>Other</option>
          </select>
        </div>
        <div className="form-row">
          <label>Property</label>
          <select name="propertyType" value={form.propertyType} onChange={onChange}>
            <option>Apartment</option><option>Villa</option><option>Plot</option><option>Office</option><option>Retail</option>
          </select>
        </div>
        {(form.propertyType === 'Apartment' || form.propertyType === 'Villa') && (
          <div className="form-row">
            <label>BHK</label>
            <select name="bhk" value={form.bhk} onChange={onChange}>
              <option>1</option><option>2</option><option>3</option><option>4</option><option>Studio</option>
            </select>
          </div>
        )}
        <div className="form-row">
          <label>Purpose</label>
          <select name="purpose" value={form.purpose} onChange={onChange}><option>Buy</option><option>Rent</option></select>
        </div>
        <div className="form-row">
          <label>Budget Min</label>
          <input name="budgetMin" value={form.budgetMin} onChange={onChange}/>
        </div>
        <div className="form-row">
          <label>Budget Max</label>
          <input name="budgetMax" value={form.budgetMax} onChange={onChange}/>
        </div>
        <div className="form-row">
          <label>Timeline</label>
          <select name="timeline" value={form.timeline} onChange={onChange}>
            <option>0-3m</option><option>3-6m</option><option>&gt;6m</option><option>Exploring</option>
          </select>
        </div>
        <div className="form-row">
          <label>Source</label>
          <select name="source" value={form.source} onChange={onChange}>
            <option>Website</option><option>Referral</option><option>Walk-in</option><option>Call</option><option>Other</option>
          </select>
        </div>
        <div className="form-row">
          <label>Notes</label>
          <textarea name="notes" value={form.notes} onChange={onChange}/>
        </div>
        <div className="form-row">
          <label>Tags (comma)</label>
          <input name="tags" value={form.tags} onChange={onChange}/>
        </div>
        <div style={{marginTop:12}}>
          <button className="btn" type="submit">Create</button>
          <a className="btn ghost" href="/buyers" style={{marginLeft:8}}>Back</a>
        </div>
      </form>
      {msg && <p className="notice">{msg}</p>}
    </div>
  );
}
