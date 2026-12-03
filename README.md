<div align="center">

# 🌍 AI Language Tutor

**Learn languages through interactive lessons, speech practice, quizzes and AI-assisted storytelling.**

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Runtime-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?style=for-the-badge&logo=express&logoColor=white)
![Google Cloud](https://img.shields.io/badge/Google_Cloud-Speech_APIs-4285F4?style=for-the-badge&logo=googlecloud&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-Optional-412991?style=for-the-badge&logo=openai&logoColor=white)
[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Website-00C853?style=for-the-badge&logo=vercel&logoColor=white)](https://ai-language-tutor-sepia.vercel.app/)
> **Demo Mode:** Lessons, quizzes and template-based stories are available. Cloud speech services and generative AI require additional API configuration. The free backend may take longer to respond after inactivity.

[Features](#features) · [Architecture](#architecture) · [Getting Started](#getting-started) · [API Reference](#api-reference) · [Roadmap](#roadmap)

</div>

---

## Overview

AI Language Tutor is a full-stack educational web application that combines language-learning exercises with cloud speech services and optional generative AI.

Learners can select a language, practice phrases, record spoken responses, answer translation quizzes and generate short stories for listening practice.

The project explores React component architecture, REST APIs, external AI service integration, browser audio recording and algorithmic text comparison. It is a learning-oriented prototype rather than a production language-learning service.

---

## Features

| Feature | Implementation |
| --- | --- |
| 🌐 Multilingual Lessons | Phrase and translation exercises for four languages, organized into three difficulty levels. |
| 🧠 Adaptive Difficulty | Adjusts lesson difficulty using recent pronunciation similarity scores. |
| 🎙️ Speech Practice | Records microphone audio and requests transcription through Google Cloud Speech-to-Text. |
| 🗣️ Browser Speech Recognition | Uses browser recognition as a fallback when a server transcript is unavailable. |
| 📊 Pronunciation Feedback | Compares recognized text with the expected phrase using Levenshtein distance. |
| 📝 Translation Quizzes | Randomized multiple-choice exercises with immediate feedback. |
| 🤖 AI Story Generation | Optional OpenAI integration using `gpt-4o-mini`, with a fixed template when no OpenAI key is configured. |
| 🔊 Story Narration | Google Cloud Text-to-Speech returns MP3 audio for browser playback. |
| 📈 Local Progress | Stores the selected language, difficulty and recent speech scores in browser local storage. |

### Supported Languages

| Language | Code | Configured TTS Voice |
| --- | --- | --- |
| 🇬🇧 English | `en` | `en-US-Wavenet-D` |
| 🇪🇸 Spanish | `es` | `es-ES-Wavenet-A` |
| 🇫🇷 French | `fr` | `fr-FR-Wavenet-A` |
| 🇩🇪 German | `de` | `de-DE-Wavenet-A` |

The bundled datasets contain six lesson phrases per language (two per difficulty) and four quiz entries per language. English exercises currently use English phrases and English answers.

---

## Tech Stack

### Frontend

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

### Backend

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![JSON](https://img.shields.io/badge/JSON-000000?style=for-the-badge&logo=json&logoColor=white)

### Cloud & Artificial Intelligence

![Google Cloud](https://img.shields.io/badge/Google_Cloud-4285F4?style=for-the-badge&logo=googlecloud&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-412991?style=for-the-badge&logo=openai&logoColor=white)

| Layer | Technologies |
| --- | --- |
| Frontend | React 18, JavaScript, CSS, Create React App |
| Backend | Node.js, Express 4, Axios, dotenv, CORS, body-parser |
| Speech Recognition | Google Cloud Speech-to-Text REST API |
| Speech Synthesis | Google Cloud Text-to-Speech REST API |
| Generative AI | OpenAI Chat Completions API (Optional) |
| Browser APIs | MediaRecorder, Web Speech API, Fetch, Local Storage |
| Data | Static JSON and JavaScript datasets |
| Version Control | Git & GitHub |

---

## Architecture

```mermaid
flowchart TD
    U[Learner] --> F[React Frontend]
    F --> L[Lesson Engine and Text Similarity Scoring]
    F --> Q[Translation Quizzes]
    F --> S[Story Generator and Audio Player]
    F <--> P[Browser Local Storage]
    L --> R[Browser Recording and Speech Recognition]
    F -->|HTTP JSON| B[Express REST API]
    B --> D[JSON Lesson Dataset]
    B --> T[Google Cloud Text-to-Speech]
    B --> ST[Google Cloud Speech-to-Text]
    B --> O[OpenAI API - Optional]
```

The frontend initially loads a bundled dataset and attempts to merge language entries returned by the backend.

The Express server handles external API calls, so service keys need not be exposed to the browser. Pronunciation similarity is calculated on the client rather than through a dedicated scoring endpoint.

---

## How It Works

### 1. Pronunciation Scoring

The application uses the **Levenshtein Distance Algorithm** to calculate similarity between the expected phrase and the recognized speech.

1. Select a lesson and record the displayed phrase.
2. The frontend encodes recorded audio in Base64.
3. Audio is sent to Google Cloud Speech-to-Text through the backend.
4. A server transcript is preferred, while browser recognition is also attempted.
5. The expected phrase and transcript are normalized.
6. Levenshtein distance calculates the difference between the two strings.
7. The similarity score is displayed as a percentage.

### Scoring Formula

```text
score = max(0, 1 - edit_distance / max(expected_length, transcript_length, 1))
```

An empty transcript produces a score of zero. A normalized exact match receives a score of 100%.

**Note:** This algorithm measures text similarity. It does not directly assess phonemes, accent quality, pitch or acoustic pronunciation accuracy.

### 2. Adaptive Learning

The application retains up to 50 scores in local storage. Once at least three scores are present, it evaluates the average of the most recent five scores (or fewer if only three or four exist).

| Recent Mean Score | Difficulty Adjustment |
| --- | --- |
| Above 80% | Increase difficulty by one level |
| Below 50% | Decrease difficulty by one level |
| 50%–80%, inclusive | Maintain current difficulty |

Available difficulty levels:

- 🟢 Easy
- 🟡 Medium
- 🔴 Hard

Scores are currently shared across languages within the same browser.

### 3. AI Story Generation

Users can enter a topic or prompt to generate a short story for language practice.

The backend supports optional integration with the OpenAI API using the `gpt-4o-mini` model.

When an OpenAI API key is not configured, the application returns a fixed English-language story template with a language label.

### 4. Text-to-Speech

Generated stories can be converted into audio using Google Cloud Text-to-Speech.

The generated MP3 audio allows learners to listen to stories and practice language comprehension.

### 5. Interactive Quizzes

The application provides randomized translation-based multiple-choice questions with immediate feedback.

Questions are selected from a bundled dataset rather than generated dynamically by AI.

---

## Project Structure

```text
AI-Language-Tutor/
│
├── backend/
│   ├── index.js
│   ├── dataset.json
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Chatbot.js
│   │   │   ├── LessonEngine.js
│   │   │   └── Quiz.js
│   │   │
│   │   ├── data/
│   │   │   └── multiLanguageDataset.js
│   │   │
│   │   ├── utils/
│   │   │   └── pronunciation.js
│   │   │
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   │
│   └── package.json
│
├── create-zip.sh
└── README.md
```

### Important Files

| File | Purpose |
| --- | --- |
| `App.js` | Main application interface and user preferences |
| `LessonEngine.js` | Speech recording, similarity scoring and adaptive learning |
| `Chatbot.js` | Story generation and audio narration |
| `Quiz.js` | Interactive translation quiz interface |
| `pronunciation.js` | Text normalization and Levenshtein distance |
| `multiLanguageDataset.js` | Frontend multilingual learning dataset |
| `dataset.json` | Backend lesson and quiz dataset |
| `backend/index.js` | Express server and REST API endpoints |

---

## Getting Started

### Prerequisites

Before running the project, ensure you have:

- Node.js and npm
- Git
- A modern web browser
- Microphone access
- Google Cloud account for speech features
- OpenAI API key (optional)

### Step 1: Clone the Repository

```bash
git clone https://github.com/dvijdhake01/AI-Language-Tutor.git
cd AI-Language-Tutor
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the `backend` directory.

```env
PORT=4000
GOOGLE_API_KEY=your_google_cloud_api_key
OPENAI_API_KEY=
```

| Variable | Description |
| --- | --- |
| `PORT` | Backend server port |
| `GOOGLE_API_KEY` | Required by the implemented Google Cloud speech routes |
| `OPENAI_API_KEY` | Optional API key for AI story generation |
| `GOOGLE_APPLICATION_CREDENTIALS_JSON` | Optional legacy configuration; service-account token authentication is not fully implemented in the speech routes |

Enable the following APIs in your Google Cloud project:

- Cloud Speech-to-Text API
- Cloud Text-to-Speech API

Configure billing where required and restrict your API key appropriately.

**Never commit your actual API keys or credentials to GitHub.**

### Step 4: Start the Backend

```bash
npm start
```

The backend runs at:

```text
http://localhost:4000
```

Health check endpoint:

```text
http://localhost:4000/api/health
```

Expected response:

```json
{
  "ok": true
}
```

The health endpoint confirms server availability but does not validate external API credentials.

### Step 5: Install Frontend Dependencies

Open another terminal from the repository root.

```bash
cd frontend
npm install
```

The current frontend startup script references `cross-env`. If the dependency is missing, install it using:

```bash
npm install --save-dev cross-env@7
```

### Step 6: Start the Frontend

```bash
npm start
```

Alternatively:

```bash
npx react-scripts start
```

Open the application in your browser:

```text
http://localhost:3000
```

Keep both frontend and backend terminals running.

If the build reports a missing `public/index.html`, restore the required Create React App HTML entry document containing a `root` element.

---

## Usage

1. Open the application in your browser.
2. Select your preferred language.
3. Choose a difficulty level.
4. Read the displayed phrase and translation.
5. Allow microphone access.
6. Click **Start Recording** and speak the phrase.
7. Click **Stop & Score**.
8. Review your similarity score and feedback.
9. Practice using translation quizzes.
10. Enter a story prompt and listen to the generated narration.

Without cloud credentials, bundled lessons and quizzes remain available. Cloud transcription and narration require a valid Google Cloud API key.

Browser speech recognition may still work where supported.

---

## API Reference

Base URL:

```text
http://localhost:4000/api
```

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/health` | Check backend server status |
| GET | `/dataset` | Retrieve multilingual lesson data |
| POST | `/stt` | Convert recorded speech into text |
| POST | `/tts` | Convert text into MP3 audio |
| POST | `/generate-story` | Generate a short learning story |

### Speech-to-Text API

```http
POST /api/stt
```

Request fields:

- `audioBase64`
- `sampleRateHertz` (optional)
- `encoding` (optional)
- `languageCode` (optional)

Response fields:

- `transcripts`
- `raw`

The server defaults to `LINEAR16`, 16000 Hz and `en-US`. The current recording client instead requests `WEBM_OPUS` at 48000 Hz.

Actual recording formats depend on browser support.

### Text-to-Speech API

```http
POST /api/tts
```

Example request:

```json
{
  "text": "Bonjour",
  "voice": "fr-FR-Wavenet-A"
}
```

Example using cURL:

```bash
curl -X POST http://localhost:4000/api/tts \
  -H "Content-Type: application/json" \
  -d '{"text":"Bonjour","voice":"fr-FR-Wavenet-A"}'
```

The response contains Base64-encoded MP3 audio in the `audioContent` field.

Default configuration:

- Voice: `en-US-Wavenet-D`
- Speaking rate: `1.0`
- Pitch: `0`

### Story Generation API

```http
POST /api/generate-story
```

Example request:

```json
{
  "prompt": "A visit to a cafe",
  "targetLanguage": "French",
  "difficulty": "easy"
}
```

Example using cURL:

```bash
curl -X POST http://localhost:4000/api/generate-story \
  -H "Content-Type: application/json" \
  -d '{"prompt":"A visit to a cafe","targetLanguage":"French","difficulty":"easy"}'
```

Response fields:

- `story`
- `raw`

The story API defaults to English and easy difficulty.

The server returns HTTP 400 for missing required fields and HTTP 500 when a speech or generation operation fails. If reading the dataset fails, a minimal English/Spanish metadata response is returned.

---

## Build and Deployment

### Build the Frontend

```bash
cd frontend
npm run build
```

This creates an optimized React production build.

### Potential Hosting Platforms

| Component | Hosting Platforms |
| --- | --- |
| Frontend | Vercel, Netlify, Firebase Hosting |
| Backend | Google Cloud Run, Render |
| External Services | Google Cloud APIs, OpenAI API |

### Before Public Deployment

- Replace hardcoded localhost backend URLs in `App.js`, `Chatbot.js` and `LessonEngine.js` with a configurable API base URL.
- Configure environment variables securely.
- Enable HTTPS for microphone access.
- Restrict CORS to trusted frontend origins.
- Validate user inputs and request sizes.
- Implement authentication and API rate limiting.
- Test external API integrations.
- Configure API quotas and billing alerts.

A live deployment URL will be added after successful deployment and validation.

---

## Testing and Known Limitations

### Manual Testing Checklist

- [ ] Backend health endpoint returns HTTP 200.
- [ ] All four languages display correctly.
- [ ] Language lessons load successfully.
- [ ] Translation quizzes provide appropriate feedback.
- [ ] Microphone permissions are handled correctly.
- [ ] Speech recognition generates transcripts.
- [ ] Pronunciation similarity scores are calculated correctly.
- [ ] Adaptive difficulty works at the documented thresholds.
- [ ] Story generation works with and without an OpenAI key.
- [ ] Text-to-speech generates playable audio.
- [ ] Progress remains available after page reload.
- [ ] Network and API errors are handled appropriately.

### Current Limitations

- Speech recording currently stops before final audio chunks are guaranteed to be available.
- Browser recognition may start even when server transcription succeeds.
- Recognition language codes need explicit locale mapping.
- Audio recording format support varies across browsers.
- Pronunciation scoring is based on text similarity rather than acoustic analysis.
- Progress is stored locally instead of in a centralized database.
- Automated test scripts are not currently declared in the inspected package manifests.
- User authentication and production API access controls are not implemented.
- Frontend API URLs require configuration before deployment.

---

## Security and Privacy

API keys and cloud credentials must remain on the backend.

Add the following entries to your `.gitignore` file:

```gitignore
node_modules/
build/
.env
.env.*
!.env.example
gcloud-key.json
language-tutor.zip
```

### Security Recommendations

- Never expose API keys in frontend JavaScript.
- Never upload `.env` files to GitHub.
- Restrict Google Cloud API keys.
- Rotate credentials if they are accidentally exposed.
- Validate incoming requests.
- Implement API rate limiting.
- Use HTTPS in production.
- Monitor cloud API usage and billing.

Audio is sent to the backend and onward to Google Cloud when cloud transcription is used. Story prompts are sent to OpenAI when its integration is enabled.

Avoid submitting sensitive personal information or private recordings.

The existing `create-zip.sh` utility does not explicitly exclude secrets or Git history. Review its exclusion rules before distributing project archives.

---

## Learning Outcomes

Through this project, I explored:

- Full-stack web application development.
- React component-based architecture.
- REST API development using Node.js and Express.
- Google Cloud API integration.
- Generative AI integration.
- Browser audio recording and speech recognition.
- Levenshtein distance and string similarity algorithms.
- Adaptive learning logic.
- Local storage and application state management.
- Environment variable configuration.
- API security and deployment considerations.
- Git and GitHub version control.

---

## Roadmap

### Future Enhancements

- [ ] Fix audio recording timing and locale mapping.
- [ ] Improve frontend configuration.
- [ ] Improve mobile responsiveness and accessibility.
- [ ] Add Hindi and Marathi language support.
- [ ] Expand vocabulary and lesson datasets.
- [ ] Add user authentication.
- [ ] Integrate a database for persistent progress.
- [ ] Build a personalized learning dashboard.
- [ ] Add daily learning streaks.
- [ ] Introduce achievements and rewards.
- [ ] Add AI-powered conversational practice.
- [ ] Implement phoneme-aware pronunciation assessment.
- [ ] Add automated unit and integration tests.
- [ ] Configure GitHub Actions for CI/CD.
- [ ] Deploy the application publicly.

---

## Contributing

Contributions, suggestions and bug reports are welcome!

1. Fork the repository.
2. Create a feature branch.

```bash
git checkout -b feature/new-feature
```

3. Commit your changes.

```bash
git commit -m "feat: add new feature"
```

4. Push your branch.

```bash
git push origin feature/new-feature
```

5. Open a pull request.

Please include relevant testing details and never commit API credentials or private recordings.

Report issues here:

[GitHub Issues](https://github.com/dvijdhake01/AI-Language-Tutor/issues)

---

## License

The backend package metadata declares the MIT License.

A repository-wide license has not been independently verified. Confirm the intended project-wide license before distributing or reusing the project under specific terms.

---

## Author

<div align="center">

### 👨‍💻 Dvij Dhake

**Computer Engineering Student**

Trinity College of Engineering and Research, Pune

Full Stack Development | Cloud Computing | Artificial Intelligence

[![GitHub](https://img.shields.io/badge/GitHub-dvijdhake01-181717?style=for-the-badge&logo=github)](https://github.com/dvijdhake01)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Dvij_Dhake-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/dvijdhake01/)
[![Google Skills](https://img.shields.io/badge/Google_Skills-View_Profile-4285F4?style=for-the-badge&logo=googlecloud&logoColor=white)](https://www.skills.google/public_profiles/d3f76464-624f-49cb-9af1-096fed7d2ba1)

</div>

---

<div align="center">

### ⭐ Support This Project

If you find this project interesting or helpful, consider giving it a star!

![GitHub Stars](https://img.shields.io/github/stars/dvijdhake01/AI-Language-Tutor?style=for-the-badge)
![GitHub Forks](https://img.shields.io/github/forks/dvijdhake01/AI-Language-Tutor?style=for-the-badge)
![GitHub Last Commit](https://img.shields.io/github/last-commit/dvijdhake01/AI-Language-Tutor?style=for-the-badge)

**Built for learning, experimentation and hands-on experience with AI and cloud technologies.**

**Always Learning. Always Building. 🚀**

</div>
