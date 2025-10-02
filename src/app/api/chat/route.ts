import { NextRequest, NextResponse } from 'next/server'
import { getAIResponse } from '@/lib/ai/openai-service'

export async function POST(request: NextRequest) {
  try {
    const { message, messages = [], projectContext } = await request.json()

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    // Get AI response using the local Ollama service
    const aiResponseContent = await getAIResponse(
      message,
      projectContext,
      messages
    )

    const aiResponse = {
      content: aiResponseContent,
      role: 'assistant',
      timestamp: new Date().toISOString()
    }

    return NextResponse.json({ 
      message: aiResponse,
      success: true 
    })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { 
        error: 'Failed to process chat message',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ 
    message: 'Chat API is running with local AI',
    provider: process.env.AI_PROVIDER || 'ollama',
    model: process.env.OLLAMA_MODEL || 'llama3.2',
    timestamp: new Date().toISOString()
  })
}