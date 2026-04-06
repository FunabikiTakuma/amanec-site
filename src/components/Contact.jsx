import styles from './Contact.module.css'

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.textBlock}>
          <div className={styles.label}>
            <span>CONTACT</span>
            <span className={styles.labelLine} />
          </div>
          <h2 className={styles.heading}>
            プロジェクトを、<br />一緒に始めましょう。
          </h2>
          <p className={styles.desc}>
            Webサイト制作からシステム開発まで、まずはお気軽にご相談ください。<br />
            初回のご相談は無料です。通常2営業日以内にご返信いたします。
          </p>
        </div>

        <div className={styles.ctaBlock}>
          <div className={styles.btns}>
            <a href="/contact" className={styles.btnPrimary}>
              お問い合わせ →
            </a>
            <a href="/document-request" className={styles.btnSecondary}>
              資料請求
            </a>
          </div>
          <p className={styles.note}>
            初回相談無料 — 秘密保持契約（NDA）の締結も承ります。
          </p>
        </div>
      </div>
    </section>
  )
}
