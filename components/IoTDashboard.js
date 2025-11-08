'use client'
import { useEffect } from 'react'
import { insertBiosample } from '../lib/insertSample'

export default function IoTDashboard() {
  useEffect(() => {
    const interval = setInterval(() => {
      const sample = {
        heartRate: Math.floor(70 + Math.random() * 50),
        gsr: (0.4 + Math.random() * 0.6).toFixed(2),
        temperature: (36 + Math.random() * 2).toFixed(1),
        oxSat: (96 + Math.random() * 3).toFixed(1)
      }
      insertBiosample(sample)
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="p-8 text-center">
      <h2 className="text-2xl font-semibold mb-4">📡 IoT Data Simulator Active</h2>
      <p className="text-lg text-gray-700">Streaming simulated biosensor data every 10 seconds...</p>
    </div>
  )
}
