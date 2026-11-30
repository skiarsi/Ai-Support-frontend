'use client'

import axios from 'axios'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

interface ValidationErrors {
  name?: string[]
  email?: string[]
  password?: string[]
}

export default function RegisterComponent() {
  const router = useRouter()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  })

  const [errors, setErrors] = useState<ValidationErrors>({})
  const [generalError, setGeneralError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErrors({})
    setGeneralError(null)

    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'

    try {
      await axios.post(`${baseUrl}/auth/register`, formData, {
        withCredentials: true,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      })

      router.push(`/welcome?email=${encodeURIComponent(formData.email)}`)
      router.refresh()

    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        if (err.response?.status === 422 && err.response.data?.errors) {
          setErrors(err.response.data.errors)
        } else if (err.response) {
          setGeneralError(`Status ${err.response.status}: ${err.response.data?.message || JSON.stringify(err.response.data)}`)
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
        <h1 className="text-3xl mb-8">Register</h1>

        {generalError && (
          <div className="bg-red-100 text-red-700 text-sm p-3 rounded mb-4 break-all">
            {generalError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-0">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            name="name"
            id="name"
            value={formData.name}
            onChange={handleChange}
            className="input outline-0 w-full mb-1"
            placeholder="Full name"
            required
          />
          {errors.name && <span className="text-red-600 text-xs mb-2">{errors.name[0]}</span>}

          <label htmlFor="email" className="mt-2">Email</label>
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
            className="input outline-0 w-full mb-1"
            placeholder="Password (min 8 chars)"
            required
          />
          {errors.password && <span className="text-red-600 text-xs mb-2">{errors.password[0]}</span>}

          <label htmlFor="password_confirmation" className="mt-2">Confirm Password</label>
          <input
            type="password"
            name="password_confirmation"
            id="password_confirmation"
            value={formData.password_confirmation}
            onChange={handleChange}
            className="input outline-0 w-full mb-3"
            placeholder="Repeat password"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="btn bg-sky-700 text-white mt-5"
          >
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p className="flex flex-col justify-center items-center pt-6">
          <span>Already have an account?</span>
          <Link className="text-blue-700 underline font-bold" href="/login">
            Login here
          </Link>
        </p>
      </div>
    </div>
  )
}