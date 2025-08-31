'use client'

import { useState, useRef, useEffect } from 'react'

interface Message {
  id: string
  sender: 'user' | 'bot'
  text: string
  timestamp: Date
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Auto-scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const generateId = () => Math.random().toString(36).substr(2, 9)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: generateId(),
      sender: 'user',
      text: input.trim(),
      timestamp: new Date()
    }

    // Add user message immediately
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

          try {
        const response = await fetch("https://newbeeta.app.n8n.cloud/webhook/e5616171-e3b5-4c39-81d4-67409f9fa60a/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ 
            chatInput: userMessage.text, 
            sessionId: "user-123" 
          })
        })

        if (!response.ok) {
          throw new Error(`Request failed with status: ${response.status}`)
        }

        const data = await response.json()
      
      // Extract the actual message content from the output field
      let botResponseText = ''
      if (typeof data === 'string') {
        botResponseText = data
      } else if (data && typeof data === 'object') {
        // Extract the actual message content from the output field
        botResponseText = data.output || data.text || data.message || data.response || data.content || data.answer || 'I received your message but have no response to show.'
      } else {
        botResponseText = 'I received your message but have no response to show.'
      }
      
      const botMessage: Message = {
        id: generateId(),
        sender: 'bot',
        text: botResponseText,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, botMessage])
    } catch (err) {
      const errorMessage: Message = {
        id: generateId(),
        sender: 'bot',
        text: `Error: ${err instanceof Error ? err.message : 'Failed to get response from AI agent'}`,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  const formatBotMessage = (text: string) => {
    // Convert markdown-style formatting to proper HTML-like structure
    let formattedText = text
    
    // Handle bullet points and lists
    formattedText = formattedText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    formattedText = formattedText.replace(/\*(.*?)\*/g, '<em>$1</em>')
    
    // Handle line breaks for better readability
    formattedText = formattedText.replace(/\n\n/g, '\n\n')
    formattedText = formattedText.replace(/\n/g, '\n')
    
    return formattedText
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full blur-3xl floating"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-indigo-200/30 to-blue-200/30 rounded-full blur-3xl floating" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-purple-100/20 to-blue-100/20 rounded-full blur-3xl floating" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Header */}
      <header className="relative z-10 bg-white/10 backdrop-blur-md border-b border-white/20 shadow-lg">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-lg mb-4">
              <span className="text-2xl">🤖</span>
            </div>
            <h1 className="text-4xl font-bold gradient-text mb-2">
              News & Weather AI Agent
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Your intelligent assistant for real-time news updates and weather forecasts, powered by N8N automation
            </p>
          </div>
        </div>
      </header>

      {/* Main Chat Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-8">
        <div className="glass-card rounded-3xl shadow-2xl h-[700px] flex flex-col overflow-hidden">
          
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 text-white">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="font-medium">News & Weather AI Online</span>
            </div>
          </div>
          
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-white/50 to-gray-50/50">
            {messages.length === 0 && (
              <div className="text-center text-gray-500 mt-16">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🌤️</span>
                </div>
                <p className="text-xl font-medium mb-2">Get News & Weather Updates!</p>
                <p className="text-sm">Ask for the latest news, weather forecasts, or any information you need</p>
              </div>
              )}
            
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`chat-bubble ${message.sender === 'user' ? 'user-bubble' : 'bot-bubble'}`}>
                  <div className="text-sm whitespace-pre-wrap leading-relaxed space-y-2">
                    {message.sender === 'bot' ? (
                      <div dangerouslySetInnerHTML={{ 
                        __html: formatBotMessage(message.text).replace(/\n/g, '<br>') 
                      }} />
                    ) : (
                      message.text
                    )}
                  </div>
                  <p className={`text-xs mt-3 ${message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                    {formatTime(message.timestamp)}
                  </p>
                </div>
              </div>
            ))}
            
            {/* Typing Indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="typing-indicator bg-white/80 rounded-3xl shadow-lg">
                  <div className="typing-dot" style={{ animationDelay: '0ms' }}></div>
                  <div className="typing-dot" style={{ animationDelay: '150ms' }}></div>
                  <div className="typing-dot" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="bg-white/80 backdrop-blur-sm border-t border-white/40 p-6">
            <form onSubmit={handleSubmit} className="flex space-x-4">
              <div className="flex-1 relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your message here..."
                  className="w-full px-6 py-4 glass-input rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-400/60 focus:ring-offset-2 text-gray-800 placeholder-gray-500 transition-all duration-200"
                  disabled={isLoading}
                />
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                  <span className="text-gray-400">💬</span>
                </div>
              </div>
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-2xl hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Sending...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <span>Send</span>
                    <span>🚀</span>
                  </div>
                )}
              </button>
            </form>
            

            

          </div>
        </div>
      </div>
    </div>
  )
}
