import { type NextRequest, NextResponse } from "next/server"

const TRANSLATION_API_KEY = "a802f6cdc7msh8a6efea540ef812p17dd0fjsn961f2ba6b67a"
const RAPIDAPI_HOST = "microsoft-translator-text.p.rapidapi.com"

export async function POST(request: NextRequest) {
  try {
    const { text, from, to } = await request.json()

    if (!text || !from || !to) {
      return NextResponse.json({ error: "Missing required parameters: text, from, to" }, { status: 400 })
    }

    const response = await fetch(`https://${RAPIDAPI_HOST}/translate?api-version=3.0&from=${from}&to=${to}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-RapidAPI-Key": TRANSLATION_API_KEY,
        "X-RapidAPI-Host": RAPIDAPI_HOST,
      },
      body: JSON.stringify([{ text }]),
    })

    if (!response.ok) {
      throw new Error(`Translation API error: ${response.status}`)
    }

    const result = await response.json()
    const translatedText = result[0]?.translations[0]?.text || text

    return NextResponse.json({
      translatedText,
      originalText: text,
      sourceLanguage: from,
      targetLanguage: to,
    })
  } catch (error) {
    console.error("Translation error:", error)
    return NextResponse.json({ error: "Translation failed" }, { status: 500 })
  }
}
