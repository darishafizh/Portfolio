'use client'

import { useState } from 'react'
import type { Service, Skill, Experience } from '@/lib/types'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Divider from '@/components/Divider'
import SectionHeader from '@/components/SectionHeader'
import ScrollReveal from '@/components/ScrollReveal'
import ContactForm from '@/components/ContactForm'
import Lightbox from '@/components/Lightbox'
import Link from 'next/link'

interface HomeClientProps {
  services: Service[]
  skills: Skill[]
  experiences: Experience[]
}

export default function HomeClient({ services, skills, experiences }: HomeClientProps) {
  const [lightbox, setLightbox] = useState({ isOpen: false, src: '', alt: '', caption: '' })

  const navItems = services.map(s => ({ slug: s.slug, title: s.title }))

  return (
    <div className="page">
      <Navbar services={navItems} />

      {/* ======== HERO SECTION ======== */}
      <section className="hero" id="hero">
        <span className="hero__subtitle">Software Engineer</span>
        <Divider />
        <h1 className="hero__title">Muhammad Daris<br />Hafizh Permana</h1>
        <Divider />

        <div className="hero__image-wrapper">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hero-illustration.png" alt="Software Engineering Expertise Lifecycle" className="hero__image" />
        </div>

        <div className="hero__actions">
          <a href="/cv-daris-hafizh.pdf" className="hero__btn hero__btn--primary" download>Download CV</a>
          <a href="https://www.linkedin.com/in/daris-hafizh" className="hero__btn hero__btn--outline" target="_blank" rel="noopener">LinkedIn</a>
          <a href="https://github.com/darishafizh" className="hero__btn hero__btn--outline" target="_blank" rel="noopener">GitHub</a>
        </div>

        <Divider thin />
        <h2 className="hero__tagline">&ldquo;Every project represents a structured learning process, where experience evolves into knowledge and knowledge evolves into better solutions.&rdquo;</h2>
      </section>

      {/* ======== SERVICES ======== */}
      <section className="services" id="services">
        <div className="section-inner">
          <Divider />
        </div>

        <SectionHeader label="What I Do" title="Expertise" />

        <ScrollReveal className="services__intro">
          <p>With experience across web development, mobile apps, UI/UX design, and data analytics, I deliver end-to-end digital solutions. Each expertise area below showcases my approach and featured projects.</p>
        </ScrollReveal>

        <div className="services__grid">
          {services.map((service) => (
            <Link href={`/expertise/${service.slug}`} className="service-card reveal visible" key={service.id}>
              <span className="service-card__icon">{service.icon}</span>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__text">{service.description}</p>
              <p className="service-card__tools">{service.tools}</p>
              <span className="service-card__link">View Projects →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ======== ABOUT ======== */}
      <section className="about" id="about">
        <div className="section-inner">
          <Divider />
        </div>

        <SectionHeader label="Learn More" title="About Me" />

        <ScrollReveal className="about__content">
          <div className="about__image-wrapper">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/about.jpeg" alt="Muhammad Daris Hafizh Permana" className="about__image" />
          </div>

          <div className="about__text">
            <h3>Hi, I&apos;m Muhammad Daris Hafizh Permana</h3>
            <p>
              A fresh graduate in Software Engineering Technology (D4) from
              <strong> Politeknik Enjinering Indorama</strong>, Purwakarta, with a GPA of 3.39/4.00. During college, I served as <strong>Chairperson of the Software Engineering Technology Student Association</strong>, leading 20+ members and
              executing 5+ organizational programs including leadership training and UI/UX workshops. I also completed two research projects: my thesis, <strong>ImuNaku</strong> — a web &amp; mobile vaccination tracking system with smart
              scheduling and Early Warning System — and a collaborative research with faculty on <strong>Ranting</strong>, a stunting detection app powered by machine learning, where I served as the application developer.
            </p>
            <p>
              I completed advanced training through <strong>Bangkit Academy</strong> led by Google, GoTo &amp; Traveloka — focusing on Android development with Kotlin, API integration, and ML-powered applications. I&apos;m also experienced in
              UI/UX research and prototyping with Figma.
            </p>
            <p>
              Currently working as a <strong>Programmer Intern</strong> at the Bureau of Planning, Ministry of Marine Affairs and Fisheries — developing web-based monitoring systems and building data analytics dashboards for national
              programs. Previously at Compunova as <strong>Frontend Developer &amp; UI/UX Designer</strong>, and PT. Sava Jaya Anugerah as <strong>Full-stack Web Developer Intern</strong>.
            </p>
          </div>
        </ScrollReveal>

        {/* CTA Banner */}
        <ScrollReveal className="cta-banner">
          <Divider thin />
          <h3 className="cta-banner__title">Have a project in mind? Let&apos;s turn your ideas into reality.</h3>
          <a href="#contact" className="cta-banner__btn">Get In Touch</a>
          <Divider thin style={{ marginTop: '30px' }} />
        </ScrollReveal>
      </section>

      {/* ======== SKILLS ======== */}
      <section className="skills" id="skills">
        <SectionHeader label="Technical Proficiency" title="Skills" />

        <ScrollReveal className="skills__grid">
          {skills.map((skill) => (
            <div className="skills__category" key={skill.id}>
              <h3 className="skills__category-title">{skill.category}</h3>
              <div className="skills__tags">
                {skill.items.map((item) => (
                  <span className="skills__tag" key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </ScrollReveal>
      </section>

      {/* ======== EXPERIENCE ======== */}
      <section className="portfolio" id="experience">
        <div className="section-inner">
          <Divider />
        </div>

        <SectionHeader label="Work Experience" title="Experience" />

        <div className="portfolio__grid">
          {experiences.map((exp) => (
            <ScrollReveal key={exp.id} className="portfolio-card">
              <div className="portfolio-card__image-wrapper">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={exp.image_url}
                  alt={exp.company}
                  className="portfolio-card__image"
                  style={exp.image_style ? {
                    objectFit: (exp.image_style.objectFit as React.CSSProperties['objectFit']) || undefined,
                    backgroundColor: exp.image_style.backgroundColor || undefined,
                    padding: exp.image_style.padding || undefined,
                  } : undefined}
                />
                <div className="portfolio-card__overlay">
                  <h3 className="portfolio-card__company">{exp.company}</h3>
                  <p className="portfolio-card__desc">{exp.description}</p>
                </div>
              </div>
              <div className="portfolio-card__info">
                <h3 className="portfolio-card__info-company">{exp.company}</h3>
                <p className="portfolio-card__info-desc">{exp.role} · {exp.period} · {exp.location}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ======== CONTACT ======== */}
      <section className="contact" id="contact">
        <div className="section-inner">
          <Divider />
        </div>

        <SectionHeader label="Let's Work Together" title="Contact" />

        <ScrollReveal className="contact__content">
          <div className="contact__columns">
            <div className="contact__info">
              <h3>Get In Touch</h3>
              <p>I&apos;m open to both full-time opportunities and freelance projects. Whether you&apos;re looking for a skilled engineer to join your team or need a partner for your next digital product — let&apos;s connect.</p>
              <p><strong>I am available for:</strong></p>
              <ul className="contact__list">
                <li>Full-time employment</li>
                <li>Freelance projects</li>
                <li>Web &amp; Mobile Development</li>
                <li>UI/UX Design</li>
                <li>Data Analytics &amp; Dashboard</li>
              </ul>
            </div>

            <ContactForm />
          </div>
        </ScrollReveal>
      </section>

      <Footer />

      <Lightbox
        src={lightbox.src}
        alt={lightbox.alt}
        caption={lightbox.caption}
        isOpen={lightbox.isOpen}
        onClose={() => setLightbox(prev => ({ ...prev, isOpen: false }))}
      />
    </div>
  )
}
