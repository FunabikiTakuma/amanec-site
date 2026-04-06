import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.huge}>Code Studio.</div>
      <div className={styles.bottom}>
        <div className={styles.left}>
          <a href="mailto:info@codestudio.jp" style={{color: 'inherit', textDecoration: 'none'}}>info@codestudio.jp</a>
          <span>岐阜県岐阜市</span>
        </div>
        <div className={styles.right}>
          <ul>
            <li><a href="#">Instagram</a></li>
            <li><a href="#">X (Twitter)</a></li>
            <li><a href="#">LINE</a></li>
            <li><a href="#">Facebook</a></li>
          </ul>
          <span>© 2024 合同会社Code Studio. All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}
