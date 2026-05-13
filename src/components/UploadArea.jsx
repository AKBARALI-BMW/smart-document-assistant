import { useState } from "react"
import { FiUploadCloud } from "react-icons/fi"

function UploadArea({ onFileUpload }) {
  const [dragOver, setDragOver] = useState(false)
  const [fileName, setFileName] = useState("")

  // runs when user picks a file
  const handleFile = (file) => {
    if (!file) return
    setFileName(file.name)
    onFileUpload(file)  // send file up to App.jsx
  }

  // click upload
  const handleChange = (e) => {
    handleFile(e.target.files[0])
  }

  // drag and drop
  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    handleFile(e.dataTransfer.files[0])
  }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all
        ${dragOver ? "border-blue-500 bg-blue-50" : "border-gray-300 bg-gray-50"}`}
    >
      {/* upload icon */}
      <FiUploadCloud className="mx-auto text-5xl text-blue-400 mb-3" />

      {/* text */}
      <p className="text-gray-500 text-sm mb-3">
        Drag & drop your file here or
      </p>

      {/* click to browse button */}
      <label className="cursor-pointer bg-blue-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-600">
        Browse File
        <input
          type="file"
          accept=".pdf,.docx"
          className="hidden"
          onChange={handleChange}
        />
      </label>

      {/* show file name after upload */}
      {fileName && (
        <p className="mt-4 text-green-600 font-medium text-sm">
          ✅ {fileName}
        </p>
      )}
    </div>
  )
}

export default UploadArea