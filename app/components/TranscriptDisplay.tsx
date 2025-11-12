import React from "react";

interface TranscriptDisplayProps {
  transcript: string;
}

export function TranscriptDisplay({ transcript }: TranscriptDisplayProps) {
  return (
    <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
      <div className="max-h-96 overflow-y-auto">
        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
          {transcript}
        </p>
      </div>
      <div className="mt-4 text-sm text-gray-600 border-t pt-4">
        <p>
          📊 Transcript Length:{" "}
          <span className="font-semibold text-gray-800">
            {transcript.split(" ").length} words
          </span>
        </p>
      </div>
    </div>
  );
}
