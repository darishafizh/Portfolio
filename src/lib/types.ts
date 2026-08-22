export interface Project {
  id: string
  title: string
  slug: string
  category: 'web' | 'mobile' | 'uiux' | 'data'
  label: string
  organization: string
  description: string
  image_url: string
  tech_stack: string[]
  sort_order: number
  created_at: string
}

export interface Experience {
  id: string
  company: string
  role: string
  period: string
  location: string
  description: string
  image_url: string
  image_style: {
    objectFit?: string
    backgroundColor?: string
    padding?: string
  } | null
  sort_order: number
  created_at: string
}

export interface Skill {
  id: string
  category: string
  items: string[]
  sort_order: number
}

export interface Service {
  id: string
  title: string
  slug: string
  icon: string
  description: string
  tools: string
  approach: string
  deliverables: string
  tech_stack: string[]
  cta_text: string
  sort_order: number
}
