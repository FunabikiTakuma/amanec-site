import { useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { gsap } from 'gsap'
import styles from './NewsDetailPage.module.css'
import Nav from '../components/Nav'
import Footer from '../components/Footer'

const ARTICLES = {
  'website-launch': {
    date: '2026.03.12',
    category: 'お知らせ',
    title: '会社公式WEBサイトを公開しました。',
    body: [
      'この度、合同会社Code Studioの公式Webサイトを公開いたしました。',
      '私たちは、地域の中小企業・個人事業主の皆さまに向けて、Web制作・AI受託開発・デジタルアート・SEO/データ分析の4つの事業を展開してまいります。',
      '今後は本サイトを通じて、サービス内容や制作実績、最新情報などを随時発信していく予定です。',
      'ご不明な点やご相談がございましたら、お気軽にお問い合わせください。今後とも合同会社Code Studioをどうぞよろしくお願いいたします。',
    ],
  },
  'founded': {
    date: '2026.03.12',
    category: 'お知らせ',
    title: '合同会社Code Studioを登記しました',
    body: [
      '合同会社Code Studioは、岐阜県岐阜市にて正式に登記いたしました。',
      '地域のビジネスをデジタルの力で後押しするため、これからも誠心誠意取り組んでまいります。',
    ],
  },
}

function formatDate(str) {
  return str.replace(/-/g, '.')
}

export default function NewsDetailPage() {
  const { slug } = useParams()
  const heroRef = useRef(null)
  const bodyRef = useRef(null)

  const article = ARTICLES[slug]

  useEffect(() => {
    window.scrollTo(0, 0)
    gsap.fromTo(heroRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    )
    gsap.fromTo(bodyRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7, delay: 0.2, ease: 'power3.out' }
    )
  }, [slug])

  if (!article) {
    return (
      <div className={styles.page}>
        <Nav variant="solid" />
        <div className={styles.notFound}>
          <p>記事が見つかりませんでした。</p>
          <Link to="/news" className={styles.back}>← お知らせ一覧へ</Link>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <Nav variant="solid" />

      {/* ── Hero ── */}
      <section className={styles.hero} ref={heroRef}>
        <div className={styles.heroInner}>
          <div className={styles.meta}>
            <span className={styles.date}>{article.date}</span>
            <span className={styles.category}>{article.category}</span>
          </div>
          <h1 className={styles.title}>{article.title}</h1>
        </div>
      </section>

      {/* ── Body ── */}
      <article className={styles.articleSection} ref={bodyRef}>
        <div className={styles.articleInner}>
          {article.body.map((p, i) => (
            <p key={i} className={styles.paragraph}>{p}</p>
          ))}
          <div className={styles.backWrap}>
            <Link to="/news" className={styles.backBtn}>← お知らせ一覧へ戻る</Link>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  )
}
