import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '../../lib/db'
import { hashPassword } from '../../lib/auth'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  const { email, password } = req.body
  if (!email || !password) return res.status(400).end()
  const exists = await prisma.user.findUnique({ where: { email } })
  if (exists) return res.status(409).json({ error: 'User exists' })
  const hash = await hashPassword(password)
  await prisma.user.create({ data: { email, password: hash } })
  res.status(201).end()
}
