import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import type { SentimentResult } from "../types/analysis";

interface SentimentDisplayProps {
  sentiment: SentimentResult;
}

export function SentimentDisplay({ sentiment }: SentimentDisplayProps) {
  const chartData = [
    {
      name: "Sentiment",
      value: Math.abs(sentiment.score),
      fill:
        sentiment.type === "Positive"
          ? "#10b981"
          : sentiment.type === "Negative"
          ? "#ef4444"
          : "#8b5cf6",
    },
  ];

  const sentimentScorePercentage = Math.min(
    Math.abs(sentiment.score) * 10,
    100
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Sentiment Info */}
      <div className="space-y-4">
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-6">
          <p className="text-gray-600 text-sm mb-2">Sentiment Type</p>
          <p className="text-3xl font-bold text-gray-800 mb-4">
            {sentiment.type}
          </p>
          <div className="space-y-2">
            <p className="text-sm text-gray-600">Sentiment Score</p>
            <div className="w-full bg-gray-300 rounded-full h-4 overflow-hidden">
              <div
                style={{ width: `${sentimentScorePercentage}%` }}
                className={`h-full transition-all ${
                  sentiment.type === "Positive"
                    ? "bg-green-500"
                    : sentiment.type === "Negative"
                    ? "bg-red-500"
                    : "bg-purple-500"
                }`}
              />
            </div>
            <p className="text-xs text-gray-600">
              {sentiment.score > 0 ? "+" : ""}
              {sentiment.score.toFixed(2)}
            </p>
          </div>
        </div>

        {/* Detailed Stats */}
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
          <p className="text-sm text-blue-900 font-semibold mb-1">
            💡 Interpretation
          </p>
          <p className="text-sm text-blue-800">
            {sentiment.type === "Positive"
              ? "The tone of the call was predominantly positive and uplifting."
              : sentiment.type === "Negative"
              ? "The tone indicates challenging moments or areas of concern."
              : "The tone remained neutral with balanced perspectives throughout."}
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis domain={[0, 1]} />
            <Tooltip formatter={(value: any) => value.toFixed(2)} />
            <Bar dataKey="value" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
