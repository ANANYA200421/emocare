'use client'
import { useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { useRouter } from 'next/navigation'

export default function AuthPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [mode, setMode] = useState('login')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setMessage('')
    let result

    if (mode === 'login') {
      result = await supabase.auth.signInWithPassword({ email, password })
    } else if (mode === 'signup') {
      result = await supabase.auth.signUp({ email, password })
    } else if (mode === 'forgot') {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: 'http://localhost:3000/reset',
      })
      if (error) setError(error.message)
      else setMessage('Password reset link sent! Check your email.')
      return
    }

    if (result?.error) setError(result.error.message)
    else if (mode !== 'forgot') router.push('/')
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-b from-blue-50 to-white text-black">
      <h1 className="text-3xl font-bold mb-4">🔐 EmoCare Login</h1>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md w-80">
        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border mb-3 rounded text-black"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        {mode !== 'forgot' && (
          <input
            type="password"
            placeholder="Password"
            className="w-full p-2 border mb-3 rounded text-black"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        )}

        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
        {message && <p className="text-green-600 text-sm mb-2">{message}</p>}

        <button type="submit" className="bg-blue-600 text-white w-full p-2 rounded">
          {mode === 'login'
            ? 'Login'
            : mode === 'signup'
            ? 'Sign Up'
            : 'Send Reset Link'}
        </button>
      </form>

      <p className="mt-3 text-sm">
        {mode === 'login' ? (
          <>
            New user?{' '}
            <button className="text-blue-700" onClick={() => setMode('signup')}>
              Sign up
            </button>{' '}
            |{' '}
            <button className="text-blue-700" onClick={() => setMode('forgot')}>
              Forgot Password?
            </button>
          </>
        ) : mode === 'signup' ? (
          <>
            Already have an account?{' '}
            <button className="text-blue-700" onClick={() => setMode('login')}>
              Login
            </button>
          </>
        ) : (
          <>
            Remembered your password?{' '}
            <button className="text-blue-700" onClick={() => setMode('login')}>
              Back to Login
            </button>
          </>
        )}
      </p>
    </div>
  )
}
