"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Lightbulb } from "lucide-react"

export default function DailyThought() {
  const [quote, setQuote] = useState("Learning never stops.")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadQuote = async () => {
      try {
        // Check if we have a cached quote for today
        const today = new Date().toDateString()
        const cachedData = localStorage.getItem("dailyQuote")

        if (cachedData) {
          const { quote: cachedQuote, date } = JSON.parse(cachedData)
          if (date === today) {
            setQuote(cachedQuote)
            setIsLoading(false)
            return
          }
        }

        // Generate new quote using Gemini API
        const response = await fetch("/api/daily-quote", {
          method: "POST",
        })

        if (response.ok) {
          const data = await response.json()
          setQuote(data.quote)

          // Cache the quote for today
          localStorage.setItem(
            "dailyQuote",
            JSON.stringify({
              quote: data.quote,
              date: today,
            }),
          )
        }
      } catch (error) {
        console.error("Failed to load daily quote:", error)
        // Fallback quotes
        const fallbackQuotes = [
          "Education is the most powerful weapon which you can use to change the world.",
          "The beautiful thing about learning is that no one can take it away from you.",
          "Knowledge is power, but enthusiasm pulls the switch.",
          "Learning never stops.",
          "Excellence is not a skill, it's an attitude.",
        ]
        setQuote(fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)])
      } finally {
        setIsLoading(false)
      }
    }

    loadQuote()
  }, [])

  return (
    <section className="py-16 px-4 bg-gradient-to-r from-amber-50 to-orange-50">
      <div className="max-w-4xl mx-auto">
        <Card className="p-8 text-center shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <div className="flex items-center justify-center mb-6">
            <div className="p-3 bg-primary/10 rounded-full">
              <Lightbulb className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-gray-800 mb-6">Today's Thought</h2>
          <div className="relative">
            {isLoading ? (
              <div className="animate-pulse">
                <div className="h-6 bg-gray-200 rounded mx-auto max-w-md mb-2"></div>
                <div className="h-6 bg-gray-200 rounded mx-auto max-w-sm"></div>
              </div>
            ) : (
              <blockquote className="text-lg md:text-xl italic text-gray-600 leading-relaxed text-balance">
                "{quote}"
              </blockquote>
            )}
            <div className="mt-4 w-24 h-1 bg-gradient-to-r from-primary to-amber-400 mx-auto rounded-full"></div>
          </div>
        </Card>
      </div>
    </section>
  )
}
