'use server'

import { cookies } from 'next/headers'
import { IUser } from './interfaces'
import { NextRequest } from 'next/server'
import { envs } from '@/config'
 
export async function createSession(user: IUser) {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 dias
  const cookieStore = cookies()
 
  cookieStore.set('session', JSON.stringify(user), {
    httpOnly: true,
    secure: envs.NODE_ENV === 'production',
    expires: expiresAt,
    sameSite: 'lax',
    path: '/',
  })

}

export async function deleteSession() {
  const cookieStore = cookies()
  cookieStore.delete('session')
}

export async function getSessionData(req: NextRequest) {
  const session = cookies().get('session')?.value
  return session ? JSON.parse(session) : null
}