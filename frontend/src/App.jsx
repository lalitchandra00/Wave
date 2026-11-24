import { useEffect, useId, useRef, useState } from 'react'

const prompts = [
  'Brainstorm a product name',
  'Summarize a long article',
  'Plan my week',
]

function WaveMark({ className = 'h-9 w-9' }) {
  const id = useId().replace(/:/g, '')
  const gradientId = `wave-mark-gradient-${id}`
  const glowId = `wave-mark-glow-${id}`

  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="6" y1="12" x2="42" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#67E8F9" />
          <stop offset="0.5" stopColor="#22D3EE" />
          <stop offset="1" stopColor="#6366F1" />
        </linearGradient>
        <filter id={glowId} x="0" y="0" width="48" height="48" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect x="1" y="1" width="46" height="46" rx="14" fill="#06142C" stroke="rgba(103,232,249,0.28)" />
      <path
        d="M7 27c4.8-6.2 9.6-6.2 14.4 0s9.6 6.2 14.4 0 4.8-4.2 6.4-4.2"
        stroke={`url(#${gradientId})`}
        strokeWidth="3.2"
        strokeLinecap="round"
        filter={`url(#${glowId})`}
      />
      <path
        d="M9 34c4.2-4.2 8.4-4.2 12.6 0s8.4 4.2 12.6 0"
        stroke={`url(#${gradientId})`}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

function MoreIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <circle cx="5" cy="12" r="1.6" />
      <circle cx="12" cy="12" r="1.6" />
      <circle cx="19" cy="12" r="1.6" />
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
      <path
        d="M5 12h13m0 0-5.5-5.5M18 12l-5.5 5.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SparkIcon({ className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 19c3.4-4.5 6.8-4.5 10.2 0s6.8 4.5 10.2 0"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M7 24c2.8-3.1 5.6-3.1 8.4 0s5.6 3.1 8.4 0"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path d="M16 3v8m-4-4h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
    </svg>
  )
}

function WaveBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_-5%,rgba(14,165,233,0.22),transparent_38%),radial-gradient(circle_at_85%_8%,rgba(99,102,241,0.18),transparent_34%),radial-gradient(circle_at_50%_110%,rgba(6,182,212,0.16),transparent_48%)]" />
      <div className="glow-pulse absolute left-1/2 top-1/2 h-[38rem] w-[38rem] rounded-full bg-cyan-400/10 blur-[130px]" />
      <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />

      <svg
        className="wave-line absolute -left-[10%] -top-28 h-[28rem] w-[120%] opacity-60"
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="top-wave-gradient" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#22D3EE" stopOpacity="0" />
            <stop offset="0.5" stopColor="#22D3EE" stopOpacity="0.22" />
            <stop offset="1" stopColor="#6366F1" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 170C180 80 330 280 520 190S860 70 1040 175s270 75 400-20V0H0v170Z"
          fill="url(#top-wave-gradient)"
        />
        <path
          d="M0 205C190 120 340 305 540 220S870 105 1055 210s265 70 385-15"
          fill="none"
          stroke="#67E8F9"
          strokeOpacity="0.16"
          strokeWidth="2"
        />
      </svg>

      <svg
        className="wave-line wave-line-slow absolute -bottom-52 left-[-5%] h-[32rem] w-[110%] opacity-80"
        viewBox="0 0 1440 460"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="bottom-wave-gradient" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6366F1" stopOpacity="0" />
            <stop offset="0.45" stopColor="#0EA5E9" stopOpacity="0.2" />
            <stop offset="1" stopColor="#22D3EE" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 180C220 90 360 300 590 205s380-120 590 5 190 75 260 35v215H0V180Z"
          fill="url(#bottom-wave-gradient)"
        />
        <path
          d="M0 215C230 125 370 330 600 240s375-115 585 10 190 70 255 35"
          fill="none"
          stroke="#38BDF8"
          strokeOpacity="0.14"
          strokeWidth="2"
        />
      </svg>
    </div>
  )
}

function Header() {
  return (
    <header className="shrink-0 border-b border-white/10 bg-[#030b1a]/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <WaveMark className="h-9 w-9 shrink-0" />
          <div>
            <p className="text-sm font-semibold tracking-[0.28em] text-white">WAVE</p>
            <p className="text-[9px] uppercase tracking-[0.3em] text-cyan-300/60 sm:text-[10px]">
              Intelligent currents
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.9)]" />
            Backend connected
          </span>
        </div>
      </div>
    </header>
  )
}

function StaticIconButton({ label, children }) {
  return (
    <button
      type="button"
      disabled
      title={`${label} coming soon`}
      aria-label={label}
      className="rounded-xl border border-white/10 bg-white/[0.03] p-2 text-slate-400 transition disabled:cursor-not-allowed disabled:opacity-50"
    >
      {children}
    </button>
  )
}

function ConversationHeader() {
  return (
    <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-white/[0.02] px-4 py-3 sm:px-6">
      <div className="flex items-center gap-3">
        <div className="relative">
          <WaveMark className="h-9 w-9" />
          <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#061024] bg-emerald-400" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-white">Wave Assistant</p>
          <p className="truncate text-[11px] text-slate-400">Always ready to catch your next idea</p>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <StaticIconButton label="Search conversation">
          <SearchIcon />
        </StaticIconButton>
        <StaticIconButton label="More conversation options">
          <MoreIcon />
        </StaticIconButton>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <div className="pt-2 text-center sm:pt-8">
      <div className="float-slow mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-300/20 bg-gradient-to-br from-cyan-400/15 to-indigo-500/10 text-cyan-200 shadow-[0_0_60px_-20px_rgba(34,211,238,0.85)]">
        <SparkIcon className="h-8 w-8" />
      </div>
      <p className="mb-3 text-[10px] uppercase tracking-[0.4em] text-cyan-300/70 sm:text-[11px]">
        A new way to think aloud
      </p>
      <h1 className="bg-gradient-to-b from-white via-slate-100 to-cyan-200/70 bg-clip-text text-3xl font-semibold tracking-tight text-transparent sm:text-5xl">
        Conversations, in motion.
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
        Wave is a calm space to shape ideas, explore questions, and follow your curiosity wherever it flows.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-2">
        {prompts.map((prompt) => (
          <span
            key={prompt}
            className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs text-slate-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:text-[13px]"
          >
            {prompt}
          </span>
        ))}
      </div>
    </div>
  )
}

function DayDivider() {
  return (
    <div className="flex items-center gap-4">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-white/10" />
      <span className="text-[10px] uppercase tracking-[0.3em] text-slate-500">Today</span>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-white/10 to-white/10" />
    </div>
  )
}

function AssistantMessage({ children }) {
  return (
    <div className="flex items-start gap-3">
      <WaveMark className="mt-0.5 h-8 w-8 shrink-0" />
      <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.045] px-4 py-3 text-sm leading-6 text-slate-200 shadow-[0_12px_40px_-24px_rgba(0,0,0,0.9)] sm:max-w-[75%]">
        {children}
      </div>
    </div>
  )
}

function UserMessage({ children }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[85%] rounded-2xl rounded-tr-sm border border-cyan-300/20 bg-gradient-to-br from-cyan-400/20 to-blue-500/15 px-4 py-3 text-sm leading-6 text-cyan-50 shadow-[0_16px_45px_-28px_rgba(34,211,238,0.8)] sm:max-w-[75%]">
        {children}
      </div>
    </div>
  )
}

function TypingIndicator() {
  return (
    <div className="flex items-start gap-3" aria-hidden="true">
      <WaveMark className="mt-0.5 h-8 w-8 shrink-0" />
      <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.035] px-4 py-3.5">
        <span className="typing-dot h-1.5 w-1.5 rounded-full bg-cyan-200" />
        <span className="typing-dot h-1.5 w-1.5 rounded-full bg-cyan-200" />
        <span className="typing-dot h-1.5 w-1.5 rounded-full bg-cyan-200" />
      </div>
    </div>
  )
}

function Conversation({ messages, loading }) {
  const scrollRef = useRef(null)

  useEffect(() => {
    if (messages.length === 0 && !loading) return
    const container = scrollRef.current
    if (!container) return
    container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' })
  }, [messages, loading])

  return (
    <div
      ref={scrollRef}
      className="wave-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-8 sm:px-8 sm:py-10"
      role="log"
      aria-label="Conversation"
    >
      <div className="mx-auto max-w-3xl space-y-10">
        <Hero />
        <div className="space-y-6">
          <DayDivider />
          {messages.map((item, index) =>
            item.role === 'user' ? (
              <UserMessage key={index}>{item.text}</UserMessage>
            ) : (
              <AssistantMessage key={index}>{item.text}</AssistantMessage>
            ),
          )}
          {loading && <TypingIndicator />}
        </div>
      </div>
    </div>
  )
}

function Composer({ message, setMessage, sendMessage, loading }) {
  return (
    <div className="shrink-0 border-t border-white/10 bg-[#030b1a]/60 px-4 py-4 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl border border-white/10 bg-[#061126]/90 p-2 shadow-[0_18px_50px_-30px_rgba(34,211,238,0.7)]">
          <div className="flex items-end gap-2 sm:gap-3">
            <StaticIconButton label="Add attachment">
              <PlusIcon />
            </StaticIconButton>
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey) {
                  event.preventDefault()
                  sendMessage()
                }
              }}
              rows={1}
              aria-label="Message Wave"
              placeholder="Ask Wave anything..."
              className="max-h-32 min-h-[2.75rem] flex-1 resize-none bg-transparent px-1 py-3 text-sm leading-6 text-slate-100 outline-none placeholder:text-slate-500"
            />
            <button
              type="button"
              onClick={sendMessage}
              disabled={loading || !message.trim()}
              aria-label="Send message"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-300 to-blue-500 text-[#041225] shadow-[0_0_28px_-8px_rgba(34,211,238,0.9)] transition disabled:cursor-not-allowed disabled:opacity-60"
            >
              <SendIcon />
            </button>
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between gap-4 px-1 text-[10px] text-slate-500">
          <p>{loading ? 'Wave is responding...' : 'Connected to Wave API'}</p>
          <p className="hidden sm:block">Enter to send · Shift + Enter for a new line</p>
        </div>
      </div>
    </div>
  )
}

function App() {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  async function sendMessage() {
    const text = message.trim()
    if (!text || loading) return

    setMessages((current) => [...current, { role: 'user', text }])
    setMessage('')
    setLoading(true)

    try {
      const response = await fetch('http://127.0.0.1:8000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      })

      if (!response.ok) throw new Error(`API error: ${response.status}`)

      const data = await response.json()
      setMessages((current) => [...current, { role: 'assistant', text: data.reply }])
    } catch (error) {
      setMessages((current) => [
        ...current,
        { role: 'assistant', text: `Unable to reach Wave: ${error.message}` },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative flex h-dvh flex-col overflow-hidden bg-[#020817] font-sans text-slate-100 antialiased selection:bg-cyan-400/30 selection:text-white">
      <WaveBackdrop />
      <div className="relative z-10 flex min-h-0 flex-1 flex-col">
        <Header />
        <main className="flex min-h-0 flex-1 flex-col px-3 pb-4 pt-4 sm:px-6 sm:pb-6 sm:pt-6">
          <section className="mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#050d1f]/70 shadow-[0_30px_120px_-40px_rgba(6,182,212,0.35)] backdrop-blur-2xl sm:rounded-[2rem]">
            <ConversationHeader />
            <Conversation messages={messages} loading={loading} />
            <Composer
              message={message}
              setMessage={setMessage}
              sendMessage={sendMessage}
              loading={loading}
            />
          </section>
        </main>
      </div>
    </div>
  )
}

export default App
