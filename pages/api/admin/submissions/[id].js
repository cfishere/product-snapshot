import prisma from '../../../../lib/prisma'
import cookie from 'cookie'

function isAdmin(req) {
  const cookies = req.headers.cookie ? cookie.parse(req.headers.cookie) : {}
  return cookies.admin && process.env.ADMIN_KEY && cookies.admin === process.env.ADMIN_KEY
}

export default async function handler(req, res) {
  if (!isAdmin(req)) return res.status(401).json({ error: 'Unauthorized' })
  const id = parseInt(req.query.id, 10)
  if (req.method === 'PATCH') {
    const { published } = req.body || {}
    const updated = await prisma.submission.update({ where: { id }, data: { published: !!published } })
    return res.json(updated)
  }
  if (req.method === 'DELETE') {
    const del = await prisma.submission.delete({ where: { id } })
    return res.json({ ok: true, id: del.id })
  }
  res.status(405).end()
}
