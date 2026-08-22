'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Skill } from '@/lib/types'

export default function AdminSkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [editing, setEditing] = useState<Skill | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [toast, setToast] = useState('')

  const emptySkill = { category: '', items: [] as string[], sort_order: 0 }
  const [form, setForm] = useState(emptySkill)

  const fetchData = async () => {
    const { data } = await supabase.from('skills').select('*').order('sort_order')
    setSkills(data || [])
  }

  useEffect(() => { fetchData() }, [])

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3000) }

  const handleSave = async () => {
    const payload = { ...form, items: typeof form.items === 'string' ? (form.items as unknown as string).split(',').map(s => s.trim()).filter(Boolean) : form.items }
    if (editing) {
      await supabase.from('skills').update(payload).eq('id', editing.id)
      showToast('Skill category updated')
    } else {
      await supabase.from('skills').insert(payload)
      showToast('Skill category created')
    }
    setEditing(null); setIsCreating(false); setForm(emptySkill); fetchData()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this skill category?')) return
    await supabase.from('skills').delete().eq('id', id)
    showToast('Skill category deleted'); fetchData()
  }

  if (isCreating || editing) {
    return (
      <>
        <div className="admin-header">
          <h1 className="admin-header__title">{editing ? 'Edit Skill Category' : 'New Skill Category'}</h1>
        </div>
        <div className="admin-form">
          <div className="admin-form__group">
            <label className="admin-form__label">Category Name</label>
            <input className="admin-form__input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          </div>
          <div className="admin-form__group">
            <label className="admin-form__label">Items (comma-separated)</label>
            <textarea className="admin-form__textarea" value={Array.isArray(form.items) ? form.items.join(', ') : form.items} onChange={(e) => setForm({ ...form, items: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })} />
          </div>
          <div className="admin-form__group">
            <label className="admin-form__label">Sort Order</label>
            <input className="admin-form__input" type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })} />
          </div>
          <div className="admin-form__actions">
            <button className="admin-btn admin-btn--primary" onClick={handleSave}>Save</button>
            <button className="admin-btn admin-btn--outline" onClick={() => { setEditing(null); setIsCreating(false); setForm(emptySkill) }}>Cancel</button>
          </div>
        </div>
        {toast && <div className="admin-toast">{toast}</div>}
      </>
    )
  }

  return (
    <>
      <div className="admin-header">
        <h1 className="admin-header__title">Skills</h1>
        <button className="admin-btn admin-btn--primary" onClick={() => { setIsCreating(true); setForm(emptySkill) }}>+ Add Category</button>
      </div>
      <table className="admin-table">
        <thead><tr><th>Category</th><th>Items</th><th>Order</th><th>Actions</th></tr></thead>
        <tbody>
          {skills.map((skill) => (
            <tr key={skill.id}>
              <td><strong>{skill.category}</strong></td>
              <td style={{ maxWidth: '400px' }}>{skill.items.join(', ')}</td>
              <td>{skill.sort_order}</td>
              <td>
                <div className="admin-table__actions">
                  <button className="admin-btn admin-btn--outline admin-btn--sm" onClick={() => { setEditing(skill); setForm({ category: skill.category, items: skill.items, sort_order: skill.sort_order }) }}>Edit</button>
                  <button className="admin-btn admin-btn--danger admin-btn--sm" onClick={() => handleDelete(skill.id)}>Delete</button>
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
