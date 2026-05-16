function ChatWindow({ messages, loading }) {
  return (
    <div className="flex flex-col gap-3 max-h-96 overflow-y-auto p-4 bg-gray-50 rounded-xl border">

      {/* no messages yet */}
      {messages.length === 0 && (
        <p className="text-center text-gray-400 text-sm mt-10">
          Upload a document and ask a question 💬
        </p>
      )}

      {/* loop through all messages */}
      {messages.map((msg, index) => (
        <div
          key={index}
          className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
        >
          <div
            className={`px-4 py-2 rounded-2xl text-sm max-w-[80%] whitespace-pre-wrap
              ${msg.role === "user"
                ? "bg-blue-500 text-white rounded-br-none"
                : "bg-white border text-gray-700 rounded-bl-none shadow-sm"
              }`}
          >
            {/* show role label */}
            <p className={`text-xs font-semibold mb-1
              ${msg.role === "user" ? "text-blue-100" : "text-gray-400"}`}>
              {msg.role === "user" ? "You" : "AI"}
            </p>
            {msg.content}

            {/* AI typing indicator */}
            {loading && (
            <div className="flex justify-start">
                <div className="bg-white border text-gray-400 px-4 py-2 rounded-2xl rounded-bl-none shadow-sm text-sm">
                <p className="text-xs font-semibold text-gray-400 mb-1">AI</p>
                <span className="animate-pulse">Thinking...</span>
                </div>
            </div>
)}
          </div>

        </div>
        ))}

    </div>
  )
}

export default ChatWindow