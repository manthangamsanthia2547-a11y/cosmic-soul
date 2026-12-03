import Link from 'next/link'

/**
 * Custom not-found page for the frontend.
 * This renders when `notFound()` is called from any page in the (frontend) route group.
 *
 * Customize this component to match your app's design and provide helpful navigation.
 */
export default function NotFound() {
  return (
    <main className="signed-out-state shell">
      <div className="glass-card">
        <div className="auth-mark">☾</div>
        <p className="eyebrow">LOST AMONG THE STARS</p>
        <h1>ไม่พบเส้นทางนี้ในจักรวาล</h1>
        <p>หน้าที่คุณค้นหาอาจย้ายตำแหน่ง หรือยังไม่ถูกเขียนไว้ในดวงดาว</p>
        <Link className="button button-primary" href="/">
          ← กลับสู่หน้าหลัก
        </Link>
      </div>
    </main>
  )
}
