import styles from './Hero.module.css'

const services = [
  'Web制作・マーケティング支援',
  'AI受託開発',
  'デジタルアート・クリエイティブ制作',
  'SEO・データ分析',
]

export default function Hero() {
  return (
    <header className={styles.hero}>

      {/* Main content */}
      <div className={styles.heroContent}>
        <h1 className={styles.headline}>
          <span>一歩先ゆくデジタルを、</span>
          <span>地域のあたりまえに。</span>
        </h1>
        <div className={styles.heroBody}>
          <p>私たちは、次世代のデジタル体験を地域の皆さまへ。</p>
          <p>クリニックや宿泊施設、飲食店などの中小企業に特化した受託サービスを、最新技術と適正価格で提供します。</p>
        </div>
      </div>

      {/* Bottom: services + CTA */}
      <div className={styles.heroBottom}>
        <div className={styles.serviceGrid}>
          {services.map((s) => (
            <span key={s} className={styles.serviceItem}>{s}</span>
          ))}
        </div>
        <div className={styles.ctas}>
          <a href="/contact" className={styles.btnPrimary}>お問い合わせ →</a>
          <a href="/document-request" className={styles.btnSecondary}>資料請求</a>
        </div>
      </div>
    </header>
  )
}
