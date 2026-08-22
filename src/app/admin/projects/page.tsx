'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Project } from '@/lib/types'

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [editing, setEditing] = useState<Project | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [toast, setToast] = useState('')

  const emptyProject: Omit<Project, 'id' | 'created_at'> = {
    title: '', slug: '', category: 'web', label: '', organization: '',
    description: '', image_url: '', tech_stack: [], sort_order: 0,
  }
  const [form, setForm] = useState(emptyProject)

  const fetchProjects = async () => {
    const { data } = await supabase.from('projects').select('*').order('category').order('sort_order')
    setProjects(data || [])
  }

  useEffect(() => { fetchProjects() }, [])

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }

  const handleSave = async () => {
    const payload = { ...form, tech_stack: typeof form.tech_stack === 'string' ? (form.tech_stack as string).split(',').map(s => s.trim()).filter(Boolean) : form.tech_stack }

    if (editing) {
      await supabase.from('projects').update(payload).eq('id', editing.id)
      showToast('Project updated')
    } else {
      await supabase.from('projects').insert(payload)
      showToast('Project created')
    }
    setEditing(null)
    setIsCreating(false)
    setForm(emptyProject)
    fetchProjects()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this project?')) return
    await supabase.from('projects').delete().eq('id', id)
    showToast('Project deleted')
    fetchProjects()
  }

  const handleEdit = (project: Project) => {
    setEditing(project)
    setIsCreating(false)
    setForm({
      title: project.title, slug: project.slug, category: project.category,
      label: project.label, organization: project.organization,
      description: project.description, image_url: project.image_url,
      tech_stack: project.tech_stack, sort_order: project.sort_order,
    })
  }

  const handleCreate = () => {
    setEditing(null)
    setIsCreating(true)
    setForm(emptyProject)
  }

  const handleCancel = () => {
    setEditing(null)
    setIsCreating(false)
    setForm(emptyProject)
  }

  if (isCreating || editing) {
    return (
      <>
        <div className="admin-header">
          <h1 className="admin-header__title">{editing ? 'Edit Project' : 'New Project'}</h1>
        </div>
        <div className="admin-form">
          <div className="admin-form__group">
            <label className="admin-form__label">Title</label>
            <input className="admin-form__input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
          <div className="admin-form__group">
            <label className="admin-form__label">Slug</label>
            <input className="admin-form__input" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
          </div>
          <div className="admin-form__group">
            <label className="admin-form__label">Category</label>
            <select className="admin-form__select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as Project['category'] })}>
              <option value="web">Web Development</option>
              <option value="mobile">Mobile Development</option>
              <option value="uiux">UI/UX Design</option>
              <option value="data">Data Analytics</option>
            </select>
          </div>
          <div className="admin-form__group">
            <label className="admin-form__label">Label</label>
            <input className="admin-form__input" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} placeholder="e.g. Professional Experience" />
          </div>
          <div className="admin-form__group">
            <label className="admin-form__label">Organization</label>
            <input className="admin-form__input" value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} />
          </div>
          <div className="admin-form__group">
            <label className="admin-form__label">Description</label>
            <textarea className="admin-form__textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div className="admin-form__group">
            <label className="admin-form__label">Image URL</label>
            <input className="admin-form__input" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="/images/filename.png" />
          </div>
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
            <button className="admin-btn admin-btn--outline" onClick={handleCancel}>Cancel</button>
          </div>
        </div>
        {toast && <div className="admin-toast">{toast}</div>}
      </>
    )
  }

  return (
    <>
      <div className="admin-header">
        <h1 className="admin-header__title">Projects</h1>
        <button className="admin-btn admin-btn--primary" onClick={handleCreate}>+ Add Project</button>
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Title</th>
            <th>Category</th>
            <th>Order</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr key={p.id}>
              <td>{p.image_url && <img src={p.image_url} alt={p.title} className="admin-table__image" />}</td>
              <td><strong>{p.title}</strong><br /><small style={{ color: 'var(--color-text-muted)' }}>{p.organization}</small></td>
              <td>{p.category}</td>
              <td>{p.sort_order}</td>
              <td>
                <div className="admin-table__actions">
                  <button className="admin-btn admin-btn--outline admin-btn--sm" onClick={() => handleEdit(p)}>Edit</button>
                  <button className="admin-btn admin-btn--danger admin-btn--sm" onClick={() => handleDelete(p.id)}>Delete</button>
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
