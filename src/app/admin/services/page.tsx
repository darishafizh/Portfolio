'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Service } from '@/lib/types'

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [editing, setEditing] = useState<Service | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [toast, setToast] = useState('')

  const emptyService = {
    title: '', slug: '', icon: '◈', description: '', tools: '',
    approach: '', deliverables: '', tech_stack: [] as string[], cta_text: '', sort_order: 0,
  }
  const [form, setForm] = useState(emptyService)

  const fetchData = async () => {
    const { data } = await supabase.from('services').select('*').order('sort_order')
    setServices(data || [])
  }

  useEffect(() => { fetchData() }, [])

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3000) }

  const handleSave = async () => {
    const payload = { ...form, tech_stack: typeof form.tech_stack === 'string' ? (form.tech_stack as unknown as string).split(',').map(s => s.trim()).filter(Boolean) : form.tech_stack }
    if (editing) {
      await supabase.from('services').update(payload).eq('id', editing.id)
      showToast('Service updated')
    } else {
      await supabase.from('services').insert(payload)
      showToast('Service created')
    }
    setEditing(null); setIsCreating(false); setForm(emptyService); fetchData()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this service?')) return
    await supabase.from('services').delete().eq('id', id)
    showToast('Service deleted'); fetchData()
  }

  if (isCreating || editing) {
    return (
      <>
        <div className="admin-header">
          <h1 className="admin-header__title">{editing ? 'Edit Service' : 'New Service'}</h1>
        </div>
        <div className="admin-form">
          {[
            { key: 'title', label: 'Title', type: 'input' },
            { key: 'slug', label: 'Slug', type: 'input' },
            { key: 'icon', label: 'Icon', type: 'input' },
            { key: 'description', label: 'Description', type: 'textarea' },
            { key: 'tools', label: 'Tools', type: 'input' },
            { key: 'approach', label: 'Approach', type: 'textarea' },
            { key: 'deliverables', label: 'Deliverables', type: 'textarea' },
            { key: 'cta_text', label: 'CTA Text', type: 'input' },
          ].map(({ key, label, type }) => (
            <div className="admin-form__group" key={key}>
              <label className="admin-form__label">{label}</label>
              {type === 'textarea' ? (
                <textarea className="admin-form__textarea" value={(form as unknown as Record<string, string>)[key] || ''} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
              ) : (
                <input className="admin-form__input" value={(form as unknown as Record<string, string>)[key] || ''} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
              )}
            </div>
          ))}
          <div className="admin-form__group">
            <label className="admin-form__label">Tech Stack (comma-separated)</label>
            <input className="admin-form__input" value={Array.isArray(form.tech_stack) ? form.tech_stack.join(', ') : form.tech_stack} onChange={(e) => setForm({ ...form, tech_stack: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })} />
          </div>
          <div className="admin-form__group">
            <label className="admin-form__label">Sort Order</label>
            <input className="admin-form__input" type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })} />
          </div>
          <div className="admin-form__actions">
            <button className="admin-btn admin-btn--primary" onClick={handleSave}>Save</button>
            <button className="admin-btn admin-btn--outline" onClick={() => { setEditing(null); setIsCreating(false); setForm(emptyService) }}>Cancel</button>
          </div>
        </div>
        {toast && <div className="admin-toast">{toast}</div>}
      </>
    )
  }

  return (
    <>
      <div className="admin-header">
        <h1 className="admin-header__title">Services / Expertise</h1>
        <button className="admin-btn admin-btn--primary" onClick={() => { setIsCreating(true); setForm(emptyService) }}>+ Add Service</button>
      </div>
      <table className="admin-table">
        <thead><tr><th>Icon</th><th>Title</th><th>Slug</th><th>Order</th><th>Actions</th></tr></thead>
        <tbody>
          {services.map((svc) => (
            <tr key={svc.id}>
              <td style={{ fontSize: '1.5rem' }}>{svc.icon}</td>
              <td><strong>{svc.title}</strong></td>
              <td>{svc.slug}</td>
              <td>{svc.sort_order}</td>
              <td>
                <div className="admin-table__actions">
                  <button className="admin-btn admin-btn--outline admin-btn--sm" onClick={() => { setEditing(svc); setForm({ title: svc.title, slug: svc.slug, icon: svc.icon, description: svc.description, tools: svc.tools, approach: svc.approach, deliverables: svc.deliverables, tech_stack: svc.tech_stack, cta_text: svc.cta_text, sort_order: svc.sort_order }) }}>Edit</button>
                  <button className="admin-btn admin-btn--danger admin-btn--sm" onClick={() => handleDelete(svc.id)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {toast && <div className="admin-toast">{toast}</div>}
    </>
  )
}
