'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'

interface Counts {
  projects: number
  experiences: number
  skills: number
  services: number
}

export default function AdminDashboardPage() {
  const [counts, setCounts] = useState<Counts>({ projects: 0, experiences: 0, skills: 0, services: 0 })

  useEffect(() => {
    const fetchCounts = async () => {
      const [p, e, sk, sv] = await Promise.all([
        supabase.from('projects').select('id', { count: 'exact', head: true }),
        supabase.from('experiences').select('id', { count: 'exact', head: true }),
        supabase.from('skills').select('id', { count: 'exact', head: true }),
        supabase.from('services').select('id', { count: 'exact', head: true }),
      ])
      setCounts({
        projects: p.count || 0,
        experiences: e.count || 0,
        skills: sk.count || 0,
        services: sv.count || 0,
      })
    }
    fetchCounts()
  }, [])

  const cards = [
    { label: 'Projects', count: counts.projects, href: '/admin/projects' },
    { label: 'Experiences', count: counts.experiences, href: '/admin/experiences' },
    { label: 'Skills', count: counts.skills, href: '/admin/skills' },
    { label: 'Services', count: counts.services, href: '/admin/services' },
  ]

  return (
    <>
      <div className="admin-header">
        <h1 className="admin-header__title">Dashboard</h1>
      </div>

      <div className="admin-cards">
        {cards.map((card) => (
          <Link href={card.href} className="admin-card" key={card.label}>
            <div className="admin-card__count">{card.count}</div>
            <div className="admin-card__label">{card.label}</div>
          </Link>
        ))}
      </div>
    </>
  )
}
