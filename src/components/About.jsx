import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import styles from './About.module.css'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { num: 4, display: '4', label: 'Core Businesses' },
  { num: 5, display: '5', label: '注力業界' },
  { num: null, display: '∞', label: 'Possibilities' },
]

export default function About() {
  const statRefs = useRef([])
  const leftRef = useRef(null)

  useEffect(() => {
    if (leftRef.current) {
      gsap.fromTo(
        leftRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: leftRef.current, start: 'top 80%' },
        }
      )
    }

    statRefs.current.filter(Boolean).forEach((el, i) => {
      const stat = stats[i]
      gsap.fromTo(
        el,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay: i * 0.15,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        }
      )
      // カウントアップ（数字のみ）
      if (stat.num !== null) {
        const numEl = el.querySelector('[data-count]')
        if (numEl) {
          const obj = { val: 0 }
          gsap.to(obj, {
            val: stat.num,
            duration: 1.2,
            delay: i * 0.15,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 85%' },
            onUpdate: () => {
              numEl.textContent = Math.round(obj.val)
            },
          })
        }
      }
    })
  }, [])

  return (
    <section id="about" className={styles.section}>
      <div className={styles.sectionTop}>
        <div className={styles.sectionTopLeft}>
          <span className={styles.sectionLabel}>ABOUT <span className={styles.line} /></span>
          <div className={styles.headingRow}>
            <Link to="/about" className={styles.heading}>会社概要</Link>
          </div>
          <p className={styles.subHeading}>地域の「見えない価値」を、ビジネスを動かす「デジタル」へ。</p>
          <p className={styles.subDesc}>地域に根ざす企業には、まだデジタル適応化されていない素晴らしい価値が眠っています。私たちはその架け橋となり、最新技術とクリエイティブで潜在的な強みを設計します。</p>
          <Link to="/about" className={styles.ctaBtn}>詳しく見る →</Link>
        </div>
        <span className={styles.watermark} aria-hidden="true">ABOUT</span>
      </div>

      <div className={styles.inner}>
        <div className={styles.left} ref={leftRef}>
          <div className={styles.companyInfo}>
            <dl>
              <div className={styles.infoRow}>
                <dt>社名</dt>
                <dd>合同会社Code Studio</dd>
              </div>
              <div className={styles.infoRow}>
                <dt>所在地</dt>
                <dd>岐阜県岐阜市</dd>
              </div>
              <div className={styles.infoRow}>
                <dt>事業内容</dt>
                <dd>Web制作・AI受託開発・デジタルアート・SEO・データ分析</dd>
              </div>
            </dl>
          </div>
        </div>

      </div>
    </section>
  )
}
