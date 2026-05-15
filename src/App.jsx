import { useState } from "react"
import UploadArea from "./components/UploadArea"
import { parsePDF } from "./components/utils/pdfParser"
import { parseDOCX } from "./components/utils/docxParser"


function App() {
  const [file, setFile] = useState(null)
  const [extractedText, setExtractedText] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleFileUpload = async (uploadedFile) => {
    setFile(uploadedFile)
    setExtractedText("")
    setError("")
    setLoading(true)

    try {
      let text = ""

      // check file type and use correct parser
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

    } catch (err) {
      setError("Failed to read file. Please try again.")
      console.error(err)
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow p-8 w-full max-w-2xl">
        <h1 className="text-2xl font-bold text-center mb-6 text-blue-600">
          Smart Doc Assistant
        </h1>

        <UploadArea onFileUpload={handleFileUpload} />

        {/* loading state */}
        {loading && (
          <p className="text-center text-blue-500 mt-4 animate-pulse">
            Reading document...
          </p>
        )}

        {/* error message */}
        {error && (
          <p className="text-center text-red-500 mt-4 text-sm">
            ❌ {error}
          </p>
        )}

      {/*  new - shows full text with scroll */}
{extractedText && (
  <div className="mt-6 p-4 bg-gray-50 rounded-xl border text-sm text-gray-700 max-h-72 overflow-y-auto">
    <p className="font-semibold mb-2 text-gray-500">
     Extracted Text — {file?.name}
    </p>
    <p className="text-xs text-gray-400 mb-2">
      Total characters: {extractedText.length}
    </p>
    <p className="whitespace-pre-wrap">
      {extractedText}
    </p>
  </div>
)}


      </div>
    </div>
  )
}

export default App