import excel from '@/assets/icons/excel.svg'
import looker from '@/assets/icons/looker.svg'
import figma from '@/assets/icons/figma.svg'
import github from '@/assets/icons/github.svg'
import gmail from '@/assets/icons/gmail.svg'
import javascript from '@/assets/icons/javascript.svg'
import kotlin from '@/assets/icons/kotlin.svg'
import laravel from '@/assets/icons/laravel.svg'
import linkedin from '@/assets/icons/linkedin.svg'
import python from '@/assets/icons/python.svg'
import sql from '@/assets/icons/sql.svg'

const HERO_PHOTO = '/images/hero-photo.svg'
const CV_URL = encodeURI('/CV ATS - Muhammad Daris Hafizh Permana.pdf')

// Posisi tiap ikon diatur di index.css (.stage__tech--<key>)
const techIcons = [
  { key: 'figma', name: 'Figma', src: figma },
  { key: 'laravel', name: 'Laravel', src: laravel },
  { key: 'kotlin', name: 'Kotlin', src: kotlin },
  { key: 'sql', name: 'SQL', src: sql },
  { key: 'javascript', name: 'JavaScript', src: javascript },
  { key: 'python', name: 'Python', src: python },
  { key: 'excel', name: 'Excel', src: excel },
  { key: 'looker', name: 'Looker Studio', src: looker },
]

const socials = [
  { name: 'LinkedIn', icon: linkedin, href: 'https://www.linkedin.com/in/daris-hafizh' },
  { name: 'GitHub', icon: github, href: 'https://github.com/darishafizh' },
  { name: 'Gmail', icon: gmail, href: 'mailto:darishafizh2021@gmail.com' },
]

export default function Hero({ stats }) {
  return (
    <section className="screen" id="home" aria-label="Home">
      <div className="topbar">
        <img src="/images/about.jpeg" alt="" className="topbar__avatar" />
      </div>

      <div className="intro">
        <p className="intro__greeting">Hi, I&rsquo;m</p>
        <h1 className="intro__name">Muhammad Daris Hafizh Permana</h1>
        <p className="intro__role">Software Developer &amp; Data Analyst</p>
        <a href={CV_URL} className="intro__cv" download>Download CV</a>
      </div>

      <div className="stage">
        <img src={HERO_PHOTO} alt="" className="stage__photo" />
        <ul className="stage__techs" aria-label="Tech stack">
          {techIcons.map((tech) => (
            <li key={tech.key} className={`stage__tech stage__tech--${tech.key}`} data-tooltip={tech.name}>
              <img src={tech.src} alt={tech.name} />
            </li>
          ))}
        </ul>
      </div>

      <div className="tagline">
        <p>Bridging software engineering and data analytics for smarter decisions</p>
        <ul className="socials">
          {socials.map((social) => (
            <li key={social.name}>
              <a
                className={`socials__link socials__link--${social.name.toLowerCase()}`}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={social.name}
                data-tooltip={social.name}
              >
                <img src={social.icon} alt="" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <section className="stats" aria-label="Project statistics">
        <p className="stats__total">
          <strong>{stats.total}</strong> projects
        </p>
        <dl className="stats__list">
          {stats.categories.map((category) => (
            <div key={category.key} className="stats__item">
              <dt>{category.label}</dt>
              <dd>{category.count}</dd>
            </div>
          ))}
        </dl>
      </section>
    </section>
  )
}
