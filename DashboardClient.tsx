'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { logoutAction } from '@/app/(frontend)/actions'

type Reading = {
  id: string
  title: string
  type: string
  summary: string
  createdAt: string
  favorite: boolean
}

export default function DashboardClient({
  user,
  readings,
}: {
  user: { displayName?: string | null; email: string; birthDate?: string | null } | null
  readings: Reading[]
}) {
  const [tab, setTab] = useState('dashboard')
  const [pending, startTransition] = useTransition()
  const router = useRouter()
  if (!user)
    return (
      <main className="signed-out-state shell">
        <div className="glass-card">
          <div className="auth-mark">☾</div>
          <p className="eyebrow">YOUR PRIVATE CONSTELLATION</p>
          <h1>เข้าสู่ระบบเพื่อเปิดดวงของฉัน</h1>
          <p>เมื่อเข้าสู่ระบบ คุณจะบันทึกคำทำนาย ดูประวัติ และกลับมาอ่านสารจากจักรวาลได้ทุกเมื่อ</p>
          <Link className="button button-primary" href="/">
            กลับหน้าหลักเพื่อเข้าสู่ระบบ
          </Link>
        </div>
      </main>
    )
  const tarotCount = readings.filter((item) => item.type === 'tarot').length
  return (
    <main className="dashboard-shell shell">
      <aside className="dashboard-sidebar glass-card">
        <div className="profile-orb">
          {(user.displayName || user.email).slice(0, 1).toUpperCase()}
        </div>
        <h2>{user.displayName || 'Cosmic Member'}</h2>
        <p>{user.email}</p>
        <nav>
          {[
            ['dashboard', '◈', 'ภาพรวม'],
            ['history', '☾', 'ประวัติคำทำนาย'],
            ['favorites', '☆', 'รายการโปรด'],
            ['settings', '⚙', 'ตั้งค่าบัญชี'],
          ].map(([value, icon, label]) => (
            <button
              className={tab === value ? 'active' : ''}
              key={value}
              onClick={() => setTab(value)}
              type="button"
            >
              <span>{icon}</span>
              {label}
            </button>
          ))}
        </nav>
        <button
          className="logout-link"
          disabled={pending}
          onClick={() =>
            startTransition(async () => {
              await logoutAction()
              router.refresh()
            })
          }
          type="button"
        >
          ออกจากระบบ
        </button>
      </aside>
      <section className="dashboard-main">
        <div className="dashboard-heading">
          <div>
            <p className="eyebrow">MY COSMIC SPACE</p>
            <h1>สวัสดี, {user.displayName || 'นักเดินทางแห่งดวงดาว'}</h1>
            <p>นี่คือร่องรอยการสำรวจจักรวาลภายในของคุณ</p>
          </div>
          <Link className="button button-primary" href="/tarot">
            เปิดไพ่วันนี้
          </Link>
        </div>
        {tab === 'dashboard' && (
          <>
            <div className="stat-grid">
              <div className="glass-card">
                <span>☾</span>
                <strong>{readings.length}</strong>
                <small>คำทำนายทั้งหมด</small>
              </div>
              <div className="glass-card">
                <span>◈</span>
                <strong>{tarotCount}</strong>
                <small>ครั้งที่เปิดไพ่</small>
              </div>
              <div className="glass-card">
                <span>✦</span>
                <strong>
                  {readings.find((item) => item.type === 'mbti')?.title.replace('ผล MBTI: ', '') ||
                    '—'}
                </strong>
                <small>MBTI ล่าสุด</small>
              </div>
            </div>
            <History readings={readings.slice(0, 4)} />
          </>
        )}
        {tab === 'history' && <History readings={readings} />}
        {tab === 'favorites' && (
          <History
            readings={readings.filter((item) => item.favorite)}
            empty="ยังไม่มีคำทำนายที่บันทึกเป็นรายการโปรด"
          />
        )}
        {tab === 'settings' && (
          <div className="settings-card glass-card">
            <h2>ข้อมูลส่วนตัวและความเป็นส่วนตัว</h2>
            <label>
              ชื่อที่แสดง
              <input defaultValue={user.displayName || ''} />
            </label>
            <label>
              อีเมล
              <input defaultValue={user.email} disabled />
            </label>
            <label className="toggle-row">
              <input defaultChecked type="checkbox" /> รับคำเตือนดวงประจำสัปดาห์
            </label>
            <div className="privacy-note">
              <strong>ข้อมูลของคุณเป็นของคุณ</strong>
              <p>คำทำนายและข้อมูลส่วนตัวถูกจำกัดให้เฉพาะบัญชีนี้ คุณสามารถขอลบประวัติได้ทุกเมื่อ</p>
            </div>
            <button className="button button-secondary" type="button">
              บันทึกการตั้งค่า
            </button>
            <button className="danger-button" type="button">
              ลบประวัติทั้งหมด
            </button>
          </div>
        )}
      </section>
    </main>
  )
}

function History({
  readings,
  empty = 'ยังไม่มีประวัติ เริ่มเปิดคำทำนายแรกของคุณได้เลย',
}: {
  readings: Reading[]
  empty?: string
}) {
  return (
    <div className="history-block glass-card">
      <div className="block-heading">
        <h2>กิจกรรมล่าสุด</h2>
        <span>{readings.length} รายการ</span>
      </div>
      {readings.length ? (
        readings.map((item) => (
          <article className="history-item" key={item.id}>
            <div className="history-icon">
              {item.type === 'tarot' ? '◈' : item.type === 'mbti' ? '✦' : '☾'}
            </div>
            <div>
              <span>
                {new Date(item.createdAt).toLocaleDateString('th-TH', { dateStyle: 'medium' })}
              </span>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
            </div>
            <button type="button" aria-label="เพิ่มในรายการโปรด">
              ☆
            </button>
          </article>
        ))
      ) : (
        <div className="empty-state">
          <span>☾</span>
          <h3>ท้องฟ้ายังว่างเปล่า</h3>
          <p>{empty}</p>
          <Link href="/tarot">เปิดไพ่ใบแรก</Link>
        </div>
      )}
    </div>
  )
}
