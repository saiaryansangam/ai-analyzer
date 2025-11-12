import axios, { AxiosError } from "axios";

// Support both Vite-style env (import.meta.env.VITE_*) and CRA-style process.env.*
const ELEVENLABS_API_KEY = (typeof (import.meta as any).env !== "undefined"
  ? (import.meta as any).env.VITE_ELEVENLABS_API_KEY
  : process.env.REACT_APP_ELEVENLABS_API_KEY) || "YOUR_ELEVENLABS_API_KEY";
const ASSEMBLYAI_API_KEY = (typeof (import.meta as any).env !== "undefined"
  ? (import.meta as any).env.VITE_ASSEMBLYAI_API_KEY
  : process.env.REACT_APP_ASSEMBLYAI_API_KEY) || "YOUR_ASSEMBLYAI_API_KEY";

interface ElevenLabsResponse {
  emotions?: Array<{
    name: string;
    intensity: number;
  }>;
  error?: string;
}

interface AssemblyAIResponse {
  text: string;
  error?: string;
}

/**
 * Analyze audio emotions using ElevenLabs Audio Intelligence API
 * Endpoint: https://api.elevenlabs.io/v1/audio/intelligence/analyze
 */
export async function analyzeEmotionsWithElevenLabs(
  file: File
): Promise<ElevenLabsResponse> {
  try {
    const formData = new FormData();
    formData.append("file", file);

    const response = await axios.post<ElevenLabsResponse>(
      "https://api.elevenlabs.io/v1/audio/intelligence/analyze",
      formData,
      {
        headers: {
          Authorization: `Bearer ${ELEVENLABS_API_KEY}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError;
    console.error("ElevenLabs API Error:", axiosError.message);
    throw new Error(
      `Failed to analyze emotions: ${axiosError.message}`
    );
  }
}

/**
 * Transcribe audio using AssemblyAI API
 * For production, you would use AssemblyAI's API or OpenAI Whisper
 */
export async function transcribeAudioWithAssemblyAI(
  file: File
): Promise<AssemblyAIResponse> {
  try {
    // Step 1: Upload the audio file
    const uploadFormData = new FormData();
    uploadFormData.append("file", file);

    const uploadResponse = await axios.post(
      "https://api.assemblyai.com/v2/upload",
      uploadFormData,
      {
        headers: {
          Authorization: ASSEMBLYAI_API_KEY,
          "Transfer-Encoding": "chunked",
        },
      }
    );

    const uploadUrl = uploadResponse.data.upload_url;

    // Step 2: Submit transcription request
    const transcriptResponse = await axios.post(
      "https://api.assemblyai.com/v2/transcript",
      {
        audio_url: uploadUrl,
        language_code: "en",
      },
      {
        headers: {
          Authorization: ASSEMBLYAI_API_KEY,
        },
      }
    );

    const transcriptId = transcriptResponse.data.id;

    // Step 3: Poll for completion
    return new Promise((resolve, reject) => {
      const pollInterval = setInterval(async () => {
        try {
          const statusResponse = await axios.get(
            `https://api.assemblyai.com/v2/transcript/${transcriptId}`,
            {
              headers: {
                Authorization: ASSEMBLYAI_API_KEY,
              },
            }
          );

          if (statusResponse.data.status === "completed") {
            clearInterval(pollInterval);
            resolve({ text: statusResponse.data.text });
          } else if (statusResponse.data.status === "error") {
            clearInterval(pollInterval);
            reject(
              new Error(
                `Transcription failed: ${statusResponse.data.error}`
              )
            );
          }
        } catch (error) {
          clearInterval(pollInterval);
          reject(error);
        }
      }, 1000);
    });
  } catch (error) {
    const axiosError = error as AxiosError;
    console.error("AssemblyAI API Error:", axiosError.message);
    throw new Error(`Failed to transcribe audio: ${axiosError.message}`);
  }
}

/**
 * Alternative: Transcribe using OpenAI Whisper API
 */
export async function transcribeAudioWithWhisper(
  file: File
): Promise<AssemblyAIResponse> {
  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("model", "whisper-1");

    const response = await axios.post(
      "https://api.openai.com/v1/audio/transcriptions",
      formData,
      {
        headers: {
          Authorization: `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return { text: response.data.text };
  } catch (error) {
    const axiosError = error as AxiosError;
    console.error("OpenAI Whisper API Error:", axiosError.message);
    throw new Error(
      `Failed to transcribe audio with Whisper: ${axiosError.message}`
    );
  }
}

/**
 * Generate PDF report (placeholder implementation)
 */
export async function generatePDFReport(
  analysisData: any
): Promise<Blob> {
  // In production, use jsPDF library
  // This is a placeholder
  return new Blob(["Report placeholder"], { type: "application/pdf" });
}
