'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import './admin.css'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [isAuth, setIsAuth] = useState<boolean | null>(null)

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session && pathname !== '/admin/login') {
        router.replace('/admin/login')
      } else {
        setIsAuth(!!session)
      }
    }
    checkAuth()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session && pathname !== '/admin/login') {
        router.replace('/admin/login')
      }
      setIsAuth(!!session)
    })

    return () => subscription.unsubscribe()
  }, [pathname, router])

  // Login page renders without layout
  if (pathname === '/admin/login') {
    return <>{children}</>
  }

  if (isAuth === null) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <p style={{ fontFamily: 'var(--font-accent)', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>Loading...</p>
      </div>
    )
  }

  const navItems = [
    { href: '/admin', label: 'Dashboard' },
    { href: '/admin/projects', label: 'Projects' },
    { href: '/admin/experiences', label: 'Experiences' },
    { href: '/admin/skills', label: 'Skills' },
    { href: '/admin/services', label: 'Services' },
  ]

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.replace('/admin/login')
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <h2 className="admin-sidebar__title">
          <Link href="/" style={{ color: '#fff', textDecoration: 'none' }}>MDHP Admin</Link>
        </h2>
        <ul className="admin-sidebar__nav">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`admin-sidebar__link${pathname === item.href ? ' active' : ''}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <button
              onClick={handleLogout}
              className="admin-sidebar__link"
              style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', marginTop: '20px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px' }}
            >
              Logout
            </button>
          </li>
        </ul>
      </aside>
      <main className="admin-main">
        {children}
      </main>
    </div>
  )
}
