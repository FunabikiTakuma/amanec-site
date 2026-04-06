import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './DocumentRequestPage.module.css'

export default function DocumentRequestPage() {
  const navigate = useNavigate()
  const [agreed, setAgreed] = useState(false)

  return (
    <div className={styles.page}>
      <button className={styles.back} onClick={() => navigate(-1)}>← 戻る</button>

      <div className={styles.container}>
        <h1 className={styles.heading}>資料請求</h1>
        <p className={styles.lead}>下記内容をご記入の上、送信ボタンを押してください。</p>

        <form className={styles.form}>
          <div className={styles.field}>
            <label className={styles.label}>会社名 <span className={styles.req}>*</span></label>
            <input className={styles.input} type="text" placeholder="例 : 合同会社CodeStudio" required />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>お名前 <span className={styles.req}>*</span></label>
            <input className={styles.input} type="text" placeholder="例 : 山田 太郎" required />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>メールアドレス <span className={styles.req}>*</span></label>
            <input className={styles.input} type="email" placeholder="例 : info@example.com" required />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>電話番号（ハイフンなし）<span className={styles.req}>*</span></label>
            <input className={styles.input} type="tel" placeholder="例 : 09099998888" required />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>目的 <span className={styles.req}>*</span></label>
            <textarea className={styles.textarea} placeholder="例 : HP制作を考えている" rows={4} required />
          </div>

          <label className={styles.checkLabel}>
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className={styles.checkbox}
            />
            <span>
              <a href="#" className={styles.policyLink}>プライバシーポリシー</a>に同意する
            </span>
          </label>

          <button type="submit" className={styles.submit} disabled={!agreed}>
            送信する
          </button>
        </form>
      </div>
    </div>
  )
}
