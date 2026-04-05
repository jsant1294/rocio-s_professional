'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, MessageCircleMore, X } from 'lucide-react'
import {
  ConciergeApiResponse,
  ConciergeAgentId,
  getConciergeAgents,
  routeConciergeMessage,
} from './concierge-data'
import { Locale } from '@/app/i18n/translations'
import { useLocale } from '../i18n/LocaleProvider'

type Speaker = 'assistant' | 'user'

interface Message {
  id: string
  speaker: Speaker
  content: string
  agentId?: ConciergeAgentId
}

interface LeadForm {
  name: string
  email: string
  sessionType: string
  timeframe: string
  priority: string
}

function getConciergeUiCopy(locale: Locale) {
  return locale === 'es'
    ? {
        launcher: 'Concierge Privado',
        introSuffix: 'Cuéntame qué tipo de retratos estás considerando y te llevaré con la especialista adecuada al instante.',
        panelEyebrow: 'Concierge AI De Lujo',
        panelTitle: 'Una Concierge. Cinco Especialistas.',
        panelDescription: 'Detrás de una sola conversación premium, la experiencia se distribuye entre sesión, estilismo, logística, arte final y reserva.',
        promptArchitectureTitle: 'Arquitectura De Prompts',
        promptArchitectureDescription: 'Cada especialista cuenta con un prompt de lujo definido, palabras clave de intención y lógica de enrutamiento para que la conversación se sienta verdaderamente a medida.',
        activeSpecialist: 'Especialista Activa',
        liveAi: 'AI En Vivo',
        fallback: 'Fallback Del Estudio',
        loading: 'Refinando una recomendación concierge...',
        consultationCapture: 'Captura De Consulta',
        reserveFollowUp: 'Reservar Seguimiento Privado',
        name: 'Nombre',
        email: 'Correo',
        sessionType: 'Tipo De Sesión',
        preferredTimeline: 'Tiempo Ideal',
        priority: 'Prioridad principal para la sesión',
        captureNote: 'Esta versión mantiene el traspaso dentro del sitio. Después puede conectarse con correo, SMS o automatización de reservas.',
        holdConsultation: 'Guardar Consulta',
        leadReady: 'Lead Listo',
        leadPriorityFallback: 'experiencia guiada premium',
        askPlaceholder: 'Pregunta sobre tipo de sesión, estilismo, planificación, arte final o reserva...',
        thinking: 'Pensando',
        send: 'Enviar',
        leadSubmittedMessage: (leadForm: LeadForm) =>
          `Perfecto. Ya tengo registradas tus preferencias para ${leadForm.sessionType || 'una sesión signature'} ${leadForm.timeframe ? `con objetivo en ${leadForm.timeframe}` : ''}. El siguiente paso ideal es una conversación en vivo para confirmar disponibilidad, prioridades de estilo e inversión con total claridad.`,
        leadReadyMessage: (leadForm: LeadForm) =>
          `${leadForm.name} está interesada en ${leadForm.sessionType || 'una sesión signature de retrato'} ${leadForm.timeframe ? `para ${leadForm.timeframe}` : ''}. Prioridad registrada: ${leadForm.priority || 'experiencia guiada premium'}.`,
      }
    : {
        launcher: 'Private Concierge',
        introSuffix: 'Tell me what kind of portraits you are considering, and I will route you to the right specialist instantly.',
        panelEyebrow: 'Luxury AI Concierge',
        panelTitle: 'One Concierge. Five Specialists.',
        panelDescription: 'Behind one premium conversation, the experience routes through session planning, styling, logistics, artwork, and booking intent.',
        promptArchitectureTitle: 'Prompt Architecture',
        promptArchitectureDescription: 'Each specialist has a defined luxury-brand system prompt, intent keywords, and routing logic so the conversation feels bespoke instead of random.',
        activeSpecialist: 'Active Specialist',
        liveAi: 'Live AI',
        fallback: 'Studio Fallback',
        loading: 'Refining a concierge recommendation...',
        consultationCapture: 'Consultation Capture',
        reserveFollowUp: 'Reserve A Private Follow-Up',
        name: 'Name',
        email: 'Email',
        sessionType: 'Session Type',
        preferredTimeline: 'Preferred Timeline',
        priority: 'Top priority for the session',
        captureNote: 'This version keeps the handoff on-site. It can be connected to email, SMS, or booking automation next.',
        holdConsultation: 'Hold Consultation',
        leadReady: 'Lead Package Ready',
        leadPriorityFallback: 'premium guided experience',
        askPlaceholder: 'Ask about session type, styling, planning, artwork, or booking...',
        thinking: 'Thinking',
        send: 'Send',
        leadSubmittedMessage: (leadForm: LeadForm) =>
          `Perfect. I have your consultation preferences noted for ${leadForm.sessionType || 'a signature session'} ${leadForm.timeframe ? `with a target of ${leadForm.timeframe}` : ''}. The next live handoff should confirm availability, styling priorities, and investment guidance in one polished conversation.`,
        leadReadyMessage: (leadForm: LeadForm) =>
          `${leadForm.name} is interested in ${leadForm.sessionType || 'a signature portrait session'} ${leadForm.timeframe ? `for ${leadForm.timeframe}` : ''}. Priority noted: ${leadForm.priority || 'premium guided experience'}.`,
      }
}

function findAgent(agentId: ConciergeAgentId | undefined, locale: Locale) {
  const agents = getConciergeAgents(locale)
  return agents.find((agent) => agent.id === agentId) ?? agents[0]
}

function makeAssistantMessage(content: string, agentId: ConciergeAgentId): Message {
  return {
    id: `${agentId}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    speaker: 'assistant',
    content,
    agentId,
  }
}

function makeUserMessage(content: string): Message {
  return {
    id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    speaker: 'user',
    content,
  }
}

export function PrivateConcierge() {
  const { locale } = useLocale()
  const ui = getConciergeUiCopy(locale)
  const conciergeAgents = useMemo(() => getConciergeAgents(locale), [locale])
  const [isOpen, setIsOpen] = useState(false)
  const [activeAgentId, setActiveAgentId] = useState<ConciergeAgentId>('session-concierge')
  const [messages, setMessages] = useState<Message[]>(() => {
    const initialAgent = getConciergeAgents('en')[0]
    return [
      makeAssistantMessage(
        `${initialAgent.opening} Tell me what kind of portraits you are considering, and I will route you to the right specialist instantly.`,
        initialAgent.id,
      ),
    ]
  })
  const [draft, setDraft] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [responseMode, setResponseMode] = useState<'live-ai' | 'fallback'>('fallback')
  const [showLeadCapture, setShowLeadCapture] = useState(false)
  const [leadSubmitted, setLeadSubmitted] = useState(false)
  const [leadForm, setLeadForm] = useState<LeadForm>({
    name: '',
    email: '',
    sessionType: '',
    timeframe: '',
    priority: '',
  })
  const logRef = useRef<HTMLDivElement | null>(null)

  const activeAgent = useMemo(() => findAgent(activeAgentId, locale), [activeAgentId, locale])
  const suggestions = activeAgent.samplePrompts

  useEffect(() => {
    const initialAgent = findAgent(activeAgentId, locale)
    setMessages([makeAssistantMessage(`${initialAgent.opening} ${ui.introSuffix}`, initialAgent.id)])
    setShowLeadCapture(false)
    setLeadSubmitted(false)
    setResponseMode('fallback')
  }, [locale, ui.introSuffix])

  useEffect(() => {
    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<{ agentId?: ConciergeAgentId }>
      const nextAgent = findAgent(customEvent.detail?.agentId, locale)

      setIsOpen(true)
      setActiveAgentId(nextAgent.id)
      setMessages((current) => [
        ...current,
        makeAssistantMessage(nextAgent.opening, nextAgent.id),
      ])
    }

    window.addEventListener('rocio-concierge:open', handler)

    return () => window.removeEventListener('rocio-concierge:open', handler)
  }, [locale])

  useEffect(() => {
    const container = logRef.current
    if (!container) {
      return
    }

    container.scrollTop = container.scrollHeight
  }, [messages, showLeadCapture, leadSubmitted])

  useEffect(() => {
    if (typeof document === 'undefined') {
      return
    }

    const previousOverflow = document.body.style.overflow

    if (isOpen) {
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  async function sendMessage(rawInput: string) {
    const input = rawInput.trim()
    if (!input || isLoading) {
      return
    }

    const nextUserMessage = makeUserMessage(input)
    const history = messages.slice(-6).map((message) => ({
      speaker: message.speaker,
      content: message.content,
    }))

    setMessages((current) => [...current, nextUserMessage])
    setDraft('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/concierge', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          input,
          activeAgentId,
          history,
          locale,
        }),
      })

      if (!response.ok) {
        throw new Error('Concierge API request failed.')
      }

      const payload = (await response.json()) as ConciergeApiResponse

      setMessages((current) => [
        ...current,
        makeAssistantMessage(payload.content, payload.agentId),
      ])
      setActiveAgentId(payload.agentId)
      setShowLeadCapture(payload.shouldCollectLead)
      setResponseMode(payload.mode)
    } catch (_error) {
      const fallback = routeConciergeMessage(input, activeAgentId, locale)

      setMessages((current) => [
        ...current,
        makeAssistantMessage(fallback.response, fallback.agent.id),
      ])
      setActiveAgentId(fallback.agent.id)
      setShowLeadCapture(fallback.shouldCollectLead)
      setResponseMode('fallback')
    } finally {
      setIsLoading(false)
    }
  }

  function handleLeadSubmit() {
    if (!leadForm.name || !leadForm.email) {
      return
    }

    setLeadSubmitted(true)
    setShowLeadCapture(false)
    setActiveAgentId('booking-closer')
    setMessages((current) => [
      ...current,
      makeAssistantMessage(
        ui.leadSubmittedMessage(leadForm),
        'booking-closer',
      ),
    ])
  }

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            className="fixed bottom-24 right-4 z-[70] flex items-center gap-3 rounded-full border border-[#b38a57]/30 bg-[linear-gradient(180deg,rgba(28,18,15,0.96),rgba(12,8,7,0.96))] px-4 py-3 text-[#f4ece2] shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:bottom-6 sm:right-6 lg:gap-4 lg:px-6 lg:py-4"
            onClick={() => setIsOpen(true)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
          >
            <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-[#b38a57]/35 bg-[radial-gradient(circle_at_30%_28%,rgba(255,236,205,0.16),transparent_36%),linear-gradient(180deg,rgba(38,26,22,0.98),rgba(20,13,11,0.98))] text-[#ecd4ad] shadow-[inset_0_1px_0_rgba(255,238,212,0.14),0_10px_28px_rgba(0,0,0,0.28)] lg:h-14 lg:w-14">
              <span className="pointer-events-none absolute inset-[5px] rounded-full border border-[#e5c28f]/12" />
              <span className="hero-script text-gradient relative -mt-0.5 text-[1.9rem] leading-none lg:text-[2.15rem]">
                R
              </span>
            </span>
            <span className="hidden text-[0.76rem] uppercase tracking-[0.16em] sm:inline lg:text-[0.8rem]">
              {ui.launcher}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex h-full w-full justify-start p-0 sm:p-4 lg:p-6">
              <motion.div
                className="flex h-full w-full max-w-[1120px] overflow-hidden rounded-none border border-[#b38a57]/18 bg-[linear-gradient(180deg,rgba(18,12,10,0.98),rgba(8,6,5,0.98))] shadow-[0_30px_120px_rgba(0,0,0,0.55)] sm:rounded-[2rem]"
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -36 }}
                transition={{ duration: 0.35 }}
              >
                <div className="hidden xl:flex w-[22rem] shrink-0 overflow-y-auto border-r border-[#b38a57]/14 bg-[linear-gradient(180deg,rgba(28,18,15,0.96),rgba(15,10,8,0.94))] p-6 flex-col">
                  <div className="mb-8">
                    <p className="section-label mb-4">{ui.panelEyebrow}</p>
                    <h3 className="text-[2rem] mb-3 max-w-[10ch]">
                      {ui.panelTitle}
                    </h3>
                    <p className="text-white/62 text-sm">
                      {ui.panelDescription}
                    </p>
                  </div>

                  <div className="space-y-3">
                    {conciergeAgents.map((agent) => {
                      const isActive = agent.id === activeAgentId

                      return (
                        <button
                          key={agent.id}
                          className={`w-full rounded-[1.3rem] border p-4 text-left transition ${
                            isActive
                              ? 'border-[#d4b07d]/50 bg-[#241712]'
                              : 'border-[#b38a57]/14 bg-[#130d0b] hover:bg-[#1d1411]'
                          }`}
                          onClick={() => {
                            setActiveAgentId(agent.id)
                            setMessages((current) => [
                              ...current,
                              makeAssistantMessage(agent.opening, agent.id),
                            ])
                          }}
                        >
                          <div className={`mb-4 h-1.5 w-20 rounded-full bg-gradient-to-r ${agent.accent}`} />
                          <p className="text-[#d4b07d] text-[0.68rem] uppercase tracking-[0.22em] mb-2">
                            {agent.name}
                          </p>
                          <p className="text-[#f4ece2] font-medium mb-1">{agent.title}</p>
                          <p className="text-white/52 text-xs leading-6">{agent.description}</p>
                        </button>
                      )
                    })}
                  </div>

                  <div className="mt-auto luxe-card rounded-[1.4rem] p-5">
                    <p className="text-[#d4b07d] uppercase tracking-[0.2em] text-[0.7rem] mb-2">
                      {ui.promptArchitectureTitle}
                    </p>
                    <p className="text-white/62 text-sm leading-6">
                      {ui.promptArchitectureDescription}
                    </p>
                  </div>
                </div>

                <div className="flex min-w-0 max-h-full flex-1 flex-col">
                  <div className="flex items-center justify-between border-b border-[#b38a57]/14 px-4 py-4 sm:px-6">
                    <div>
                      <p className="text-[#d4b07d] uppercase tracking-[0.22em] text-[0.68rem] mb-1">
                        {ui.activeSpecialist}
                      </p>
                      <div className="flex items-center gap-3">
                        <h3 className="text-[#f4ece2] text-xl mb-0">{activeAgent.name}</h3>
                        <span className="hidden sm:inline text-white/38">•</span>
                        <p className="hidden sm:block text-white/50 text-sm mb-0">{activeAgent.title}</p>
                        <span className={`hidden md:inline rounded-full px-3 py-1 text-[0.64rem] uppercase tracking-[0.18em] ${responseMode === 'live-ai' ? 'bg-[#d4b07d]/18 text-[#f1debf]' : 'bg-white/8 text-white/58'}`}>
                          {responseMode === 'live-ai' ? ui.liveAi : ui.fallback}
                        </span>
                      </div>
                    </div>

                    <button
                      className="rounded-full border border-white/10 p-3 text-white/72 hover:text-white hover:bg-white/5 transition"
                      onClick={() => setIsOpen(false)}
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <div ref={logRef} className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6">
                    <div className="mx-auto max-w-3xl space-y-5">
                      {messages.map((message) => {
                        const agent = message.agentId ? findAgent(message.agentId, locale) : null

                        return (
                          <div
                            key={message.id}
                            className={message.speaker === 'user' ? 'flex justify-end' : 'flex justify-start'}
                          >
                            <div
                              className={`max-w-[46rem] rounded-[1.4rem] px-5 py-4 ${
                                message.speaker === 'user'
                                  ? 'bg-[#d4b07d] text-[#120c09]'
                                  : 'luxe-card'
                              }`}
                            >
                              {message.speaker === 'assistant' && agent && (
                                <p className="text-[#d4b07d] uppercase tracking-[0.22em] text-[0.66rem] mb-2">
                                  {agent.name}
                                </p>
                              )}
                              <p className={`mb-0 whitespace-pre-line leading-7 ${message.speaker === 'user' ? 'text-[#120c09]' : 'text-white/72'}`}>
                                {message.content}
                              </p>
                            </div>
                          </div>
                        )
                      })}

                      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                        {suggestions.map((prompt) => (
                          <button
                            key={prompt}
                            className="rounded-[1.2rem] border border-[#b38a57]/16 bg-[#16100e] px-4 py-3 text-left text-white/66 hover:bg-[#221713] hover:text-white transition"
                            onClick={() => sendMessage(prompt)}
                            disabled={isLoading}
                          >
                            {prompt}
                          </button>
                        ))}
                      </div>

                      {isLoading && (
                        <div className="flex justify-start">
                          <div className="luxe-card max-w-[46rem] rounded-[1.4rem] px-5 py-4">
                            <p className="text-[#d4b07d] uppercase tracking-[0.22em] text-[0.66rem] mb-2">
                              {activeAgent.name}
                            </p>
                            <p className="mb-0 text-white/60">{ui.loading}</p>
                          </div>
                        </div>
                      )}

                      <AnimatePresence>
                        {showLeadCapture && !leadSubmitted && (
                          <motion.div
                            className="luxe-card rounded-[1.6rem] p-5"
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                          >
                            <p className="text-[#d4b07d] uppercase tracking-[0.22em] text-[0.68rem] mb-2">
                              {ui.consultationCapture}
                            </p>
                            <h4 className="mb-3">{ui.reserveFollowUp}</h4>
                            <div className="grid gap-3 sm:grid-cols-2">
                              <input
                                className="rounded-xl border border-[#b38a57]/14 bg-[#120d0b] px-4 py-3 text-white outline-none"
                                placeholder={ui.name}
                                value={leadForm.name}
                                onChange={(event) => setLeadForm((current) => ({ ...current, name: event.target.value }))}
                              />
                              <input
                                className="rounded-xl border border-[#b38a57]/14 bg-[#120d0b] px-4 py-3 text-white outline-none"
                                placeholder={ui.email}
                                value={leadForm.email}
                                onChange={(event) => setLeadForm((current) => ({ ...current, email: event.target.value }))}
                              />
                              <input
                                className="rounded-xl border border-[#b38a57]/14 bg-[#120d0b] px-4 py-3 text-white outline-none"
                                placeholder={ui.sessionType}
                                value={leadForm.sessionType}
                                onChange={(event) => setLeadForm((current) => ({ ...current, sessionType: event.target.value }))}
                              />
                              <input
                                className="rounded-xl border border-[#b38a57]/14 bg-[#120d0b] px-4 py-3 text-white outline-none"
                                placeholder={ui.preferredTimeline}
                                value={leadForm.timeframe}
                                onChange={(event) => setLeadForm((current) => ({ ...current, timeframe: event.target.value }))}
                              />
                            </div>
                            <textarea
                              className="mt-3 min-h-28 w-full rounded-xl border border-[#b38a57]/14 bg-[#120d0b] px-4 py-3 text-white outline-none"
                              placeholder={ui.priority}
                              value={leadForm.priority}
                              onChange={(event) => setLeadForm((current) => ({ ...current, priority: event.target.value }))}
                            />
                            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                              <p className="text-white/48 text-sm mb-0">
                                {ui.captureNote}
                              </p>
                              <button className="luxe-button" onClick={handleLeadSubmit}>
                                {ui.holdConsultation}
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {leadSubmitted && (
                        <div className="rounded-[1.4rem] border border-[#d4b07d]/20 bg-[linear-gradient(180deg,rgba(212,176,125,0.16),rgba(20,13,11,0.95))] px-5 py-4">
                          <p className="text-[#f1debf] uppercase tracking-[0.22em] text-[0.68rem] mb-2">
                            {ui.leadReady}
                          </p>
                          <p className="text-white/72 mb-0">
                            {ui.leadReadyMessage(leadForm)}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="border-t border-[#b38a57]/14 px-4 py-4 sm:px-6">
                    <div className="mx-auto max-w-3xl flex flex-col gap-3 sm:flex-row">
                      <div className="relative flex-1">
                        <MessageCircleMore size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/36" />
                        <input
                          className="w-full rounded-full border border-[#b38a57]/14 bg-[#120d0b] py-4 pl-11 pr-4 text-white outline-none"
                          placeholder={ui.askPlaceholder}
                          value={draft}
                          onChange={(event) => setDraft(event.target.value)}
                          disabled={isLoading}
                          onKeyDown={(event) => {
                            if (event.key === 'Enter') {
                              sendMessage(draft)
                            }
                          }}
                        />
                      </div>
                      <button className="luxe-button rounded-full px-6 disabled:opacity-60" onClick={() => sendMessage(draft)} disabled={isLoading}>
                        {isLoading ? ui.thinking : ui.send}
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
