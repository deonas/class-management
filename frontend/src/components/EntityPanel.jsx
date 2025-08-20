import React, { useEffect, useState } from 'react'

export default function EntityPanel({ title, fields, endpoint, apiBase }){
  const [items, setItems] = useState([])
  const [form, setForm] = useState(Object.fromEntries(fields.map(f=>[f.key,''])))
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const load = async()=>{
    setLoading(true)
    try{
      const res = await fetch(apiBase + endpoint)
      const data = await res.json()
      setItems(data)
    }catch(e){ setError('Failed to load') } finally{ setLoading(false) }
  }

  useEffect(()=>{ load() },[endpoint])

  const submit = async(e)=>{
    e.preventDefault()
    setError('')
    try{
      const res = await fetch(apiBase + endpoint, {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify(form)
      })
      if(!res.ok) throw new Error('Request failed')
      setForm(Object.fromEntries(fields.map(f=>[f.key,''])))
      load()
    }catch(e){ setError('Failed to save') }
  }

  const remove = async(id)=>{
    await fetch(apiBase + endpoint + '/' + id, { method:'DELETE' })
    load()
  }

  return (
    <div>
      <header style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h3>{title}</h3>
        <button onClick={load} aria-busy={loading}>Refresh</button>
      </header>
      <form onSubmit={submit} className="grid" style={{gridTemplateColumns:'repeat(4, 1fr)', gap:'0.75rem', alignItems:'end'}}>
        {fields.map(f => (
          <label key={f.key}>
            {f.label}
            <input
              type={f.type}
              value={form[f.key]}
              onChange={e=>setForm({...form,[f.key]:e.target.value})}
              required={f.required}
            />
          </label>
        ))}
        <button type="submit">Add</button>
      </form>
      {error && <article role="alert">{error}</article>}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            {fields.map(f => <th key={f.key}>{f.label}</th>)}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map(it => (
            <tr key={it.id}>
              <td>{it.id}</td>
              {fields.map(f => <td key={f.key + it.id}>{String(it[f.key] ?? '')}</td>)}
              <td><button className="secondary" onClick={()=>remove(it.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
