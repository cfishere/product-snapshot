import prisma from '../../../../lib/prisma'
import cookie from 'cookie'

function isAdmin(req) {
  const cookies = req.headers.cookie ? cookie.parse(req.headers.cookie) : {}
  return cookies.admin && process.env.ADMIN_KEY && cookies.admin === process.env.ADMIN_KEY
}

export default async function handler(req, res) {
  if (!isAdmin(req)) return res.status(401).json({ error: 'Unauthorized' })
  if (req.method === 'GET') {
    const list = await prisma.submission.findMany({ orderBy: { createdAt: 'desc' } })
    // parse images JSON string for each item
    const parsed = list.map(item => ({ ...item, images: typeof item.images === 'string' ? JSON.parse(item.images) : item.images }))
    return res.json(parsed)
  }
  res.status(405).end()
}
