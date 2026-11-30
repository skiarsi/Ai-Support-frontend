'use client'

import axios from 'axios'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

interface ValidationErrors {
  email?: string[]
  password?: string[]
  remember_me?: string[]
}

export default function LoginComponent() {
  const router = useRouter()

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember_me: false,
  })

  const [errors, setErrors] = useState<ValidationErrors>({})
  const [generalError, setGeneralError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErrors({})
    setGeneralError(null)

    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'

    try {
      await axios.post(`${baseUrl}/auth/login`, formData, {
        withCredentials: true,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      })

      router.push('/')
      router.refresh()
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        if (err.response?.status === 422 && err.response.data?.errors) {
          setErrors(err.response.data.errors)
        } else if (err.response?.status === 401) {
          setGeneralError(err.response.data?.message || 'Invalid credentials.')
        } else if (err.response) {
          setGeneralError(
            `Status ${err.response.status}: ${err.response.data?.message || JSON.stringify(err.response.data)}`
          )
        } else {
          setGeneralError(`Network/CORS Error: ${err.message}`)
        }
      } else {
        setGeneralError('Unexpected error occurred.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-sky-600 min-h-screen flex justify-center items-center py-8">
      <div className="bg-zinc-100 rounded-xl shadow shadow-zinc-600 w-100 py-10 px-10 flex flex-col">
        <h1 className="text-3xl mb-8">Login</h1>

        {generalError && (
          <div className="bg-red-100 text-red-700 text-sm p-3 rounded mb-4 break-all">
            {generalError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-0">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            className="input outline-0 w-full mb-1"
            placeholder="Email address"
            required
          />
          {errors.email && <span className="text-red-600 text-xs mb-2">{errors.email[0]}</span>}

          <label htmlFor="password" className="mt-2">Password</label>
          <input
            type="password"
            name="password"
            id="password"
            value={formData.password}
            onChange={handleChange}
            className="input outline-0 w-full mb-2"
            placeholder="Password"
            required
          />
          {errors.password && <span className="text-red-600 text-xs mb-2">{errors.password[0]}</span>}

          <label className="flex items-center gap-2 cursor-pointer mt-2">
            <input
              type="checkbox"
              name="remember_me"
              checked={formData.remember_me}
              onChange={handleChange}
              className="checkbox checkbox-sm"
            />
            <span className="text-sm">Remember me</span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="btn bg-sky-700 text-white mt-5"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="flex flex-col justify-center items-center pt-6">
          <span>You don&apos;t have an account?</span>
          <Link className="text-blue-700 underline font-bold" href="/register">
            Create new one
          </Link>
        </p>
      </div>
    </div>
  )
}