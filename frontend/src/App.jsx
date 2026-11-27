import { useEffect, useRef, useState } from 'react'

const starterPrompts = [
  { title: 'Brainstorm', text: 'Help me brainstorm fresh ideas', icon: '✦' },
  { title: 'Summarize', text: 'Summarize a long piece of text', icon: '≋' },
  { title: 'Plan', text: 'Create a practical plan for my week', icon: '◷' },
]

const API_BASE = 'http://127.0.0.1:8000'

async function apiRequest(path, options) {
  const response = await fetch(`${API_BASE}${path}`, options)
  if (!response.ok) throw new Error(`API error: ${response.status}`)
  return response.json()
}

function WaveLogo({ small = false }) {
  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-[18px] bg-[#dff7f2] ${
        small ? 'h-9 w-9' : 'h-11 w-11'
      }`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="h-full w-full" fill="none">
        <circle cx="24" cy="24" r="24" fill="#DFF7F2" />
        <path
          d="M8 24C12.5 18.5 17 18.5 21.5 24C26 29.5 30.5 29.5 35 24C37.2 21.3 39.2 20.4 41 21"
          stroke="#198A7A"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M11 31C15 27.5 18.5 27.5 22.5 31C26.5 34.5 30.5 34.5 34.5 31"
          stroke="#65BDAF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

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

function ThreadSetup({ threadInput, setThreadInput, onSubmit, loading, error }) {
  return (
    <div className="app-surface relative flex h-dvh items-center justify-center overflow-hidden bg-[#fbfdfc] px-5 font-sans text-[#29443e] antialiased">
      <TranslucentBackground />
      <form
        onSubmit={onSubmit}
        className="relative z-10 w-full max-w-[420px] rounded-[28px] border border-[#dfe9e6] bg-white/95 p-8 shadow-[0_30px_80px_-50px_rgba(23,49,44,0.6)] backdrop-blur"
      >
        <div className="flex justify-center">
          <WaveLogo />
        </div>
        <h1 className="mt-6 text-center text-[28px] font-semibold tracking-[-0.03em] text-[#1d3a34]">
          Choose your thread ID
        </h1>
        <p className="mt-2 text-center text-sm leading-6 text-[#7b918c]">
          All chats under this ID will be saved and shown in the sidebar.
        </p>

        <label
          htmlFor="thread-id"
          className="mt-7 block text-xs font-semibold uppercase tracking-[0.16em] text-[#78a69c]"
        >
          Thread ID
        </label>
        <input
          id="thread-id"
          value={threadInput}
          onChange={(event) => setThreadInput(event.target.value)}
          placeholder="e.g. learning-1"
          autoComplete="off"
          autoFocus
          className="mt-2 h-12 w-full rounded-xl border border-[#d9e5e2] bg-[#fbfdfc] px-4 text-[15px] text-[#29443e] outline-none transition placeholder:text-[#9aa9a5] focus:border-[#a9cbc3]"
        />
        {error && <p className="mt-3 text-sm text-[#b4483d]">{error}</p>}

        <button
          type="submit"
          disabled={loading || !threadInput.trim()}
          className="mt-5 h-12 w-full rounded-xl bg-[#17312c] text-sm font-semibold text-white transition hover:bg-[#21453e] disabled:cursor-not-allowed disabled:bg-[#c9d7d3]"
        >
          {loading ? 'Opening...' : 'Start chatting'}
        </button>
      </form>
    </div>
  )
}

function Sidebar({ onNewChat, chats, activeChatId, onSelectChat, threadId, loading }) {
  return (
    <aside className="sidebar-surface hidden h-full w-[272px] shrink-0 flex-col border-r border-[#dde7e4] bg-[#f7faf9] md:flex">
      <div className="flex h-[76px] items-center px-5">
        <WaveLogo small />
        <span className="ml-3 text-[17px] font-semibold tracking-[0.16em] text-[#17312c]">WAVE</span>
      </div>

      <div className="px-4">
        <button
          type="button"
          onClick={onNewChat}
          disabled={loading}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#17312c] text-sm font-semibold text-white shadow-[0_8px_24px_-14px_rgba(23,49,44,0.8)] transition hover:bg-[#21453e] disabled:cursor-not-allowed disabled:bg-[#c9d7d3]"
        >
          <Icon name="edit" className="h-4 w-4" />
          New chat
        </button>
      </div>

      <div className="mt-7 px-4">
        <div className="mb-2 flex items-center justify-between gap-2 px-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a9b97]">
            Chats
          </p>
          <span
            className="max-w-[120px] truncate text-[11px] text-[#8a9b97]"
            title={threadId}
          >
            {threadId}
          </span>
        </div>
        {chats.length === 0 ? (
          <div className="rounded-xl px-3 py-2.5 text-sm text-[#879792]">No chats yet</div>
        ) : (
          <div className="space-y-1">
            {chats.map((chat) => (
              <button
                key={chat.chat_id}
                type="button"
                onClick={() => onSelectChat(chat.chat_id)}
                className={`w-full truncate rounded-xl px-3 py-3 text-left text-sm transition ${
                  chat.chat_id === activeChatId
                    ? 'border border-[#bcd3cd] bg-[#eef7f4] text-[#1d5146]'
                    : 'border border-transparent text-[#38544e] hover:border-[#e1ebe8] hover:bg-white'
                }`}
              >
                {chat.title || 'New chat'}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-auto border-t border-[#e3ebe8] p-4">
        <div className="flex items-center gap-3 rounded-xl px-2 py-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#dcece8] text-sm font-semibold text-[#31574f]">
            U
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-[#263d38]">Personal workspace</p>
            <p className="text-xs text-[#91a09d]">Free plan</p>
          </div>
        </div>
      </div>
    </aside>
  )
}

function UserMessage({ text }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[82%] rounded-[20px] rounded-br-md bg-[#dcefeb] px-4 py-3 text-[15px] leading-7 text-[#29443e] sm:max-w-[72%]">
        {text}
      </div>
    </div>
  )
}

function AssistantMessage({ text }) {
  return (
    <div className="flex items-start gap-3">
      <WaveLogo small />
      <div className="max-w-[82%] rounded-[20px] rounded-tl-md border border-[#e3ebe8] bg-white px-4 py-3 text-[15px] leading-7 text-[#405650] shadow-[0_8px_30px_-24px_rgba(35,73,65,0.25)] sm:max-w-[72%]">
        {text}
      </div>
    </div>
  )
}

function TypingIndicator() {
  return (
    <div className="flex items-start gap-3">
      <WaveLogo small />
      <div className="flex h-11 items-center gap-1.5 rounded-[20px] rounded-tl-md border border-[#e3ebe8] bg-white px-4">
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="typing-dot h-1.5 w-1.5 rounded-full bg-[#65a99b]" />
        ))}
      </div>
    </div>
  )
}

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
          <WaveLogo />
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.24em] text-[#78a69c]">
            Your thinking companion
          </p>
          <h1 className="mt-3 text-[34px] font-semibold leading-tight tracking-[-0.035em] text-[#1d3a34] sm:text-[44px]">
            Where should we begin?
          </h1>
          <p className="mt-3 max-w-[520px] text-[15px] leading-7 text-[#7b918c]">
            Ask a question, shape an idea, or simply start with what is on your mind.
          </p>

          <div className="mt-8 grid w-full gap-3 sm:grid-cols-3">
            {starterPrompts.map((prompt) => (
              <button
                key={prompt.title}
                type="button"
                onClick={() => onPrompt(prompt.text)}
                className="group rounded-2xl border border-[#dfe9e6] bg-white px-4 py-4 text-left shadow-[0_12px_35px_-30px_rgba(38,78,69,0.35)] transition hover:-translate-y-0.5 hover:border-[#bcd3cd] hover:shadow-[0_16px_38px_-26px_rgba(38,78,69,0.38)]"
              >
                <span className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-[#edf6f4] text-base text-[#4d9889]">
                  {prompt.icon}
                </span>
                <span className="block text-sm font-semibold text-[#2d4943]">{prompt.title}</span>
                <span className="mt-1 block text-xs leading-5 text-[#91a19d]">{prompt.text}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-[760px] space-y-6 px-5 py-8 sm:px-7 sm:py-10">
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

function Composer({ message, setMessage, sendMessage, loading }) {
  return (
    <div className="shrink-0 px-4 pb-5 pt-3 sm:px-7 sm:pb-6">
      <div className="mx-auto max-w-[760px]">
        <div className="flex items-end gap-2 rounded-[22px] border border-[#d9e5e2] bg-white p-2 shadow-[0_14px_44px_-26px_rgba(44,91,80,0.45)] focus-within:border-[#a9cbc3] focus-within:shadow-[0_14px_44px_-24px_rgba(44,91,80,0.38)]">
          <button
            type="button"
            title="Attachments coming soon"
            className="mb-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#91a29e] transition hover:bg-[#f1f6f4] hover:text-[#55736b]"
            aria-label="Add attachment"
          >
            <Icon name="plus" className="h-5 w-5" />
          </button>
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
            placeholder="Message Wave..."
            className="max-h-32 min-h-[44px] flex-1 resize-none bg-transparent px-1 py-[11px] text-[15px] leading-6 text-[#29443e] outline-none placeholder:text-[#9aa9a5]"
          />
          <button
            type="button"
            onClick={sendMessage}
            disabled={loading || !message.trim()}
            aria-label="Send message"
            className="mb-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2d7567] text-white shadow-[0_8px_18px_-10px_rgba(45,117,103,0.8)] transition hover:bg-[#246557] disabled:cursor-not-allowed disabled:bg-[#d7e3df] disabled:text-[#96aaa5] disabled:shadow-none"
          >
            <Icon name="send" className="h-5 w-5" />
          </button>
        </div>
        <p className="mt-2 text-center text-[11px] text-[#9aa9a5]">
          Wave can make mistakes. Check important information.
        </p>
      </div>
    </div>
  )
}

function TranslucentBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute left-[18%] top-[4%] h-52 w-52 rounded-full bg-[#aee2d7]/20 blur-[70px]" />
      <div className="absolute bottom-[8%] right-[4%] h-72 w-72 rounded-full bg-[#dbe9bc]/25 blur-[90px]" />

      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="wave-art absolute inset-0 h-full w-full opacity-70"
        fill="none"
      >
        <defs>
          <linearGradient id="wave-a" x1="0" y1="200" x2="1600" y2="700" gradientUnits="userSpaceOnUse">
            <stop stopColor="#87CDBF" stopOpacity="0.18" />
            <stop offset="0.48" stopColor="#C9E8E1" stopOpacity="0.46" />
            <stop offset="1" stopColor="#AFCBA2" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="wave-b" x1="200" y1="0" x2="1400" y2="900" gradientUnits="userSpaceOnUse">
            <stop stopColor="#EDF7F3" stopOpacity="0" />
            <stop offset="0.5" stopColor="#72BCA9" stopOpacity="0.15" />
            <stop offset="1" stopColor="#EDF7F3" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M-120 650C170 470 390 780 680 600C980 410 1180 720 1720 430V930H-120V650Z"
          fill="url(#wave-a)"
        />
        <path
          d="M-80 700C210 520 430 820 730 635C1020 455 1240 740 1680 510"
          stroke="#82BDB1"
          strokeOpacity="0.18"
          strokeWidth="2"
        />
        <path
          d="M-50 410C240 260 430 520 720 360C1010 200 1220 430 1660 260"
          stroke="url(#wave-b)"
          strokeWidth="80"
          strokeLinecap="round"
        />
        <path
          d="M-100 475C200 320 420 590 730 420C1040 250 1240 500 1690 320"
          stroke="#FFFFFF"
          strokeOpacity="0.46"
          strokeWidth="3"
        />
      </svg>
    </div>
  )
}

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
    <div className="app-surface relative flex h-dvh overflow-hidden bg-[#fbfdfc] font-sans text-[#29443e] antialiased">
      <TranslucentBackground />
      <div className="pointer-events-none absolute inset-0 opacity-70" aria-hidden="true">
        <div className="absolute -left-24 top-[-180px] h-[380px] w-[380px] rounded-full bg-[#dff3ed]/60 blur-[100px]" />
        <div className="absolute bottom-[-220px] right-[-120px] h-[420px] w-[420px] rounded-full bg-[#e8efe0]/70 blur-[110px]" />
      </div>

      <Sidebar
        onNewChat={newChat}
        chats={chats}
        activeChatId={activeChatId}
        onSelectChat={(chatId) => {
          if (!loading) openChat(threadId, chatId)
        }}
        threadId={threadId}
        loading={loading}
      />

      <main className="relative z-10 flex min-w-0 flex-1 flex-col">
        <header className="flex h-[76px] shrink-0 items-center justify-between border-b border-[#e4ece9]/90 bg-[#fbfdfc]/85 px-4 backdrop-blur-xl sm:px-7">
          <div className="flex items-center gap-3 md:hidden">
            <WaveLogo small />
            <span className="text-sm font-semibold tracking-[0.16em] text-[#17312c]">WAVE</span>
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-[#2d4943]">Wave Assistant</p>
            <p className="mt-0.5 text-xs text-[#91a19d]">Thread: {threadId}</p>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              title="Search"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-[#7f9690] transition hover:bg-[#eef4f2] hover:text-[#46665e]"
            >
              <Icon name="search" className="h-[18px] w-[18px]" />
            </button>
            <button
              type="button"
              title="Menu"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-[#7f9690] transition hover:bg-[#eef4f2] hover:text-[#46665e]"
            >
              <Icon name="menu" className="h-[18px] w-[18px]" />
            </button>
          </div>
        </header>

        <Conversation
          messages={messages}
          loading={loading}
          onPrompt={sendMessage}
        />

        <Composer
          message={message}
          setMessage={setMessage}
          sendMessage={sendMessage}
          loading={loading}
        />
      </main>
    </div>
  )
}

export default App
