import { supabase } from '@/lib/supabase'
import type { Service, Skill, Experience } from '@/lib/types'
import HomeClient from './HomeClient'

export default async function HomePage() {
  const [servicesRes, skillsRes, experiencesRes] = await Promise.all([
    supabase.from('services').select('*').order('sort_order'),
    supabase.from('skills').select('*').order('sort_order'),
    supabase.from('experiences').select('*').order('sort_order'),
  ])

  const services: Service[] = servicesRes.data || []
  const skills: Skill[] = skillsRes.data || []
  const experiences: Experience[] = experiencesRes.data || []

  return <HomeClient services={services} skills={skills} experiences={experiences} />
}
