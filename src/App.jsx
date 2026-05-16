import { useState } from "react"
import UploadArea from "./components/UploadArea"
import ChatWindow from "./components/ChatWindow"
import ChatInput from "./components/ChatInput"
import { parsePDF } from "./components/utils/pdfParser"
import { parseDOCX } from "./components/utils/docxParser"
import { askClaude } from "./components/utils/claudeApi"



function App() {
  const [extractedText, setExtractedText] = useState("")
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [docReady, setDocReady] = useState(false)
  const [fileName, setFileName] = useState("")
  const [error, setError] = useState("")

  // handle file upload and parse
  const handleFileUpload = async (uploadedFile) => {
    setExtractedText("")
    setMessages([])
    setError("")
    setDocReady(false)
    setFileName(uploadedFile.name)
    setLoading(true)

    try {
      let text = ""

      if (uploadedFile.name.endsWith(".pdf")) {
        text = await parsePDF(uploadedFile)
      } else if (uploadedFile.name.endsWith(".docx")) {
        text = await parseDOCX(uploadedFile)
      } else {
        setError("Only PDF and DOCX files are supported.")
        setLoading(false)
        return
      }

      setExtractedText(text)
      setDocReady(true)

      // welcome message after doc is loaded
      setMessages([
        {
          role: "ai",
          content: `✅ Document loaded: "${uploadedFile.name}". Ask me anything about it!`,
        },
      ])

    } catch (err) {
      setError("Failed to read file. Please try again.")
      console.error(err)
    }

    setLoading(false)
  }

  // handle user sending a message
  const handleSend = async (userMessage) => {
    // add user message to chat
    const newMessages = [
      ...messages,
      { role: "user", content: userMessage },
    ]
    setMessages(newMessages)
    setLoading(true)

    try {
      // send to Claude API and get real answer
      const aiReply = await askClaude(extractedText, newMessages)

      setMessages((prev) => [
        ...prev,
        { role: "ai", content: aiReply },
      ])

    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", content: "❌ Something went wrong. Please try again." },
      ])
      console.error(err)
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow p-8 w-full max-w-2xl">

        {/* header */}
        <h1 className="text-2xl font-bold text-center mb-6 text-blue-600">
          Smart Doc Assistant
        </h1>

        {/* upload area */}
        <UploadArea onFileUpload={handleFileUpload} />

        {/* loading while parsing doc */}
        {loading && !docReady && (
          <p className="text-center text-blue-500 mt-4 animate-pulse text-sm">
            Reading document...
          </p>
        )}

        {/* error */}
        {error && (
          <p className="text-center text-red-500 mt-4 text-sm">
            ❌ {error}
          </p>
        )}

        {/* chat section shows after doc is ready */}
        {docReady && (
          <div className="mt-6">
            <p className="text-xs text-gray-400 mb-2 text-center">
              📄 {fileName} — {extractedText.length} characters extracted
            </p>
            <ChatWindow messages={messages} loading={loading} />
            <ChatInput onSend={handleSend} disabled={loading} />
          
          </div>
        )}

      </div>
    </div>
  )
}

export default App