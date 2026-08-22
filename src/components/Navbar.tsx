'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'

interface NavItem {
  slug: string
  title: string
}

interface NavbarProps {
  services: NavItem[]
  logoText?: string
}

export default function Navbar({ services, logoText = 'MDHP' }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => setIsOpen(!isOpen)
  const closeMenu = () => setIsOpen(false)

  const homeHref = (hash: string) => isHome ? `#${hash}` : `/#${hash}`

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`} id="nav" ref={navRef}>
      <Link href="/" className="nav__logo" onClick={closeMenu}>
        {isHome ? logoText : 'Daris Hafizh'}
      </Link>
      <ul className={`nav__links${isOpen ? ' active' : ''}`} id="nav-links">
        <li className="nav__item nav__item--has-dropdown">
          <Link href={homeHref('services')} className="nav__link" onClick={closeMenu}>
            Expertise
          </Link>
          <ul className="nav__dropdown">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/expertise/${s.slug}`} className="nav__dropdown-link" onClick={closeMenu}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </li>
        <li className="nav__item">
          <Link href={homeHref('about')} className="nav__link" onClick={closeMenu}>About</Link>
        </li>
        <li className="nav__item">
          <Link href={homeHref('skills')} className="nav__link" onClick={closeMenu}>Skills</Link>
        </li>
        <li className="nav__item">
          <Link href={homeHref('experience')} className="nav__link" onClick={closeMenu}>Experience</Link>
        </li>
        <li className="nav__item">
          <Link href={homeHref('contact')} className="nav__link" onClick={closeMenu}>Contact</Link>
        </li>
      </ul>
      <button
        className="nav__toggle"
        id="nav-toggle"
        aria-label="Toggle navigation"
        onClick={toggleMenu}
      >
        <span style={isOpen ? { transform: 'rotate(45deg) translate(5px, 5px)' } : {}} />
        <span style={isOpen ? { opacity: 0 } : {}} />
        <span style={isOpen ? { transform: 'rotate(-45deg) translate(5px, -5px)' } : {}} />
      </button>
    </nav>
  )
}
