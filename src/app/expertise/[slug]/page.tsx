import { supabase } from '@/lib/supabase'
import type { Service, Project } from '@/lib/types'
import { notFound } from 'next/navigation'
import ExpertiseClient from './ExpertiseClient'
import type { Metadata } from 'next'

// Map service slugs to project categories
const slugToCategory: Record<string, string> = {
  'web-development': 'web',
  'mobile-development': 'mobile',
  'ui-ux-design': 'uiux',
  'data-analytics': 'data',
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const { data: service } = await supabase
    .from('services')
    .select('title, description')
    .eq('slug', slug)
    .single()

  if (!service) return { title: 'Not Found' }

  return {
    title: `${service.title} — Daris Hafizh`,
    description: service.description,
  }
}

export default async function ExpertisePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const [serviceRes, allServicesRes] = await Promise.all([
    supabase.from('services').select('*').eq('slug', slug).single(),
    supabase.from('services').select('slug, title').order('sort_order'),
  ])

  const service: Service | null = serviceRes.data
  if (!service) notFound()

  const category = slugToCategory[slug] || slug
  const { data: projectsData } = await supabase
    .from('projects')
    .select('*')
    .eq('category', category)
    .order('sort_order')

  const projects: Project[] = projectsData || []
  const allServices = (allServicesRes.data || []).map((s: { slug: string; title: string }) => ({
    slug: s.slug,
    title: s.title,
  }))

  return <ExpertiseClient service={service} projects={projects} allServices={allServices} />
}
