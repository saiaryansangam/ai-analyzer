import React from "react";
import type { Emotion } from "../types/analysis";

interface EmotionTagsProps {
  emotions: Emotion[];
}

const emotionColors: Record<string, string> = {
  calm: "bg-blue-100 text-blue-800 border-blue-300",
  professional: "bg-purple-100 text-purple-800 border-purple-300",
  engaged: "bg-green-100 text-green-800 border-green-300",
  confident: "bg-orange-100 text-orange-800 border-orange-300",
  happy: "bg-yellow-100 text-yellow-800 border-yellow-300",
  angry: "bg-red-100 text-red-800 border-red-300",
  sad: "bg-indigo-100 text-indigo-800 border-indigo-300",
};

export function EmotionTags({ emotions }: EmotionTagsProps) {
  if (!emotions || emotions.length === 0) {
    return <div className="text-gray-500 text-sm">No emotions detected</div>;
  }

  return (
    <div className="flex flex-wrap gap-3">
      {emotions.map((emotion) => (
        <div
          key={emotion.name}
          className={`px-4 py-2 rounded-full font-semibold border-2 transition-all ${
            emotionColors[emotion.name.toLowerCase()] ||
            "bg-gray-100 text-gray-800 border-gray-300"
          }`}
        >
          <div className="flex items-center gap-2">
            <span>{emotion.name}</span>
            <span className="text-xs font-bold">
              {(emotion.intensity * 100).toFixed(0)}%
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
