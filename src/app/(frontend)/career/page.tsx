import { CalculatorExperience } from '@/components/cosmic/Experiences'
import { PageIntro } from '@/components/cosmic/SiteChrome'

export default function CareerPage() {
  return (
    <main>
      <PageIntro
        eyebrow="ALIGN WITH ABUNDANCE"
        title="Career & Wealth"
        description="มองจังหวะการเติบโต โอกาสที่ควรคว้า และวิธีวางพลังงานให้มั่นคงทั้งงานและการเงิน"
        symbol="◇"
      />
      <CalculatorExperience kind="career" />
    </main>
  )
}
