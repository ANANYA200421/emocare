'use client'
import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function ChatbotUI() {
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi 👋 I’m your EmoCare Assistant. How are you feeling today?' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  // Simple sentiment detector
  const analyzeSentiment = (text) => {
    const t = text.toLowerCase()
    if (t.includes('sad') || t.includes('stress') || t.includes('tired')) return 'negative'
    if (t.includes('happy') || t.includes('good') || t.includes('calm')) return 'positive'
    return 'neutral'
  }

  // Save each message to Supabase
  async function logMessage(sender, text, sentiment) {
    const { data: { user } } = await supabase.auth.getUser()
    await supabase.from('chat_log').insert([
      { user_id: user?.id || null, message: text, sender, sentiment }
    ])
  }

  // Handle send
  const handleSend = async () => {
    if (!input.trim()) return
    setLoading(true)

    const userMsg = { from: 'user', text: input }
    const sentiment = analyzeSentiment(input)
    setMessages(prev => [...prev, userMsg])
    await logMessage('user', input, sentiment)

    let reply = ''
    switch (sentiment) {
      case 'positive':
        reply = 'That’s wonderful! 😊 Keep up that positive spirit!'
        break
      case 'negative':
        reply = 'I’m sorry you feel that way 💙 Try deep breathing or listening to calm music.'
        break
      default:
        reply = 'Thanks for sharing 💬 I’m here whenever you want to talk.'
    }

    setTimeout(async () => {
      setMessages(prev => [...prev, { from: 'bot', text: reply }])
      await logMessage('bot', reply, sentiment)
      setLoading(false)
    }, 600)

    setInput('')
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-blue-50 to-white p-6">
      <h1 className="text-2xl font-bold mb-4">💬 EmoCare Chatbot</h1>

      <div className="bg-white shadow-lg rounded-xl w-full max-w-lg p-4 h-[450px] overflow-y-auto mb-4 border border-gray-200">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`p-3 my-2 rounded-xl max-w-[80%] ${
              m.from === 'user'
                ? 'bg-blue-100 ml-auto text-right'
                : 'bg-green-100 mr-auto text-left'
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>

      <div className="flex w-full max-w-lg gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Tell me how you feel..."
          className="flex-grow border p-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={handleSend}
          disabled={loading}
          className={`px-4 py-2 rounded-lg text-white ${
            loading ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {loading ? '...' : 'Send'}
        </button>
      </div>
    </div>
  )
}
