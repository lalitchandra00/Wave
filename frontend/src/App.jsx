import { useEffect, useRef, useState } from 'react'

const starterPrompts = [
  { title: 'Brainstorm', text: 'Help me brainstorm fresh ideas', icon: '✦' },
  { title: 'Summarize', text: 'Summarize a long piece of text', icon: '≋' },
  { title: 'Plan', text: 'Create a practical plan for my week', icon: '◷' },
]

const API_BASE = (import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000').replace(/\/+$/, '')

async function apiRequest(path, options) {
  const response = await fetch(`${API_BASE}${path}`, options)
  if (!response.ok) throw new Error(`API error: ${response.status}`)
  return response.json()
}

/* ─────────────── Animated Oceanic Wave Background ─────────────── */
function WaveBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Deep abyssal ocean gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, #083358 0%, #031930 48%, #020b16 100%)',
        }}
      />

      {/* Sunlight caustic rays from ocean surface */}
      <div
        className="caustic-beam absolute -top-24 left-[15%] h-[520px] w-[260px] blur-[65px]"
        style={{
          background: 'linear-gradient(180deg, rgba(56,189,248,0.22) 0%, transparent 100%)',
        }}
      />
      <div
        className="caustic-beam absolute -top-20 right-[18%] h-[460px] w-[220px] blur-[70px]"
        style={{
          background: 'linear-gradient(180deg, rgba(45,212,191,0.16) 0%, transparent 100%)',
          animationDelay: '-5s',
        }}
      />

      {/* Bioluminescent ocean glow orbs */}
      <div className="orb orb-1 absolute top-[-18%] left-[-8%] h-[580px] w-[580px] rounded-full bg-[#0ea5e9]/15 blur-[130px]" />
      <div className="orb orb-2 absolute bottom-[-25%] right-[-10%] h-[680px] w-[680px] rounded-full bg-[#06b6d4]/15 blur-[140px]" />
      <div className="orb orb-3 absolute top-[35%] left-[28%] h-[440px] w-[440px] rounded-full bg-[#14b8a6]/10 blur-[120px]" />

      {/* Animated SVG Ocean Waves */}
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="ocean-fill-1" x1="0" y1="350" x2="1600" y2="900" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0284c7" stopOpacity="0.14" />
            <stop offset="0.35" stopColor="#06b6d4" stopOpacity="0.28" />
            <stop offset="0.7" stopColor="#0ea5e9" stopOpacity="0.24" />
            <stop offset="1" stopColor="#0369a1" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="ocean-fill-2" x1="0" y1="450" x2="1600" y2="900" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0369a1" stopOpacity="0.18" />
            <stop offset="0.45" stopColor="#14b8a6" stopOpacity="0.24" />
            <stop offset="0.75" stopColor="#22d3ee" stopOpacity="0.22" />
            <stop offset="1" stopColor="#0c4a6e" stopOpacity="0.16" />
          </linearGradient>
          <linearGradient id="ocean-fill-3" x1="0" y1="600" x2="1600" y2="900" gradientUnits="userSpaceOnUse">
            <stop stopColor="#082f49" stopOpacity="0.35" />
            <stop offset="0.5" stopColor="#0e7490" stopOpacity="0.38" />
            <stop offset="1" stopColor="#042f2e" stopOpacity="0.32" />
          </linearGradient>
          <linearGradient id="crest-glow" x1="0" y1="0" x2="1600" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="0.3" stopColor="#7dd3fc" stopOpacity="0.6" />
            <stop offset="0.65" stopColor="#5eead4" stopOpacity="0.55" />
            <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
          <filter id="ocean-glow">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Deep ocean swell 1 */}
        <path
          className="ocean-wave-1"
          d="M-240 550 C80 410 320 670 640 510 C960 350 1200 630 1520 460 C1660 390 1760 420 1860 390 L1860 950 L-240 950Z"
          fill="url(#ocean-fill-1)"
        />
        {/* Mid ocean swell 2 */}
        <path
          className="ocean-wave-2"
          d="M-240 630 C120 490 360 720 680 570 C1000 420 1240 680 1540 530 C1680 465 1770 495 1860 470 L1860 950 L-240 950Z"
          fill="url(#ocean-fill-2)"
        />
        {/* Foreground deep tide 3 */}
        <path
          className="ocean-wave-3"
          d="M-240 720 C100 610 380 790 700 665 C1020 540 1260 755 1560 630 C1690 575 1780 605 1860 585 L1860 950 L-240 950Z"
          fill="url(#ocean-fill-3)"
        />

        {/* Seafoam / bioluminescent crest lines */}
        <path
          className="wave-line-1"
          d="M-160 520 C140 380 380 640 700 480 C1020 320 1260 600 1580 430 C1700 370 1780 395 1840 370"
          stroke="url(#crest-glow)"
          strokeWidth="2.4"
          filter="url(#ocean-glow)"
        />
        <path
          className="wave-line-2"
          d="M-160 590 C160 450 400 690 720 540 C1040 390 1280 650 1580 500 C1700 440 1780 465 1840 445"
          stroke="#22d3ee"
          strokeWidth="1.4"
          strokeOpacity="0.34"
        />
        <path
          className="wave-line-3"
          d="M-160 445 C180 320 420 560 740 410 C1060 260 1300 520 1600 365 C1710 310 1780 330 1840 305"
          stroke="#7dd3fc"
          strokeWidth="1"
          strokeOpacity="0.22"
        />
        <path
          className="wave-line-4"
          d="M-160 665 C150 545 390 755 710 615 C1030 475 1270 705 1570 570 C1690 515 1780 535 1840 515"
          stroke="#5eead4"
          strokeWidth="1"
          strokeOpacity="0.24"
        />
      </svg>

      {/* Rising bioluminescent bubbles */}
      <span className="ocean-bubble ocean-bubble-1 absolute bottom-12 left-[14%] h-2 w-2 rounded-full bg-[#7dd3fc]/50 blur-[0.5px]" />
      <span className="ocean-bubble ocean-bubble-2 absolute bottom-8 left-[32%] h-1.5 w-1.5 rounded-full bg-[#5eead4]/55" />
      <span className="ocean-bubble ocean-bubble-3 absolute bottom-16 left-[54%] h-2.5 w-2.5 rounded-full bg-[#38bdf8]/40 blur-[1px]" />
      <span className="ocean-bubble ocean-bubble-4 absolute bottom-10 left-[73%] h-1.5 w-1.5 rounded-full bg-[#a5f3fc]/55" />
      <span className="ocean-bubble ocean-bubble-5 absolute bottom-6 left-[88%] h-2 w-2 rounded-full bg-[#22d3ee]/45" />
    </div>
  )
}

/* ─────────────── Wave Logo ─────────────── */
function WaveLogo({ small = false }) {
  const size = small ? 'h-9 w-9' : 'h-12 w-12'
  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-2xl ${size} border border-[#38bdf8]/30 shadow-[0_0_24px_rgba(14,165,233,0.45)]`}
      style={{ background: 'linear-gradient(135deg, #082f49 0%, #0284c7 55%, #06b6d4 100%)' }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="h-full w-full p-1.5" fill="none">
        <path
          d="M6 25 C11 17 16 17 21 25 C26 33 31 33 36 25 C38.5 21 40.5 20 42 22"
          stroke="#e0f2fe"
          strokeWidth="3.4"
          strokeLinecap="round"
          className="wave-logo-line"
        />
        <path
          d="M9 33 C13.5 27.5 18 27.5 22.5 33 C27 38.5 31.5 38.5 36 33"
          stroke="#5eead4"
          strokeWidth="2.2"
          strokeLinecap="round"
          className="wave-logo-line-2"
        />
      </svg>
    </div>
  )
}

/* ─────────────── Icons ─────────────── */
function Icon({ name, className = 'h-5 w-5' }) {
  const paths = {
    plus: <path d="M12 5v14M5 12h14" />,
    search: (
      <>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4 4" />
      </>
    ),
    edit: (
      <>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
      </>
    ),
    menu: (
      <>
        <circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" />
        <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
        <circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" />
      </>
    ),
    send: <path d="M5 12h14m-5-5 5 5-5 5" />,
    trash: (
      <>
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
        <path d="M10 11v6M14 11v6" />
        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
      </>
    ),
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

/* ─────────────── Thread Setup Screen ─────────────── */
function ThreadSetup({ threadInput, setThreadInput, onSubmit, loading, error }) {
  return (
    <div className="relative flex h-dvh items-center justify-center overflow-hidden px-5 font-sans antialiased">
      <WaveBackground />

      <form onSubmit={onSubmit} className="relative z-10 w-full max-w-[440px]">
        <div
          className="rounded-[32px] p-8 shadow-[0_30px_90px_rgba(0,0,0,0.65),0_0_0_1px_rgba(56,189,248,0.18),inset_0_1px_0_rgba(255,255,255,0.1)]"
          style={{ background: 'rgba(4, 22, 42, 0.72)', backdropFilter: 'blur(28px)' }}
        >
          <div className="flex flex-col items-center">
            <div className="wave-logo-glow">
              <WaveLogo />
            </div>
            <div className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#38bdf8]">
              AI Chat
            </div>
          </div>

          <h1 className="mt-6 text-center text-[30px] font-bold tracking-[-0.04em] text-white">
            Welcome to <span className="wave-gradient-text">Wave</span>
          </h1>
          <p className="mt-2 text-center text-sm leading-6 text-[#94a3b8]">
            Enter a thread ID to save and revisit your conversations.
          </p>

          <label
            htmlFor="thread-id"
            className="mt-7 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]"
          >
            Thread ID
          </label>
          <input
            id="thread-id"
            value={threadInput}
            onChange={(e) => setThreadInput(e.target.value)}
            placeholder="e.g. learning-1"
            autoComplete="off"
            autoFocus
            className="mt-2 h-12 w-full rounded-xl border border-[#38bdf8]/20 bg-[#072340]/70 px-4 text-[15px] text-[#f0f9ff] outline-none transition placeholder:text-[#64748b] focus:border-[#22d3ee]/70 focus:bg-[#082b4f]/85 focus:shadow-[0_0_0_3px_rgba(34,211,238,0.16)]"
          />
          {error && <p className="mt-3 text-sm text-[#fda4af]">{error}</p>}

          <button
            type="submit"
            disabled={loading || !threadInput.trim()}
            className="mt-5 h-12 w-full rounded-xl text-sm font-semibold text-[#021324] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
            style={{
              background: 'linear-gradient(135deg, #38bdf8 0%, #22d3ee 55%, #5eead4 100%)',
              boxShadow: '0 8px 32px rgba(34, 211, 238, 0.35)',
            }}
          >
            {loading ? 'Opening...' : 'Start chatting →'}
          </button>
        </div>

        <p className="mt-4 text-center text-[11px] text-[#7dd3fc]/60">
          Ride the wave of intelligent conversation
        </p>
      </form>
    </div>
  )
}

/* ─────────────── Sidebar ─────────────── */
function Sidebar({
  onNewChat,
  chats,
  activeChatId,
  onSelectChat,
  onDeleteChat,
  onRequestDeleteThread,
  threadId,
  loading,
}) {
  return (
    <aside
      className="hidden h-full w-[268px] shrink-0 flex-col border-r border-[#38bdf8]/12 md:flex"
      style={{ background: 'rgba(3, 18, 35, 0.78)', backdropFilter: 'blur(22px)' }}
    >
      {/* Header */}
      <div className="flex h-[72px] items-center gap-3 border-b border-[#38bdf8]/10 px-5">
        <WaveLogo small />
        <div>
          <span className="text-[16px] font-bold tracking-[0.2em] text-white">WAVE</span>
          <div className="text-[10px] uppercase tracking-widest text-[#38bdf8]">Oceanic AI</div>
        </div>
      </div>

      {/* New chat button */}
      <div className="px-4 pt-4">
        <button
          type="button"
          onClick={onNewChat}
          disabled={loading}
          className="flex h-10 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold text-[#021324] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
          style={{
            background: 'linear-gradient(135deg, #38bdf8 0%, #22d3ee 60%, #5eead4 100%)',
            boxShadow: '0 4px 20px rgba(34, 211, 238, 0.28)',
          }}
        >
          <Icon name="edit" className="h-4 w-4" />
          New chat
        </button>
      </div>

      {/* Chat list */}
      <div className="wave-scroll mt-6 flex-1 overflow-y-auto px-3">
        <div className="mb-3 flex items-center justify-between px-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]/80">
            Chats
          </p>
          <span
            className="max-w-[110px] truncate rounded-full border border-[#38bdf8]/25 bg-[#082f49]/70 px-2.5 py-0.5 text-[10px] font-medium text-[#7dd3fc]"
            title={threadId}
          >
            {threadId}
          </span>
        </div>

        {chats.length === 0 ? (
          <div className="rounded-xl px-3 py-3 text-sm text-[#94a3b8]">No chats yet</div>
        ) : (
          <div className="space-y-1">
            {chats.map((chat) => {
              const isActive = chat.chat_id === activeChatId
              return (
                <div
                  key={chat.chat_id}
                  className={`group flex items-center gap-1 rounded-xl border pr-1.5 transition ${
                    isActive
                      ? 'border-[#22d3ee]/40 bg-[#0ea5e9]/15 text-[#e0f2fe] shadow-[inset_0_1px_0_rgba(125,211,252,0.15)]'
                      : 'border-transparent text-[#94a3b8] hover:border-[#38bdf8]/15 hover:bg-[#0c3154]/55 hover:text-[#e0f2fe]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectChat(chat.chat_id)}
                    className="min-w-0 flex-1 truncate px-3 py-2.5 text-left text-sm"
                  >
                    {chat.title || 'New chat'}
                  </button>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={(e) => {
                      e.stopPropagation()
                      onDeleteChat(chat.chat_id)
                    }}
                    title="Delete chat"
                    aria-label={`Delete ${chat.title || 'New chat'}`}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[#94a3b8] opacity-0 transition hover:bg-rose-500/20 hover:text-rose-300 focus:opacity-100 group-hover:opacity-100 disabled:pointer-events-none disabled:opacity-0"
                  >
                    <Icon name="trash" className="h-3.5 w-3.5" />
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="space-y-2 border-t border-[#38bdf8]/10 p-4">
        <button
          type="button"
          onClick={onRequestDeleteThread}
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-400/25 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-300 transition hover:border-rose-400/45 hover:bg-rose-500/20 hover:text-rose-200 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Icon name="trash" className="h-3.5 w-3.5" />
          Delete thread
        </button>

        <div className="flex items-center gap-3 rounded-xl px-2 py-1.5">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-[#021324]"
            style={{ background: 'linear-gradient(135deg, #38bdf8, #5eead4)' }}
          >
            U
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-[#e0f2fe]">Personal workspace</p>
            <p className="text-xs text-[#7dd3fc]/70">Oceanic edition</p>
          </div>
        </div>
      </div>
    </aside>
  )
}

/* ─────────────── Message Bubbles ─────────────── */
function UserMessage({ text }) {
  return (
    <div className="flex justify-end">
      <div
        className="max-w-[80%] whitespace-pre-wrap rounded-[20px] rounded-br-sm px-4 py-3 text-[15px] leading-7 text-white sm:max-w-[70%]"
        style={{
          background: 'linear-gradient(135deg, #0369a1 0%, #0284c7 55%, #0891b2 100%)',
          border: '1px solid rgba(125, 211, 252, 0.25)',
          boxShadow: '0 6px 24px rgba(14, 165, 233, 0.26)',
        }}
      >
        {text}
      </div>
    </div>
  )
}

function AssistantMessage({ text }) {
  return (
    <div className="flex items-start gap-3">
      <WaveLogo small />
      <div
        className="max-w-[80%] whitespace-pre-wrap rounded-[20px] rounded-tl-sm px-4 py-3 text-[15px] leading-7 text-[#e0f2fe] sm:max-w-[70%]"
        style={{
          background: 'rgba(6, 30, 56, 0.78)',
          border: '1px solid rgba(56, 189, 248, 0.2)',
          backdropFilter: 'blur(14px)',
          boxShadow: '0 6px 28px rgba(0, 0, 0, 0.32)',
        }}
      >
        {text}
      </div>
    </div>
  )
}

function TypingIndicator() {
  return (
    <div className="flex items-start gap-3">
      <WaveLogo small />
      <div
        className="flex h-11 items-center gap-2 rounded-[20px] rounded-tl-sm px-4"
        style={{
          background: 'rgba(6, 30, 56, 0.78)',
          border: '1px solid rgba(56, 189, 248, 0.2)',
          backdropFilter: 'blur(14px)',
        }}
      >
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="typing-dot h-2 w-2 rounded-full bg-[#22d3ee]" />
        ))}
      </div>
    </div>
  )
}

/* ─────────────── Conversation ─────────────── */
function Conversation({ messages, loading, onPrompt }) {
  const scrollRef = useRef(null)

  useEffect(() => {
    if (!scrollRef.current) return
    scrollRef.current.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: messages.length || loading ? 'smooth' : 'auto',
    })
  }, [messages, loading])

  return (
    <div
      ref={scrollRef}
      className="wave-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain"
      role="log"
      aria-label="Conversation"
    >
      {messages.length === 0 ? (
        <div className="mx-auto flex min-h-full max-w-[760px] flex-col items-center justify-center px-5 py-10 text-center">
          {/* Hero logo */}
          <div
            className="wave-logo-glow-large mb-6 flex h-20 w-20 items-center justify-center rounded-[26px] border border-[#7dd3fc]/30"
            style={{ background: 'linear-gradient(135deg, #082f49 0%, #0284c7 55%, #06b6d4 100%)' }}
          >
            <svg viewBox="0 0 48 48" className="h-12 w-12" fill="none">
              <path
                d="M4 25 C10 15 16 15 22 25 C28 35 34 35 40 25 C43 20 45.5 19 48 21"
                stroke="#e0f2fe"
                strokeWidth="3.5"
                strokeLinecap="round"
                className="wave-logo-line"
              />
              <path
                d="M7 34 C12 28 17 28 22 34 C27 40 32 40 37 34"
                stroke="#5eead4"
                strokeWidth="2.2"
                strokeLinecap="round"
                className="wave-logo-line-2"
              />
            </svg>
          </div>

          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#38bdf8]">
            Your thinking companion
          </p>
          <h1 className="mt-3 text-[36px] font-bold leading-tight tracking-[-0.04em] text-white sm:text-[48px]">
            Where should we <span className="wave-gradient-text">begin?</span>
          </h1>
          <p className="mt-3 max-w-[500px] text-[15px] leading-7 text-[#cbd5e1]">
            Ask a question, shape an idea, or simply start with what&apos;s on your mind.
          </p>

          <div className="mt-10 grid w-full gap-3 sm:grid-cols-3">
            {starterPrompts.map((prompt) => (
              <button
                key={prompt.title}
                type="button"
                onClick={() => onPrompt(prompt.text)}
                className="group prompt-card rounded-2xl p-4 text-left"
                style={{
                  background: 'rgba(6, 30, 56, 0.65)',
                  border: '1px solid rgba(56, 189, 248, 0.2)',
                  backdropFilter: 'blur(14px)',
                }}
              >
                <span
                  className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl text-base"
                  style={{ background: 'rgba(34, 211, 238, 0.14)', color: '#5eead4' }}
                >
                  {prompt.icon}
                </span>
                <span className="block text-sm font-semibold text-[#f0f9ff] transition-colors group-hover:text-[#7dd3fc]">
                  {prompt.title}
                </span>
                <span className="mt-1 block text-xs leading-5 text-[#94a3b8]">
                  {prompt.text}
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-[760px] space-y-5 px-5 py-8 sm:px-7 sm:py-10">
          {messages.map((item, index) =>
            item.role === 'user' ? (
              <UserMessage key={index} text={item.text} />
            ) : (
              <AssistantMessage key={index} text={item.text} />
            ),
          )}
          {loading && <TypingIndicator />}
        </div>
      )}
    </div>
  )
}

/* ─────────────── Composer ─────────────── */
function Composer({ message, setMessage, sendMessage, loading }) {
  return (
    <div className="shrink-0 px-4 pb-5 pt-3 sm:px-7 sm:pb-6">
      <div className="mx-auto max-w-[760px]">
        <div
          className="flex items-end gap-2 rounded-[22px] p-2 transition-all focus-within:shadow-[0_0_0_2px_rgba(34,211,238,0.35),0_16px_48px_rgba(0,0,0,0.45)]"
          style={{
            background: 'rgba(4, 22, 42, 0.82)',
            border: '1px solid rgba(56, 189, 248, 0.22)',
            backdropFilter: 'blur(22px)',
            boxShadow: '0 14px 44px rgba(0, 0, 0, 0.45)',
          }}
        >
          <button
            type="button"
            title="Attachments coming soon"
            className="mb-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#94a3b8] transition hover:bg-[#38bdf8]/10 hover:text-[#7dd3fc]"
            aria-label="Add attachment"
          >
            <Icon name="plus" className="h-5 w-5" />
          </button>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                sendMessage()
              }
            }}
            rows={1}
            aria-label="Message Wave"
            placeholder="Message Wave..."
            className="max-h-32 min-h-[44px] flex-1 resize-none bg-transparent px-1 py-[11px] text-[15px] leading-6 text-[#f0f9ff] outline-none placeholder:text-[#64748b]"
          />
          <button
            type="button"
            onClick={sendMessage}
            disabled={loading || !message.trim()}
            aria-label="Send message"
            className="mb-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition disabled:cursor-not-allowed disabled:opacity-40"
            style={{
              background:
                loading || !message.trim()
                  ? 'rgba(56, 189, 248, 0.14)'
                  : 'linear-gradient(135deg, #38bdf8, #22d3ee)',
              boxShadow:
                loading || !message.trim() ? 'none' : '0 4px 18px rgba(34, 211, 238, 0.45)',
              color: loading || !message.trim() ? '#7dd3fc' : '#021324',
            }}
          >
            <Icon name="send" className="h-5 w-5" />
          </button>
        </div>
        <p className="mt-2 text-center text-[11px] text-[#7dd3fc]/60">
          Wave can make mistakes. Check important information.
        </p>
      </div>
    </div>
  )
}

/* ─────────────── Delete Thread Modal ─────────────── */
function DeleteThreadModal({ threadId, deleting, onCancel, onConfirm }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#010812]/75 px-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-thread-title"
    >
      <div
        className="w-full max-w-[380px] rounded-[24px] p-6 shadow-[0_24px_64px_rgba(0,0,0,0.75)]"
        style={{
          background: 'rgba(4, 22, 42, 0.96)',
          border: '1px solid rgba(251, 113, 133, 0.3)',
          backdropFilter: 'blur(24px)',
        }}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-rose-400/30 bg-rose-500/15 text-rose-300">
          <Icon name="trash" className="h-5 w-5" />
        </div>

        <h2 id="delete-thread-title" className="mt-4 text-lg font-bold text-white">
          Delete thread &ldquo;{threadId}&rdquo;?
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#cbd5e1]">
          This permanently deletes the thread along with all its chats and messages. This cannot be undone.
        </p>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            disabled={deleting}
            className="h-10 rounded-xl border border-[#38bdf8]/20 bg-[#082f49]/60 px-4 text-sm font-medium text-[#e0f2fe] transition hover:bg-[#0c4a6e]/70 disabled:opacity-40"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={deleting}
            className="h-10 rounded-xl bg-rose-600 px-4 text-sm font-semibold text-white shadow-[0_4px_18px_rgba(225,29,72,0.35)] transition hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {deleting ? 'Deleting...' : 'Delete thread'}
          </button>
        </div>
      </div>
    </div>
  )
}

/* ─────────────── App ─────────────── */
function App() {
  const [threadId, setThreadId] = useState('')
  const [threadInput, setThreadInput] = useState('')
  const [chats, setChats] = useState([])
  const [activeChatId, setActiveChatId] = useState(null)
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [starting, setStarting] = useState(false)
  const [startError, setStartError] = useState('')
  const [confirmDeleteThread, setConfirmDeleteThread] = useState(false)
  const [deletingThread, setDeletingThread] = useState(false)

  async function loadChats(id) {
    const data = await apiRequest(`/threads/${encodeURIComponent(id)}/chats`)
    setChats(data)
    return data
  }

  async function openChat(id, chatId) {
    setLoading(true)
    try {
      const data = await apiRequest(
        `/threads/${encodeURIComponent(id)}/chats/${chatId}/messages`,
      )
      setActiveChatId(chatId)
      setMessages(data.map((item) => ({ role: item.role, text: item.content })))
      setMessage('')
    } catch (error) {
      setMessages([{ role: 'assistant', text: `I couldn't load that chat. ${error.message}` }])
    } finally {
      setLoading(false)
    }
  }

  async function startChat(event) {
    event.preventDefault()
    const id = threadInput.trim()
    if (!id || starting) return

    setStarting(true)
    setStartError('')
    try {
      const existing = await loadChats(id)
      let chatId = existing[0]?.chat_id

      if (!chatId) {
        const created = await apiRequest('/chats', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ thread_id: id }),
        })
        chatId = created.chat_id
        await loadChats(id)
      }

      setThreadId(id)
      await openChat(id, chatId)
    } catch (error) {
      setStartError(`I couldn't start the chat. ${error.message}`)
    } finally {
      setStarting(false)
    }
  }

  async function newChat() {
    if (!threadId || loading) return
    try {
      const created = await apiRequest('/chats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ thread_id: threadId }),
      })
      await loadChats(threadId)
      setActiveChatId(created.chat_id)
      setMessages([])
      setMessage('')
    } catch (error) {
      setMessages([{ role: 'assistant', text: `I couldn't start a new chat. ${error.message}` }])
    }
  }

  async function deleteChat(chatId) {
    if (!threadId || loading) return
    try {
      await apiRequest(`/threads/${encodeURIComponent(threadId)}/chats/${chatId}`, {
        method: 'DELETE',
      })
      const remaining = await loadChats(threadId)

      if (chatId === activeChatId) {
        if (remaining.length > 0) {
          await openChat(threadId, remaining[0].chat_id)
        } else {
          const created = await apiRequest('/chats', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ thread_id: threadId }),
          })
          await loadChats(threadId)
          setActiveChatId(created.chat_id)
          setMessages([])
          setMessage('')
        }
      }
    } catch (error) {
      setMessages((current) => [
        ...current,
        { role: 'assistant', text: `I couldn't delete that chat. ${error.message}` },
      ])
    }
  }

  async function deleteThread() {
    if (!threadId || deletingThread) return
    setDeletingThread(true)
    try {
      await apiRequest(`/threads/${encodeURIComponent(threadId)}`, {
        method: 'DELETE',
      })
      setConfirmDeleteThread(false)
      setThreadId('')
      setThreadInput('')
      setChats([])
      setActiveChatId(null)
      setMessages([])
      setMessage('')
      setStartError('')
    } catch (error) {
      setConfirmDeleteThread(false)
      setMessages((current) => [
        ...current,
        { role: 'assistant', text: `I couldn't delete the thread. ${error.message}` },
      ])
    } finally {
      setDeletingThread(false)
    }
  }

  async function sendMessage(textValue) {
    const text = (typeof textValue === 'string' ? textValue : message).trim()
    if (!text || loading || !threadId || !activeChatId) return

    setMessages((current) => [...current, { role: 'user', text }])
    setMessage('')
    setLoading(true)

    try {
      const response = await fetch(`${API_BASE}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ thread_id: threadId, chat_id: activeChatId, message: text }),
      })

      if (!response.ok) throw new Error(`API error: ${response.status}`)
      if (!response.body) throw new Error('Streaming is not supported')

      setMessages((current) => [...current, { role: 'assistant', text: '' }])

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let reply = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        reply += decoder.decode(value, { stream: true })
        setMessages((current) => {
          const updated = [...current]
          updated[updated.length - 1] = { role: 'assistant', text: reply }
          return updated
        })
      }

      await loadChats(threadId)
    } catch (error) {
      setMessages((current) => [
        ...current,
        { role: 'assistant', text: `I couldn't connect to the server. ${error.message}` },
      ])
    } finally {
      setLoading(false)
    }
  }

  if (!threadId) {
    return (
      <ThreadSetup
        threadInput={threadInput}
        setThreadInput={setThreadInput}
        onSubmit={startChat}
        loading={starting}
        error={startError}
      />
    )
  }

  return (
    <div className="relative flex h-dvh overflow-hidden font-sans antialiased">
      <WaveBackground />

      <Sidebar
        onNewChat={newChat}
        chats={chats}
        activeChatId={activeChatId}
        onSelectChat={(chatId) => {
          if (!loading) openChat(threadId, chatId)
        }}
        onDeleteChat={deleteChat}
        onRequestDeleteThread={() => setConfirmDeleteThread(true)}
        threadId={threadId}
        loading={loading}
      />

      <main className="relative z-10 flex min-w-0 flex-1 flex-col">
        <header
          className="flex h-[68px] shrink-0 items-center justify-between border-b border-[#38bdf8]/10 px-4 sm:px-7"
          style={{ background: 'rgba(3, 18, 35, 0.72)', backdropFilter: 'blur(22px)' }}
        >
          <div className="flex items-center gap-3 md:hidden">
            <WaveLogo small />
            <span className="text-sm font-bold tracking-[0.2em] text-white">WAVE</span>
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-[#f0f9ff]">Wave Assistant</p>
            <p className="mt-0.5 text-xs text-[#7dd3fc]/75">Thread: {threadId}</p>
          </div>
          <div className="flex items-center gap-1">
            {activeChatId && (
              <button
                type="button"
                title="Delete current chat"
                aria-label="Delete current chat"
                disabled={loading}
                onClick={() => deleteChat(activeChatId)}
                className="flex h-9 w-9 items-center justify-center rounded-xl text-[#94a3b8] transition hover:bg-rose-500/15 hover:text-rose-300 disabled:opacity-40"
              >
                <Icon name="trash" className="h-[17px] w-[17px]" />
              </button>
            )}
            <button
              type="button"
              title="Delete thread"
              onClick={() => setConfirmDeleteThread(true)}
              disabled={loading}
              className="flex h-9 items-center gap-1.5 rounded-xl px-2.5 text-xs font-medium text-rose-300 transition hover:bg-rose-500/15 hover:text-rose-200 disabled:opacity-40 md:hidden"
            >
              <Icon name="trash" className="h-3.5 w-3.5" />
              Thread
            </button>
            <button
              type="button"
              title="Search"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-[#94a3b8] transition hover:bg-[#38bdf8]/10 hover:text-[#7dd3fc]"
            >
              <Icon name="search" className="h-[18px] w-[18px]" />
            </button>
            <button
              type="button"
              title="Menu"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-[#94a3b8] transition hover:bg-[#38bdf8]/10 hover:text-[#7dd3fc]"
            >
              <Icon name="menu" className="h-[18px] w-[18px]" />
            </button>
          </div>
        </header>

        <Conversation messages={messages} loading={loading} onPrompt={sendMessage} />

        <Composer
          message={message}
          setMessage={setMessage}
          sendMessage={sendMessage}
          loading={loading}
        />
      </main>

      {confirmDeleteThread && (
        <DeleteThreadModal
          threadId={threadId}
          deleting={deletingThread}
          onCancel={() => setConfirmDeleteThread(false)}
          onConfirm={deleteThread}
        />
      )}
    </div>
  )
}

export default App
