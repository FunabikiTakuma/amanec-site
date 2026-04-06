import { useState, useRef, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Works.module.css'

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

const getVisibleCount = () => {
  if (typeof window === 'undefined') return 3
  if (window.innerWidth <= 900) return 1
  return 3
}

export default function Works() {
  const [index, setIndex] = useState(0)
  const [visibleCount, setVisibleCount] = useState(getVisibleCount)
  const maxIndex = works.length - visibleCount
  const headerRef = useRef(null)
  const trackRef = useRef(null)
  const wrapRef = useRef(null)
  const indexRef = useRef(0)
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
    const gap = 20
    return (wrapRef.current.offsetWidth - gap * (visibleCount - 1)) / visibleCount + gap
  }, [visibleCount])

  const snapTo = useCallback((i) => {
    const clamped = Math.max(0, Math.min(i, maxIndex))
    indexRef.current = clamped
    setIndex(clamped)
    liveOffset.current = -clamped * getCardWidth()
    gsap.to(trackRef.current, { x: liveOffset.current, duration: 0.5, ease: 'power3.out' })
  }, [getCardWidth, maxIndex])

  const onWheel = useCallback((e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
    e.preventDefault()
    const cardW = getCardWidth()
    const minX = -maxIndex * cardW
    liveOffset.current = Math.max(minX, Math.min(0, liveOffset.current - e.deltaX))
    gsap.set(trackRef.current, { x: liveOffset.current })
    clearTimeout(snapTimer.current)
    snapTimer.current = setTimeout(() => {
      snapTo(Math.round(-liveOffset.current / cardW))
    }, 120)
  }, [getCardWidth, snapTo, maxIndex])

  useEffect(() => {
    const el = wrapRef.current
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [onWheel])

  const touch = useRef({ startX: 0, startOffset: 0 })
  const onTouchStart = (e) => {
    touch.current = { startX: e.touches[0].clientX, startOffset: liveOffset.current }
    gsap.killTweensOf(trackRef.current)
  }
  const onTouchMove = (e) => {
    const dx = e.touches[0].clientX - touch.current.startX
    const minX = -maxIndex * getCardWidth()
    liveOffset.current = Math.max(minX, Math.min(0, touch.current.startOffset + dx))
    gsap.set(trackRef.current, { x: liveOffset.current })
  }
  const onTouchEnd = () => snapTo(Math.round(-liveOffset.current / getCardWidth()))

  return (
    <section id="works" className={styles.section}>
      <span className={styles.watermark} aria-hidden="true">WORKS</span>
      <div className={styles.header} ref={headerRef}>
        <div className={styles.headerLeft}>
          <div className={styles.label}>
            <span>WORKS</span>
            <span className={styles.labelLine} />
          </div>
          <h2 className={styles.heading}>制作実績</h2>
        </div>
        <p className={styles.desc}>
          これまでに手がけたプロジェクトの一部をご紹介します。業種・規模を問わず、<br />
          クライアントの課題に真摯に向き合い、成果につながるデジタル体験を届けてきました。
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
          {works.map((w) => (
            <div key={w.title} className={styles.card}>
              <div className={styles.cardImgWrap}>
                <img src={w.img} alt={w.title} className={styles.cardImg} />
              </div>
              <div className={styles.cardBody}>
                <div className={styles.cardMeta}>
                  <span className={styles.category}>{w.category}</span>
                  <span className={styles.client}>{w.client} 様</span>
                </div>
                <h3 className={styles.title}>{w.desc}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.controls}>
        <div className={styles.arrows}>
          <button className={styles.arrow} onClick={() => snapTo(index - 1)} disabled={index === 0} aria-label="前へ">←</button>
          <button className={styles.arrow} onClick={() => snapTo(index + 1)} disabled={index === maxIndex} aria-label="次へ">→</button>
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
