import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import styles from './Nav.module.css'

const navLinks = [
  { label: 'ホーム', href: '/', hash: null },
  { label: 'サービス', href: '#service', hash: 'service', dropdown: true },
  { label: '制作実績', href: '#works', hash: 'works' },
  { label: 'お知らせ', href: '/news', hash: null, to: '/news' },
  { label: '会社概要', href: '/about', hash: null, to: '/about' },
]

const serviceItems = [
  { num: '01', label: 'Web Production', img: '/images/service-web.png', to: '/services/web-production' },
  { num: '02', label: 'System Development', img: '/images/service-ai.png', hash: 'service' },
  { num: '03', label: 'Digital Art', img: '/images/service-art.png', hash: 'service' },
  { num: '04', label: 'Data Analytics', img: '/images/service-data.png', hash: 'service' },
]

export default function Nav({ variant = 'default' }) {
  const [open, setOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const closeTimer = useRef(null)

  const openDropdown = () => {
    clearTimeout(closeTimer.current)
    setDropdownOpen(true)
  }
  const closeDropdown = () => {
    closeTimer.current = setTimeout(() => setDropdownOpen(false), 150)
  }
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  const getLinkHref = (l) => {
    if (!l.hash) return '/'
    return isHome ? `#${l.hash}` : `/#${l.hash}`
  }

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <nav className={`${styles.nav} ${variant === 'solid' ? styles.navSolid : ''}`}>
        <Link to="/" className={styles.logo}>Code Studio</Link>
        <ul className={styles.links}>
          {navLinks.map((l) => (
            <li
              key={l.label}
              onMouseEnter={() => l.dropdown && openDropdown()}
              onMouseLeave={() => l.dropdown && closeDropdown()}
            >
              {l.to ? (
                <Link to={l.to} className={styles.link}>{l.label}</Link>
              ) : !l.hash ? (
                <Link to="/" className={styles.link}>{l.label}</Link>
              ) : (
                <a href={getLinkHref(l)} className={styles.link}>{l.label}</a>
              )}
            </li>
          ))}
        </ul>
        <Link to="/contact" className={styles.contact}>Contact</Link>
        <button
          className={styles.hamburger}
          onClick={() => setOpen(true)}
          aria-label="メニューを開く"
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* ── Service dropdown（navの外に出してblend modeの影響を受けないようにする）── */}
      <div
        className={`${styles.dropdown} ${dropdownOpen ? styles.dropdownVisible : ''}`}
        onMouseEnter={openDropdown}
        onMouseLeave={closeDropdown}
      >
        {serviceItems.map((s) => {
          const href = s.hash ? (isHome ? `#${s.hash}` : `/#${s.hash}`) : s.to
          const isExternal = !s.hash
          return isExternal ? (
            <Link key={s.num} to={s.to} className={styles.dropdownItem} onClick={() => setDropdownOpen(false)}>
              <img src={s.img} alt={s.label} className={styles.dropdownImg} />
              <div>
                <span className={styles.dropdownNum}>{s.num}</span>
                <span className={styles.dropdownLabel}>{s.label}</span>
              </div>
            </Link>
          ) : (
            <a key={s.num} href={href} className={styles.dropdownItem} onClick={() => setDropdownOpen(false)}>
              <img src={s.img} alt={s.label} className={styles.dropdownImg} />
              <div>
                <span className={styles.dropdownNum}>{s.num}</span>
                <span className={styles.dropdownLabel}>{s.label}</span>
              </div>
            </a>
          )
        })}
      </div>

      {/* ── Mobile overlay menu ── */}
      <div className={`${styles.overlay} ${open ? styles.overlayOpen : ''}`}>
        <div className={styles.overlayHeader}>
          <div className={styles.overlayLogo}>Code Studio</div>
          <button className={styles.closeBtn} onClick={close} aria-label="メニューを閉じる">✕</button>
        </div>
        <ul className={styles.overlayLinks}>
          {navLinks.map((l) => (
            <li key={l.label} className={styles.overlayItem}>
              {l.to ? (
                <Link to={l.to} className={styles.overlayLink} onClick={close}>{l.label.toUpperCase()}</Link>
              ) : !l.hash ? (
                <Link to="/" className={styles.overlayLink} onClick={close}>{l.label.toUpperCase()}</Link>
              ) : (
                <a href={getLinkHref(l)} className={styles.overlayLink} onClick={close}>{l.label.toUpperCase()}</a>
              )}
            </li>
          ))}
        </ul>
        <Link to="/contact" className={styles.overlayContact} onClick={close}>CONTACT</Link>
      </div>
    </>
  )
}
