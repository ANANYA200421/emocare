import { supabase } from '../../../lib/supabaseClient'

export async function GET(request) {
  const heartRate = 70 + Math.floor(Math.random() * 40);
  const gsr = 300 + Math.floor(Math.random() * 200);
  const temperature = 36 + Math.random() * 2;
  const sentimentScore = Math.floor(Math.random() * 11) - 5;

  const stressIndex =
    0.5 * ((heartRate - 70) / 40) + 
    0.3 * ((gsr - 300) / 200) + 
    0.2 * ((37 - temperature) / 2) - 
    0.2 * (sentimentScore / 5);

  let status = "Calm";
  if (stressIndex > 0.4) status = "Tense";
  if (stressIndex > 0.7) status = "Stressed";

  // Save to Supabase if logged in
  const { data: { session } } = await supabase.auth.getSession()
  if (session?.user) {
    await supabase.from('emocare_sessions').insert({
      user_id: session.user.id,
      heart_rate: heartRate,
      gsr,
      temperature,
      sentiment_score: sentimentScore,
      stress_index: stressIndex,
      stress_status: status
    })
  }

  return Response.json({
    heartRate,
    gsr,
    temperature,
    sentimentScore,
    stressIndex: stressIndex.toFixed(2),
    status,
    timestamp: new Date().toISOString()
  });
}
