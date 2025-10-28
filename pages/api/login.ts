import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '../../lib/db'
import { verifyPassword, sessionOptions } from '../../lib/auth'
import { withIronSessionApiRoute } from 'iron-session/next'

async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  const { email, password } = req.body
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) return res.status(401).end()
  const valid = await verifyPassword(password, user.password)
  if (!valid) return res.status(401).end()
  (req.session as any).user = { id: user.id, email: user.email }
  await req.session.save()
  res.status(200).end()
}

export default withIronSessionApiRoute(handler, sessionOptions)
