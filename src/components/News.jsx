import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getNews } from '../sanity/client'
import styles from './News.module.css'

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

export default function News() {
  const [items, setItems] = useState(STATIC_NEWS)

  useEffect(() => {
    getNews().then(data => {
      if (data && data.length > 0) setItems(data)
    }).catch(() => {})
  }, [])

  return (
    <section id="news" className={styles.section}>
      <span className={styles.watermark} aria-hidden="true">NEWS</span>
      <div className={styles.inner}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.label}>
              <span>NEWS</span>
              <span className={styles.labelLine} />
            </div>
            <h2 className={styles.heading}>お知らせ</h2>
          </div>
          <Link to="/news" className={styles.more}>一覧を見る →</Link>
        </div>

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
  )
}
