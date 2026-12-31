"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Bot, Send } from "lucide-react"

export default function AiAdvisorSection() {
  const [query, setQuery] = useState("")
  const [response, setResponse] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return

    setIsLoading(true)

    try {
      const res = await fetch("/api/ai-advisor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      })

      if (!res.ok) {
        throw new Error("Failed to get AI response")
      }

      const data = await res.json()
      setResponse(data.response)
    } catch (error) {
      console.error("Error getting AI response:", error)
      setResponse("Sorry, I couldn't process your request at this time. Please try again later.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <div className="inline-flex items-center justify-center p-2 bg-teal-100 rounded-full mb-4">
            <Bot className="h-6 w-6 text-teal-600" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ask our AI Career Advisor</h2>
          <p className="text-lg text-gray-600">
            Get personalized career recommendations, resume tips, and interview prep instantly.
          </p>
        </div>

        <Card className="max-w-3xl mx-auto">
          <CardContent className="pt-6">
            {response && (
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <p className="text-gray-800">{response}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex gap-2">
              <Input
                placeholder="Type your career question or goal..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1"
              />
              <Button type="submit" disabled={isLoading || !query.trim()} className="bg-teal-600 hover:bg-teal-700">
                {isLoading ? (
                  <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
