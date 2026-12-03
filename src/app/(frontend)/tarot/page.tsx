import { TarotExperience } from '@/components/cosmic/Experiences'
import { PageIntro } from '@/components/cosmic/SiteChrome'

export default function TarotPage() {
  return (
    <main>
      <PageIntro
        eyebrow="THE CARDS REMEMBER"
        title="Tarot Reading"
        description="ตั้งคำถามในใจ แล้วเลือกไพ่ด้วยตัวคุณเอง ไม่มีไพ่ใบใดเปิดเผยก่อนการสัมผัสของคุณ"
        symbol="☾"
      />
      <TarotExperience />
    </main>
  )
}
