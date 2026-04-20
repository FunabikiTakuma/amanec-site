import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './WebProductionPage.module.css'
import SEO from '../components/SEO'
import Nav from '../components/Nav'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import Works from '../components/Works'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { num: '約40%', label: 'コスト削減', desc: '一般的な制作会社との比較' },
  { num: '最短2週間', label: '爆速制作', desc: '素材が揃ってから公開まで' },
  { num: 'スマホから', label: '自己運用', desc: 'microCMSでいつでも自分で更新' },
  { num: '¥0', label: '追加課金なし', desc: 'アニメーション・フォーム・CMS機能が標準搭載' },
]

const reasons = [
  {
    num: '01',
    img: '/images/reason-01.png',
    title: '他社より安く、他社より本格的に',
    body: '他社では高額なオプションになりがちな機能や、テンプレートの流用による割高な請求は一切いたしません。無駄を省き、オリジナルデザインをベースに直感的で使いやすいサイトを適正価格でご提供します。',
  },
  {
    num: '02',
    img: '/images/reason-02.png',
    title: '業界特化 × データ戦略',
    body: 'インバウンド・教育・コーポレート・アート・メディカルの5領域をはじめ、各業界の特性やターゲット心理を踏まえたサイト設計を行います。勘に頼らないデータドリブンなアプローチで、ユーザーに真っ直ぐ届く導線を作ります。',
  },
  {
    num: '03',
    img: '/images/reason-03.png',
    title: '自己運用できる設計で、コスト削減',
    body: '最新の技術を活用し、更新・管理が簡単なWebサイトを構築します。納品後はお客様ご自身で手軽に運用・更新ができ、余計な保守費用の負担を大幅に軽減できます。',
  },
]

const basicServices = [
  { num: '01', title: 'プロによる写真・画像選定と編集', body: '商品やサービスの魅力を最大限に引き出します。スタンダードプラン以上では出張撮影にも対応します。' },
  { num: '02', title: '心を動かすライティング補助', body: '効果的なコンテンツライティングで、魅力的かつ的確に強みを伝えます。' },
  { num: '03', title: '直感的なUI/UXとアニメーション', body: '視覚的インパクトと使いやすさを両立したデザイン設計・アニメーションを実装します。' },
  { num: '04', title: 'お知らせ（CMS）機能', body: '最新情報を迅速に配信できる更新システムを標準搭載しています。' },
  { num: '05', title: 'マルチデバイス対応', body: 'PC・スマートフォン・タブレットなど、あらゆる端末で最適に表示されます。' },
  { num: '06', title: 'アフターサービス1ヶ月無料', body: '公開後の微調整や修正も、1ヶ月間無料でサポートいたします。' },
]

const solutions = [
  {
    en: 'Corporate / Recruit',
    ja: 'コーポレートサイト / 採用サイト',
    body: '企業の信頼性を高め、ステークホルダーや求職者にブランド価値が真っ直ぐ伝わる構成をご提案します。',
  },
  {
    en: 'EC Site',
    ja: 'ECサイト構築（BASE / Shopify など）',
    body: '「ただ販売する」だけでなく、データ解析からユーザーの「迷い」をなくし、「自分に合っているから選ぶ」という顧客視点のECサイトを構築します。ホームページやSNSとのシームレスな同期もサポートします。',
  },
  {
    en: 'Global',
    ja: 'グローバル展開サポート',
    body: '初期戦略から市場調査、多言語対応まで、海外進出に必要な土台づくりをまとめてサポートします。',
  },
]

const processSteps = [
  { num: '01', title: 'お問い合わせ', body: 'まずはお気軽にご相談ください。ご希望プランや構成を決定します。' },
  { num: '02', title: 'お申込み', body: 'クラウドサイン（電子契約）にて、スムーズにお手続きいただけます。' },
  { num: '03', title: 'ヒアリング', body: 'サイトのイメージやターゲット、目的を丁寧にすり合わせます。' },
  { num: '04', title: '制作開始', body: '素材をご提出後、まずはトップページのデザイン案からご提案します。' },
  { num: '05', title: '運用開始（公開）', body: 'ご確認・修正完了後、独自ドメインへ移行し公開となります。' },
]

const webPlans = [
  {
    id: 'PLAN 01',
    name: 'シンプルパック',
    desc: 'まずはここから！スピーディーにビジネスの基盤を構築',
    price: '¥148,000',
    priceSub: '¥162,800（税込）',
    target: '費用を抑えつつ、まずは名刺代わりのWebサイト・LPを持ちたい方向け',
    features: [
      '最新のAI開発手法を活用した、高速かつ高品質なベース構築（トップ＋下層2ページ程度）',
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
      '充実のページ構成（トップページ ＋ 下層7ページまで）',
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
    desc: '本格サイト＋EC / 予約システムで、事業を次のステージへ',
    price: '¥428,000',
    priceSub: '¥470,800（税込）',
    target: 'WebサイトとEC・予約システム・翻訳機能などを同時に立ち上げ、Web集客を自動化したい方向け',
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

export default function WebProductionPage() {
  const heroRef = useRef(null)
  const sectionsRef = useRef([])

  useEffect(() => {
    window.scrollTo(0, 0)

    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }
    )

    sectionsRef.current.filter(Boolean).forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 82%' },
        }
      )
    })

    return () => ScrollTrigger.getAll().forEach((t) => t.kill())
  }, [])

  const addRef = (i) => (el) => { sectionsRef.current[i] = el }

  return (
    <div className={styles.page}>
      <SEO title="Web制作サービス" description="Code StudioのWeb制作サービス。Next.js・React等の最新技術で、集客・採用・ブランディングに強いサイトを適正価格で制作します。" path="/services/web-production" />
      <Nav variant="solid" />

      {/* ── Hero ── */}
      <section className={styles.hero} ref={heroRef}>
        <div className={styles.heroInner}>
          <div className={styles.heroLeft}>
            <div className={styles.heroTitleBlock}>
              <span className={styles.heroTitleWeb}>WEB</span>
              <span className={styles.heroTitleProd}>PRODUCTION</span>
            </div>
            <p className={styles.heroSubTitle}>Web制作</p>
          </div>
          <div className={styles.heroRight}>
            <img src="/images/service-web.png" alt="Web Production" className={styles.heroRightImg} />
          </div>
        </div>
      </section>

      {/* ── Tailored Intro ── */}
      <section className={styles.tailoredSection}>
        <div className={styles.tailoredInner}>
          <span className={styles.tailoredLabel}>TAILORED FOR LOCAL BUSINESS</span>
          <h2 className={styles.tailoredHeading}>
            <span className={styles.tailoredHeadingLine}>私たちは、地域の事業者に特化した</span><br />
            <span className={styles.tailoredHeadingLine}>本格Webサイトを適正価格で。</span>
          </h2>
          <p className={styles.tailoredBody}>
            クリニック・宿泊施設・飲食店など、地方の中小企業向けに最新技術で制作します。<br />
            お客様が納品後も安心して運営できる体制を整えます。
          </p>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className={styles.statsSection}>
        <div className={styles.statsInner}>
          {stats.map((s) => (
            <div key={s.label} className={styles.statItem}>
              <span className={styles.statNum}>{s.num}</span>
              <span className={styles.statLabel}>{s.label}</span>
              <span className={styles.statDesc}>{s.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features & Passion ── */}
      <section className={styles.section} ref={addRef(0)}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionLabel}>
            <span className={styles.labelLine} />
            <span>Features &amp; Passion</span>
          </div>
          <h2 className={styles.sectionHeading}>私たちが選ばれる<br />3つの理由</h2>
          <div className={styles.reasonsGrid}>
            {reasons.map((r) => (
              <div key={r.num} className={styles.reasonCard}>
                {r.img && (
                  <div className={styles.reasonImgWrap}>
                    <img src={r.img} alt={r.title} className={styles.reasonImg} />
                  </div>
                )}
                <span className={styles.reasonNum}>{r.num}</span>
                <h3 className={styles.reasonTitle}>{r.title}</h3>
                <p className={styles.reasonBody}>{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section className={`${styles.section} ${styles.sectionGray}`} ref={addRef(4)}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionLabel}>
            <span className={styles.labelLine} />
            <span>Pricing</span>
          </div>
          <h2 className={styles.sectionHeading}>Web制作<br />料金プラン</h2>
          <p className={styles.sectionSubDesc}>一般的な制作会社と比較して、約40%のコスト削減を実現。モダンなツールを駆使し、機能性課金なしで充実した機能を実装します。</p>
          <div className={styles.plansGrid}>
            {webPlans.map((plan) => (
              <div key={plan.id} className={`${styles.planCard} ${plan.popular ? styles.planCardPopular : ''}`}>
                {plan.popular && <span className={styles.popularBadge}>POPULAR</span>}
                <div className={styles.planId}>{plan.id}</div>
                <h3 className={styles.planName}>{plan.name}</h3>
                <p className={styles.planDesc}>{plan.desc}</p>
                <div className={styles.priceBlock}>
                  <span className={styles.price}>{plan.price}</span>
                  <span className={styles.priceTax}>税抜</span>
                </div>
                <p className={styles.priceSub}>{plan.priceSub}</p>
                <p className={styles.planTarget}>{plan.target}</p>
                <ul className={styles.featureList}>
                  {plan.features.map((f) => (
                    <li key={f} className={styles.featureItem}>
                      <span className={styles.featureCheck}>✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                {plan.bonus && <div className={styles.bonus}>{plan.bonus}</div>}
                <Link to="/document-request" className={styles.planCta}>資料請求 →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}

      <Works />
      <Contact />
      <Footer />
    </div>
  )
}
