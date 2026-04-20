import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { getNews } from '../sanity/client'
import styles from './NewsPage.module.css'
import SEO from '../components/SEO'
import Nav from '../components/Nav'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

const STATIC_NEWS = [
  {
    _id: '1',
    date: '2026-05-01',
    category: 'お知らせ',
    title: '合同会社Code Studioを登記しました',
    slug: 'founded',
  },
  {
    _id: '2',
    date: '2026-05-01',
    category: 'お知らせ',
    title: '合同会社Code Studio、公式Webサイトを公開しました',
    slug: 'website-launch',
  },
]

function formatDate(dateStr) {
  return dateStr.replace(/-/g, '.')
}

export default function NewsPage() {
  const [items, setItems] = useState(STATIC_NEWS)
  const heroRef = useRef(null)
  const listRef = useRef(null)

  useEffect(() => {
    getNews().then(data => {
      if (data && data.length > 0) setItems(data)
    }).catch(() => {})
  }, [])

  useEffect(() => {
    gsap.fromTo(heroRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    )
    gsap.fromTo(listRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: 'power3.out' }
    )
  }, [])

  return (
    <div className={styles.page}>
      <SEO title="お知らせ" description="合同会社Code Studioからのお知らせ・ブログ。Web制作・AI・DXに関する最新情報を発信しています。" path="/news" />
      <Nav variant="solid" />

      {/* ── Hero ── */}
      <section className={styles.hero} ref={heroRef}>
        <div className={styles.heroInner}>
          <div className={styles.heroTitleBlock}>
            <span className={styles.heroTitleMain}>NEWS</span>
          </div>
          <p className={styles.heroSubTitle}>お知らせ</p>
        </div>
      </section>

      {/* ── List ── */}
      <section className={styles.listSection} ref={listRef}>
        <div className={styles.inner}>
          <ul className={styles.list}>
            {items.map((item) => (
              <li key={item._id} className={styles.item}>
                <Link to={`/news/${item.slug}`} className={styles.itemLink}>
                  <span className={styles.date}>{formatDate(item.date)}</span>
                  <span className={styles.category}>{item.category}</span>
                  <span className={styles.title}>{item.title}</span>
                  <span className={styles.arrow}>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Contact />
      <Footer />
    </div>
  )
}
