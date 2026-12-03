import { CalculatorExperience } from '@/components/cosmic/Experiences'
import { PageIntro } from '@/components/cosmic/SiteChrome'

export default function LovePage() {
  return (
    <main>
      <PageIntro
        eyebrow="TWO HEARTS, ONE SKY"
        title="Love Destiny"
        description="อ่านความสัมพันธ์ จุดแข็ง สิ่งที่ควรระวัง และแนวโน้มความรักภายใต้ท้องฟ้าเดียวกัน"
        symbol="♡"
      />
      <CalculatorExperience kind="love" />
    </main>
  )
}
