'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import type { Project } from '@/lib/types'

interface ProjectCarouselProps {
  projects: Project[]
  onImageClick?: (src: string, alt: string, caption: string) => void
}

export default function ProjectCarousel({ projects, onImageClick }: ProjectCarouselProps) {
  const [current, setCurrent] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [slideClasses, setSlideClasses] = useState<string[]>(
    projects.map((_, i) => (i === 0 ? 'active' : ''))
  )
  const trackRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef(0)

  const updateTrackHeight = useCallback(() => {
    if (!trackRef.current) return
    const activeSlide = trackRef.current.querySelector('.project-carousel__slide.active') as HTMLElement
    if (activeSlide) {
      trackRef.current.style.minHeight = activeSlide.offsetHeight + 'px'
    }
  }, [])

  useEffect(() => {
    updateTrackHeight()
    window.addEventListener('resize', updateTrackHeight)
    return () => window.removeEventListener('resize', updateTrackHeight)
  }, [updateTrackHeight])

  useEffect(() => {
    updateTrackHeight()
  }, [current, updateTrackHeight])

  const goToSlide = useCallback((index: number, direction?: 'next' | 'prev') => {
    if (isAnimating || index === current) return
    setIsAnimating(true)

    const dir = direction || (index > current ? 'next' : 'prev')

    setSlideClasses(prev => {
      const newClasses = [...prev]
      newClasses[current] = dir === 'next' ? 'slide-out-left' : 'slide-out-right'
      newClasses[index] = 'active'
      return newClasses
    })

    setCurrent(index)

    setTimeout(() => {
      setSlideClasses(prev => {
        const newClasses = [...prev]
        projects.forEach((_, i) => {
          if (i !== index) newClasses[i] = ''
        })
        return newClasses
      })
      setIsAnimating(false)
    }, 550)
  }, [current, isAnimating, projects])

  const handlePrev = () => {
    const prev = current === 0 ? projects.length - 1 : current - 1
    goToSlide(prev, 'prev')
  }

  const handleNext = () => {
    const next = current === projects.length - 1 ? 0 : current + 1
    goToSlide(next, 'next')
  }

  if (projects.length === 0) return null

  return (
    <div
      className="project-carousel"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') handlePrev()
        if (e.key === 'ArrowRight') handleNext()
      }}
    >
      <div
        className="project-carousel__track"
        ref={trackRef}
        onTouchStart={(e) => { touchStartX.current = e.changedTouches[0].screenX }}
        onTouchEnd={(e) => {
          const diff = touchStartX.current - e.changedTouches[0].screenX
          if (Math.abs(diff) > 50) {
            if (diff > 0) handleNext()
            else handlePrev()
          }
        }}
      >
        {projects.map((project, i) => (
          <div key={project.id} className={`project-carousel__slide ${slideClasses[i] || ''}`}>
            <div className="project-card">
              <div
                className="project-card__image-wrapper"
                onClick={() => onImageClick?.(project.image_url, project.title, project.title)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image_url}
                  alt={project.title}
                  className="project-card__image"
                />
              </div>
              <div className="project-card__content">
                <span className="project-card__label">{project.label}</span>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__org">{project.organization}</p>
                <p className="project-card__desc">{project.description}</p>
                <div className="project-card__tech">
                  {project.tech_stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {projects.length > 1 && (
        <>
          <div className="project-carousel__nav">
            <button className="project-carousel__arrow project-carousel__arrow--prev" aria-label="Previous project" onClick={handlePrev}>
              ←
            </button>
            <div className="project-carousel__dots">
              {projects.map((_, i) => (
                <button
                  key={i}
                  className={`project-carousel__dot${i === current ? ' active' : ''}`}
                  aria-label={`Go to project ${i + 1}`}
                  onClick={() => goToSlide(i)}
                />
              ))}
            </div>
            <button className="project-carousel__arrow project-carousel__arrow--next" aria-label="Next project" onClick={handleNext}>
              →
            </button>
          </div>
          <div className="project-carousel__counter">
            {String(current + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </div>
        </>
      )}
    </div>
  )
}
