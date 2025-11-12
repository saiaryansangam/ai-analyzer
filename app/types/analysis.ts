export interface Emotion {
  name: string;
  intensity: number;
}

export interface EmotionAnalysis {
  emotions: Emotion[];
}

export interface SentimentResult {
  score: number;
  comparative: number;
  type: "Positive" | "Negative" | "Neutral";
}

export interface AnalysisData {
  duration: number;
  transcript: string;
  emotions: EmotionAnalysis;
  sentiment: SentimentResult;
  timestamp: Date;
  audioFileName: string;
  toneMetrics?: {
    pitch?: number | null; // 0-10
    tone?: number; // 0-10
    confidence?: number; // 0-10
  };
}
