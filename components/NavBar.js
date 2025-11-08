'use client'
import { useRouter } from 'next/navigation'
import { supabase } from '../lib/supabaseClient'

export default function NavBar() {
  const router = useRouter()

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/auth')
  }

  return (
    <nav className="flex items-center justify-between bg-blue-600 px-6 py-3 text-white shadow-md">
      {/* Left Side: Logo */}
      <div className="flex items-center space-x-2">
        <span className="text-2xl">🌈</span>
        <h1 className="font-bold text-lg tracking-wide">EmoCare</h1>
      </div>

      {/* Right Side: Links */}
      <div className="flex items-center space-x-6 text-base">
        <a href="/" className="hover:underline hover:text-blue-200 transition-colors duration-150">
          Home
        </a>
        <a href="/trends" className="hover:underline hover:text-blue-200 transition-colors duration-150">
          Trends
        </a>
        <a href="/analytics" className="hover:underline hover:text-blue-200 transition-colors duration-150">
          Analytics
        </a>
        <a href="/chat" className="hover:underline hover:text-blue-200 transition-colors duration-150">
  Chat
</a>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-md font-semibold transition-all duration-150"
        >
          Logout
        </button>
      </div>
    </nav>
  )
}
