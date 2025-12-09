"use client"

import { useState } from "react"
import { MessageCircle, Mic, Send, RotateCcw } from "lucide-react"
import { AgriOSButton } from "@/components/agrios/agrios-button"

export default function AIAgentPage() {
  const [mode, setMode] = useState<"camera" | "chat">("chat")
  const [isListening, setIsListening] = useState(false)
  const [messages, setMessages] = useState<Array<{ role: "user" | "ai"; content: string }>>([
    {
      role: "ai",
      content: "नमस्ते! मैं आपके खेत की मदद के लिए यहाँ हूँ। कृपया अपना सवाल पूछें।",
    },
  ])
  const [inputValue, setInputValue] = useState("")

  const suggestedQuestions = [
    "Will it rain this week?",
    "Which crop should I plant?",
    "Why are my leaves yellow?",
    "Is there a scheme for me?",
  ]

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    const newMessages = [...messages, { role: "user" as const, content: inputValue }]
    setMessages(newMessages)
    setInputValue("")

    // Simulate AI response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          content: "यह एक महत्वपूर्ण सवाल है। आपके क्षेत्र में मौसम के आधार पर...",
        },
      ])
    }, 800)
  }

  return (
    <div className="pb-24 bg-background">
      {/* Header */}
      <div className="bg-gradient-to-b from-primary-brand-green to-primary-brand-green/90 text-white p-6">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-2 mb-2">
            <MessageCircle className="w-6 h-6" />
            <h1 className="text-2xl font-semibold">Kisan Mitra AI</h1>
          </div>
          <p className="text-sm opacity-90">Talk in your language</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-4">
        {/* Mode Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setMode("chat")}
            className={`flex-1 py-3 rounded-lg font-medium transition-all ${
              mode === "chat"
                ? "bg-primary-brand-green text-white"
                : "bg-secondary text-foreground hover:bg-secondary/80"
            }`}
          >
            Chat
          </button>
          <button
            onClick={() => setMode("camera")}
            className={`flex-1 py-3 rounded-lg font-medium transition-all ${
              mode === "camera"
                ? "bg-primary-brand-green text-white"
                : "bg-secondary text-foreground hover:bg-secondary/80"
            }`}
          >
            Live Camera
          </button>
        </div>

        {/* Camera Mode */}
        {mode === "camera" && (
          <div className="space-y-4">
            <div className="bg-neutral-light-gray rounded-lg aspect-square flex items-center justify-center border-2 border-dashed border-border">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-brand-green/20 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <MessageCircle className="w-8 h-8 text-primary-brand-green" />
                </div>
                <p className="text-sm font-medium text-foreground mb-1">Circle the problem area</p>
                <p className="text-xs text-muted-foreground">Camera feed would appear here</p>
              </div>
            </div>

            {/* Drawing Tools */}
            <div className="flex gap-2">
              <AgriOSButton variant="secondary" size="md" className="flex-1">
                Pen (3px)
              </AgriOSButton>
              <AgriOSButton variant="secondary" size="md" className="flex-1">
                Eraser
              </AgriOSButton>
              <AgriOSButton variant="secondary" size="md" className="flex-1">
                <RotateCcw className="w-4 h-4" />
              </AgriOSButton>
            </div>

            <AgriOSButton size="lg" className="w-full">
              <Send className="w-4 h-4" />
              Send to AI
            </AgriOSButton>
          </div>
        )}

        {/* Chat Mode */}
        {mode === "chat" && (
          <div className="space-y-4">
            {/* Messages */}
            <div className="h-96 bg-card rounded-lg border border-border p-4 overflow-y-auto space-y-3">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-xs px-4 py-3 rounded-lg ${
                      msg.role === "user"
                        ? "bg-primary-brand-green text-white rounded-br-none"
                        : "bg-neutral-light-gray text-foreground rounded-bl-none"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{msg.content}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Suggested Questions */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-2">Suggested questions:</p>
              <div className="grid grid-cols-2 gap-2">
                {suggestedQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setInputValue(q)
                    }}
                    className="text-left px-3 py-2 bg-neutral-light-gray hover:bg-neutral-light-gray/80 rounded-lg text-xs font-medium text-foreground transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Area */}
            <div className="space-y-3">
              <div className="flex gap-2">
                <button
                  onClick={() => setIsListening(!isListening)}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                    isListening
                      ? "bg-warning-red text-white animate-pulse"
                      : "bg-primary-brand-green text-white hover:bg-primary-brand-green/90"
                  }`}
                >
                  <Mic className="w-5 h-5" />
                </button>
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Type your question..."
                  className="flex-1 px-4 py-2 border-2 border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary-brand-green"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim()}
                  className="w-12 h-12 bg-primary-brand-green text-white rounded-lg flex items-center justify-center hover:bg-primary-brand-green/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <p className="text-xs text-muted-foreground text-center">
                {isListening ? "Listening..." : "Tap mic to speak"}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
