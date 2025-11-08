'use client'
import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabaseClient'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar
} from 'recharts'

export default function AnalyticsPage() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      const { data: rows, error } = await supabase
        .from('daily_stress_summary')
        .select('*')
      if (error) console.error('Error fetching analytics:', error)
      else setData(rows || [])
      setLoading(false)
    }
    fetchData()
  }, [])

  if (loading) return <p className="text-center mt-10 text-gray-500">Loading analytics...</p>
  if (!data || data.length === 0) return <p className="text-center mt-10">No historical data available 📉</p>

  // 🧠 AI-style summary
  const calmDays = data.filter(d => d.stress_level === 'Calm').length
  const highDays = data.filter(d => d.stress_level === 'High').length
  const moderateDays = data.filter(d => d.stress_level === 'Moderate').length

  return (
    <div className="p-6 min-h-screen bg-blue-50">
      <h2 className="text-2xl font-bold mb-6 text-center">📅 Weekly Stress Trend</h2>

      {/* Average Vitals Line Chart */}
      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" tickFormatter={d => new Date(d).toLocaleDateString()} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="avg_hr" stroke="#ff0000" name="Avg Heart Rate" />
          <Line type="monotone" dataKey="avg_gsr" stroke="#007bff" name="Avg GSR" />
          <Line type="monotone" dataKey="avg_temp" stroke="#ffa500" name="Avg Temp (°C)" />
        </LineChart>
      </ResponsiveContainer>

      {/* Stress Distribution Bar Chart */}
      <h3 className="text-xl font-semibold mt-10 mb-4 text-center">📊 Stress Level Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={[
          { level: 'Calm', count: calmDays },
          { level: 'Moderate', count: moderateDays },
          { level: 'High', count: highDays }
        ]}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="level" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#82ca9d" />
        </BarChart>
      </ResponsiveContainer>

      <div className="text-center mt-6 text-lg font-medium">
        🌿 This week you had 
        <span className="text-green-600"> {calmDays} Calm days </span>,
        <span className="text-yellow-600"> {moderateDays} Moderate days </span>,
        and <span className="text-red-500"> {highDays} High stress days.</span>
      </div>
    </div>
  )
}
