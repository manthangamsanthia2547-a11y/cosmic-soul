import { ZodiacExperience } from '@/components/cosmic/Experiences'
import { PageIntro } from '@/components/cosmic/SiteChrome'

export default function ZodiacPage() {
  return (
    <main>
      <PageIntro
        eyebrow="THE TWELVE CELESTIAL PATHS"
        title="ดวงชะตา 12 ราศี"
        description="เลือกสัญลักษณ์ประจำราศี แล้วเปิดอ่านพลังความรัก การงาน การเงิน และสุขภาพของคุณ"
        symbol="♈"
      />
      <ZodiacExperience />
    </main>
  )
}
