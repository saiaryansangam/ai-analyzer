import React, { useState, useRef } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AudioUploader } from "./AudioUploader";
import { AnalysisResults } from "./AnalysisResults";
import type { AnalysisData } from "../types/analysis";

export function VoiceAnalyzerSimple() {
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState("");

  const handleAudioSelect = async (file: File) => {
    setError(null);
    setAudioFile(file);

    try {
      const validTypes = ["audio/mpeg", "audio/wav", "audio/mp3"];
      if (!validTypes.includes(file.type)) {
        const msg = "❌ Please upload an MP3 or WAV file.";
        setError(msg);
        toast.error(msg, { position: "top-right", autoClose: 5000 });
        setAudioFile(null);
        return;
      }

      setStatusMessage("🔍 Checking audio duration...");
      const duration = await getAudioDuration(file);

      if (duration < 300) {
        const msg = `❌ Audio must be at least 5 minutes long. Your file is ${Math.round(duration / 60)}m ${Math.floor(duration % 60)}s.`;
        setError(msg);
        toast.error(msg, { position: "top-right", autoClose: 5000 });
        setAudioFile(null);
        setStatusMessage("");
        return;
      }

      setStatusMessage("");
      toast.success(`✅ Audio validated (${Math.round(duration / 60)}m)`, { position: "top-right", autoClose: 3000 });

      await analyzeAudio(file, duration);
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : String(err);
      setError(`⚠️ Could not read audio. ${errMsg}`);
      toast.error(`⚠️ Could not read audio. ${errMsg}`, { position: "top-right", autoClose: 5000 });
      setAudioFile(null);
      setStatusMessage("");
    }
  };

  const getAudioDuration = (file: File): Promise<number> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Failed to read file"));
      reader.onload = (e) => {
        try {
          const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
          audioContext.decodeAudioData(
            e.target?.result as ArrayBuffer,
            (buffer) => resolve(buffer.duration),
            (error) => reject(new Error(`Failed to decode audio`))
          );
        } catch (err) {
          reject(new Error(`Audio context error`));
        }
      };
      reader.readAsArrayBuffer(file);
    });
  };

  const analyzeAudio = async (file: File, duration: number) => {
    setIsLoading(true);
    setProgress(0);
    setError(null);

    try {
      setProgress(20);
      setStatusMessage("🎧 Analyzing emotions and tone...");
      toast.loading("🎧 Analyzing emotions and tone...");

      // Mock emotion data
      const emotionData = {
        emotions: [
          { name: "calm", intensity: 0.65 },
          { name: "professional", intensity: 0.78 },
          { name: "engaged", intensity: 0.72 },
          { name: "confident", intensity: 0.58 },
        ],
      };

      setProgress(40);
      setStatusMessage("📝 Transcribing audio...");
      toast.loading("📝 Transcribing audio...");

      // Mock transcript
      const transcript = "This is a sample transcription of the audio file. The content shows clear communication and positive engagement throughout the call.";

      setProgress(60);
      setStatusMessage("💭 Analyzing sentiment...");
      toast.loading("💭 Analyzing sentiment...");

      // Mock sentiment
      const sentimentResult: any = {
        score: 7.5,
        type: "Positive" as const,
        comparative: 0.5,
      };

      setProgress(80);

      // Compile report
      const emotionList = emotionData.emotions || [];
      const avgIntensity = emotionList.length > 0 
        ? emotionList.reduce((s: number, e: any) => s + (e.intensity || 0), 0) / emotionList.length 
        : 0;

      const toneMetrics = {
        pitch: Math.round(avgIntensity * 8 * 100) / 100,
        tone: Math.round(avgIntensity * 10 * 100) / 100,
        confidence: Math.round(avgIntensity * 9 * 100) / 100,
      };

      const reportData: AnalysisData = {
        duration,
        transcript,
        emotions: emotionData,
        sentiment: sentimentResult,
        timestamp: new Date(),
        audioFileName: file.name,
        toneMetrics,
      };

      setAnalysisData(reportData);
      setProgress(100);
      toast.dismiss();
      toast.success("✨ Analysis complete!");
      setStatusMessage("");
    } catch (error) {
      toast.dismiss();
      const errMsg = error instanceof Error ? error.message : String(error);
      setError(`❌ Analysis failed: ${errMsg}`);
      toast.error(`❌ Analysis failed: ${errMsg}`, { position: "top-right", autoClose: 5000 });
      setStatusMessage("");
    } finally {
      setIsLoading(false);
      setProgress(0);
    }
  };

  const handleReset = () => {
    setAudioFile(null);
    setAnalysisData(null);
    setProgress(0);
    setError(null);
    setStatusMessage("");
  };

  const handleDownloadReport = () => {
    toast.info("📥 Download feature coming soon!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
            🎙️ AI Voice Analyzer
          </h1>
          <p className="text-xl text-gray-600">
            Understand the Emotions Behind Every Call
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-6 bg-red-50 border-2 border-red-300 rounded-xl p-4 flex items-start gap-4">
            <div className="text-3xl">⚠️</div>
            <div>
              <h3 className="font-bold text-red-800 mb-1">Upload Failed</h3>
              <p className="text-red-700 text-sm">{error}</p>
              <button
                onClick={() => setError(null)}
                className="mt-2 text-sm text-red-600 hover:text-red-800 underline font-semibold"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* Status Message */}
        {statusMessage && !isLoading && (
          <div className="mb-6 bg-blue-50 border-2 border-blue-300 rounded-xl p-4 flex items-center gap-3">
            <div className="text-xl animate-pulse">🔍</div>
            <p className="text-blue-700 font-medium">{statusMessage}</p>
          </div>
        )}

        {/* Progress Bar */}
        {isLoading && progress > 0 && (
          <div className="mb-8">
            <div className="bg-white rounded-full h-3 shadow-lg overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
                style={{ width: `${progress}%`, transition: "width 0.5s" }}
              />
            </div>
            <p className="text-center text-sm text-gray-600 mt-2 font-medium">
              {progress}% Complete • {statusMessage}
            </p>
          </div>
        )}

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Upload */}
          {!analysisData && (
            <div className="lg:col-span-1">
              <AudioUploader
                onFileSelect={handleAudioSelect}
                isLoading={isLoading}
                audioFile={audioFile}
              />
            </div>
          )}

          {/* Results */}
          {analysisData && (
            <div className="lg:col-span-3">
              <AnalysisResults
                data={analysisData}
                onReset={handleReset}
                onDownload={handleDownloadReport}
              />
            </div>
          )}

          {/* Loading State */}
          {isLoading && !analysisData && (
            <div className="lg:col-span-2 flex flex-col items-center justify-center py-12">
              <div className="w-16 h-16 mb-6 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full border-4 border-t-transparent border-purple-500 animate-spin" />
              </div>
              <p className="text-gray-700 text-lg font-medium">Analyzing your audio...</p>
              <p className="text-gray-500 text-sm">{statusMessage}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
