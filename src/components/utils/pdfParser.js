import * as pdfjsLib from "pdfjs-dist"

// tell PDF.js where its worker file is
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString()

export async function parsePDF(file) {
  // step 1 - convert file to array of bytes
  const arrayBuffer = await file.arrayBuffer()

  // step 2 - load the PDF document
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise

  let fullText = ""

  // step 3 - loop through every page
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i)

    // step 4 - extract text from page
    const content = await page.getTextContent()

    // step 5 - join all text pieces into one string
    const pageText = content.items.map((item) => item.str).join(" ")

    fullText += pageText + "\n"
  }

  return fullText  // returns all text from PDF
}
