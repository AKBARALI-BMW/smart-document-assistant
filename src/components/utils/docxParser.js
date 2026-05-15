//  correct - this is browser version
import mammoth from "mammoth/mammoth.browser.js"

export async function parseDOCX(file) {
  // step 1 - convert file to array of bytes
  const arrayBuffer = await file.arrayBuffer()

  // step 2 - mammoth reads the docx and converts to plain text
  const result = await mammoth.extractRawText({ arrayBuffer })

  // step 3 - return the extracted text
  return result.value
}
