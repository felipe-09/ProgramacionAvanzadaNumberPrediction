"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"

interface ImagePreviewProps {
  file: File | null
}

export function ImagePreview({ file }: ImagePreviewProps) {
  if (!file) return null

  const imageUrl = URL.createObjectURL(file)

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-lg">Image Preview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative aspect-square max-w-md mx-auto rounded-lg overflow-hidden bg-muted">
          <Image
            src={imageUrl || "/placeholder.svg"}
            alt="Preview"
            fill
            className="object-contain"
            onLoad={() => URL.revokeObjectURL(imageUrl)}
          />
        </div>
      </CardContent>
    </Card>
  )
}
