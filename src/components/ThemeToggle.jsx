import { useState } from 'react'
import { playThemeTransition } from './themeTransition'

// Tema awal dipasang oleh script di index.html sebelum React jalan.
export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')
  const next = theme === 'dark' ? 'light' : 'dark'

  const apply = () => {
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // localStorage bisa diblokir; tema tetap berganti untuk sesi ini.
    }
    setTheme(next)
  }


  return (
    <button type="button" className="theme-toggle" onClick={() => playThemeTransition(apply)} aria-label={`Switch to ${next} mode`} data-tooltip={`Switch to ${next} mode`} data-tooltip-position="bottom-end">
      {/* Mode gelap menampilkan matahari, mode terang menampilkan bulan */}
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <g className="theme-toggle__sun">
          <circle cx="12" cy="12" r="6" />
          <path d="M12 1.5v1M12 21.5v1M1.5 12h1M21.5 12h1M4.6 4.6l.7.7M18.7 18.7l.7.7M4.6 19.4l.7-.7M18.7 5.3l.7-.7" />
        </g>
        <path className="theme-toggle__moon" d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
      </svg>
    </button>
  )
}
