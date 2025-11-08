export async function GET() {
    // Simulate realistic sensor readings
    const heartRate = 70 + Math.floor(Math.random() * 40)  // 70–110 bpm
    const gsr = 300 + Math.floor(Math.random() * 200)      // skin conductance
    const temperature = 36 + Math.random() * 2             // 36–38 °C range
  
    // Compute a rough "stress level"
    let stress = "Normal"
    if (heartRate > 95 || gsr > 450 || temperature > 37.5) stress = "Elevated"
    if (heartRate > 105 || gsr > 500) stress = "High"
  
    return Response.json({
      heartRate,
      gsr,
      temperature,
      stress,
      timestamp: new Date().toISOString()
    })
  }
  