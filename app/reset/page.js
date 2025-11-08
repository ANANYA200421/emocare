'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { useRouter } from 'next/navigation'

export default function ResetPasswordPage() {
  const router = useRouter()
  const [stage, setStage] = useState('verifying') // verifying | ready | error
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    async function restoreSession() {
      try {
        // ✅ Wait until URL hash is available
        await new Promise(resolve => setTimeout(resolve, 1000))

        const hash = window.location.hash
        if (!hash || !hash.includes('access_token')) {
          throw new Error('Access token not found in URL')
        }

        const params = new URLSearchParams(hash.substring(1))
        const access_token = params.get('access_token')
        const refresh_token = params.get('refresh_token')

        if (!access_token) throw new Error('Access token missing')

        // ✅ Restore Supabase session
        const { error } = await supabase.auth.setSession({
          access_token,
          refresh_token,
        })

        if (error) throw error

        console.log('✅ Session restored successfully')
        setStage('ready')
      } catch (err) {
        console.error('Link verification failed:', err.message)
        setStage('error')
      }
    }

    restoreSession()
  }, [])

  async function handlePasswordReset(e) {
    e.preventDefault()
    setMessage('')

    const { error } = await supabase.auth.updateUser({ password })
    if (error) setMessage('❌ ' + error.message)
    else {
      setMessage('✅ Password updated! Redirecting to login...')
      setTimeout(() => router.push('/auth'), 2500)
    }
  }

  // UI Rendering
  if (stage === 'verifying')
    return (
      <div className="flex items-center justify-center min-h-screen text-black">
        Verifying reset link...
      </div>
    )

  if (stage === 'error')
    return (
      <div className="flex items-center justify-center min-h-screen text-red-600">
        Invalid or expired password reset link.
      </div>
    )

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white text-black">
      <h2 className="text-2xl font-bold mb-4">Reset Your Password</h2>
      <form onSubmit={handlePasswordReset} className="bg-gray-100 p-6 rounded-xl shadow-md w-80">
        <input
          type="password"
          placeholder="Enter new password"
          className="w-full p-2 border mb-3 rounded text-black"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="bg-blue-600 text-white w-full p-2 rounded">
          Update Password
        </button>
      </form>
      {message && <p className="mt-3 text-center text-green-600">{message}</p>}
    </div>
  )
}
