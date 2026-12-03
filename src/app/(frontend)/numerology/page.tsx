import { CalculatorExperience } from '@/components/cosmic/Experiences'
import { PageIntro } from '@/components/cosmic/SiteChrome'

export default function NumerologyPage() {
  return (
    <main>
      <PageIntro
        eyebrow="THE LANGUAGE OF NUMBERS"
        title="เลขศาสตร์และชื่อ"
        description="ถอดความหมายจากชื่อและเลขเส้นทางชีวิต เพื่อมองเห็นรูปแบบพลังงานที่อยู่กับคุณ"
        symbol="#"
      />
      <CalculatorExperience kind="numerology" />
    </main>
  )
}
