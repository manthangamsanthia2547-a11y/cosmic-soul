import { MbtiExperience } from '@/components/cosmic/Experiences'
import { PageIntro } from '@/components/cosmic/SiteChrome'

export default function MbtiPage() {
  return (
    <main>
      <PageIntro
        eyebrow="THE UNIVERSE WITHIN"
        title="MBTI Universe"
        description="สำรวจรูปแบบการรับรู้ ตัดสินใจ และเชื่อมโยงกับโลก เพื่อเข้าใจพลังที่เป็นคุณ"
        symbol="✦"
      />
      <MbtiExperience />
    </main>
  )
}
