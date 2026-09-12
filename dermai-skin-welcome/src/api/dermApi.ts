// src/api/dermApi.ts

export interface AnalysisResult {
  result: "Benign" | "Malignant";
  lesionType: string;
  confidence: number;
  riskLevel: string;
  details: { label: string; value: number }[];
  recommendation?: string;
  error?: string;
}

const BACKEND_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:5000";

export async function analyzeSkin(imageFile: File): Promise<AnalysisResult> {
  const formData = new FormData();
  formData.append("image", imageFile);

  const response = await fetch(`${BACKEND_URL}/predict`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || `Server error (${response.status})`);
  }

  return response.json();
}

export async function analyzeSkinBase64(base64Image: string): Promise<AnalysisResult> {
  const response = await fetch(`${BACKEND_URL}/predict`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ image: base64Image }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || `Server error (${response.status})`);
  }

  return response.json();
}