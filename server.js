import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';
import FormData from 'form-data';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const ASSEMBLYAI_API_KEY = process.env.VITE_ASSEMBLYAI_API_KEY;

if (!ASSEMBLYAI_API_KEY) {
  console.warn('⚠️ VITE_ASSEMBLYAI_API_KEY not found in environment variables');
}

// Upload audio file to AssemblyAI
app.post('/api/upload-audio', async (req, res) => {
  try {
    if (!req.files || !req.files.audio) {
      return res.status(400).json({ error: 'No audio file provided' });
    }

    const audioBuffer = req.files.audio.data;

    const uploadResponse = await fetch('https://api.assemblyai.com/v1/upload', {
      method: 'POST',
      headers: {
        Authorization: ASSEMBLYAI_API_KEY,
      },
      body: audioBuffer,
    });

    if (!uploadResponse.ok) {
      throw new Error(`Upload failed: ${uploadResponse.statusText}`);
    }

    const uploadData = await uploadResponse.json();
    res.json({ audioUrl: uploadData.upload_url });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Submit transcription job
app.post('/api/transcribe', async (req, res) => {
  try {
    const { audioUrl } = req.body;

    if (!audioUrl) {
      return res.status(400).json({ error: 'Audio URL required' });
    }

    const transcriptResponse = await fetch('https://api.assemblyai.com/v1/transcript', {
      method: 'POST',
      headers: {
        Authorization: ASSEMBLYAI_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        audio_url: audioUrl,
        sentiment_analysis: true,
        language_code: 'en',
      }),
    });

    if (!transcriptResponse.ok) {
      throw new Error(`Transcription submission failed: ${transcriptResponse.statusText}`);
    }

    const data = await transcriptResponse.json();
    res.json({ jobId: data.id });
  } catch (error) {
    console.error('Transcription error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Poll transcription status
app.get('/api/transcription-status/:jobId', async (req, res) => {
  try {
    const { jobId } = req.params;

    const statusResponse = await fetch(`https://api.assemblyai.com/v1/transcript/${jobId}`, {
      headers: {
        Authorization: ASSEMBLYAI_API_KEY,
      },
    });

    if (!statusResponse.ok) {
      throw new Error(`Status check failed: ${statusResponse.statusText}`);
    }

    const data = await statusResponse.json();
    res.json({
      status: data.status,
      text: data.text,
      sentimentAnalysis: data.sentiment_analysis,
    });
  } catch (error) {
    console.error('Status check error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Backend server running on http://localhost:${PORT}`);
  console.log(`AssemblyAI API Key configured: ${ASSEMBLYAI_API_KEY ? 'Yes' : 'No'}`);
});
