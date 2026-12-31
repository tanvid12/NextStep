"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

// Debug page to help diagnose issues
// IMPORTANT: Remove this in production!
export default function DebugPage() {
  const [debugData, setDebugData] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchDebugData = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/debug")
      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`)
      }

      const data = await response.json()
      setDebugData(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error occurred")
      console.error("Debug fetch error:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDebugData()
  }, [])

  return (
    <div className="container mx-auto px-6 py-12">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Debug Information</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p>Loading debug data...</p>
          ) : error ? (
            <div className="text-red-500">
              <p>Error: {error}</p>
              <Button onClick={fetchDebugData} className="mt-4">
                Retry
              </Button>
            </div>
          ) : (
            <div>
              <h3 className="text-lg font-semibold mb-2">Session Information</h3>
              <pre className="bg-gray-100 p-4 rounded mb-6 overflow-auto">
                {JSON.stringify(debugData?.session, null, 2)}
              </pre>

              <h3 className="text-lg font-semibold mb-2">Registered Users</h3>
              <pre className="bg-gray-100 p-4 rounded mb-6 overflow-auto">
                {JSON.stringify(debugData?.users, null, 2)}
              </pre>

              <p className="text-sm text-gray-500">Last updated: {debugData?.timestamp}</p>

              <Button onClick={fetchDebugData} className="mt-4">
                Refresh Data
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
