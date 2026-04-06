import styles from './Marquee.module.css'

const text = 'Web制作 \u00A0\u00A0\u00A0 AI受託開発 \u00A0\u00A0\u00A0 デジタルアート \u00A0\u00A0\u00A0 SEO・データ分析 \u00A0\u00A0\u00A0 インバウンド \u00A0\u00A0\u00A0 教育 \u00A0\u00A0\u00A0 メディカル \u00A0\u00A0\u00A0 アート&エンタメ \u00A0\u00A0\u00A0'

export default function Marquee() {
  return (
    <div className={styles.container}>
      <div className={styles.track}>
        <span className={styles.content}>{text}</span>
        <span className={styles.content}>{text}</span>
      </div>
    </div>
  )
}
