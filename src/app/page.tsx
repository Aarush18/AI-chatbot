'use client'

import { useState } from 'react'

export default function HomePage() {
  const [input, setInput] = useState('')
  const [chat, setChat] = useState<{ sender: string; message: string }[]>([])
  const [loading, setLoading] = useState(false)

  const sendMessage = async () => {
    if (!input.trim()) return

    // Show user message instantly
    setChat(prev => [...prev, { sender: 'user', message: input }])
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ userMessage: input })
      })

      const data = await res.json()

      // Show AI response
      setChat(prev => [...prev, { sender: 'ai', message: data.reply }])
    } catch (err) {
      console.error('Error sending message:', err)
      setChat(prev => [...prev, { sender: 'ai', message: '⚠️ Something went wrong!' }])
    }

    setInput('')
    setLoading(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') sendMessage()
  }

  return (
    <main className="flex flex-col items-center justify-center w-full h-full min-h-[80vh] px-2">
      <div className="w-full max-w-3xl flex flex-col flex-grow bg-gradient-to-br from-[#1a1a2e] via-[#2b133d] to-[#0f1021] p-6 rounded-2xl shadow-2xl border border-cyan-400/30 backdrop-blur-md neon-glow">
        {/* Chatbox */}
        <div className="h-[420px] overflow-y-auto mb-4 space-y-2 border border-cyan-400/30 rounded-xl p-4 bg-black/40 neon-glow-inner">
          {chat.map((msg, idx) => (
            <div key={idx} className={`text-sm ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
              <span className={`inline-block px-4 py-2 rounded-xl shadow-md font-mono tracking-wide ${msg.sender === 'user' ? 'bg-gradient-to-r from-pink-600 via-purple-700 to-blue-800 text-cyan-100 border border-pink-400/40 neon-glow-user' : 'bg-gradient-to-r from-blue-800 via-purple-700 to-pink-600 text-cyan-100 border border-blue-400/40 neon-glow-ai'}`}>
                {msg.sender === 'user' ? '🧍‍♂️' : '🤖'} {msg.message}
              </span>
            </div>
          ))}
          {loading && <p className="text-cyan-400 text-sm animate-pulse">🤖 typing...</p>}
        </div>

        {/* Input and Send Button */}
        <div className="flex flex-col gap-2 mt-auto">
          <label className="mb-1 text-cyan-300 font-mono text-sm neon-glow-input px-2 py-1 rounded text-left">
            Hi, I am your <span className="text-pink-400 font-bold">AI-DOST</span>. Feel free to talk to me about anything.
          </label>
          <div className="flex gap-2 items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
              className="flex-grow border border-cyan-400/40 bg-black/60 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 text-cyan-100 placeholder-cyan-400 neon-glow-input shadow-md font-mono"
            />
            <button
              onClick={sendMessage}
              className="bg-gradient-to-r from-pink-600 via-purple-700 to-blue-800 text-cyan-100 px-6 py-3 rounded-xl font-bold shadow-lg hover:scale-105 transition-transform neon-glow-btn border border-cyan-400/40"
              disabled={loading}
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
