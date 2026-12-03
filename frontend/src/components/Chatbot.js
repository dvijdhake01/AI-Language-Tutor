import React, { useState, useRef } from 'react';

export default function Chatbot({ targetLanguage = 'en', difficulty = 'easy', dataset = {} }) {
  const [prompt, setPrompt] = useState('');
  const [story, setStory] = useState('');
  const audioRef = useRef(null);

  const languageMeta = (dataset[targetLanguage] || dataset.en) || { name: 'English', ttsVoice: 'en-US-Wavenet-D' };
  const ttsVoice = languageMeta.ttsVoice || 'en-US-Wavenet-D';

  async function generateStory() {
    if (!prompt) return alert('Enter a prompt for the story');
    const r = await fetch('https://ai-language-tutor-backend-xnx2.onrender.com/api/generate-story', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, targetLanguage: languageMeta.name, difficulty })
    });
    const data = await r.json();
    setStory(data.story || '');
  }

  async function speakText(text) {
    if (!text) return alert('No text to speak');
    const r = await fetch('https://ai-language-tutor-backend-xnx2.onrender.com/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, voice: ttsVoice })
    });
    const data = await r.json();
    if (!data.audioContent) return alert('TTS failed: ' + JSON.stringify(data));
    const audioSrc = 'data:audio/mp3;base64,' + data.audioContent;
    if (audioRef.current) audioRef.current.src = audioSrc;
    audioRef.current.play();
  }

  return (
    <div style={{ marginBottom: 20, padding: 12, border: '1px solid #ddd', borderRadius: 8 }}>
      <h2>Story Generator & Chatbot ({languageMeta.name})</h2>
      <textarea value={prompt} onChange={e => setPrompt(e.target.value)} placeholder={`Prompt for a short ${languageMeta.name} story...`} rows={3} style={{ width: '100%' }} />
      <div style={{ marginTop: 8 }}>
        <button onClick={generateStory}>Generate Story</button>
        <button onClick={() => speakText(story)} style={{ marginLeft: 8 }}>Speak Story (TTS)</button>
      </div>
      <div style={{ marginTop: 12, whiteSpace: 'pre-wrap' }}>{story}</div>
      <audio ref={audioRef} />
    </div>
  );
}
