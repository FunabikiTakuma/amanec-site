import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Pricing.module.css'

gsap.registerPlugin(ScrollTrigger)

const webPlans = [
  {
    id: 'PLAN 01',
    name: 'シンプルパック',
    desc: 'まずはここから！スピーディーにビジネスの基盤を構築',
    price: '¥148,000',
    priceSub: '¥162,800（税込）',
    target: '費用を抑えつつ、まずは名刺代わりのWebサイト・LPを持ちたい方向け',
    features: [
      '最新のAI開発手法を活用した、高速かつ高品質なベース構築（トップ+下層2ページ程度）',
      'スマホ・PC両対応（レスポンシブデザイン）',
      '既存SNS（Instagram / LINEなど）とのシームレスな連携',
      'プロ目線でのフリー素材・画像選定と最適化',
      'お問い合わせフォームの設置',
    ],
    bonus: null,
    popular: false,
  },
  {
    id: 'PLAN 02',
    name: 'スタンダードパック',
    desc: '企業の信頼を確固たるものに。完全オーダーメイド設計',
    price: '¥308,000',
    priceSub: '¥338,800（税込）',
    target: '本格的なコーポレートサイトや、自社の魅力をしっかり伝えたい向け',
    features: [
      '完全オーダーメイドのオリジナルWebサイト制作',
      '充実のページ構成（トップページ + 下層7ページまで）',
      'ブランドの魅力を引き出す画像選定・高度な加工編集',
      'お知らせ・ブログをお客様自身で更新できる機能（CMS）の構築',
      '基本的な内部SEO対策（検索エンジン最適化）',
    ],
    bonus: '特典：導入後1ヶ月間の無料修正・運用サポート付き',
    popular: true,
  },
  {
    id: 'PLAN 03',
    name: 'プレミアムパック',
    desc: '本格サイト+EC / 予約システムで、事業を次のステージへ',
    price: '¥428,000',
    priceSub: '¥470,800（税込）',
    target: 'WebサイトとEC・予約システムを同時に立ち上げ、Web集客を自動化したい方向け',
    features: [
      '本格Webサイト制作（トップ ＋ 下層10ページまで完全オーダーメイド）',
      'BASE等を用いたネットショップ構築、または24時間受付の予約システム導入・連携',
      '高度なSEO対策とアクセス解析ツール（Google Analytics等）の導入',
      '顧客管理（CRM）の基礎設定',
    ],
    bonus: '特典：導入後1ヶ月間の無料修正・運用サポート付き',
    popular: false,
  },
]

const customPlans = [
  { id: 'SYSTEM DEVELOPMENT', name: 'AI受託開発', desc: 'プロジェクト規模・要件に応じた個別お見積もり' },
  { id: 'DIGITAL ART', name: 'デジタルアート・クリエイティブ', desc: '企画内容・演出規模に応じた個別お見積もり' },
  { id: 'DATA ANALYTICS', name: 'SEO・データ分析', desc: '分析スコープ・データ量に応じた個別お見積もり' },
]

export default function Pricing() {
  const cardsRef = useRef([])

  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean)
    gsap.fromTo(
      cards,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: cards[0], start: 'top 80%' },
      }
    )
  }, [])

  return (
    <section id="pricing" className={styles.section}>
      <span className={styles.watermark} aria-hidden="true">PRICING</span>
      {/* ── Section header ── */}
      <div className={styles.sectionHeader}>
        <div className={styles.sectionLeft}>
          <div className={styles.sectionLabel}>
            <span>PRICING</span>
            <span className={styles.labelLine} />
          </div>
          <h2 className={styles.heading}>Web制作<br />料金プラン</h2>
          <p className={styles.sectionDesc}>
            お客様のフェーズや目的に合わせて、最適なサービスをご提案します。<br />
            高品質でありながら市場価格より抑えた料金体系を大切にしており、ご要望に応じた柔軟な対応も可能です。
          </p>
        </div>
      </div>

      {/* ── Web plan cards ── */}
      <div className={styles.grid}>
        {webPlans.map((plan, i) => (
          <div
            key={plan.id}
            ref={(el) => (cardsRef.current[i] = el)}
            className={`${styles.card} ${plan.popular ? styles.popular : ''}`}
          >
            {plan.popular && <span className={styles.popularBadge}>POPULAR</span>}
            <div className={styles.planId}>{plan.id}</div>
            <h3 className={styles.planName}>{plan.name}</h3>
            <p className={styles.planDesc}>{plan.desc}</p>

            <div className={styles.priceBlock}>
              <span className={styles.price}>{plan.price}</span>
              <span className={styles.priceTax}>税抜</span>
            </div>
            <p className={styles.priceSub}>{plan.priceSub}</p>

            <p className={styles.target}>{plan.target}</p>

            <ul className={styles.featureList}>
              {plan.features.map((f) => (
                <li key={f} className={styles.feature}>
                  <span className={styles.check}>✓</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            {plan.bonus && (
              <div className={styles.bonus}>{plan.bonus}</div>
            )}
            <Link to="/services/web-production" className={styles.planCta}>詳しく見る →</Link>
          </div>
        ))}
      </div>

      {/* ── Custom / quote cards ── */}
      <div className={styles.customGrid}>
        {customPlans.map((p, i) => (
          <div
            key={p.id}
            ref={(el) => (cardsRef.current[webPlans.length + i] = el)}
            className={styles.customCard}
          >
            <div className={styles.planId}>{p.id}</div>
            <h3 className={styles.customName}>{p.name}</h3>
            <p className={styles.planDesc}>{p.desc}</p>
            <p className={styles.quoteLabel}>個別お見積もり</p>
            <a href="/contact" className={styles.customBtn}>お問い合わせ →</a>
          </div>
        ))}
      </div>
    </section>
  )
}
