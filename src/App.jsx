import { useState } from "react"
import UploadArea from "./components/UploadArea"

function App() {
  const [file, setFile] = useState(null)

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6 text-blue-600">
          Smart Doc Assistant
        </h1>

        <UploadArea onFileUpload={(f) => setFile(f)} />

        {/* test: show file name */}
        {file && (
          <p className="mt-4 text-center text-gray-600 text-sm">
            File ready: {file.name}
          </p>
        )}
      </div>
    </div>
  )
}

export default App