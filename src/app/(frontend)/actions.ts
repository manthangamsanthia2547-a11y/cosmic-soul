'use server'

import config from '@payload-config'
import { getPayload } from 'payload'
import { appAuth } from '@/lib/app-auth'

export type ActionResult = { ok: boolean; message: string }

const readString = (formData: FormData, key: string, max = 200) => {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export async function loginAction(formData: FormData): Promise<ActionResult> {
  const email = readString(formData, 'email', 160).toLowerCase()
  const password = readString(formData, 'password', 120)
  if (!email || !password) return { ok: false, message: 'กรุณากรอกอีเมลและรหัสผ่าน' }
  try {
    await appAuth.login(email, password)
    return { ok: true, message: 'เข้าสู่ระบบสำเร็จ' }
  } catch {
    return { ok: false, message: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง' }
  }
}

export async function registerAction(formData: FormData): Promise<ActionResult> {
  const displayName = readString(formData, 'displayName', 80)
  const email = readString(formData, 'email', 160).toLowerCase()
  const password = readString(formData, 'password', 120)
  if (displayName.length < 2 || !email.includes('@') || password.length < 8) {
    return { ok: false, message: 'กรอกชื่อ อีเมล และรหัสผ่านอย่างน้อย 8 ตัวอักษร' }
  }
  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'users',
      overrideAccess: false,
      data: { displayName, email, password },
    })
    await appAuth.login(email, password)
    return { ok: true, message: 'สร้างบัญชีสำเร็จ' }
  } catch {
    return { ok: false, message: 'อีเมลนี้อาจถูกใช้งานแล้ว' }
  }
}

export async function logoutAction(): Promise<ActionResult> {
  await appAuth.logout()
  return { ok: true, message: 'ออกจากระบบแล้ว' }
}

export async function saveReadingAction(input: {
  type: 'zodiac' | 'tarot' | 'mbti' | 'birth' | 'love' | 'career' | 'numerology'
  title: string
  summary: string
  cardNames?: string[]
}): Promise<ActionResult> {
  const user = await appAuth.currentUser()
  if (!user) return { ok: false, message: 'กรุณาเข้าสู่ระบบเพื่อบันทึกคำทำนาย' }
  const allowed = ['zodiac', 'tarot', 'mbti', 'birth', 'love', 'career', 'numerology']
  if (!allowed.includes(input.type) || !input.title?.trim() || !input.summary?.trim())
    return { ok: false, message: 'ข้อมูลคำทำนายไม่ครบถ้วน' }

  const payload = await getPayload({ config })
  await payload.create({
    collection: 'readings',
    draft: false,
    overrideAccess: false,
    user,
    data: {
      owner: user.id,
      type: input.type,
      title: input.title.trim().slice(0, 120),
      summary: input.summary.trim().slice(0, 1200),
      cardNames: (input.cardNames ?? []).slice(0, 3).map((name) => name.slice(0, 80)),
    },
  })
  return { ok: true, message: 'บันทึกไว้ในดวงของฉันแล้ว' }
}
