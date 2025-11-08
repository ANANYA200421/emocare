'use client'
import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'

// Simple stress detection logic
function getStressStatus(hr, gsr, temp) {
  if (hr > 110 || gsr > 0.85 || temp > 37.5) return 'High 😰'
  if (hr > 90 || gsr > 0.7 || temp > 37) return 'Moderate 😐'
  return 'Calm 😊'
}

export default function FusionGraphDashboard() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      const { data: rows, error } = await supabase
        .from('Biosample')
        .select('*')
        .order('timestamp', { ascending: true })
        .limit(30)

      if (error) console.error('Supabase fetch error:', error)
      else setData(rows || [])
      setLoading(false)
    }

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

  if (loading) return <p className="text-center mt-10 text-gray-500">Loading data...</p>

  if (!data || data.length === 0)
    return <p className="text-center mt-10 text-gray-500">No sensor data available yet 📉</p>

  const latest = data[data.length - 1]
  const stress = getStressStatus(latest.heartrate, latest.gsr, latest.temperature)

  return (
    <div className="p-6 flex flex-col items-center justify-center min-h-screen bg-green-50">
      <h2 className="text-2xl font-bold mb-6">📊 Real-Time Emotional Health</h2>

      <ResponsiveContainer width="95%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="timestamp" hide />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="heartrate" stroke="#ff0000" name="Heart Rate (bpm)" />
          <Line type="monotone" dataKey="gsr" stroke="#007bff" name="GSR" />
          <Line type="monotone" dataKey="temperature" stroke="#ffa500" name="Temp (°C)" />
        </LineChart>
      </ResponsiveContainer>

      <div className="mt-6 text-lg">
        <strong>Stress Level:</strong>{' '}
        <span className={stress.includes('High') ? 'text-red-500 font-semibold' :
          stress.includes('Moderate') ? 'text-yellow-600 font-semibold' :
            'text-green-600 font-semibold'}>
          {stress}
        </span>
      </div>
    </div>
  )
}
