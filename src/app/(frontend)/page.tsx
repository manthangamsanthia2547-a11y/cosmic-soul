import Link from 'next/link'
import { PrimaryLink, SectionTitle } from '@/components/cosmic/SiteChrome'
import { services, zodiac } from '@/lib/cosmic-data'

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-overlay" />
        <div className="stars" aria-hidden />
        <div className="shell hero-content">
          <p className="eyebrow">WELCOME TO YOUR UNIVERSE</p>
          <h1>
            <span>COSMIC</span>
            <span>SOUL</span>
          </h1>
          <h2>Discover Your Destiny</h2>
          <div className="gold-rule align-left">
            <span>☾</span>
          </div>
          <p>
            ค้นพบตัวตนและเส้นทางชีวิต
            <br />
            ผ่านจักรวาลแห่งคำทำนาย
          </p>
          <PrimaryLink href="#explore">เริ่มค้นหาดวงชะตาของคุณ</PrimaryLink>
        </div>
        <div className="scroll-cue">
          SCROLL TO EXPLORE <span>⌄</span>
        </div>
      </section>

      <section className="section shell" id="explore">
        <SectionTitle
          eyebrow="SEVEN PATHS, ONE UNIVERSE"
          title="Explore Your Destiny"
          description="เลือกศาสตร์ที่เรียกหาคุณในวันนี้ แล้วเริ่มฟังเสียงของจักรวาล"
        />
        <div className="service-grid">
          {services.map((service, index) => (
            <Link className="service-card glass-card" href={service.href} key={service.href}>
              <span className="card-index">0{index + 1}</span>
              <span className="service-icon">{service.icon}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="round-arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="zodiac-section">
        <div className="shell">
          <SectionTitle
            eyebrow="AS ABOVE, SO BELOW"
            title="Zodiac Collection"
            description="เลือกดวงประจำราศีของคุณ"
          />
          <div className="zodiac-orbit">
            <div className="orbit-center">
              <span>✦</span>
              <small>12</small>
            </div>
            <div className="zodiac-grid">
              {zodiac.map(([th, en, symbol, , dates]) => (
                <Link href={`/zodiac?sign=${en.toLowerCase()}`} className="zodiac-mini" key={en}>
                  <span>{symbol}</span>
                  <strong>{th}</strong>
                  <small>{en}</small>
                  <em>{dates}</em>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section shell">
        <div className="daily-grid">
          <article className="glass-card daily-card">
            <div>
              <p className="eyebrow">YOUR CELESTIAL FORECAST</p>
              <h2>ดวงประจำวัน</h2>
              <p className="quote">“วันนี้คือจังหวะของการค่อย ๆ เปลี่ยนความคิดให้กลายเป็นสิ่งที่จับต้องได้”</p>
              <div className="score-row">
                {[
                  ['ความรัก', '82%'],
                  ['การงาน', '90%'],
                  ['การเงิน', '76%'],
                ].map(([label, score]) => (
                  <div key={label}>
                    <span>{label}</span>
                    <strong>{score}</strong>
                  </div>
                ))}
              </div>
              <PrimaryLink href="/zodiac">อ่านคำทำนายเพิ่มเติม</PrimaryLink>
            </div>
            <div className="moon-art" aria-hidden>
              <span>☾</span>
              <i />
            </div>
          </article>
          <article className="glass-card tarot-today">
            <div className="tarot-visual">
              <span>XVII</span>
              <strong>✦</strong>
              <i>THE STAR</i>
            </div>
            <div>
              <p className="eyebrow">TAROT OF THE DAY</p>
              <h2>The Star</h2>
              <h3>แสงแห่งความหวัง</h3>
              <p>ความหวังกลับมาอีกครั้ง เชื่อมั่นในตัวเองและเปิดใจรับแรงบันดาลใจใหม่</p>
              <PrimaryLink href="/tarot">เปิดไพ่ด้วยตัวเอง</PrimaryLink>
            </div>
          </article>
        </div>
      </section>

      <section className="cosmic-quote">
        <p>
          “บางครั้ง...จักรวาลอาจส่งสัญญาณเล็ก ๆ<br />
          เพียงบอกให้เรารู้ว่า เรากำลังเดินไปในเส้นทางที่ถูกต้อง”
        </p>
        <span>— COSMIC SOUL —</span>
      </section>
    </main>
  )
}
