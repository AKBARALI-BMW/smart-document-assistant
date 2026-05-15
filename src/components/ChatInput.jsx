import { useState } from "react"
import { FiSend } from "react-icons/fi"

function ChatInput({ onSend, disabled }) {
  const [input, setInput] = useState("")

  const handleSend = () => {
    if (!input.trim()) return   // ignore empty messages
    onSend(input)               // send message to App.jsx
    setInput("")                // clear input box
  }

  // send on Enter key
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex gap-2 mt-3">
      <textarea
        rows={2}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        placeholder={disabled ? "Upload a document first..." : "Ask a question about your document..."}
        className="flex-1 resize-none border rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:bg-gray-100 disabled:cursor-not-allowed"
      />
      <button
        onClick={handleSend}
        disabled={disabled || !input.trim()}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition-all"
      >
        <FiSend size={18} />
      </button>
    </div>
  )
}

export default ChatInput