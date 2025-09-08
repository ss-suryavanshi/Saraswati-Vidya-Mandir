import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    // Check if GEMINI_API_KEY is available
    const apiKey = process.env.GEMINI_API_KEY

    if (!apiKey) {
      // Return a fallback quote if no API key is configured
      const fallbackQuotes = [
        "Education is the most powerful weapon which you can use to change the world.",
        "The beautiful thing about learning is that no one can take it away from you.",
        "Knowledge is power, but enthusiasm pulls the switch.",
        "Learning never stops.",
        "Excellence is not a skill, it's an attitude.",
        "The future belongs to those who believe in the beauty of their dreams.",
        "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        "The only way to do great work is to love what you do.",
      ]

      const randomQuote = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)]

      return NextResponse.json({
        quote: randomQuote,
        source: "fallback",
      })
    }

    // Make request to Gemini API
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: "Generate a short inspirational daily thought suitable for school students. Keep it under 25 words. Make it motivational and educational. Return only the quote without quotation marks.",
                },
              ],
            },
          ],
        }),
      },
    )

    if (!response.ok) {
      throw new Error("Failed to fetch from Gemini API")
    }

    const data = await response.json()
    const quote = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim()

    if (!quote) {
      throw new Error("No quote received from API")
    }

    return NextResponse.json({
      quote,
      source: "gemini",
    })
  } catch (error) {
    console.error("Error generating daily quote:", error)

    // Return fallback quote on error
    const fallbackQuotes = [
      "Education is the most powerful weapon which you can use to change the world.",
      "The beautiful thing about learning is that no one can take it away from you.",
      "Knowledge is power, but enthusiasm pulls the switch.",
      "Learning never stops.",
    ]

    const randomQuote = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)]

    return NextResponse.json({
      quote: randomQuote,
      source: "fallback",
    })
  }
}
