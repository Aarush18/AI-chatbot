import { NextResponse } from 'next/server'
import systemPrompt from '@/lib/systemPrompt'

export async function POST(req: Request) {
  try {
    // Step 1: Get the user's message from the request body
    const body = await req.json()
    const userMessage = body.userMessage

    // Step 2: Send the message to OpenAI
    const openaiRes = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY!}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: systemPrompt },  // This is your custom AI behavior
          { role: 'user', content: userMessage }      // This is the user's message
        ]
      })
    })

    // Step 3: Read the response from OpenAI
    const data = await openaiRes.json()
    const reply = data.choices[0].message.content

    // Step 4: Send the reply back to the frontend
    return NextResponse.json({ reply })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}
