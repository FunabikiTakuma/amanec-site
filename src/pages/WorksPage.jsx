import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './WorksPage.module.css'
import SEO from '../components/SEO'
import Nav from '../components/Nav'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

gsap.registerPlugin(ScrollTrigger)

const works = [
  {
    title: '岐阜宿',
    category: 'インバウンド・Web制作',
    client: '岐阜宿',
    desc: '古民家の風情を活かしたゲストハウスのWebサイト制作。',
    year: '2024',
    img: '/gifuyado.png',
  },
  {
    title: 'あそぼうスタジオ',
    category: '教育・Web制作',
    client: 'あそぼうスタジオ',
    desc: '遊ぶように学ぶ「出会いと発見」の場を、より多くの人へ届けるためのWebサイト制作。',
    year: '2024',
    img: '/asobo.png',
  },
  {
    title: 'GIFU WHITENING',
    category: 'メディカル・Web制作',
    client: 'GIFU WHITENING',
    desc: '理想の白さと自信を届けるホワイトニング専門クリニックのWebサイト制作。',
    year: '2024',
    img: '/whitening.png',
  },
]

export default function WorksPage() {
  const heroRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    window.scrollTo(0, 0)
    gsap.fromTo(heroRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    )
    cardsRef.current.filter(Boolean).forEach((el, i) => {
      gsap.fromTo(el,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, delay: i * 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' } }
      )
    })
    return () => ScrollTrigger.getAll().forEach((t) => t.kill())
  }, [])

  return (
    <div className={styles.page}>
      <SEO title="制作実績" description="Code Studioの制作実績。岐阜・東海エリアを中心に、ホテル・クリニック・飲食店など様々な業種のWeb制作・AI導入事例をご紹介します。" path="/works" />
      <Nav variant="solid" />

      {/* ── Hero ── */}
      <section className={styles.hero} ref={heroRef}>
        <div className={styles.heroInner}>
          <div className={styles.heroTitleBlock}>
            <span className={styles.heroTitleMain}>WORKS</span>
          </div>
          <p className={styles.heroSubTitle}>制作実績</p>
        </div>
      </section>

      {/* ── Grid ── */}
      <section className={styles.gridSection}>
        <div className={styles.inner}>
          <div className={styles.grid}>
            {works.map((w, i) => (
              <div key={w.title} className={styles.card} ref={(el) => (cardsRef.current[i] = el)}>
                <div className={styles.cardImgWrap}>
                  <img src={w.img} alt={w.title} className={styles.cardImg} />
                </div>
                <div className={styles.cardBody}>
                  <div className={styles.cardMeta}>
                    <span className={styles.category}>{w.category}</span>
                    <span className={styles.year}>{w.year}</span>
                  </div>
                  <h3 className={styles.cardTitle}>{w.title}</h3>
                  <p className={styles.cardDesc}>{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
    </div>
  )
}
