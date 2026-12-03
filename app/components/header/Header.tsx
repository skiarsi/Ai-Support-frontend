'use client'

import api from '../../lib/api'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'

interface User {
  id: number
  name: string
  email: string
}

export default function Header() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get('/auth/me')
        setUser(res.data.user || res.data)
      } catch {
        setUser(null)
      }
    }

    fetchUser()
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout')
    } finally {
      setMenuOpen(false)
      setUser(null)
      router.push('/login')
      router.refresh()
    }
  }

  return (
    <header className="bg-sky-700 py-0.5 px-6 flex justify-between items-center text-white">
      <Link href="/" className="font-bold text-lg">
        App
      </Link>

      {user && (
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex items-center gap-2 px-4 py-1 text-sm font-medium cursor-pointer"
          >
            <span>{user.name}</span>
            <span className="text-xs">▼</span>
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-44 bg-white text-zinc-800 rounded-lg shadow-lg py-1 z-50 border border-zinc-200">
              <Link
                href="/dashboard"
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2 text-sm hover:bg-zinc-100"
              >
                Dashboard
              </Link>
              <Link
                href="/settings"
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2 text-sm hover:bg-zinc-100"
              >
                Settings
              </Link>
              <hr className="my-1 border-zinc-200" />
              <button
                type="button"
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-zinc-100 cursor-pointer"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  )
}