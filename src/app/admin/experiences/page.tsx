'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Experience } from '@/lib/types'

export default function AdminExperiencesPage() {
  const [experiences, setExperiences] = useState<Experience[]>([])
  const [editing, setEditing] = useState<Experience | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [toast, setToast] = useState('')

  const emptyExp = {
    company: '', role: '', period: '', location: '', description: '',
    image_url: '', image_style: null as Experience['image_style'], sort_order: 0,
  }
  const [form, setForm] = useState(emptyExp)

  const fetchData = async () => {
    const { data } = await supabase.from('experiences').select('*').order('sort_order')
    setExperiences(data || [])
  }

  useEffect(() => { fetchData() }, [])

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3000) }

  const handleSave = async () => {
    if (editing) {
      await supabase.from('experiences').update(form).eq('id', editing.id)
      showToast('Experience updated')
    } else {
      await supabase.from('experiences').insert(form)
      showToast('Experience created')
    }
    setEditing(null); setIsCreating(false); setForm(emptyExp); fetchData()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this experience?')) return
    await supabase.from('experiences').delete().eq('id', id)
    showToast('Experience deleted'); fetchData()
  }

  if (isCreating || editing) {
    return (
      <>
        <div className="admin-header">
          <h1 className="admin-header__title">{editing ? 'Edit Experience' : 'New Experience'}</h1>
        </div>
        <div className="admin-form">
          {(['company', 'role', 'period', 'location', 'description', 'image_url'] as const).map((field) => (
            <div className="admin-form__group" key={field}>
              <label className="admin-form__label">{field.replace('_', ' ')}</label>
              {field === 'description' ? (
                <textarea className="admin-form__textarea" value={(form as unknown as Record<string, string>)[field] || ''} onChange={(e) => setForm({ ...form, [field]: e.target.value })} />
              ) : (
                <input className="admin-form__input" value={(form as unknown as Record<string, string>)[field] || ''} onChange={(e) => setForm({ ...form, [field]: e.target.value })} />
              )}
            </div>
          ))}
          <div className="admin-form__group">
            <label className="admin-form__label">Sort Order</label>
            <input className="admin-form__input" type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })} />
          </div>
          <div className="admin-form__actions">
            <button className="admin-btn admin-btn--primary" onClick={handleSave}>Save</button>
            <button className="admin-btn admin-btn--outline" onClick={() => { setEditing(null); setIsCreating(false); setForm(emptyExp) }}>Cancel</button>
          </div>
        </div>
        {toast && <div className="admin-toast">{toast}</div>}
      </>
    )
  }

  return (
    <>
      <div className="admin-header">
        <h1 className="admin-header__title">Experiences</h1>
        <button className="admin-btn admin-btn--primary" onClick={() => { setIsCreating(true); setForm(emptyExp) }}>+ Add Experience</button>
      </div>
      <table className="admin-table">
        <thead><tr><th>Company</th><th>Role</th><th>Period</th><th>Order</th><th>Actions</th></tr></thead>
        <tbody>
          {experiences.map((exp) => (
            <tr key={exp.id}>
              <td><strong>{exp.company}</strong></td>
              <td>{exp.role}</td>
              <td>{exp.period}</td>
              <td>{exp.sort_order}</td>
              <td>
                <div className="admin-table__actions">
                  <button className="admin-btn admin-btn--outline admin-btn--sm" onClick={() => { setEditing(exp); setForm({ company: exp.company, role: exp.role, period: exp.period, location: exp.location, description: exp.description, image_url: exp.image_url, image_style: exp.image_style, sort_order: exp.sort_order }) }}>Edit</button>
                  <button className="admin-btn admin-btn--danger admin-btn--sm" onClick={() => handleDelete(exp.id)}>Delete</button>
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
