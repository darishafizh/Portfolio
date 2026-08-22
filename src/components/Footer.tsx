import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="divider divider--thin divider--light" style={{ margin: '0 var(--page-padding) 20px' }} />
      <div className="footer__social">
        <Link href="https://www.linkedin.com/in/daris-hafizh" className="footer__social-link" target="_blank" rel="noopener">
          LinkedIn
        </Link>
        <Link href="https://github.com/darishafizh" className="footer__social-link" target="_blank" rel="noopener">
          GitHub
        </Link>
        <Link href="mailto:darishafizh2021@gmail.com" className="footer__social-link">
          Email
        </Link>
      </div>
      <p className="footer__copy">&copy; 2026 Muhammad Daris Hafizh Permana. All rights reserved.</p>
    </footer>
  )
}
