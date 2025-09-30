import { NextResponse } from "next/server";
import { imageSize } from "image-size";


export async function POST(req: Request) {
  try {

    const form = await req.formData();
    const file = form.get("image") as File | null;
    const invert = form.get("invert") as string | null;

    if (!file) {
      return NextResponse.json(
        { ok: false, error: "No image provided" },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const { width, height } = imageSize(buffer);

    if (width !== 28 || height !== 28) {
      return NextResponse.json(
        { ok: false, error: "Image must be exactly 28x28 pixels" },
        { status: 400 }
      );
    }

    const forwardForm = new FormData();
    forwardForm.append("image", file, file.name ?? "image.png");

    if (invert !== null) {
      forwardForm.append("invert", invert);
    }
    
    console.log("archivo enviado a la api ", forwardForm.get("image"))
    console.log("invert enviado a la api ", forwardForm.get("invert"))

    const apiUrl =
      "http://ec2-54-81-142-28.compute-1.amazonaws.com:8080/predict";

    const response = await fetch(apiUrl, {
      method: "POST",
      body: forwardForm,
    });

    if (!response.ok) {
      const text = await response.text().catch(() => "");
      console.error("Predict API error:", response.status, text);
      return NextResponse.json(
        { ok: false, error: "Predict API error", status: response.status },
        { status: 502 }
      );
    }

    const data = await response.json();

    return NextResponse.json({
      ok: true,
      message: "Valid image",
      size: `${width}x${height}`,
      prediction: data.prediction,
      accuracy: data.accuracy,

    });

  } catch (error) {
    console.error("Error processing image:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to process image" },
      { status: 500 }
    );
  }
}
