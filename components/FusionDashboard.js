'use client'
import { useState, useEffect } from 'react'

export default function FusionDashboard() {
  const [data, setData] = useState(null)

  async function fetchData() {
    const res = await fetch('/api/fusion')
    const json = await res.json()
    setData(json)
  }

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 4000)
    return () => clearInterval(interval)
  }, [])

  if (!data) return <p className="text-center text-gray-500">Loading data...</p>

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-b from-blue-50 to-white p-6">
      <h1 className="text-2xl font-bold mb-4">🧠 EmoCare Fusion Dashboard</h1>

      <div className="bg-white border rounded-xl shadow-lg p-6 w-full max-w-md">
        <p><strong>❤️ Heart Rate:</strong> {data.heartRate} bpm</p>
        <p><strong>💧 GSR:</strong> {data.gsr}</p>
        <p><strong>🌡️ Temperature:</strong> {data.temperature.toFixed(1)} °C</p>
        <p><strong>💬 Sentiment Score:</strong> {data.sentimentScore}</p>
        <hr className="my-3" />
        <p className="font-semibold">
          🧾 Stress Index: {data.stressIndex}
        </p>
        <div
          className="mt-3 p-3 rounded text-center font-bold"
          style={{
            backgroundColor:
              data.status === 'Stressed'
                ? '#ff6b6b'
                : data.status === 'Tense'
                ? '#ffd93d'
                : '#51cf66',
          }}
        >
          Overall Status: {data.status}
        </div>
      </div>

      <p className="mt-6 text-gray-500 text-sm">
        Last updated: {new Date(data.timestamp).toLocaleTimeString()}
      </p>
    </div>
  )
}
