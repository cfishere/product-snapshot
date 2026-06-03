import { useState, useEffect } from 'react'

export default function Admin() {
  const [key, setKey] = useState('')
  const [logged, setLogged] = useState(false)
  const [items, setItems] = useState([])

  async function login(e) {
    e.preventDefault()
    const res = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key }) })
    if (res.ok) setLogged(true)
    else alert('Login failed')
  }

  async function load() {
    const res = await fetch('/api/admin/submissions')
    if (res.ok) setItems(await res.json())
    else setItems([])
  }

  useEffect(()=>{ if (logged) load() }, [logged])

  async function toggle(id, published) {
    await fetch(`/api/admin/submissions/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ published: !published }) })
    load()
  }

  async function remove(id) {
    if (!confirm('Delete this submission?')) return
    await fetch(`/api/admin/submissions/${id}`, { method: 'DELETE' })
    load()
  }

  if (!logged) return (
    <main className="container">
      <h1 className="text-2xl font-bold mb-4">Admin Login</h1>
      <form onSubmit={login} className="space-y-2">
        <input className="p-2 border w-full" value={key} onChange={(e)=>setKey(e.target.value)} placeholder="Admin key" />
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Login</button>
      </form>
    </main>
  )

  return (
    <main className="container">
      <h1 className="text-2xl font-bold mb-4">Submissions</h1>
      <div className="space-y-4">
        {items.map(it => (
          <div key={it.id} className="p-3 border rounded">
            <div className="flex justify-between">
              <div><strong>{it.name}</strong> — {new Date(it.createdAt).toLocaleString()}</div>
              <div>{it.rating}★</div>
            </div>
            <div className="mt-2">{it.comment}</div>
            <div className="mt-2 flex space-x-2">
              {((typeof it.images === 'string') ? JSON.parse(it.images) : (it.images || [])).map((src, i) => <img key={i} src={src} className="w-24 h-24 object-cover" />)}
            </div>
            <div className="mt-2">
              <button onClick={()=>toggle(it.id, it.published)} className="px-3 py-1 bg-green-600 text-white rounded mr-2">{it.published? 'Unpublish':'Publish'}</button>
              <button onClick={()=>remove(it.id)} className="px-3 py-1 bg-red-600 text-white rounded">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
