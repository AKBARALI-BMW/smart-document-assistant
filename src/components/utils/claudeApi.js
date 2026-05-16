const API_KEY = import.meta.env.VITE_GEMINI_API_KEY
const GEMINI_URL = (key) =>
  `AIzaSyDNOfk3Uy2hw3WzA3JAC8WdzxOQTG5882U=${key}`

export async function askClaude(documentText, messages) {
  // if no API key is configured, return a helpful mock reply so the UI can show an example
  if (!API_KEY) {
    return (
      "AI is disabled — no VITE_GEMINI_API_KEY found. " +
      "Example answer: I searched the document and couldn't find a direct match for that question. " +
      "If you'd like real AI responses, set VITE_GEMINI_API_KEY in your .env and restart the dev server."
    )
  }

  // build chat history for gemini format
  const chatHistory = messages
    .filter((msg) => !msg.content.startsWith("✅"))
    .map((msg) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }))

  // add system instruction as first user message
  const systemMessage = {
    role: "user",
    parts: [
      {
        text: `You are a helpful document assistant. Answer questions only based on this document content:\n\n${documentText.slice(
          0,
          20000
        )}\n\nRules:\n- Only answer from the document\n- If answer not found say "I could not find that in the document"\n- Be clear and helpful`,
      },
    ],
  }

  // add model acknowledgement
  const systemAck = {
    role: "model",
    parts: [{ text: "Understood! I will only answer based on the document provided." }],
  }

  try {
    const response = await fetch(GEMINI_URL(API_KEY), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [systemMessage, systemAck, ...chatHistory],
        generationConfig: {
          maxOutputTokens: 1024,
          temperature: 0.3,
        },
      }),
    })

    if (!response.ok) {
      const text = await response.text()
      console.error("Gemini API error", response.status, text)
      return "❌ Something went wrong calling the AI. Check console for details."
    }

    const data = await response.json()

    // defensively extract text
    const candidate = data?.candidates?.[0]
    const contentText = candidate?.content?.parts?.[0]?.text

    if (!contentText) {
      console.error("Unexpected Gemini response", data)
      return "❌ AI returned an unexpected response. Check console for details."
    }

    return contentText
  } catch (err) {
    console.error(err)
    return "❌ Something went wrong. Please try again."
  }
}