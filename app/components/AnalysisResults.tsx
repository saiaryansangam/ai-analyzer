import React from "react";
// icons replaced with emoji to avoid lucide-react version mismatches
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import type { AnalysisData } from "../types/analysis";
import { EmotionTags } from "./EmotionTags";
import { SentimentDisplay } from "./SentimentDisplay";
import { TranscriptDisplay } from "./TranscriptDisplay";

interface AnalysisResultsProps {
  data: AnalysisData;
  onReset: () => void;
  onDownload: () => void;
}

export function AnalysisResults({
  data,
  onReset,
  onDownload,
}: AnalysisResultsProps) {
  const overallScore = (
    (data.sentiment.score / 10 + calculateEmotionScore(data.emotions)) /
    2
  ).toFixed(2);

  return (
    <div className="space-y-6">
      {/* Header with Actions */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800">📊 Call Analysis Report</h2>

        <div className="flex gap-3">
          <button
            onClick={onDownload}
            className="flex items-center gap-2 bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            <span className="text-lg">📥</span>
            <span>Download PDF</span>
          </button>

          <button
            onClick={onReset}
            className="flex items-center gap-2 bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors"
          >
            <span className="text-lg">↩️</span>
            <span>Analyze Another</span>
          </button>
        </div>
      </div>

      {/* Summary Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Duration Card */}
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-6 shadow-lg">
          <p className="text-sm opacity-90 mb-2">🎧 Audio Duration</p>
          <p className="text-3xl font-bold">
            {Math.floor(data.duration / 60)}m {Math.floor(data.duration % 60)}s
          </p>
        </div>

        {/* Sentiment Card */}
        <div
          className={`rounded-xl p-6 shadow-lg text-white bg-gradient-to-br ${
            data.sentiment.type === "Positive"
              ? "from-green-500 to-green-600"
              : data.sentiment.type === "Negative"
              ? "from-red-500 to-red-600"
              : "from-gray-500 to-gray-600"
          }`}
        >
          <p className="text-sm opacity-90 mb-2">😊 Text Sentiment</p>
          <p className="text-3xl font-bold">{data.sentiment.type}</p>
          <p className="text-sm mt-1 opacity-90">Score: {data.sentiment.score}</p>
        </div>

        {/* Overall Score Card */}
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl p-6 shadow-lg">
          <p className="text-sm opacity-90 mb-2">📈 Overall Score</p>
          <p className="text-3xl font-bold">{overallScore}/10</p>
        </div>

        {/* Timestamp Card */}
        <div className="bg-gradient-to-br from-pink-500 to-pink-600 text-white rounded-xl p-6 shadow-lg">
          <p className="text-sm opacity-90 mb-2">🕒 Analysis Time</p>
          <p className="text-sm font-bold">{data.timestamp.toLocaleDateString()}</p>
          <p className="text-sm opacity-90">{data.timestamp.toLocaleTimeString()}</p>
        </div>
      </div>

      {/* Tone / Pitch / Confidence */}
      {data.toneMetrics && (
        <div className="bg-white rounded-2xl shadow-lg p-6 mt-4">
          <h4 className="text-lg font-semibold mb-3">🔎 Voice Quality Metrics</h4>
          <div className="flex gap-6 items-center">
            <div>
              <p className="text-sm text-gray-500">Pitch (proxy)</p>
              <p className="text-2xl font-bold text-gray-800">{(data.toneMetrics?.pitch ?? 0).toFixed(2)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Tone</p>
              <p className="text-2xl font-bold text-gray-800">{(data.toneMetrics?.tone ?? 0).toFixed(2)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Confidence</p>
              <p className="text-2xl font-bold text-gray-800">{(data.toneMetrics?.confidence ?? 0).toFixed(2)}</p>
            </div>
          </div>
        </div>
      )}

      {/* Emotions Section */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-2xl">🔊</span>
          <h3 className="text-2xl font-bold text-gray-800">Voice Emotions Detected</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Emotion Tags */}
          <div>
            <EmotionTags emotions={Array.isArray(data.emotions) ? data.emotions : data.emotions?.emotions || []} />
          </div>

          {/* Emotion Chart */}
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={Array.isArray(data.emotions) ? data.emotions : data.emotions?.emotions || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 1]} />
                <Tooltip formatter={(value: any) => (typeof value === 'number' ? value.toFixed(2) : String(value))} />
                <Bar dataKey="intensity" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Sentiment Visualization */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-2xl">💭</span>
          <h3 className="text-2xl font-bold text-gray-800">Sentiment Analysis</h3>
        </div>

        <SentimentDisplay sentiment={data.sentiment} />
      </div>

      {/* Transcript Section */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-2xl">📜</span>
          <h3 className="text-2xl font-bold text-gray-800">Audio Transcript</h3>
        </div>

        <TranscriptDisplay transcript={data.transcript} />
      </div>
    </div>
  );
}

function calculateEmotionScore(emotions: any): number {
  // Accept either an object { emotions: [...] } or an array of emotions
  const list = Array.isArray(emotions) ? emotions : emotions?.emotions;
  if (!list || list.length === 0) return 0;
  const sum = list.reduce((acc: number, e: any) => acc + (e.intensity || 0), 0);
  // normalize to a 0-10 scale (average intensity 0..1 -> 0..10)
  const avg = sum / list.length;
  return Math.round(avg * 10 * 100) / 100; // two decimals
}
