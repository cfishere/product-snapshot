import { useState } from 'react'

export default function Home() {
  const [name, setName] = useState('')
  const [comment, setComment] = useState('')
  const [rating, setRating] = useState(5)
  const [files, setFiles] = useState([])
  const [msg, setMsg] = useState('')

  function handleFiles(e) {
    const chosen = Array.from(e.target.files).slice(0, 3)
    setFiles(chosen)
  }

  async function submit(e) {
    e.preventDefault()
    if (!name) return setMsg('Please enter your name')
    if (comment.length < 5) return setMsg('Comment must be at least 5 characters')
    if (comment.length > 100) return setMsg('Comment must be 100 chars or less')
    if (files.length < 1) return setMsg('Please include at least one image')

    const fd = new FormData()
    fd.append('name', name)
    fd.append('comment', comment)
    fd.append('rating', String(rating))
    files.forEach((f) => fd.append('images', f))

    setMsg('Uploading...')
    const res = await fetch('/api/submit', { method: 'POST', body: fd })
    const data = await res.json()
    if (res.ok) {
      setMsg('Submitted — thank you!')
      setName('')
      setComment('')
      setFiles([])
    } else {
      setMsg(data?.error || 'Submission failed')
    }
  }

  return (
    <main className="container">
      <h1 className="text-2xl font-bold mb-4">Product Snapshot</h1>
      <form onSubmit={submit} className="space-y-4">
        <label className="block">
          <div className="text-sm font-medium">Name</div>
          <input value={name} onChange={(e)=>setName(e.target.value)} className="mt-1 p-2 w-full border rounded" />
        </label>

        <label className="block">
          <div className="text-sm font-medium">Comment (5–100 chars)</div>
          <textarea value={comment} onChange={(e)=>setComment(e.target.value)} className="mt-1 p-2 w-full border rounded" rows={4} />
        </label>

        <label className="block">
          <div className="text-sm font-medium">Rating</div>
          <select value={rating} onChange={(e)=>setRating(Number(e.target.value))} className="mt-1 p-2 border rounded">
            {[5,4,3,2,1].map(r => <option key={r} value={r}>{r} star{r>1?'s':''}</option>)}
          </select>
        </label>

        <label className="block">
          <div className="text-sm font-medium">Images (1–3)</div>
          <input type="file" accept="image/*" capture="environment" multiple onChange={handleFiles} className="mt-1" />
          <div className="text-xs text-gray-600 mt-1">Selected: {files.length}</div>
        </label>

        <div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Submit</button>
        </div>
      </form>
      {msg && <div className="mt-4 text-sm">{msg}</div>}
    </main>
  )
}
