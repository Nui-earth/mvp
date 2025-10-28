import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '../../lib/db'
import { sessionOptions } from '../../lib/auth'
import { withIronSessionApiRoute } from 'iron-session/next'

async function handler(req: NextApiRequest, res: NextApiResponse) {
  const user = req.session.user
  if (!user) return res.status(401).end()
  const docs = await prisma.document.findMany({ where: { userId: user.id }, orderBy: { createdAt: 'desc' } })
  res.json(docs)
}

export default withIronSessionApiRoute(handler, sessionOptions)
