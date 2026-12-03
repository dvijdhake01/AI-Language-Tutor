import React, { useEffect, useState, useRef } from 'react';
import { scorePronunciation } from '../utils/pronunciation';

export default function LessonEngine({ targetLanguage = 'en', difficulty: initialDifficulty = 'easy', setDifficulty, dataset = {} }) {
  const [difficulty, setLocalDifficulty] = useState(initialDifficulty);
  const [index, setIndex] = useState(0);
  const data = dataset[targetLanguage] || dataset.en || { lessons: { easy: [] }, code: 'en' };
  const lessonsByDifficulty = data.lessons || {};
  const lessonsForDifficulty = lessonsByDifficulty[difficulty] || [];
  const [current, setCurrent] = useState(lessonsForDifficulty[0] || { phrase: '', translation: '' });
  const [scoreHistory, setScoreHistory] = useState(() => JSON.parse(localStorage.getItem('scores') || '[]'));
  const [lastScore, setLastScore] = useState(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  useEffect(() => {
    localStorage.setItem('difficulty', difficulty);
    if (setDifficulty) setDifficulty(difficulty);
    setIndex(0);
    const arr = lessonsByDifficulty[difficulty] || [];
    setCurrent(arr[0] || { phrase: '', translation: '' });
  }, [difficulty, targetLanguage]);

  useEffect(() => {
    localStorage.setItem('scores', JSON.stringify(scoreHistory));
    const recent = scoreHistory.slice(-5);
    if (recent.length >= 3) {
      const avg = recent.reduce((a,b)=>a+b,0)/recent.length;
      if (avg > 0.8) {
        setLocalDifficulty(d => d === 'easy' ? 'medium' : d === 'medium' ? 'hard' : d);
      } else if (avg < 0.5) {
        setLocalDifficulty(d => d === 'hard' ? 'medium' : d === 'medium' ? 'easy' : d);
      }
    }
  }, [scoreHistory]);

  function startRecording() {
    audioChunksRef.current = [];
    navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
      const mr = new MediaRecorder(stream);
      mediaRecorderRef.current = mr;
      mr.ondataavailable = e => audioChunksRef.current.push(e.data);
      mr.start();
    }).catch(err => alert('Microphone access denied: ' + err));
  }

  async function stopRecordingAndScore() {
    const mr = mediaRecorderRef.current;
    if (!mr) return;
    mr.stop();
    const stream = mr.stream;
    stream.getTracks().forEach(t => t.stop());
    const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
    const arrayBuffer = await blob.arrayBuffer();
    const base64 = arrayBufferToBase64(arrayBuffer);
    let serverTranscript = '';
    try {
      const r = await fetch('https://ai-language-tutor-backend-xnx2.onrender.com/api/stt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ audioBase64: base64.split(',')[1] || base64, encoding: 'WEBM_OPUS', sampleRateHertz: 48000, languageCode: data.code || 'en-US' })
      });
      const dataResp = await r.json();
      serverTranscript = (dataResp.transcripts && dataResp.transcripts[0]) || '';
    } catch (err) {
      console.warn('Server STT failed', err);
    }

    const expected = current.phrase;
    const clientTranscript = await quickLocalRecognition(data.code || 'en-US');

    const transcript = serverTranscript || clientTranscript || '';
    const result = scorePronunciation(expected, transcript);

    setLastScore(result.score);
    setScoreHistory(s => [...s, result.score].slice(-50));
    alert(`Expected: "${expected}"\nYou said: "${transcript || '(no transcription)'}"\nScore: ${(result.score*100).toFixed(0)}%\nFeedback: ${result.feedback}`);
    mediaRecorderRef.current = null;
  }

  function nextLesson() {
    const arr = lessonsByDifficulty[difficulty] || [];
    const next = (index + 1) % arr.length;
    setIndex(next);
    setCurrent(arr[next] || { phrase: '', translation: '' });
  }

  return (
    <div style={{ padding: 12, border: '1px solid #eee', borderRadius: 8, marginBottom: 20 }}>
      <h2>Lessons ({data.name || targetLanguage})</h2>
      <div>
        <label>Difficulty: </label>
        <select value={difficulty} onChange={e => setLocalDifficulty(e.target.value)}>
          <option value="easy">easy</option>
          <option value="medium">medium</option>
          <option value="hard">hard</option>
        </select>
      </div>
      <div style={{ marginTop: 12 }}>
        <strong>Phrase:</strong> {current.phrase}
        <div><em>Translation:</em> {current.translation}</div>
      </div>
      <div style={{ marginTop: 12 }}>
        <button onClick={startRecording}>Start Recording</button>
        <button onClick={stopRecordingAndScore} style={{ marginLeft: 8 }}>Stop & Score</button>
        <button onClick={nextLesson} style={{ marginLeft: 8 }}>Next</button>
      </div>
      <div style={{ marginTop: 10 }}>
        <strong>Last Score:</strong> {lastScore !== null ? `${(lastScore*100).toFixed(0)}%` : '—'}
      </div>
      <div style={{ marginTop: 8 }}>
        <small>Performance history (recent): {scoreHistory.slice(-10).map(s => `${(s*100).toFixed(0)}%`).join(', ')}</small>
      </div>
    </div>
  );
}

function quickLocalRecognition(lang) {
  return new Promise(resolve => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return resolve('');
    const r = new SpeechRecognition();
    const langTag = (lang && lang.length === 2) ? (lang + '-' + lang.toUpperCase()) : (lang || 'en-US');
    r.lang = langTag;
    r.interimResults = false;
    r.maxAlternatives = 1;
    r.onresult = e => {
      const t = e.results[0][0].transcript;
      resolve(t);
    };
    r.onerror = () => resolve('');
    r.start();
    setTimeout(() => resolve(''), 4000);
  });
}

function arrayBufferToBase64(buffer) {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) binary += String.fromCharCode(bytes[i]);
  return 'data:audio/webm;base64,' + btoa(binary);
}
