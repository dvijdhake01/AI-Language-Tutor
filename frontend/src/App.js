import React, { useState, useEffect } from 'react';
import Chatbot from './components/Chatbot';
import LessonEngine from './components/LessonEngine';
import Quiz from './components/Quiz';

// Try to fetch dataset from backend; fall back to client dataset file
import CLIENT_DATASET from './data/multiLanguageDataset';

export default function App() {
  const defaultLang = localStorage.getItem('targetLanguage') || 'en';
  const [targetLanguage, setTargetLanguage] = useState(defaultLang);
  const [difficulty, setDifficulty] = useState(localStorage.getItem('difficulty') || 'easy');
  const [dataset, setDataset] = useState(CLIENT_DATASET);

  useEffect(() => {
    fetch('https://ai-language-tutor-backend-xnx2.onrender.com/api/dataset').then(r => r.json()).then(d => {
      // Merge or replace dataset if backend provided a richer one
      if (d && Object.keys(d).length > 0) setDataset(prev => ({ ...prev, ...d }));
    }).catch(() => {
      // ignore
    });
  }, []);

  function handleLanguageChange(e) {
    setTargetLanguage(e.target.value);
    localStorage.setItem('targetLanguage', e.target.value);
  }

  function handleDifficultyChange(e) {
    setDifficulty(e.target.value);
    localStorage.setItem('difficulty', e.target.value);
  }

  return (
    <div style={{ fontFamily: 'sans-serif', padding: 20 }}>
      <h1>AI Language Tutor</h1>
      <div style={{ marginBottom: 12 }}>
        <label style={{ marginRight: 8 }}>Target language:</label>
        <select value={targetLanguage} onChange={handleLanguageChange}>
          {Object.keys(dataset).map(code => (
            <option key={code} value={code}>{dataset[code].name}</option>
          ))}
        </select>

        <label style={{ marginLeft: 16, marginRight: 8 }}>Difficulty:</label>
        <select value={difficulty} onChange={handleDifficultyChange}>
          <option value="easy">easy</option>
          <option value="medium">medium</option>
          <option value="hard">hard</option>
        </select>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: 20 }}>
        <div>
          <Chatbot targetLanguage={targetLanguage} difficulty={difficulty} dataset={dataset} />
          <LessonEngine targetLanguage={targetLanguage} difficulty={difficulty} setDifficulty={setDifficulty} dataset={dataset} />
        </div>
        <div>
          <Quiz targetLanguage={targetLanguage} difficulty={difficulty} dataset={dataset} />
        </div>
      </div>
    </div>
  );
}
