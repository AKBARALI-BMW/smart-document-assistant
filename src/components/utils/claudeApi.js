const API_KEY = import.meta.env.VITE_GROQ_API_KEY
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions"

export async function askClaude(documentText, messages) {

  if (!API_KEY) {
    return "❌ No API key found. Add VITE_GROQ_API_KEY in .env file and restart server."
  }

  // build chat history
  const chatHistory = messages
    .filter((msg) => !msg.content.startsWith("✅"))
    .map((msg) => ({
      role: msg.role === "user" ? "user" : "assistant",
      content: msg.content,
    }))

  try {
    const response = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        // Updated because llama3-8b-8192 has been decommissioned.
        model: "llama-3.1-8b-instant",
        max_tokens: 1024,
        messages: [
          {
            role: "system",
            content: `You are a helpful document assistant. 
Answer questions only based on this document content:

${documentText.slice(0, 20000)}

Rules:
- Only answer from the document
- If answer not found say "I could not find that in the document"
- Be clear and helpful`,
          },
          ...chatHistory,
        ],
      }),
    })

    if (!response.ok) {
      const text = await response.text()
      console.error("Groq API error", response.status, text)
      return "❌ Something went wrong. Check console for details."
    }

    const data = await response.json()
    return data.choices[0].message.content

  } catch (err) {
    console.error(err)
    return "❌ Something went wrong. Please try again."
  }
}