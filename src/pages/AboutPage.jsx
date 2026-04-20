import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './AboutPage.module.css'
import SEO from '../components/SEO'
import Nav from '../components/Nav'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

gsap.registerPlugin(ScrollTrigger)

const strengths = [
  {
    title: '現場主義のヒアリング',
    body: 'デスクの上だけでは分からない「現場の課題や独自の強み」を深く理解し、お客様自身も気づいていないポテンシャルを掘り起こします。',
    img: '/images/strength-01.png',
  },
  {
    title: 'ビジネスを見据えた設計',
    body: '単なる美しいデザインに留まらず、実際の成約や集客（コンバージョン）、業務改善に直結する動線を設計します。',
    img: '/images/strength-02.png',
  },
  {
    title: '最新技術×適正価格',
    body: 'AIを活用した効率的な開発体制により、中小企業や個人事業主の方でも導入しやすい「低価格・高品質」を実現しています。',
    img: '/images/strength-03.png',
  },
]

const profile = [
  { label: '名称', value: '合同会社Code Studio' },
  { label: '代表', value: '船曳 巧馬' },
  { label: '所在地', value: '岐阜県岐阜市' },
  { label: '設立', value: '2026年5月（予定）' },
  { label: '事業内容', value: 'Web制作・開発、デジタルアート、SEO・データ分析、Webマーケティング支援' },
]

export default function AboutPage() {
  const heroRef = useRef(null)
  const sectionsRef = useRef([])

  useEffect(() => {
    gsap.fromTo(heroRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    )
    sectionsRef.current.filter(Boolean).forEach((el, i) => {
      gsap.fromTo(el,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 82%' } }
      )
    })
    return () => ScrollTrigger.getAll().forEach((t) => t.kill())
  }, [])

  const addRef = (i) => (el) => { sectionsRef.current[i] = el }

  return (
    <div className={styles.page}>
      <SEO title="会社概要" description="合同会社Code Studioの会社概要。岐阜大学発スタートアップとして、地方中小企業・製造業のWeb制作・AI受託・DX支援を行います。" path="/about" />
      <Nav variant="solid" />

      {/* ── Hero ── */}
      <section className={styles.hero} ref={heroRef}>
        <div className={styles.heroInner}>
          <div className={styles.heroLeft}>
            <div className={styles.heroTitleBlock}>
              <span className={styles.heroTitleMain}>ABOUT</span>
            </div>
            <p className={styles.heroSubTitle}>会社概要</p>
          </div>
        </div>
      </section>

      {/* ── Concept ── */}
      <section className={styles.conceptSection} ref={addRef(0)}>
        <div className={styles.conceptInner}>
          <div className={styles.conceptImgWrap}>
            <img src="/images/concept.jpg" alt="CONCEPT" />
          </div>
          <div className={styles.conceptText}>
            <span className={styles.sectionLabel}>CONCEPT</span>
            <h2 className={styles.sectionHeading}>
              地域の「見えない価値」を、<br />ビジネスを動かす「デジタル」へ。
            </h2>
            <div className={styles.conceptBody}>
              <p>地域に根ざす企業には、まだデジタル適応化されていない素晴らしい価値が眠っています。私たちはその架け橋となり、最新技術とクリエイティブで潜在的な強みを設計します。</p>
              <p>単に「形を整える」制作に留まらず、ビジネスの成長に直結する「次の時代のデジタル」のAI設計。本質をターゲットの心に届け、持続的な発展を共に創り上げます。</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Leader Message ── */}
      <section className={styles.messageSection} ref={addRef(1)}>
        <div className={styles.messageSectionInner}>
          <span className={styles.sectionLabel}>LEADER MESSAGE</span>
          <h2 className={styles.messageHeading}>「一歩先ゆくデジタルを、地域のあたりまえに。」</h2>
          <div className={styles.messageBody}>
            <p>地方には、素晴らしい技術やサービスを提供している中小企業が数多く存在します。しかし、最新のWeb技術、AI、デジタル化の恩恵を十分に受けられず、本来届くべき人にその魅力が伝わりきっていないという課題を日々感じています。</p>
            <p>「素晴らしい価値が、知られないまま埋もれてしまっていいはずがない。」</p>
            <p>その想いから、地域のビジネスをデジタルの力で後押しするため、合同会社Code Studioを立ち上げました。</p>
            <p>私たちは、難解に思われがちな最新技術を分かりやすく翻訳し、集客や業務効率化に直結する仕組みとして提供します。ただ作るだけでなく、地域の皆様にとって最も身近で頼れるデジタルパートナーとして伴走し続けること。それが私の、そしてCode Studioの使命です。</p>
            <p className={styles.signature}>代表　船曳 巧馬</p>
          </div>
        </div>
        <div className={styles.messageImgWrap}>
          {/* 画像をここに入れてください */}
        </div>
      </section>

      {/* ── Strengths ── */}
      <section className={styles.strengthSection} ref={addRef(2)}>
        <div className={styles.strengthSectionInner}>
          <span className={styles.sectionLabel}>OUR STRENGTH</span>
          <h2 className={styles.sectionHeading}>Code Studioの強み</h2>
          <div className={styles.strengthGrid}>
            {strengths.map((s, i) => (
              <div key={i} className={styles.strengthCard}>
                <div className={styles.strengthImgWrap}>
                  <img src={s.img} alt={s.title} className={styles.strengthImg} />
                </div>
                <span className={styles.strengthNum}>0{i + 1}</span>
                <h3 className={styles.strengthTitle}>{s.title}</h3>
                <p className={styles.strengthBody}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Profile ── */}
      <section className={styles.profileSection} ref={addRef(3)}>
        <div className={styles.sectionInner}>
          <span className={styles.sectionLabel}>PROFILE</span>
          <h2 className={styles.sectionHeading}>会社概要</h2>
          <dl className={styles.profileList}>
            {profile.map((p) => (
              <div key={p.label} className={styles.profileRow}>
                <dt className={styles.profileDt}>{p.label}</dt>
                <dd className={styles.profileDd}>{p.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Contact />
      <Footer />
    </div>
  )
}
