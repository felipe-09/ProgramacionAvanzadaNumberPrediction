"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { useEffect, useState } from "react"


interface HistoryItem{
  id: string
  imageUrl: string
  invert : string 
  prediction: number 
  date: string
}

export default function HistoryPage() {
  // TODO: Load data from localStorage
    const [historyData, setHistoryData] = useState<HistoryItem[]>([])

    useEffect(() => {
    const stored = localStorage.getItem("history")
    if (stored) {
      try {
        setHistoryData(JSON.parse(stored))
      } catch (err) {
        console.error("Failed to parse history:", err)
      }
    }
  }, [])

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date)
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Prediction History</h1>
          <p className="text-muted-foreground">View all your previous image predictions</p>
        </div>

        {historyData.length === 0 ? (
          <Card className="w-full">
            <CardContent className="py-16 text-center">
              <p className="text-muted-foreground text-lg">
                No predictions yet. Upload an image on the home page to get started!
              </p>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Desktop Table View */}
            <div className="hidden md:block">
              <Card>
                <CardHeader>
                  <CardTitle>All Predictions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-3 px-4 font-medium text-muted-foreground">Image</th>
                          <th className="text-left py-3 px-4 font-medium text-muted-foreground">Background</th>
                          <th className="text-left py-3 px-4 font-medium text-muted-foreground">Prediction</th>
                          <th className="text-left py-3 px-4 font-medium text-muted-foreground">Date & Time</th>
                        </tr>
                      </thead>
                      <tbody>
                        {historyData.map((item) => (
                          <tr key={item.id} className="border-b border-border/50">
                            <td className="py-4 px-4">
                              <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-muted">
                                <Image
                                  src={item.imageUrl || "/placeholder.svg"}
                                  alt={`Prediction ${item.prediction}`}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <Badge variant={item.invert ? "default" : "secondary"}>
                                {item.invert === "true"? "Black" : "White"}
                              </Badge>
                            </td>
                            <td className="py-4 px-4">
                              <span className="text-2xl font-bold text-primary">{item.prediction}</span>
                            </td>
                            <td className="py-4 px-4 text-muted-foreground">{item.date}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Mobile Grid View */}
            <div className="md:hidden grid gap-4">
              {historyData.map((item) => (
                <Card key={item.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-4">
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                        <Image
                          src={item.imageUrl || "/placeholder.svg"}
                          alt={`Prediction ${item.prediction}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-2xl font-bold text-primary">{item.prediction}</span>
                          <Badge variant={item.invert ? "default" : "secondary"}>
                            Background: {item.invert === "true"? "Black" : "White"}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{item.date}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
