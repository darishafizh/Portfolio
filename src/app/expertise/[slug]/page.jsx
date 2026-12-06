import { notFound } from 'next/navigation'
import { getServices, getServiceBySlug, getProjectsByCategory } from '../../../../seed'
import ExpertiseClient from './ExpertiseClient'

// Map service slugs to project categories
const slugToCategory = {
  'web-development': 'web',
  'mobile-development': 'mobile',
  'ui-ux-design': 'uiux',
  'data-analytics': 'data',
}

export function generateStaticParams() {
  return getServices().map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) return { title: 'Not Found' }
  return {
    title: `${service.title} — Daris Hafizh`,
    description: service.description,
  }
}

export default async function ExpertisePage({ params }) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) notFound()

  const projects = getProjectsByCategory(slugToCategory[slug] || slug)
  const allServices = getServices().map((s) => ({ slug: s.slug, title: s.title }))

  return <ExpertiseClient service={service} projects={projects} allServices={allServices} />
}
