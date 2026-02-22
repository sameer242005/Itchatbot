import { useState, useRef, useEffect } from 'react'
import { Send } from 'lucide-react'

const initialMessages = [
  {
    role: 'assistant',
    text: 'Hi! I\'m your IT support assistant. Describe your issue and I\'ll raise a ticket for you.',
  },
]

function ChatBot() {
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const sendMessage = async () => {
    if (!input.trim()) return

    const userMsg = { role: 'user', text: input }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setTyping(true)

    // Temporary mock response — will connect to backend later
    setTimeout(() => {
      setTyping(false)
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'Got it! I\'ve logged your issue. A ticket has been created and assigned to the IT team. You\'ll receive an update shortly.',
        },
      ])
    }, 1500)
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="flex flex-col h-full">

      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="w-2 h-2 rounded-full bg-green-400"></div>
          <span className="text-slate-700 text-sm font-semibold">AI Support Assistant</span>
        </div>
        <p className="text-slate-400 text-xs mt-0.5 ml-4.5">Always online</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed
                ${msg.role === 'user'
                  ? 'bg-blue-600 text-white rounded-tr-sm'
                  : 'bg-slate-100 text-slate-700 rounded-tl-sm'
                }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {typing && (
          <div className="flex justify-start">
            <div className="bg-slate-100 px-4 py-3 rounded-2xl rounded-tl-sm flex gap-1 items-center">
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0ms]"></span>
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:150ms]"></span>
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:300ms]"></span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-4 border-t border-slate-100">
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Describe your IT issue..."
            className="flex-1 bg-transparent text-sm text-slate-700 placeholder-slate-400 outline-none"
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim()}
            className="text-blue-500 hover:text-blue-600 disabled:text-slate-300 transition"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <p className="text-center text-slate-300 text-xs mt-2">Press Enter to send</p>
      </div>

    </div>
  )
}

export default ChatBot