import { supabase } from './supabaseClient'

export async function insertBiosample(sample) {
  try {
    const { data: device } = await supabase
      .from('SensorDevice')
      .select('id')
      .limit(1)
      .single()

    if (!device) {
      console.warn('⚠️ No device found. Please create one first in SensorDevice table.')
      return
    }

    const { error } = await supabase
      .from('Biosample')
      .insert([
        {
          heartrate: sample.heartRate,
          gsr: parseFloat(sample.gsr),
          temperature: parseFloat(sample.temperature),
          oxsat: parseFloat(sample.oxSat),
          deviceid: device.id
        }
      ])

    if (error) console.error('❌ Insert failed:', error)
    else console.log('✅ New sample inserted:', sample)
  } catch (err) {
    console.error('❌ Unexpected error:', err)
  }
}
