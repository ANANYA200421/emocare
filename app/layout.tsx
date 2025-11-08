'use client'
import './globals.css'
import React, { useEffect, useState, ReactNode } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { supabase } from '../lib/supabaseClient'
import NavBar from '../components/NavBar'  // ✅ Import the NavBar component

interface RootLayoutProps {
  children: ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  const [loading, setLoading] = useState(true)
  const [session, setSession] = useState<any>(null)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    async function checkUser() {
      const { data } = await supabase.auth.getSession()
      setSession(data?.session)
      setLoading(false)

      // Redirect to login if no session and not already on /auth
      if (!data?.session && pathname !== '/auth') {
        router.push('/auth')
      }
    }
    checkUser()
  }, [pathname])

  if (loading)
    return (
      <html>
        <body>
          <div className="flex justify-center items-center min-h-screen text-lg">
            Loading...
          </div>
        </body>
      </html>
    )

  // ✅ Hide navbar on login page
  const showNav = pathname !== '/auth'

  return (
    <html lang="en">
      <body>
        {showNav && <NavBar />} {/* ✅ Show NavBar only if not on auth page */}
        {children}
      </body>
    </html>
  )
}
