import type { NextApiRequest, NextApiResponse } from 'next'
import formidable from 'formidable'
import fs from 'fs/promises'
import path from 'path'
import { prisma } from '../../lib/db'
import { sessionOptions } from '../../lib/auth'
import { withIronSessionApiRoute } from 'iron-session/next'

export const config = {
  api: {
    bodyParser: false
  }
}

async function handler(req: NextApiRequest, res: NextApiResponse) {
  const user = req.session.user
  if (!user) return res.status(401).end()
  const uploadDir = process.env.UPLOAD_DIR || './uploads'
  await fs.mkdir(uploadDir, { recursive: true })
  const form = formidable({ uploadDir, keepExtensions: true })
  form.parse(req, async (err, fields, files) => {
    if (err || !files.file) return res.status(400).end()
    const file = Array.isArray(files.file) ? files.file[0] : files.file
    const doc = await prisma.document.create({
      data: {
        userId: user.id,
        filename: file.originalFilename || file.newFilename,
        filepath: path.join('/uploads', path.basename(file.filepath)),
        mime: file.mimetype || '',
        size: file.size || 0
      }
    })
    res.json(doc)
  })
}

export default withIronSessionApiRoute(handler, sessionOptions)
