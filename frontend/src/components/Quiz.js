import React, { useState, useEffect } from 'react';

export default function Quiz({ targetLanguage = 'en', dataset = {} }) {
  const data = dataset[targetLanguage] || dataset.en || { quizPool: [] };
  const POOL = data.quizPool || [];

  useEffect(() => { setQuestion(generateQuestion(POOL)); }, [targetLanguage]);

  const [question, setQuestion] = useState(generateQuestion(POOL));
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);

  function shuffle(arr) {
    return arr.map(a => [Math.random(), a]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]);
  }

  function generateQuestion(pool) {
    if (!pool || pool.length === 0) return { correct: { phrase: '', translation: '' }, options: [] };
    const poolShuffled = shuffle(pool);
    const correct = poolShuffled[0];
    const candidates = poolShuffled.slice(1);
    const options = shuffle([correct, ...candidates.slice(0,3)]);
    return { correct, options };
  }

  function submit() {
    if (!selected) return;
    if (selected === question.correct.translation) {
      setFeedback('Correct! 🎉');
    } else {
      setFeedback(`Incorrect. Correct answer: ${question.correct.translation}`);
    }
    setTimeout(() => {
      const q = generateQuestion(POOL);
      setQuestion(q);
      setSelected(null);
      setFeedback(null);
    }, 1600);
  }

  return (
    <div style={{ padding: 12, border: '1px solid #eee', borderRadius: 8 }}>
      <h2>Quiz ({data.name || targetLanguage})</h2>
      <div><strong>Translate:</strong> {question.correct.phrase}</div>
      <div style={{ marginTop: 8 }}>
        {question.options.map(opt => (
          <div key={opt.translation + Math.random()}>
            <label>
              <input type="radio" name="opt" value={opt.translation} checked={selected === opt.translation} onChange={e => setSelected(e.target.value)} />
              {opt.translation}
            </label>
          </div>
        ))}
      </div>
      <button onClick={submit} style={{ marginTop: 8 }}>Submit</button>
      {feedback && <div style={{ marginTop: 8 }}>{feedback}</div>}
    </div>
  );
}
