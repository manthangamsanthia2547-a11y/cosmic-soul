'use client'

import Link from 'next/link'
import { useMemo, useState, useTransition } from 'react'
import { saveReadingAction } from '@/app/(frontend)/actions'
import { getZodiac, mbtiNames, tarotDeck, zodiac } from '@/lib/cosmic-data'

function SaveButton({
  type,
  title,
  summary,
  cardNames,
}: {
  type: 'zodiac' | 'tarot' | 'mbti' | 'birth' | 'love' | 'career' | 'numerology'
  title: string
  summary: string
  cardNames?: string[]
}) {
  const [pending, startTransition] = useTransition()
  const [message, setMessage] = useState('')
  return (
    <div className="save-wrap">
      <button
        className="button button-secondary"
        disabled={pending}
        type="button"
        onClick={() =>
          startTransition(async () => {
            const result = await saveReadingAction({ type, title, summary, cardNames })
            setMessage(result.message)
          })
        }
      >
        {pending ? <span className="spinner" /> : '☆ บันทึกคำทำนาย'}
      </button>
      {message && <small>{message}</small>}
    </div>
  )
}

const forecasts = [
  'พลังของคุณกำลังกลับมา จังหวะนี้เหมาะกับการเริ่มเรื่องที่ค้างไว้ด้วยวิธีใหม่',
  'การสื่อสารอย่างตรงไปตรงมา จะเปิดประตูที่เคยมองไม่เห็นและทำให้ความสัมพันธ์เบาสบายขึ้น',
  'อย่าเร่งคำตอบจากสิ่งที่ยังต้องใช้เวลา ความชัดเจนจะมาถึงเมื่อคุณวางความกังวลลง',
]

export function ZodiacExperience() {
  const [selected, setSelected] = useState(0)
  const [period, setPeriod] = useState('รายวัน')
  const sign = zodiac[selected]
  const scores = [
    88 - (selected % 9),
    75 + ((selected * 3) % 21),
    68 + ((selected * 5) % 25),
    80 + ((selected * 2) % 17),
  ]
  const summary = `${sign[0]}: ${forecasts[selected % forecasts.length]}`
  return (
    <div className="shell experience-layout">
      <div className="zodiac-wheel" aria-label="วงล้อจักรราศี">
        <div className="wheel-core">
          <span>{sign[2]}</span>
          <strong>{sign[0]}</strong>
          <small>{sign[1]}</small>
        </div>
        {zodiac.map((item, index) => (
          <button
            className={selected === index ? 'active' : ''}
            key={item[1]}
            onClick={() => setSelected(index)}
            type="button"
            aria-label={`เลือกราศี${item[0]}`}
          >
            {item[2]}
          </button>
        ))}
      </div>
      <div className="reading-panel glass-card">
        <div className="panel-top">
          <div>
            <p className="eyebrow">
              {sign[1]} • ธาตุ{sign[3]}
            </p>
            <h2>ราศี{sign[0]}</h2>
            <p>{sign[4]}</p>
          </div>
          <div className="period-tabs">
            {['รายวัน', 'รายสัปดาห์', 'รายเดือน'].map((item) => (
              <button
                className={period === item ? 'active' : ''}
                key={item}
                onClick={() => setPeriod(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="overall-score">
          <strong>{scores[0]}%</strong>
          <span>คะแนนดวงโดยรวม • {period}</span>
        </div>
        <p className="reading-summary">{summary}</p>
        <div className="score-list">
          {['ความรัก', 'การงาน', 'การเงิน', 'สุขภาพ'].map((label, index) => (
            <div key={label}>
              <span>{label}</span>
              <i>
                <b style={{ width: `${scores[index]}%` }} />
              </i>
              <strong>{scores[index]}%</strong>
            </div>
          ))}
        </div>
        <div className="insight-grid">
          <div>
            <span>♡</span>
            <h3>ความรัก</h3>
            <p>ฟังกันให้มากกว่าการคาดเดา ความอ่อนโยนจะทำให้เรื่องยากง่ายขึ้น</p>
          </div>
          <div>
            <span>◇</span>
            <h3>การงาน</h3>
            <p>งานที่ต้องใช้ความคิดสร้างสรรค์โดดเด่น กล้าส่งเสียงให้คนเห็นผลงาน</p>
          </div>
          <div>
            <span>◉</span>
            <h3>การเงิน</h3>
            <p>มีโอกาสเล็ก ๆ เข้ามา แต่ควรแยกความจำเป็นออกจากความอยากให้ชัด</p>
          </div>
          <div>
            <span>✦</span>
            <h3>ดูแลตัวเอง</h3>
            <p>พักสายตาและนอนให้พอ ร่างกายที่สมดุลจะทำให้การตัดสินใจแม่นยำ</p>
          </div>
        </div>
        <SaveButton type="zodiac" title={`ดวง${period} ราศี${sign[0]}`} summary={summary} />
      </div>
    </div>
  )
}

export function TarotExperience() {
  const [spread, setSpread] = useState<1 | 3>(1)
  const [seed, setSeed] = useState(17)
  const [selected, setSelected] = useState<number[]>([])
  const [revealed, setRevealed] = useState(false)
  const [question, setQuestion] = useState('')
  const deck = useMemo(() => {
    return Array.from({ length: 78 }, (_, position) => {
      const id = (position * 37 + seed * 13) % 78
      return { ...tarotDeck[id], reversed: (position + seed) % 4 === 0 }
    })
  }, [seed])

  const reset = (newSpread = spread) => {
    setSpread(newSpread)
    setSelected([])
    setRevealed(false)
    setSeed((value) => value + 7)
  }
  const chosen = selected.map((position) => deck[position])
  const summary = chosen
    .map((card) => `${card.th}: ${card.reversed ? card.reversed : card.upright}`)
    .join(' ')

  return (
    <div className="shell tarot-experience">
      <div className="spread-picker glass-card">
        <div>
          <p className="eyebrow">CHOOSE YOUR SPREAD</p>
          <h2>เลือกรูปแบบการเปิดไพ่</h2>
        </div>
        <div className="spread-options">
          <button className={spread === 1 ? 'active' : ''} onClick={() => reset(1)} type="button">
            <strong>1</strong>
            <span>
              ไพ่หนึ่งใบ<small>คำตอบที่ชัดเจน</small>
            </span>
          </button>
          <button className={spread === 3 ? 'active' : ''} onClick={() => reset(3)} type="button">
            <strong>3</strong>
            <span>
              ไพ่สามใบ<small>อดีต • ปัจจุบัน • อนาคต</small>
            </span>
          </button>
        </div>
      </div>
      <div className="intention glass-card">
        <span>☾</span>
        <div>
          <h2>ตั้งจิตอธิษฐาน</h2>
          <p>หลับตา ตั้งจิตให้สงบ นึกถึงคำถามที่อยู่ในใจ แล้วเลือกไพ่ที่รู้สึกเชื่อมโยงกับคุณ</p>
          <input
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="พิมพ์คำถามที่คุณอยากถามจักรวาล..."
          />
        </div>
      </div>
      <div className="deck-header">
        <div>
          <p className="eyebrow">THE CELESTIAL DECK</p>
          <h2>เลือกไพ่ของคุณ</h2>
        </div>
        <strong>
          เลือกแล้ว <span>{selected.length}</span> / {spread} ใบ
        </strong>
      </div>
      <div className="tarot-deck" aria-label="สำรับไพ่ทาโรต์ 78 ใบ">
        {deck.map((card, position) => {
          const picked = selected.includes(position)
          return (
            <button
              className={`tarot-card ${picked ? 'selected' : ''}`}
              disabled={selected.length >= spread && !picked}
              key={`${seed}-${position}`}
              onClick={() => {
                if (revealed) return
                setSelected((current) =>
                  picked ? current.filter((item) => item !== position) : [...current, position],
                )
              }}
              type="button"
              aria-label={picked ? `ยกเลิกไพ่ใบที่ ${position + 1}` : `เลือกไพ่ใบที่ ${position + 1}`}
            >
              <span className="card-back">
                <i>☾</i>
                <b>✦</b>
                <small>{position + 1}</small>
              </span>
            </button>
          )
        })}
      </div>
      {selected.length === spread && !revealed && (
        <button
          className="button button-primary reveal-button"
          onClick={() => setRevealed(true)}
          type="button"
        >
          ✦ เปิดคำทำนาย
        </button>
      )}
      {revealed && (
        <section className="tarot-results">
          <div className="section-title">
            <p className="eyebrow">YOUR READING</p>
            <h2>สารจากไพ่ถึงคุณ</h2>
            <p>{question || 'คำตอบสำหรับสิ่งที่หัวใจกำลังค้นหา'}</p>
          </div>
          <div className={`chosen-grid chosen-${spread}`}>
            {chosen.map((card, index) => (
              <article className="glass-card chosen-card" key={card.id}>
                <div className={`tarot-face ${card.reversed ? 'is-reversed' : ''}`}>
                  <span>{card.id < 22 ? toRoman(card.id) : '✦'}</span>
                  <strong>{card.en}</strong>
                  <i>☾</i>
                </div>
                <p className="eyebrow">
                  {spread === 3
                    ? ['อดีต', 'ปัจจุบัน', 'อนาคต'][index]
                    : card.reversed
                      ? 'กลับหัว'
                      : 'ตั้งตรง'}
                </p>
                <h3>{card.th}</h3>
                <h4>{card.en}</h4>
                <p>{card.reversed ? card.reversed : card.upright}</p>
                <div className="card-advice">
                  <strong>คำแนะนำจากไพ่</strong>
                  <p>{card.advice}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="result-actions">
            <button className="button button-secondary" onClick={() => reset()} type="button">
              ↻ เลือกไพ่ใหม่
            </button>
            <SaveButton
              type="tarot"
              title={question || `ไพ่ทาโรต์ ${spread} ใบ`}
              summary={summary}
              cardNames={chosen.map((card) => card.en)}
            />
            <button
              className="button button-secondary"
              onClick={() => navigator.share?.({ title: 'COSMIC SOUL Tarot', text: summary })}
              type="button"
            >
              ↗ แชร์คำทำนาย
            </button>
            <Link className="button button-ghost" href="/">
              กลับหน้าหลัก
            </Link>
          </div>
        </section>
      )}
    </div>
  )
}

const questions = [
  ['หลังจากวันที่ยาวนาน คุณอยาก...', 'ใช้เวลาเงียบ ๆ คนเดียว', 'พบปะและเล่าเรื่องให้เพื่อนฟัง', 'I', 'E'],
  ['เมื่อเรียนรู้เรื่องใหม่ คุณเชื่อ...', 'ข้อมูลจริงที่พิสูจน์ได้', 'ภาพรวมและความเป็นไปได้', 'S', 'N'],
  ['เมื่อต้องตัดสินใจ คุณให้ความสำคัญกับ...', 'เหตุผลและความสอดคล้อง', 'ความรู้สึกของผู้ที่เกี่ยวข้อง', 'T', 'F'],
  ['ชีวิตที่สบายใจสำหรับคุณคือ...', 'มีแผนและรู้ล่วงหน้า', 'ยืดหยุ่นและเปิดทางเลือก', 'J', 'P'],
  ['ในกลุ่มคนใหม่ คุณมัก...', 'รอให้คนอื่นเริ่มก่อน', 'เริ่มบทสนทนาได้ทันที', 'I', 'E'],
  ['คุณสังเกตเห็น...', 'รายละเอียดและสิ่งที่เกิดขึ้นตอนนี้', 'รูปแบบและสิ่งที่จะเกิดขึ้นต่อไป', 'S', 'N'],
  ['เมื่อเพื่อนมีปัญหา คุณมัก...', 'ช่วยวิเคราะห์ทางออก', 'รับฟังและเข้าใจความรู้สึก', 'T', 'F'],
  ['สำหรับการเดินทาง คุณชอบ...', 'วางแผนไว้พอสมควร', 'ค่อยตัดสินใจเมื่อไปถึง', 'J', 'P'],
] as const

export function MbtiExperience() {
  const [started, setStarted] = useState(false)
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const done = answers.length === questions.length
  const result = useMemo(() => {
    const count = (letter: string) => answers.filter((item) => item === letter).length
    return `${count('E') > count('I') ? 'E' : 'I'}${count('N') > count('S') ? 'N' : 'S'}${count('F') > count('T') ? 'F' : 'T'}${count('P') > count('J') ? 'P' : 'J'}`
  }, [answers])
  if (!started)
    return (
      <div className="shell intro-card glass-card">
        <div className="personality-orb">
          ✦<span>16</span>
        </div>
        <div>
          <p className="eyebrow">THE UNIVERSE WITHIN</p>
          <h2>จักรวาลภายในของคุณมีรูปแบบเฉพาะตัว</h2>
          <p>ตอบ 8 คำถามตามความรู้สึกแรก ไม่มีคำตอบที่ถูกหรือผิด ใช้เวลาประมาณ 3 นาที</p>
          <button className="button button-primary" onClick={() => setStarted(true)} type="button">
            เริ่มทำแบบทดสอบ
          </button>
        </div>
      </div>
    )
  if (done)
    return (
      <div className="shell result-page glass-card">
        <p className="eyebrow">YOUR COSMIC TYPE</p>
        <div className="mbti-code">{result}</div>
        <h2>{mbtiNames[result]}</h2>
        <p className="lead">
          คุณมองเห็นความหมายที่ซ่อนอยู่ เชื่อมโยงผู้คนและแนวคิดได้อย่างลึกซึ้ง พร้อมเปลี่ยนแรงบันดาลใจให้เป็นการลงมือ
        </p>
        <div className="insight-grid">
          <div>
            <h3>จุดเด่น</h3>
            <p>มองภาพรวมได้ดี เรียนรู้เร็ว และยืนหยัดกับสิ่งที่มีความหมาย</p>
          </div>
          <div>
            <h3>สิ่งที่ควรพัฒนา</h3>
            <p>เว้นพื้นที่ให้ความไม่สมบูรณ์ และไม่รับภาระของทุกคนไว้คนเดียว</p>
          </div>
          <div>
            <h3>ความสัมพันธ์</h3>
            <p>ต้องการบทสนทนาจริงใจและคนที่เคารพพื้นที่ส่วนตัวของกันและกัน</p>
          </div>
          <div>
            <h3>แนวทางการทำงาน</h3>
            <p>โดดเด่นในงานที่มีอิสระทางความคิดและสร้างผลกระทบเชิงบวก</p>
          </div>
        </div>
        <p className="compatibility">
          บุคลิกที่มักเติมเต็มกัน: <strong>ENFP • ENTP • INFP</strong>
        </p>
        <div className="result-actions">
          <button
            className="button button-secondary"
            onClick={() => {
              setAnswers([])
              setIndex(0)
            }}
            type="button"
          >
            ทำแบบทดสอบใหม่
          </button>
          <SaveButton
            type="mbti"
            title={`ผล MBTI: ${result}`}
            summary={`${mbtiNames[result]} — มองภาพรวมและเชื่อมโยงผู้คนได้อย่างลึกซึ้ง`}
          />
        </div>
        <small className="disclaimer">
          แบบทดสอบนี้จัดทำเพื่อความบันเทิงและสำรวจตัวเอง ไม่ใช่เครื่องมือวินิจฉัยทางจิตวิทยา
        </small>
      </div>
    )
  const question = questions[index]
  return (
    <div className="shell quiz-card glass-card">
      <div className="quiz-progress">
        <span style={{ width: `${(answers.length / questions.length) * 100}%` }} />
      </div>
      <p className="eyebrow">
        QUESTION {index + 1} OF {questions.length}
      </p>
      <h2>{question[0]}</h2>
      <div className="answer-grid">
        {[1, 2].map((choice) => (
          <button
            key={choice}
            type="button"
            onClick={() => {
              setAnswers((current) => [...current, question[choice === 1 ? 3 : 4]])
              setIndex((value) => value + 1)
            }}
          >
            <span>{choice === 1 ? 'A' : 'B'}</span>
            {question[choice]}
          </button>
        ))}
      </div>
      <button
        className="text-button"
        disabled={index === 0}
        onClick={() => {
          setAnswers((current) => current.slice(0, -1))
          setIndex((value) => value - 1)
        }}
        type="button"
      >
        ← ย้อนกลับ
      </button>
    </div>
  )
}

type CalculatorKind = 'birth' | 'love' | 'career' | 'numerology'

export function CalculatorExperience({ kind }: { kind: CalculatorKind }) {
  const [result, setResult] = useState<null | { title: string; number: number; text: string }>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const submit = (formData: FormData) => {
    const birth = String(formData.get('birth') || '')
    if (!birth) {
      setError('กรุณากรอกวันเกิดเพื่อให้จักรวาลเริ่มคำนวณ')
      return
    }
    setError('')
    setLoading(true)
    window.setTimeout(() => {
      const [year, month, day] = birth.split('-').map(Number)
      const life = String(year + month + day)
        .split('')
        .reduce((sum, digit) => sum + Number(digit), 0)
      const reduced =
        life > 9
          ? String(life)
              .split('')
              .reduce((sum, digit) => sum + Number(digit), 0)
          : life
      const sign = getZodiac(month, day)
      const secondBirth = String(formData.get('secondBirth') || '')
      const score = secondBirth
        ? 70 + ((day + Number(secondBirth.slice(-2))) % 27)
        : 76 + (day % 19)
      const output =
        kind === 'birth'
          ? {
              title: `ราศี${sign[0]} • ธาตุ${sign[3]}`,
              number: 84 + (day % 13),
              text: 'คุณมีความละเอียดอ่อนต่อบรรยากาศรอบตัว แต่แข็งแรงกว่าที่คนอื่นเห็น จังหวะนี้เหมาะกับการนิยามเป้าหมายด้วยเสียงของตัวเอง',
            }
          : kind === 'love'
            ? {
                title: 'สายสัมพันธ์ที่เติบโตจากความเข้าใจ',
                number: score,
                text: 'ความสัมพันธ์นี้มีพลังของการสนับสนุนกัน จุดสำคัญคือพูดความต้องการให้ชัด แทนการรอให้อีกฝ่ายคาดเดา',
              }
            : kind === 'career'
              ? {
                  title: 'จังหวะก้าวหน้าเริ่มเปิด',
                  number: score,
                  text: 'โอกาสเด่นมาจากการนำความถนัดเดิมไปใช้ในบริบทใหม่ วางแผนการเงินแบบมีพื้นที่สำรองแล้วจึงขยับ',
                }
              : {
                  title: `เลขเส้นทางชีวิต ${reduced || 9}`,
                  number: reduced || 9,
                  text: 'พลังของเลขนี้สะท้อนคนที่เรียนรู้ผ่านประสบการณ์จริง มีความสามารถในการเปลี่ยนความคิดให้เป็นคุณค่าที่คนอื่นสัมผัสได้',
                }
      setResult(output)
      setLoading(false)
    }, 650)
  }
  const labels = {
    birth: ['ค้นหาดวงชะตาของฉัน', 'birth'],
    love: ['ดูดวงความรัก', 'love'],
    career: ['วิเคราะห์เส้นทางความสำเร็จ', 'career'],
    numerology: ['คำนวณเลขศาสตร์', 'numerology'],
  } as const
  return (
    <div className="shell calculator-grid">
      <form action={submit} className="glass-card cosmic-form">
        <p className="eyebrow">YOUR CELESTIAL DETAILS</p>
        <h2>ส่งรายละเอียดให้จักรวาล</h2>
        {kind === 'numerology' && (
          <>
            <label>
              ชื่อ
              <input name="firstName" required placeholder="ชื่อภาษาไทยหรืออังกฤษ" />
            </label>
            <label>
              นามสกุล
              <input name="lastName" required placeholder="นามสกุล" />
            </label>
          </>
        )}
        {kind === 'love' && (
          <fieldset>
            <legend>สถานะความรัก</legend>
            <div className="choice-row">
              {['โสด', 'มีคนคุย', 'มีแฟนแล้ว', 'แต่งงานแล้ว'].map((item) => (
                <label key={item}>
                  <input defaultChecked={item === 'โสด'} name="status" type="radio" value={item} />
                  {item}
                </label>
              ))}
            </div>
          </fieldset>
        )}
        {kind === 'career' && (
          <label>
            หัวข้อที่ต้องการดู
            <select name="focus">
              <option>การงาน</option>
              <option>การเงิน</option>
              <option>ธุรกิจ</option>
              <option>โอกาสและความก้าวหน้า</option>
            </select>
          </label>
        )}
        <label>
          วันเกิด
          <input name="birth" type="date" required />
        </label>
        {kind === 'birth' && (
          <>
            <label>
              เวลาเกิด <small>(ไม่บังคับ)</small>
              <input name="birthTime" type="time" />
            </label>
            <label>
              จังหวัดหรือประเทศที่เกิด <small>(ไม่บังคับ)</small>
              <input name="place" placeholder="เช่น เชียงใหม่, ประเทศไทย" />
            </label>
          </>
        )}
        {kind === 'love' && (
          <label>
            วันเกิดของอีกฝ่าย <small>(ไม่บังคับ)</small>
            <input name="secondBirth" type="date" />
          </label>
        )}
        {error && <p className="form-error">{error}</p>}
        <button className="button button-primary full" type="submit">
          {loading ? (
            <>
              <span className="spinner" /> กำลังอ่านพลัง...
            </>
          ) : (
            labels[kind][0]
          )}
        </button>
        {kind === 'birth' && (
          <small className="form-note">หากไม่ทราบเวลาเกิด ผลลัพธ์บางส่วนจะไม่สามารถคำนวณเชิงลึกได้</small>
        )}
      </form>
      <div className="calculator-art glass-card">
        {!result && !loading && (
          <>
            <div className="number-orbit">
              <span>
                {kind === 'numerology'
                  ? '7'
                  : kind === 'love'
                    ? '♡'
                    : kind === 'career'
                      ? '◇'
                      : '✦'}
              </span>
            </div>
            <h3>คำตอบกำลังรอรายละเอียดจากคุณ</h3>
            <p>ข้อมูลที่กรอกใช้สำหรับการคำนวณครั้งนี้ และจะไม่ถูกบันทึกจนกว่าคุณจะกดบันทึกด้วยตนเอง</p>
          </>
        )}
        {loading && (
          <div className="cosmic-loader">
            <span>☾</span>
            <p>กำลังเชื่อมโยงดวงดาว...</p>
          </div>
        )}
        {result && (
          <div className="calculation-result">
            <p className="eyebrow">YOUR COSMIC RESULT</p>
            <div className="result-number">
              {result.number}
              {kind !== 'numerology' && '%'}
            </div>
            <h2>{result.title}</h2>
            <p>{result.text}</p>
            <div className="insight-list">
              <div>
                <strong>จุดเด่น</strong>
                <span>สัญชาตญาณดีและมองเห็นโอกาสก่อนคนอื่น</span>
              </div>
              <div>
                <strong>สิ่งที่ควรระวัง</strong>
                <span>อย่าตัดสินใจเพราะความเร่งรีบหรือแรงกดดันภายนอก</span>
              </div>
              <div>
                <strong>คำแนะนำ</strong>
                <span>เลือกหนึ่งเป้าหมายหลัก แล้วลงมือเล็ก ๆ อย่างสม่ำเสมอ</span>
              </div>
            </div>
            {kind === 'numerology' && (
              <p className="formula">
                หลักเกณฑ์: รวมตัวเลขทุกหลักของวัน เดือน และปีเกิด แล้วลดผลรวมจนเหลือเลข 1–9
              </p>
            )}
            <SaveButton type={labels[kind][1]} title={result.title} summary={result.text} />
          </div>
        )}
      </div>
    </div>
  )
}

function toRoman(value: number) {
  const values = [
    '0',
    'I',
    'II',
    'III',
    'IV',
    'V',
    'VI',
    'VII',
    'VIII',
    'IX',
    'X',
    'XI',
    'XII',
    'XIII',
    'XIV',
    'XV',
    'XVI',
    'XVII',
    'XVIII',
    'XIX',
    'XX',
    'XXI',
  ]
  return values[value]
}
