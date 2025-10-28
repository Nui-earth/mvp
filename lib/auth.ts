import bcrypt from 'bcryptjs'
import { IronSessionOptions } from 'iron-session'

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10)
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash)
}

export const sessionOptions: IronSessionOptions = {
  password: process.env.SESSION_PASSWORD || 'complex_password_at_least_32_characters',
  cookieName: 'fileapp_session',
  cookieOptions: {
    secure: process.env.NODE_ENV === 'production',
  },
}
