import { useEffect, useState } from 'react'

// Ikon garis 24 x 24, gayanya senada dengan ikon tombol tema.
const items = [
  { key: 'home', label: 'Home', ready: true, icon: <path d="M3 11l9-7.5 9 7.5M5.5 9.5V20h4.5v-6h4v6h4.5V9.5" /> },
  {
    key: 'about',
    ready: true,
    label: 'About',
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
      </>
    ),
  },
  {
    key: 'experience',
    ready: true,
    label: 'Experience',
    icon: (
      <>
        <rect x="3" y="7.5" width="18" height="12.5" rx="2" />
        <path d="M8.5 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h4a1.5 1.5 0 0 1 1.5 1.5v2M3 13h18" />
      </>
    ),
  },
  {
    key: 'project',
    label: 'Project',
    icon: <path d="M3 18V6a2 2 0 0 1 2-2h4.5l2 2.5H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />,
  },
  {
    key: 'contact',
    label: 'Contact',
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3.5 7l8.5 6 8.5-6" />
      </>
    ),
  },
]

// Item tanpa `ready` belum punya bagian tujuan.
export default function FloatingMenu() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    // Bagian yang melewati tengah layar dianggap aktif.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: '-50% 0px -50% 0px' },
    )
    items.forEach((item) => {
      const section = document.getElementById(item.key)
      if (section) observer.observe(section)
    })
    // Buka tautan ber-#: bagiannya baru ada setelah React merender.
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    return () => observer.disconnect()
  }, [])

  return (
    <nav className="menu" aria-label="Main menu">
      <ul className="menu__list">
        {items.map((item) => {
          const icon = (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {item.icon}
            </svg>
          )
          return (
            <li key={item.key}>
              {item.ready ? (
                <a
                  className="menu__button"
                  href={`#${item.key}`}
                  aria-current={active === item.key ? 'location' : undefined}
                  aria-label={item.label}
                  data-tooltip={item.label}
                >
                  {icon}
                </a>
              ) : (
                <button type="button" className="menu__button" aria-disabled="true" aria-label={`${item.label}, coming soon`} data-tooltip={`${item.label} · soon`}>
                  {icon}
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
