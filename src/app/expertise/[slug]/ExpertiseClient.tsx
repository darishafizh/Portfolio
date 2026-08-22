'use client'

import { useState } from 'react'
import type { Service, Project } from '@/lib/types'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Divider from '@/components/Divider'
import ScrollReveal from '@/components/ScrollReveal'
import ProjectCarousel from '@/components/ProjectCarousel'
import Lightbox from '@/components/Lightbox'
import Link from 'next/link'

interface ExpertiseClientProps {
  service: Service
  projects: Project[]
  allServices: { slug: string; title: string }[]
}

export default function ExpertiseClient({ service, projects, allServices }: ExpertiseClientProps) {
  const [lightbox, setLightbox] = useState({ isOpen: false, src: '', alt: '', caption: '' })

  const handleImageClick = (src: string, alt: string, caption: string) => {
    setLightbox({ isOpen: true, src, alt, caption })
  }

  return (
    <div className="page">
      <Navbar services={allServices} />

      <section className="service-page__hero">
        <Divider />
        <span className="service-page__label">Expertise</span>
        <h1 className="service-page__title">{service.title}</h1>
        <Divider />
      </section>

      <section className="service-page__content">
        <div className="service-page__inner">
          <ScrollReveal className="service-page__block">
            <h2 className="service-page__heading">My Approach</h2>
            <p>{service.approach}</p>
          </ScrollReveal>

          <ScrollReveal className="service-page__block">
            <h2 className="service-page__heading">What I Deliver</h2>
            <p>{service.deliverables}</p>
          </ScrollReveal>

          <div className="divider service-page__divider" />

          <ScrollReveal className="service-page__projects">
            <h2 className="service-page__heading">Featured Projects</h2>
          </ScrollReveal>

          <ScrollReveal>
            <ProjectCarousel projects={projects} onImageClick={handleImageClick} />
          </ScrollReveal>

          <div className="divider service-page__divider" />

          <ScrollReveal className="service-page__tech">
            <h2 className="service-page__heading">Technology Stack</h2>
            <div className="service-page__tech-grid">
              {service.tech_stack.map((tech) => (
                <span className="service-page__tech-item" key={tech}>{tech}</span>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal className="service-page__cta">
            <Divider thin />
            <p>{service.cta_text}</p>
            <Link href="/#contact" className="cta-banner__btn">Get In Touch</Link>
            <Divider thin style={{ marginTop: '30px' }} />
          </ScrollReveal>
        </div>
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
