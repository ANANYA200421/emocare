'use client'
import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function AmbientDashboard() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  // ✅ Fetch Supabase data
  const fetchData = async () => {
    const { data: rows, error } = await supabase
      .from('Biosample')
      .select('*')
      .order('timestamp', { ascending: true })
      .limit(50)

    if (error) console.error('Supabase fetch error:', error)
    else setData(rows || [])
    setLoading(false)
  }

  // ✅ Initial load + Realtime updates
  useEffect(() => {
    fetchData()

    const subscription = supabase
      .channel('realtime:Biosample')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'Biosample' }, payload => {
        console.log('Realtime update:', payload)
        fetchData()
      })
      .subscribe()

    return () => {
      supabase.removeChannel(subscription)
    }
  }, [])

  // ✅ Prevent error before data is ready
  useEffect(() => {
    if (!data || data.length === 0) return
    const last = data[data.length - 1]
    if (!last) return

    if (last.heartrate > 100 || last.gsr > 0.8) {
      alert('⚠️ High stress detected! Please take a deep breath 🌿')
      const audio = new Audio('/calm.mp3')
      audio.play().catch(() => console.log('🔇 Autoplay blocked'))
    }
  }, [data])

  // ✅ Show proper loading message
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-600 text-lg">Loading environment...</p>
      </div>
    )
  }

  // ✅ If no rows exist, still show UI
  if (!data || data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <h2 className="text-xl text-gray-700">No data yet 📉</h2>
        <p className="text-gray-500">Start your IoT simulation or insert new records in Supabase.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-100 p-6">
      <h2 className="text-2xl font-bold mb-4">🌈 EmoCare Ambient Assistant</h2>
      <div className="bg-white shadow-md rounded-xl p-6 text-center w-[400px]">
        <p>❤️ <b>Heart Rate:</b> {data[data.length - 1].heartrate} bpm</p>
        <p>💧 <b>GSR:</b> {data[data.length - 1].gsr}</p>
        <p>🌡️ <b>Temp:</b> {data[data.length - 1].temperature} °C</p>
        <p className="mt-4 font-semibold text-gray-600">
          Stress Level:{' '}
          <span className="text-green-600">
            Calm 😊
          </span>
        </p>
      </div>
    </div>
  )
}
