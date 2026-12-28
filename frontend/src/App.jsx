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

/* ─────────────── Animated Wave Background ─────────────── */
function WaveBackground() {
  return (
    <div className="wave-bg-container pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Near-black base */}
      <div className="absolute inset-0 bg-[#09080d]" />

      {/* Glowing gold orbs */}
      <div className="orb orb-1 absolute top-[-20%] left-[-10%] h-[600px] w-[600px] rounded-full bg-[#b8860b]/12 blur-[130px]" />
      <div className="orb orb-2 absolute bottom-[-30%] right-[-15%] h-[700px] w-[700px] rounded-full bg-[#d4a017]/10 blur-[150px]" />
      <div className="orb orb-3 absolute top-[35%] left-[25%] h-[450px] w-[450px] rounded-full bg-[#f59e0b]/6 blur-[110px]" />

      {/* Animated SVG waves */}
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="wg1" x1="0" y1="0" x2="1600" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#b8860b" stopOpacity="0.0" />
            <stop offset="0.3" stopColor="#d4a017" stopOpacity="0.28" />
            <stop offset="0.7" stopColor="#f59e0b" stopOpacity="0.28" />
            <stop offset="1" stopColor="#b8860b" stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="wg2" x1="0" y1="0" x2="1600" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#92400e" stopOpacity="0.0" />
            <stop offset="0.4" stopColor="#b8860b" stopOpacity="0.18" />
            <stop offset="0.6" stopColor="#fbbf24" stopOpacity="0.18" />
            <stop offset="1" stopColor="#92400e" stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="wg3" x1="0" y1="0" x2="1600" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#451a03" stopOpacity="0.0" />
            <stop offset="0.5" stopColor="#78350f" stopOpacity="0.14" />
            <stop offset="1" stopColor="#451a03" stopOpacity="0.0" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Wave layer 1 */}
        <path
          className="wave-path-1"
          d="M-200 580 C150 400 350 700 650 520 C950 340 1150 660 1400 480 C1550 390 1650 440 1800 400 L1800 900 L-200 900Z"
          fill="url(#wg1)"
        />
        {/* Wave layer 2 */}
        <path
          className="wave-path-2"
          d="M-200 650 C100 500 300 740 600 580 C900 420 1100 700 1350 540 C1500 460 1620 510 1800 470 L1800 900 L-200 900Z"
          fill="url(#wg2)"
        />
        {/* Wave layer 3 */}
        <path
          className="wave-path-3"
          d="M-200 730 C120 610 350 800 650 670 C950 540 1180 760 1420 640 C1560 575 1680 610 1800 580 L1800 900 L-200 900Z"
          fill="url(#wg3)"
        />

        {/* Glowing gold stroke lines */}
        <path
          className="wave-line-1"
          d="M-100 500 C200 340 420 620 730 450 C1040 280 1250 560 1540 390 C1650 330 1720 350 1800 320"
          stroke="url(#wg1)"
          strokeWidth="2.5"
          filter="url(#glow)"
        />
        <path
          className="wave-line-2"
          d="M-100 560 C180 410 400 670 710 510 C1020 350 1230 610 1520 450 C1640 390 1730 410 1800 385"
          stroke="#fbbf24"
          strokeWidth="1.2"
          strokeOpacity="0.22"
        />
        <path
          className="wave-line-3"
          d="M-100 440 C220 300 430 560 740 400 C1050 240 1260 500 1550 340 C1660 285 1730 300 1800 270"
          stroke="#d97706"
          strokeWidth="1"
          strokeOpacity="0.16"
        />
        <path
          className="wave-line-4"
          d="M-100 620 C160 490 380 720 690 570 C1000 420 1210 660 1500 510 C1630 450 1720 468 1800 445"
          stroke="#f59e0b"
          strokeWidth="0.8"
          strokeOpacity="0.18"
        />
      </svg>

      {/* Fine dot grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: 'radial-gradient(circle, #fbbf24 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />
    </div>
  )
}

/* ─────────────── Wave Logo ─────────────── */
function WaveLogo({ small = false }) {
  const size = small ? 'h-9 w-9' : 'h-12 w-12'
  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-2xl ${size} shadow-[0_0_22px_rgba(217,119,6,0.45)]`}
      style={{ background: 'linear-gradient(135deg, #1c1004 0%, #78350f 50%, #b45309 100%)' }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="h-full w-full p-1.5" fill="none">
        <path
          d="M6 26 C11 18 16 18 21 26 C26 34 31 34 36 26 C38.5 22 40.5 21 42 23"
          stroke="#fbbf24"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="wave-logo-line"
        />
        <path
          d="M9 33 C13.5 28 18 28 22.5 33 C27 38 31.5 38 36 33"
          stroke="#fde68a"
          strokeWidth="2"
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
        {/* Glass card */}
        <div
          className="rounded-[32px] p-8 shadow-[0_30px_80px_rgba(0,0,0,0.7),0_0_0_1px_rgba(217,119,6,0.14),inset_0_1px_0_rgba(255,255,255,0.05)]"
          style={{ background: 'rgba(14, 10, 4, 0.78)', backdropFilter: 'blur(28px)' }}
        >
          <div className="flex flex-col items-center">
            <div className="wave-logo-glow">
              <WaveLogo />
            </div>
            <div className="mt-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#d97706]/70">
              AI Chat
            </div>
          </div>

          <h1 className="mt-6 text-center text-[30px] font-bold tracking-[-0.04em] text-white">
            Welcome to{' '}
            <span className="wave-gradient-text">Wave</span>
          </h1>
          <p className="mt-2 text-center text-sm leading-6 text-[#a8a29e]">
            Enter a thread ID to save and revisit your conversations.
          </p>

          <label
            htmlFor="thread-id"
            className="mt-7 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d97706]/80"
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
            className="mt-2 h-12 w-full rounded-xl border border-white/8 bg-white/4 px-4 text-[15px] text-[#fef3c7] outline-none transition placeholder:text-[#44403c] focus:border-[#d97706]/50 focus:shadow-[0_0_0_3px_rgba(217,119,6,0.14)]"
          />
          {error && <p className="mt-3 text-sm text-[#f87171]">{error}</p>}

          <button
            type="submit"
            disabled={loading || !threadInput.trim()}
            className="mt-5 h-12 w-full rounded-xl text-sm font-semibold text-[#1c0f00] transition disabled:cursor-not-allowed disabled:opacity-40"
            style={{
              background: 'linear-gradient(135deg, #d97706 0%, #f59e0b 50%, #fbbf24 100%)',
              boxShadow: '0 8px 32px rgba(217,119,6,0.4)',
            }}
          >
            {loading ? 'Opening...' : 'Start chatting →'}
          </button>
        </div>

        <p className="mt-4 text-center text-[11px] text-[#78716c]">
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
      className="hidden h-full w-[268px] shrink-0 flex-col border-r border-white/[0.05] md:flex"
      style={{ background: 'rgba(10, 7, 2, 0.88)', backdropFilter: 'blur(20px)' }}
    >
      {/* Header */}
      <div className="flex h-[72px] items-center gap-3 border-b border-white/[0.05] px-5">
        <WaveLogo small />
        <div>
          <span className="text-[16px] font-bold tracking-[0.2em] text-white">WAVE</span>
          <div className="text-[10px] uppercase tracking-widest text-[#d97706]">AI Chat</div>
        </div>
      </div>

      {/* New chat button */}
      <div className="px-4 pt-4">
        <button
          type="button"
          onClick={onNewChat}
          disabled={loading}
          className="flex h-10 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold text-[#1c0f00] transition disabled:cursor-not-allowed disabled:opacity-40"
          style={{
            background: 'linear-gradient(135deg, #b45309, #d97706)',
            boxShadow: '0 4px 20px rgba(217,119,6,0.28)',
          }}
        >
          <Icon name="edit" className="h-4 w-4" />
          New chat
        </button>
      </div>

      {/* Chat list */}
      <div className="wave-scroll mt-6 flex-1 overflow-y-auto px-3">
        <div className="mb-3 flex items-center justify-between px-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a8a29e]">
            Chats
          </p>
          <span
            className="max-w-[110px] truncate rounded-full border border-[#44300a] bg-[#1c1004] px-2 py-0.5 text-[10px] text-[#d97706]/80"
            title={threadId}
          >
            {threadId}
          </span>
        </div>

        {chats.length === 0 ? (
          <div className="rounded-xl px-3 py-3 text-sm text-[#78716c]">No chats yet</div>
        ) : (
          <div className="space-y-1">
            {chats.map((chat) => {
              const isActive = chat.chat_id === activeChatId
              return (
                <div
                  key={chat.chat_id}
                  className={`group flex items-center gap-1 rounded-xl border pr-1.5 transition ${
                    isActive
                      ? 'border-[#d97706]/30 bg-[#d97706]/10 text-[#fbbf24]'
                      : 'border-transparent text-[#a8a29e] hover:border-white/5 hover:bg-white/4 hover:text-[#e7e5e4]'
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
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[#78716c] opacity-0 transition hover:bg-red-500/15 hover:text-red-400 focus:opacity-100 group-hover:opacity-100 disabled:pointer-events-none disabled:opacity-0"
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
      <div className="border-t border-white/[0.05] p-4 space-y-2">
        <button
          type="button"
          onClick={onRequestDeleteThread}
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/5 px-3 py-2 text-xs font-medium text-red-400/90 transition hover:border-red-500/40 hover:bg-red-500/15 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Icon name="trash" className="h-3.5 w-3.5" />
          Delete thread
        </button>

        <div className="flex items-center gap-3 rounded-xl px-2 py-1.5">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-[#1c0f00]"
            style={{ background: 'linear-gradient(135deg, #b45309, #fbbf24)' }}
          >
            U
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-[#d6d3d1]">Personal workspace</p>
            <p className="text-xs text-[#78716c]">Free plan</p>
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
        className="max-w-[80%] rounded-[20px] rounded-br-sm px-4 py-3 text-[15px] leading-7 text-white sm:max-w-[70%]"
        style={{
          background: 'linear-gradient(135deg, #b45309, #d97706)',
          boxShadow: '0 4px 20px rgba(217,119,6,0.25)',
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
        className="max-w-[80%] rounded-[20px] rounded-tl-sm px-4 py-3 text-[15px] leading-7 text-[#d6d3d1] sm:max-w-[70%]"
        style={{
          background: 'rgba(20, 14, 4, 0.82)',
          border: '1px solid rgba(217, 119, 6, 0.12)',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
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
          background: 'rgba(20, 14, 4, 0.82)',
          border: '1px solid rgba(217, 119, 6, 0.12)',
          backdropFilter: 'blur(12px)',
        }}
      >
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="typing-dot h-2 w-2 rounded-full bg-[#d97706]" />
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
            className="wave-logo-glow-large mb-6 flex h-20 w-20 items-center justify-center rounded-[24px]"
            style={{ background: 'linear-gradient(135deg, #1c1004 0%, #78350f 50%, #b45309 100%)' }}
          >
            <svg viewBox="0 0 48 48" className="h-12 w-12" fill="none">
              <path
                d="M4 26 C10 16 16 16 22 26 C28 36 34 36 40 26 C43 21 45.5 20 48 22"
                stroke="#fbbf24"
                strokeWidth="3.5"
                strokeLinecap="round"
                className="wave-logo-line"
              />
              <path
                d="M7 34 C12 28 17 28 22 34 C27 40 32 40 37 34"
                stroke="#fde68a"
                strokeWidth="2"
                strokeLinecap="round"
                className="wave-logo-line-2"
              />
            </svg>
          </div>

          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#d97706]/70">
            Your thinking companion
          </p>
          <h1 className="mt-3 text-[36px] font-bold leading-tight tracking-[-0.04em] text-white sm:text-[48px]">
            Where should we{' '}
            <span className="wave-gradient-text">begin?</span>
          </h1>
        <p className="mt-3 max-w-[500px] text-[15px] leading-7 text-[#a8a29e]">
            Ask a question, shape an idea, or simply start with what's on your mind.
          </p>

          <div className="mt-10 grid w-full gap-3 sm:grid-cols-3">
            {starterPrompts.map((prompt) => (
              <button
                key={prompt.title}
                type="button"
                onClick={() => onPrompt(prompt.text)}
                className="group prompt-card rounded-2xl p-4 text-left"
                style={{
                  background: 'rgba(18, 12, 3, 0.65)',
                  border: '1px solid rgba(217, 119, 6, 0.12)',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <span
                  className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl text-base"
                  style={{ background: 'rgba(217, 119, 6, 0.14)', color: '#fbbf24' }}
                >
                  {prompt.icon}
                </span>
                <span className="block text-sm font-semibold text-[#d6d3d1] transition-colors group-hover:text-white">
                  {prompt.title}
                </span>
                <span className="mt-1 block text-xs leading-5 text-[#a8a29e]">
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
          className="flex items-end gap-2 rounded-[22px] p-2 transition-all focus-within:shadow-[0_0_0_2px_rgba(217,119,6,0.3),0_14px_44px_rgba(0,0,0,0.5)]"
          style={{
            background: 'rgba(14, 9, 2, 0.88)',
            border: '1px solid rgba(217, 119, 6, 0.14)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 14px 44px rgba(0,0,0,0.5)',
          }}
        >
          <button
            type="button"
            title="Attachments coming soon"
            className="mb-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#78716c] transition hover:bg-white/4 hover:text-[#fbbf24]"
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
            className="max-h-32 min-h-[44px] flex-1 resize-none bg-transparent px-1 py-[11px] text-[15px] leading-6 text-[#fef3c7] outline-none placeholder:text-[#78716c]"
          />
          <button
            type="button"
            onClick={sendMessage}
            disabled={loading || !message.trim()}
            aria-label="Send message"
            className="mb-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#1c0f00] transition disabled:cursor-not-allowed disabled:opacity-30"
            style={{
              background:
                loading || !message.trim()
                  ? 'rgba(217,119,6,0.15)'
                  : 'linear-gradient(135deg, #b45309, #d97706)',
              boxShadow:
                loading || !message.trim() ? 'none' : '0 4px 16px rgba(217,119,6,0.4)',
              color: loading || !message.trim() ? '#78716c' : '#1c0f00',
            }}
          >
            <Icon name="send" className="h-5 w-5" />
          </button>
        </div>
        <p className="mt-2 text-center text-[11px] text-[#57534e]">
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-thread-title"
    >
      <div
        className="w-full max-w-[380px] rounded-[24px] p-6 shadow-[0_24px_64px_rgba(0,0,0,0.75)]"
        style={{
          background: 'rgba(18, 12, 4, 0.96)',
          border: '1px solid rgba(239, 68, 68, 0.25)',
          backdropFilter: 'blur(24px)',
        }}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-red-500/25 bg-red-500/10 text-red-400">
          <Icon name="trash" className="h-5 w-5" />
        </div>

        <h2 id="delete-thread-title" className="mt-4 text-lg font-bold text-white">
          Delete thread &ldquo;{threadId}&rdquo;?
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#a8a29e]">
          This permanently deletes the thread along with all its chats and messages. This cannot be undone.
        </p>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            disabled={deleting}
            className="h-10 rounded-xl border border-white/10 bg-white/5 px-4 text-sm font-medium text-[#d6d3d1] transition hover:bg-white/10 disabled:opacity-40"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={deleting}
            className="h-10 rounded-xl bg-red-600 px-4 text-sm font-semibold text-white shadow-[0_4px_18px_rgba(220,38,38,0.35)] transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-50"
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
          className="flex h-[68px] shrink-0 items-center justify-between border-b border-white/[0.05] px-4 sm:px-7"
          style={{ background: 'rgba(9, 6, 1, 0.80)', backdropFilter: 'blur(20px)' }}
        >
          <div className="flex items-center gap-3 md:hidden">
            <WaveLogo small />
            <span className="text-sm font-bold tracking-[0.2em] text-white">WAVE</span>
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-[#d6d3d1]">Wave Assistant</p>
            <p className="mt-0.5 text-xs text-[#78716c]">Thread: {threadId}</p>
          </div>
          <div className="flex items-center gap-1">
            {activeChatId && (
              <button
                type="button"
                title="Delete current chat"
                aria-label="Delete current chat"
                disabled={loading}
                onClick={() => deleteChat(activeChatId)}
                className="flex h-9 w-9 items-center justify-center rounded-xl text-[#78716c] transition hover:bg-red-500/10 hover:text-red-400 disabled:opacity-40"
              >
                <Icon name="trash" className="h-[17px] w-[17px]" />
              </button>
            )}
            <button
              type="button"
              title="Delete thread"
              onClick={() => setConfirmDeleteThread(true)}
              disabled={loading}
              className="flex h-9 items-center gap-1.5 rounded-xl px-2.5 text-xs font-medium text-red-400/80 transition hover:bg-red-500/10 hover:text-red-300 disabled:opacity-40 md:hidden"
            >
              <Icon name="trash" className="h-3.5 w-3.5" />
              Thread
            </button>
            <button
              type="button"
              title="Search"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-[#78716c] transition hover:bg-white/5 hover:text-[#fbbf24]"
            >
              <Icon name="search" className="h-[18px] w-[18px]" />
            </button>
            <button
              type="button"
              title="Menu"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-[#78716c] transition hover:bg-white/5 hover:text-[#fbbf24]"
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
