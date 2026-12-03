import { CalculatorExperience } from '@/components/cosmic/Experiences'
import { PageIntro } from '@/components/cosmic/SiteChrome'

export default function BirthPage() {
  return (
    <main>
      <PageIntro
        eyebrow="WRITTEN IN THE STARS"
        title="ดวงจากวันเกิด"
        description="ค้นพบลักษณะพื้นฐาน ธาตุประจำราศี และคำแนะนำที่สอดคล้องกับจังหวะของคุณ"
        symbol="☼"
      />
      <CalculatorExperience kind="birth" />
    </main>
  )
}
