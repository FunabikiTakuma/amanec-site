import { useState, useRef, useEffect, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Industries.module.css'

gsap.registerPlugin(ScrollTrigger)

const industries = [
  {
    num: '01',
    en: 'Company',
    ja: 'コーポレート',
    desc: '中小企業・スタートアップのブランディングから採用サイトまで、目的に合わせたコーポレートサイトをワンストップで制作します。',
    bg: '#2d1f14',
    img: '/images/education.jpg',
  },
  {
    num: '02',
    en: 'Inbound',
    ja: 'インバウンド・観光',
    desc: '多言語対応Webサイトやオンライン予約システムの導入で、海外からの集客を最大化します。',
    bg: '#1a2535',
    img: '/images/inbound-hero.jpg',
  },
  {
    num: '03',
    en: 'Medical',
    ja: 'メディカル・医療',
    desc: 'クリニック・病院のWeb制作を丁寧にサポート。',
    bg: '#1a2d2a',
    img: '/images/company.jpg',
  },
  {
    num: '04',
    en: 'Education',
    ja: '教育',
    desc: 'スクール・塾・習い事教室の集客に強いWebサイトを制作。申し込みフォームやLPの最適化で体験入会率を向上させます。',
    bg: '#1e3a5f',
    img: '/images/medical.jpg',
  },
  {
    num: '05',
    en: 'Art',
    ja: 'アート・エンタメ',
    desc: '記憶に残るインタラクティブ体験をデジタルとリアルで実現。',
    bg: '#0d1f3c',
    img: '/images/art.jpg',
  },
]

const getVisibleCount = () => {
  if (typeof window === 'undefined') return 3
  if (window.innerWidth <= 900) return 1
  return 3
}

export default function Industries() {
  const [index, setIndex] = useState(0)
  const [visibleCount, setVisibleCount] = useState(getVisibleCount)
  const maxIndex = industries.length - visibleCount
  const headerRef = useRef(null)
  const trackRef = useRef(null)
  const wrapRef = useRef(null)
  const indexRef = useRef(0)
  // live offset tracking (in px)
  const liveOffset = useRef(0)
  const snapTimer = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: headerRef.current, start: 'top 85%' },
      }
    )
  }, [])

  useEffect(() => {
    const onResize = () => {
      const next = getVisibleCount()
      setVisibleCount(next)
      setIndex(0)
      indexRef.current = 0
      liveOffset.current = 0
      if (trackRef.current) gsap.set(trackRef.current, { x: 0 })
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const getCardWidth = useCallback(() => {
    if (!wrapRef.current) return 0
    const gap = 16 // 1rem gap
    return (wrapRef.current.offsetWidth - gap * (visibleCount - 1)) / visibleCount + gap
  }, [visibleCount])

  const snapTo = useCallback((i) => {
    const clamped = Math.max(0, Math.min(i, maxIndex))
    indexRef.current = clamped
    setIndex(clamped)
    liveOffset.current = -clamped * getCardWidth()
    gsap.to(trackRef.current, {
      x: liveOffset.current,
      duration: 0.5,
      ease: 'power3.out',
    })
  }, [getCardWidth, maxIndex])

  const onWheel = useCallback((e) => {
    const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY)
    if (!isHorizontal) return
    e.preventDefault()

    // live follow: move track immediately
    const cardW = getCardWidth()
    const minX = -maxIndex * cardW
    liveOffset.current = Math.max(minX, Math.min(0, liveOffset.current - e.deltaX))
    gsap.set(trackRef.current, { x: liveOffset.current })

    // snap when scrolling stops
    clearTimeout(snapTimer.current)
    snapTimer.current = setTimeout(() => {
      const nearest = Math.round(-liveOffset.current / cardW)
      snapTo(nearest)
    }, 120)
  }, [getCardWidth, snapTo, maxIndex])

  useEffect(() => {
    const el = wrapRef.current
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [onWheel])

  // Touch swipe — live follow + snap
  const touch = useRef({ startX: 0, startOffset: 0 })

  const onTouchStart = (e) => {
    touch.current = { startX: e.touches[0].clientX, startOffset: liveOffset.current }
    gsap.killTweensOf(trackRef.current)
  }

  const onTouchMove = (e) => {
    const dx = e.touches[0].clientX - touch.current.startX
    const cardW = getCardWidth()
    const minX = -maxIndex * cardW
    liveOffset.current = Math.max(minX, Math.min(0, touch.current.startOffset + dx))
    gsap.set(trackRef.current, { x: liveOffset.current })
  }

  const onTouchEnd = () => {
    const cardW = getCardWidth()
    const nearest = Math.round(-liveOffset.current / cardW)
    snapTo(nearest)
  }

  return (
    <section id="industries" className={styles.section}>
      <span className={styles.watermark} aria-hidden="true">INDUSTRIES</span>
      <div className={styles.header} ref={headerRef}>
        <div className={styles.headerLeft}>
          <div className={styles.label}>
            <span>INDUSTRIES</span>
            <span className={styles.labelLine} />
          </div>
          <h2 className={styles.heading}>5つの支援領域</h2>
        </div>
        <p className={styles.desc}>
          テクノロジーとクリエイティブの融合が特に求められる5つの領域に注力し、<br />
          各業界の特性に合わせた最適なソリューションを提供します。
        </p>
      </div>

      <div
        ref={wrapRef}
        className={styles.carouselWrap}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className={styles.track} ref={trackRef}>
          {industries.map((item) => (
            <div
              key={item.num}
              className={styles.card}
              style={{ '--card-bg': item.bg }}
            >
              {item.img && (
                <img src={item.img} alt={item.en} className={styles.cardImg} />
              )}
              <div className={styles.cardInner}>
                <div className={styles.cardTop}>
                  <span className={styles.num}>{item.num}</span>
                </div>
                <div className={styles.cardBottom}>
                  <h3 className={styles.enTitle}>{item.en}</h3>
                  <p className={styles.jaTitle}>{item.ja}</p>
                  <p className={styles.cardDesc}>{item.desc}</p>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.controls}>
        <div className={styles.arrows}>
          <button
            className={styles.arrow}
            onClick={() => snapTo(index - 1)}
            disabled={index === 0}
            aria-label="前へ"
          >←</button>
          <button
            className={styles.arrow}
            onClick={() => snapTo(index + 1)}
            disabled={index === maxIndex}
            aria-label="次へ"
          >→</button>
        </div>
        <div className={styles.dots}>
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === index ? styles.dotActive : ''}`}
              onClick={() => snapTo(i)}
              aria-label={`${i + 1}枚目`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
