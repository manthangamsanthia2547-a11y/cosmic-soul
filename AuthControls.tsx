'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { loginAction, registerAction } from '@/app/(frontend)/actions'
import type { ActionResult } from '@/app/(frontend)/actions'

export default function AuthControls() {
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(false)
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [result, setResult] = useState<ActionResult | null>(null)
  const [pending, startTransition] = useTransition()
  const pathname = usePathname()
  const router = useRouter()

  const submit = (formData: FormData) => {
    setResult(null)
    startTransition(async () => {
      const response =
        mode === 'login' ? await loginAction(formData) : await registerAction(formData)
      setResult(response)
      if (response.ok) {
        setOpen(false)
        router.push('/dashboard')
        router.refresh()
      }
    })
  }

  return (
    <>
      <div className="header-actions">
        <Link className="dashboard-link" href="/dashboard" aria-label="หน้าสมาชิก">
          ♙
        </Link>
        <button className="login-button" onClick={() => setOpen(true)} type="button">
          เข้าสู่ระบบ
        </button>
        <button
          className="menu-button"
          onClick={() => setMenu((value) => !value)}
          type="button"
          aria-label="เปิดเมนู"
        >
          {menu ? '×' : '☰'}
        </button>
      </div>
      {menu && (
        <nav className="mobile-nav" aria-label="เมนูมือถือ">
          {navItemsMobile.map((item) => (
            <Link
              className={pathname === item.href ? 'active' : ''}
              key={item.href}
              href={item.href}
              onClick={() => setMenu(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/dashboard" onClick={() => setMenu(false)}>
            ดวงของฉัน
          </Link>
        </nav>
      )}
      {open && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setOpen(false)}>
          <div
            className="auth-modal glass-card"
            role="dialog"
            aria-modal="true"
            aria-label="บัญชี COSMIC SOUL"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              type="button"
              onClick={() => setOpen(false)}
              aria-label="ปิด"
            >
              ×
            </button>
            <div className="auth-mark">☾</div>
            <p className="eyebrow">YOUR COSMIC SPACE</p>
            <h2>{mode === 'login' ? 'กลับสู่จักรวาลของคุณ' : 'เริ่มบันทึกเส้นทางของคุณ'}</h2>
            <form action={submit} className="form-stack">
              {mode === 'register' && (
                <label>
                  ชื่อที่ต้องการให้เรียก
                  <input name="displayName" minLength={2} required placeholder="ชื่อของคุณ" />
                </label>
              )}
              <label>
                อีเมล
                <input name="email" type="email" required placeholder="you@example.com" />
              </label>
              <label>
                รหัสผ่าน
                <input
                  name="password"
                  type="password"
                  minLength={8}
                  required
                  placeholder="อย่างน้อย 8 ตัวอักษร"
                />
              </label>
              {result && (
                <p className={result.ok ? 'form-success' : 'form-error'}>{result.message}</p>
              )}
              <button className="button button-primary full" disabled={pending} type="submit">
                {pending ? (
                  <span className="spinner" />
                ) : mode === 'login' ? (
                  'เข้าสู่ระบบ'
                ) : (
                  'สมัครสมาชิก'
                )}
              </button>
            </form>
            <button
              className="text-button"
              type="button"
              onClick={() => {
                setResult(null)
                setMode((value) => (value === 'login' ? 'register' : 'login'))
              }}
            >
              {mode === 'login' ? 'ยังไม่มีบัญชี? สมัครสมาชิก' : 'มีบัญชีแล้ว? เข้าสู่ระบบ'}
            </button>
          </div>
        </div>
      )}
    </>
  )
}

const navItemsMobile = [
  { label: 'หน้าหลัก', href: '/' },
  { label: '12 ราศี', href: '/zodiac' },
  { label: 'ไพ่ทาโรต์', href: '/tarot' },
  { label: 'MBTI 16 แบบ', href: '/mbti' },
  { label: 'ดวงวันเกิด', href: '/birth' },
  { label: 'ดวงความรัก', href: '/love' },
  { label: 'การงานและการเงิน', href: '/career' },
  { label: 'เลขศาสตร์', href: '/numerology' },
]
