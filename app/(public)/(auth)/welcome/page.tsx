'use client'

import axios from 'axios'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import React, { Suspense, useState } from 'react'

function WelcomeContent() {
  const searchParams = useSearchParams()
  const isVerified = searchParams.get('verified') === '1'
  const email = searchParams.get('email')

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'

  const handleResend = async () => {
    if (!email) {
      setError('Email address is missing.')
      return
    }

    setLoading(true)
    setMessage(null)
    setError(null)

    try {
      const res = await axios.post(
        `${baseUrl}/auth/email/verification-notification`,
        { email },
        {
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
        }
      )
      setMessage(res.data.message || 'Verification email sent!')
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || 'Failed to resend verification email.')
      } else {
        setError('Unexpected error occurred.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-zinc-100 rounded-xl shadow shadow-zinc-600 max-w-md w-full py-10 px-8 flex flex-col items-center text-center">
      {isVerified ? (
        <>
          <h1 className="text-3xl font-bold text-green-700 mb-4">Email Verified!</h1>
          <p className="text-zinc-600 mb-6">
            Your email has been verified. You can now log in to your account.
          </p>
          <Link href="/login" className="btn bg-sky-700 text-white w-full">
            Go to Login
          </Link>
        </>
      ) : (
        <>
          <h1 className="text-3xl font-bold mb-4">Welcome!</h1>
          <p className="text-zinc-600 mb-6">
            Your account has been created. Please check your email inbox and click the verification link to activate your account.
          </p>

          {message && (
            <div className="bg-green-100 text-green-700 text-sm p-3 rounded mb-4 w-full">
              {message}
            </div>
          )}

          {error && (
            <div className="bg-red-100 text-red-700 text-sm p-3 rounded mb-4 w-full">
              {error}
            </div>
          )}

          {email && (
            <button
              onClick={handleResend}
              disabled={loading}
              className="btn bg-sky-700 text-white w-full"
            >
              {loading ? 'Sending...' : 'Resend Verification Email'}
            </button>
          )}

          <Link href="/login" className="text-blue-700 underline text-sm mt-5">
            Back to Login
          </Link>
        </>
      )}
    </div>
  )
}

export default function WelcomePage() {
  return (
    <div className="bg-sky-600 min-h-screen flex justify-center items-center px-4">
      <Suspense fallback={<div className="text-white">Loading...</div>}>
        <WelcomeContent />
      </Suspense>
    </div>
  )
}