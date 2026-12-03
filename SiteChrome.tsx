import Link from 'next/link'
import { navItems } from '@/lib/cosmic-data'
import AuthControls from './AuthControls'

export function Logo() {
  return (
    <Link href="/" className="brand" aria-label="COSMIC SOUL หน้าหลัก">
      <span className="brand-moon">☾</span>
      <span>
        <strong>COSMIC SOUL</strong>
        <small>Discover Your Destiny</small>
      </span>
    </Link>
  )
}

export function Header() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="เมนูหลัก">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <AuthControls />
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Logo />
          <p className="muted footer-copy">พื้นที่สำรวจตัวตนและเส้นทางชีวิต ผ่านภาษาของดวงดาว ไพ่ และตัวเลข</p>
        </div>
        <div>
          <h3>บริการของเรา</h3>
          <div className="footer-links">
            {navItems.slice(1).map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3>เกี่ยวกับเรา</h3>
          <div className="footer-links">
            <Link href="/">เรื่องราว COSMIC SOUL</Link>
            <Link href="/">คำถามที่พบบ่อย</Link>
            <Link href="/">นโยบายความเป็นส่วนตัว</Link>
            <Link href="/">เงื่อนไขการใช้งาน</Link>
          </div>
        </div>
        <div>
          <h3>รับสารจากดวงดาว</h3>
          <p className="muted">คำทำนายและบทความใหม่ ส่งตรงถึงคุณเดือนละครั้ง</p>
          <form className="newsletter">
            <input aria-label="อีเมลรับข่าวสาร" type="email" placeholder="อีเมลของคุณ" />
            <button type="submit" aria-label="สมัครรับข่าวสาร">
              ↗
            </button>
          </form>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© 2025 COSMIC SOUL. All rights reserved.</span>
        <span>เพื่อความบันเทิงและการสำรวจตัวเอง ไม่ใช่คำแนะนำทางการแพทย์ การเงิน หรือกฎหมาย</span>
      </div>
    </footer>
  )
}

export function PageIntro({
  eyebrow,
  title,
  description,
  symbol = '✦',
}: {
  eyebrow: string
  title: string
  description: string
  symbol?: string
}) {
  return (
    <section className="page-intro shell">
      <div className="orb-symbol" aria-hidden>
        {symbol}
      </div>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="lead">{description}</p>
      <div className="gold-rule">
        <span>✦</span>
      </div>
    </section>
  )
}

export function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string
  title: string
  description?: string
}) {
  return (
    <div className="section-title">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

export function PrimaryLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link className="button button-primary" href={href}>
      {children}
      <span>→</span>
    </Link>
  )
}
