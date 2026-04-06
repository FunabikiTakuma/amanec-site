import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Services.module.css'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    num: '01',
    enTitle: 'Web Production',
    ja: 'Web制作・マーケティング支援',
    desc: 'SEO対策や広告運用を駆使し、売上に直結するオンライン集客を総合的に支援。完全オーダーメイドデザインから、コスト重視のテンプレートパックまで幅広く対応します。',
    img: '/images/service-web.png',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
      </svg>
    ),
  },
  {
    num: '02',
    enTitle: 'System Development',
    ja: 'AI受託開発',
    desc: '「既存CMSでは足りない」「業務に合わせて組み替えたい」。そうした高度な要望に、設計から開発・運用まで真摯に向き合います。将来の拡張を見据えた最適アーキテクチャを設計します。',
    img: '/images/service-ai.png',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
  },
  {
    num: '03',
    enTitle: 'Digital Art',
    ja: 'デジタルアート・クリエイティブ制作',
    desc: 'テクノロジーとアートを高度に融合させ、ユーザーが引き込まれる没入型の体験を創出。インタラクティブな空間演出から、ブランドの世界観を体現するリッチなコンテンツまで。',
    img: '/images/service-art.png',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ),
  },
  {
    num: '04',
    enTitle: 'Data Analytics',
    ja: 'SEO・データ分析',
    desc: '「勘」に頼らない、データ駆動型の事業成長へ。アクセスログや顧客行動データを多角的に分析し、離脱率改善・CVR向上に直結する具体的なアクションプランを提示します。',
    img: '/images/service-data.png',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ),
  },
]

export default function Services() {
  const cardsRef = useRef([])

  useEffect(() => {
    cardsRef.current.filter(Boolean).forEach((el, i) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: i * 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        }
      )
    })
  }, [])

  return (
    <section id="service" className={styles.section}>
      <div className={styles.sectionTop}>
        <div className={styles.sectionTopLeft}>
          <span className={styles.sectionLabel}>SERVICE <span className={styles.line} /></span>
          <h2 className={styles.heading}>事業内容</h2>
        </div>
        <p className={styles.sectionDesc}>
          設計から運用まで、ビジネスの成長に必要なすべてをワンストップで。テクノロジーとクリエイティブを掛け合わせた、これまでにないソリューションをご提供します。
        </p>
        <span className={styles.watermark} aria-hidden="true">SERVICE</span>
      </div>

      <div className={styles.grid}>
        {services.map((s, i) => (
          <div
            key={s.num}
            ref={(el) => (cardsRef.current[i] = el)}
            className={styles.card}
          >
            <span className={styles.num}>{s.num}</span>
            <div className={styles.imgWrap}>
              <img src={s.img} alt={s.ja} className={styles.img} />
            </div>
            <div className={styles.icon}>{s.icon}</div>
            <h3 className={styles.title}>{s.enTitle}</h3>
            <p className={styles.ja}>{s.ja}</p>
            <p className={styles.desc}>{s.desc}</p>
            <Link
                to={s.num === '01' ? '/services/web-production' : '/document-request'}
                className={styles.link}
              >{s.num === '01' ? '詳しく見る →' : '資料請求 →'}</Link>
          </div>
        ))}
      </div>
    </section>
  )
}
