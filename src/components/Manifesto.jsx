import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Manifesto.module.css'

gsap.registerPlugin(ScrollTrigger)

export default function Manifesto() {
  const headRef = useRef(null)
  const bodyRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      headRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: headRef.current, start: 'top 82%' } }
    )
    gsap.fromTo(
      bodyRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, delay: 0.2, ease: 'power3.out',
        scrollTrigger: { trigger: bodyRef.current, start: 'top 82%' } }
    )
  }, [])

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.heading} ref={headRef}>
          <span>一歩先ゆくデジタルを、</span>
          <span>地域のあたりまえに。</span>
        </h2>
        <div className={styles.body} ref={bodyRef}>
          <p>AI時代に合わせたWeb制作から業務効率化まで、次世代のデジタル体験を地域の皆さまにお届けします。</p>
          <p>私たちは、次世代のデジタル体験を地域の皆さまへ。</p>
          <p>クリニックや宿泊施設、飲食店などの中小企業に特化した受託サービスを、最新技術と適正価格で提供します。</p>
        </div>
      </div>
    </section>
  )
}
