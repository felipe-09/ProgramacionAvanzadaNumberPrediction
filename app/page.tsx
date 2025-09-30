"use client"

import type React from "react"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { FileUpload } from "@/components/file-upload"
import { ImagePreview } from "@/components/image-preview"
import { PredictionResult } from "@/components/prediction-result"

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export default function HomePage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [invertValue, setInvertValue] = useState<string>("false")
  const [predictionResult, setPredictionResult] = useState<{
    prediction?: number
    error?: string
  } | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedFile) {
      setPredictionResult({ error: "Please select an image file" })
      return;
    }

    setIsLoading(true)
    setPredictionResult(null)

    try{
      const formData = new FormData();
      formData.append("image", selectedFile);
      formData.append("invert", invertValue);

      const res = await fetch("/api/predict",{
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if(res.ok && data.ok){
        setPredictionResult({
          prediction: data.prediction,
        });

        const base64Image = await fileToBase64(selectedFile);
        const history = JSON.parse(localStorage.getItem("history") || "[]");
        history.push({
          id: Date.now().toString(),
          imageUrl: base64Image,
          invert: invertValue,
          prediction: data.prediction,
          accuracy: data.accuracy,
          date: new Date().toISOString(),
        });
        localStorage.setItem("history", JSON.stringify(history));

      }else{
        setPredictionResult({
          error: data.error || "Prediction Failed"
        });
      }
      
    }catch(err){
      console.log("Fronted error", err);
      setPredictionResult({error: "Request failed"});
    }finally{
      setIsLoading(false);
    }

  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Image Number Predictor</h1>
          <p className="text-muted-foreground">Upload an image containing a handwritten digit to get a prediction</p>
        </div>

        <Card className="w-full">
          <CardHeader>
            <CardTitle>Upload & Configure</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <Label className="text-base font-medium">Select Image</Label>
                <FileUpload onFileSelect={setSelectedFile} selectedFile={selectedFile} />
              </div>

              <div className="space-y-4">
                <Label className="text-base font-medium">Background Color</Label>
                <RadioGroup value={invertValue} onValueChange={setInvertValue} className="flex space-x-6">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="false" id="false" />
                    <Label htmlFor="false" className="cursor-pointer">
                      White
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="true" id="true" />
                    <Label htmlFor="true" className="cursor-pointer">
                      Black
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <Button type="submit" className="w-full" disabled={!selectedFile || isLoading}>
                {isLoading ? "Processing..." : "Submit"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="grid gap-8 md:grid-cols-2">
          <ImagePreview file={selectedFile} />
          <PredictionResult result={predictionResult} isLoading={isLoading} />
        </div>
      </div>
    </div>
  )
}
