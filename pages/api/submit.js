import formidable from 'formidable'
import fs from 'fs'
import path from 'path'
import prisma from '../../../lib/prisma'

export const config = {
  api: {
    bodyParser: false,
  },
}

const uploadDir = path.join(process.cwd(), 'public', 'uploads')
fs.mkdirSync(uploadDir, { recursive: true })

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const form = formidable({ multiples: true, keepExtensions: true })

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: 'File parse error' })

    try {
      const name = (fields.name || '').toString().trim()
      const comment = (fields.comment || '').toString().trim()
      const rating = parseInt((fields.rating || '5').toString(), 10)

      if (!name) return res.status(400).json({ error: 'Name required' })
      if (comment.length < 5 || comment.length > 100) return res.status(400).json({ error: 'Comment length invalid' })

      let imgs = []
      const raw = files.images
      const list = Array.isArray(raw) ? raw : raw ? [raw] : []
      if (list.length < 1) return res.status(400).json({ error: 'At least one image required' })
      if (list.length > 3) return res.status(400).json({ error: 'Max 3 images allowed' })

      for (const f of list) {
        const data = fs.readFileSync(f.filepath)
        const ext = path.extname(f.originalFilename || 'jpg') || '.jpg'
        const filename = `${Date.now()}-${Math.random().toString(36).slice(2,9)}${ext}`
        const dest = path.join(uploadDir, filename)
        fs.writeFileSync(dest, data)
        imgs.push(`/uploads/${filename}`)
      }

      // store images as a JSON string to avoid provider-specific Json field issues
      const created = await prisma.submission.create({ data: { name, comment, rating, images: JSON.stringify(imgs) } })
      return res.status(200).json({ ok: true, id: created.id })
    } catch (e) {
      console.error(e)
      return res.status(500).json({ error: 'Server error' })
    }
  })
}
