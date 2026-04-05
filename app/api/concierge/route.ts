import OpenAI from 'openai'
import { NextResponse } from 'next/server'
import {
  ConciergeApiRequest,
  ConciergeApiResponse,
  buildConciergeSystemPrompt,
  getConciergeAgent,
  routeConciergeMessage,
} from '@/app/components/concierge/concierge-data'

const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null

const model = process.env.OPENAI_MODEL || 'gpt-4.1-mini'

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ConciergeApiRequest
    const input = body.input?.trim()
    const locale = body.locale ?? 'en'

    if (!input) {
      return NextResponse.json({ error: 'Message input is required.' }, { status: 400 })
    }

    const routed = routeConciergeMessage(input, body.activeAgentId, locale)

    if (!openai) {
      const fallbackResponse: ConciergeApiResponse = {
        agentId: routed.agent.id,
        content: routed.response,
        suggestions: routed.suggestions,
        shouldCollectLead: routed.shouldCollectLead,
        mode: 'fallback',
      }

      return NextResponse.json(fallbackResponse)
    }

    const history = (body.history ?? []).slice(-6)
    const historyMessages = history.map((turn) =>
      turn.speaker === 'user'
        ? { role: 'user' as const, content: turn.content }
        : { role: 'assistant' as const, content: turn.content },
    )

    const messages = [
      {
        role: 'system' as const,
        content: buildConciergeSystemPrompt(routed.agent, locale),
      },
      {
        role: 'system' as const,
        content: `Routing summary: ${routed.summary} Suggested intent path: ${routed.agent.title}.`,
      },
      ...historyMessages,
      {
        role: 'user' as const,
        content: input,
      },
    ]

    const completion = await openai.chat.completions.create({
      model,
      temperature: 0.9,
      messages,
    })

    const content = completion.choices[0]?.message?.content?.trim() || routed.response

    const liveResponse: ConciergeApiResponse = {
      agentId: routed.agent.id,
      content,
      suggestions: routed.suggestions,
      shouldCollectLead: routed.shouldCollectLead,
      mode: 'live-ai',
    }

    return NextResponse.json(liveResponse)
  } catch (error) {
    console.error('Concierge API error:', error)

    return NextResponse.json(
      { error: 'The concierge could not complete that request.' },
      { status: 500 },
    )
  }
}
