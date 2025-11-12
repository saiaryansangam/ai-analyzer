import React, { useRef } from "react";
// Using plain DOM elements here to avoid runtime issues with icon/component mismatches

interface AudioUploaderProps {
  onFileSelect: (file: File) => void;
  isLoading: boolean;
  audioFile: File | null;
}

export function AudioUploader({
  onFileSelect,
  isLoading,
  audioFile,
}: AudioUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      const validTypes = ["audio/mpeg", "audio/wav", "audio/mp3"];
      if (!validTypes.includes(file.type)) {
        alert("Please upload an MP3 or WAV file.");
        return;
      }
      onFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.add("border-purple-500", "bg-purple-50");
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.currentTarget.classList.remove("border-purple-500", "bg-purple-50");
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.remove("border-purple-500", "bg-purple-50");

    const file = e.dataTransfer.files?.[0];
    if (file) {
      const validTypes = ["audio/mpeg", "audio/wav", "audio/mp3"];
      if (!validTypes.includes(file.type)) {
        alert("Please upload an MP3 or WAV file.");
        return;
      }
      onFileSelect(file);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      {/* Upload Area */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center cursor-pointer transition-all hover:border-purple-500 hover:bg-purple-50"
      >
        <div className="flex justify-center mb-4 text-4xl">
          {audioFile ? <span className="text-green-500">🎤</span> : <span className="text-purple-500">📤</span>}
        </div>

        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          {audioFile ? "✅ Audio File Selected" : "📤 Upload Audio File"}
        </h3>

        {audioFile ? (
          <div className="text-gray-600">
            <p className="font-medium">{audioFile.name}</p>
            <p className="text-sm mt-2">
              Size: {(audioFile.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
        ) : (
          <>
            <p className="text-gray-600 mb-2">
              Drag and drop your audio file here, or click to select
            </p>
            <p className="text-sm text-gray-500">
              Supported formats: MP3, WAV (minimum 5 minutes)
            </p>
          </>
        )}
  </div>

      {/* Hidden Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/mpeg, audio/wav, audio/mp3"
        onChange={handleFileChange}
        className="hidden"
        disabled={isLoading}
      />

      {/* Upload Button */}
      {!audioFile && (
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isLoading}
          className="w-full mt-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {isLoading ? "Processing..." : "Choose Audio File"}
        </button>
      )}

      {audioFile && (
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isLoading}
          className="w-full mt-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {isLoading ? "Analyzing..." : "✅ Ready to Analyze"}
        </button>
      )}
    </div>
  );
}
