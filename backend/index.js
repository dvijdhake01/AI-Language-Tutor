const express = require('express');
const fs = require('fs');
const path = require('path');
const axios = require('axios');
const bodyParser = require('body-parser');
const cors = require('cors');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json({ limit: '30mb' }));
app.use(bodyParser.urlencoded({ extended: true }));

// If user pasted GOOGLE_APPLICATION_CREDENTIALS_JSON, write it to a temp file
if (process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON) {
  try {
    const credsPath = path.join(__dirname, 'gcloud-key.json');
    fs.writeFileSync(credsPath, process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON, { encoding: 'utf8' });
    process.env.GOOGLE_APPLICATION_CREDENTIALS = credsPath;
    console.log('Wrote GOOGLE_APPLICATION_CREDENTIALS to', credsPath);
  } catch (err) {
    console.error('Failed to write credentials JSON:', err);
  }
}

// ------- TTS endpoint (Google Text-to-Speech using REST with API Key) -------
app.post('/api/tts', async (req, res) => {
  // Request body: { text, voice = 'en-US-Wavenet-D', speakingRate = 1.0, pitch = 0 }
  const { text, voice = 'en-US-Wavenet-D', speakingRate = 1.0, pitch = 0 } = req.body;
  if (!text) return res.status(400).json({ error: 'text required' });

  try {
    if (process.env.GOOGLE_API_KEY) {
      const languageCode = voice.split('-').slice(0,2).join('-') || 'en-US';
      const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${process.env.GOOGLE_API_KEY}`;
      const payload = {
        input: { text },
        voice: { languageCode, name: voice },
        audioConfig: { audioEncoding: 'MP3', speakingRate, pitch }
      };
      const r = await axios.post(url, payload);
      return res.json({ audioContent: r.data.audioContent });
    } else {
      return res.status(500).json({ error: 'No GOOGLE_API_KEY set. For service account usage extend this server to fetch OAuth tokens.' });
    }
  } catch (err) {
    console.error(err?.response?.data || err.message || err);
    return res.status(500).json({ error: 'TTS failed', details: err?.response?.data || err.message });
  }
});

// ------- STT endpoint (Google Speech-to-Text via REST with API Key) -------
// Accept audioBase64 in body: { audioBase64, sampleRateHertz, encoding, languageCode }
app.post('/api/stt', async (req, res) => {
  const { audioBase64, sampleRateHertz = 16000, encoding = 'LINEAR16', languageCode = 'en-US' } = req.body;
  if (!audioBase64) return res.status(400).json({ error: 'audioBase64 required' });

  try {
    if (process.env.GOOGLE_API_KEY) {
      const url = `https://speech.googleapis.com/v1/speech:recognize?key=${process.env.GOOGLE_API_KEY}`;
      const payload = {
        config: {
          encoding,
          sampleRateHertz,
          languageCode,
          enableWordTimeOffsets: false,
          model: 'default'
        },
        audio: {
          content: audioBase64
        }
      };
      const r = await axios.post(url, payload);
      const transcripts = [];
      if (r.data.results) {
        for (const result of r.data.results) {
          if (result.alternatives && result.alternatives[0]) transcripts.push(result.alternatives[0].transcript);
        }
      }
      return res.json({ transcripts, raw: r.data });
    } else {
      return res.status(500).json({ error: 'No GOOGLE_API_KEY set. STT with service account not implemented in this simple example.' });
    }
  } catch (err) {
    console.error(err?.response?.data || err.message || err);
    return res.status(500).json({ error: 'STT failed', details: err?.response?.data || err.message });
  }
});

// ------- Generative story endpoint (OpenAI or fallback) -------
app.post('/api/generate-story', async (req, res) => {
  const { prompt, targetLanguage = 'English', difficulty = 'easy' } = req.body;
  if (!prompt) return res.status(400).json({ error: 'prompt required' });

  try {
    if (process.env.OPENAI_API_KEY) {
      const r = await axios.post('https://api.openai.com/v1/chat/completions', {
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: `You are a language tutor writing an engaging short story in ${targetLanguage} suitable for ${difficulty} learners.` },
          { role: 'user', content: prompt }
        ],
        temperature: 0.9,
        max_tokens: 800
      }, {
        headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` }
      });
      const story = r.data.choices?.[0]?.message?.content || '';
      return res.json({ story, raw: r.data });
    } else {
      const story = `(${targetLanguage} story - ${difficulty})\n\n${prompt}\n\nOnce upon a time, a friendly character practiced speaking and learned new words. The character met a friend and used the target language to ask and answer simple questions. The lesson ended with a short quiz.`;
      return res.json({ story, raw: null });
    }
  } catch (err) {
    console.error(err?.response?.data || err.message || err);
    return res.status(500).json({ error: 'Generation failed', details: err?.response?.data || err.message });
  }
});

// Serve the dataset so frontend can optionally fetch it
app.get('/api/dataset', (req, res) => {
  try {
    const dataset = fs.readFileSync(path.join(__dirname, 'dataset.json'), 'utf8');
    res.setHeader('Content-Type', 'application/json');
    return res.send(dataset);
  } catch (err) {
    // Fallback: small built-in dataset
    const fallback = {
      en: { code: 'en', name: 'English' },
      es: { code: 'es', name: 'Spanish' }
    };
    return res.json(fallback);
  }
});

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
  console.log('Set backend/.env (see .env.example) with GOOGLE_API_KEY or GOOGLE_APPLICATION_CREDENTIALS_JSON.');
});
