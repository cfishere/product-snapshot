import cookie from 'cookie'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  const { key } = req.body || {}
  const adminKey = process.env.ADMIN_KEY
  if (!adminKey) return res.status(500).json({ error: 'Admin not configured' })
  if (key !== adminKey) return res.status(401).json({ error: 'Invalid credentials' })

  res.setHeader('Set-Cookie', cookie.serialize('admin', adminKey, {
    httpOnly: true,
    path: '/',
    sameSite: 'lax',
    maxAge: 60 * 60 * 8,
  }))
  res.json({ ok: true })
}
