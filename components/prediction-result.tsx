"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle, XCircle } from "lucide-react"

interface PredictionResultProps {
  result: {
    prediction?: number
    error?: string
  } | null
  isLoading: boolean
}

export function PredictionResult({ result, isLoading }: PredictionResultProps) {
  if (isLoading) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-lg">Prediction Result</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <span className="ml-3 text-muted-foreground">Processing...</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!result) return null

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-lg">Prediction Result</CardTitle>
      </CardHeader>
      <CardContent>
        {result.error ? (
          <Alert variant="destructive">
            <XCircle className="h-4 w-4" />
            <AlertDescription>{result.error}</AlertDescription>
          </Alert>
        ) : (
          <Alert className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
            <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
            <AlertDescription className="text-green-800 dark:text-green-200">
              <span className="font-semibold">Predicted Number: </span>
              <span className="text-2xl font-bold">{result.prediction}</span>
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  )
}
