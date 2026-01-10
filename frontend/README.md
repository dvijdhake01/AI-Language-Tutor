```markdown
Frontend Notes
- Uses the Web Speech API for immediate recognition (if available).
- Records audio (MediaRecorder) and sends base64 to backend STT endpoint for server-side recognition.
- Stores user progress in localStorage and adapts difficulty.
- To run:
  - cd frontend
  - npm install
  - npm start
- Make sure the backend is running at http://localhost:4000
```
