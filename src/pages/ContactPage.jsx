import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './DocumentRequestPage.module.css'
import SEO from '../components/SEO'

export default function ContactPage() {
  const navigate = useNavigate()
  const [agreed, setAgreed] = useState(false)
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!agreed) return

    setStatus('sending')

    try {
      const res = await fetch('https://ssgform.com/s/9CCh3Jk7qhSe', {
        method: 'POST',
        body: new FormData(e.target),
      })
      if (res.ok) {
        setStatus('success')
        e.target.reset()
        setAgreed(false)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className={styles.page}>
      <SEO title="お問い合わせ" description="Code Studioへのお問い合わせはこちら。Web制作・AI受託・DX支援に関するご相談を承ります。" path="/contact" />
      <button className={styles.back} onClick={() => navigate(-1)}>← 戻る</button>

      <div className={styles.container}>
        <p className={styles.sectionLabel}>CONTACT</p>
        <h1 className={styles.heading}>お問い合わせ</h1>
        <p className={styles.lead}>
          ご質問・ご相談などお気軽にお問い合わせくださいませ。<br />
          下記にお問合せ内容をご記入の上、送信ボタンを押してください。
        </p>

        {status === 'success' ? (
          <div className={styles.successMsg}>
            <p>送信が完了しました。通常2営業日以内にご返信いたします。</p>
            <button className={styles.back} onClick={() => setStatus('idle')}>もう一度送る</button>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.field}>
              <label className={styles.label}>会社名 <span className={styles.req}>*</span></label>
              <input className={styles.input} type="text" name="company" placeholder="例 : 合同会社CodeStudio" required />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>お名前 <span className={styles.req}>*</span></label>
              <input className={styles.input} type="text" name="name" placeholder="例 : 山田 太郎" required />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>メールアドレス <span className={styles.req}>*</span></label>
              <input className={styles.input} type="email" name="email" placeholder="例 : info@example.com" required />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>電話番号（ハイフンなし）<span className={styles.req}>*</span></label>
              <input className={styles.input} type="tel" name="phone" placeholder="例 : 09099998888" required />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>お問い合わせ内容 <span className={styles.req}>*</span></label>
              <textarea className={styles.textarea} name="message" placeholder="お問い合わせ内容を入力してください" rows={5} required />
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

            {status === 'error' && (
              <p style={{ color: 'red', fontSize: '0.85rem' }}>送信に失敗しました。時間をおいて再度お試しください。</p>
            )}

            <button type="submit" className={styles.submit} disabled={!agreed || status === 'sending'}>
              {status === 'sending' ? '送信中...' : '送信する'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
