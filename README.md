```markdown
# AI Language Tutor — Downloadable Project

This repository contains a full example project with:

- Backend (Express) that provides:
  - Google Text-to-Speech (TTS) proxy
  - Google Speech-to-Text (STT) proxy
  - Optional OpenAI-backed story generation
  - Serves as the API for pronunciation scoring and lessons (static dataset)

- Frontend (React) single-page app:
  - Interactive lessons with adaptive difficulty
  - Quizzes generated from a multi-language dataset
  - Story generation + TTS playback
  - Pronunciation scoring using server STT + Web Speech API fallback

Important: This project expects you to paste your Google API credentials (API Key or service-account JSON) into backend/.env before starting the backend. See backend/.env.example.

How to create the downloadable zip locally
1. Create a directory and extract each file provided in this repo into that directory, preserving subfolders.
2. From the project root run (Linux/macOS):
   - chmod +x create-zip.sh
   - ./create-zip.sh
   This will create `language-tutor.zip` containing the full project.
3. Alternatively, on Windows you can use Explorer or PowerShell to zip the directory.

Quick start (local)
1. Backend
   - cd backend
   - Copy `.env.example` to `.env` and set GOOGLE_API_KEY or GOOGLE_APPLICATION_CREDENTIALS_JSON and optionally OPENAI_API_KEY.
   - npm install
   - npm start
2. Frontend
   - cd frontend
   - npm install
   - npm start
3. Visit http://localhost:3000

Security note
- Do NOT commit real credentials to public repositories.
- For production, use a secret manager and server-side environment variables.

If you want, I can generate a single downloadable archive and provide it differently — tell me how you'd like to receive it.
```
