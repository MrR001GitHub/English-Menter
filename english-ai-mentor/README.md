# English AI Mentor 🤖📚

A complete AI-powered English learning mentor web application designed specifically for Malayalam-speaking users to improve their English speaking, grammar, and vocabulary through conversation.

## Features ✨

*   **AI Chat Mentor:** Talk with an AI tutor that corrects your grammar, provides clear explanations in English (and understands Malayalam), and suggests better alternatives.
*   **Speaking Practice:** Practice your pronunciation with real-time text-to-speech feedback and browser speech recognition.
*   **Vocabulary Builder:** Learn new words daily with meanings, pronunciations, and Malayalam translations.
*   **Progress Dashboard:** Track your learning streak, words learned, grammar corrections, and weekly activity.

## Tech Stack 🛠️

*   **Frontend:** Next.js 15 (App Router), React, TailwindCSS, Framer Motion, Recharts, Lucide Icons.
*   **Backend:** Node.js, Express, OpenAI API.
*   **Speech:** Browser native SpeechRecognition API and SpeechSynthesis API.

## Project Structure 📁

\`\`\`text
english-ai-mentor/
├── backend/                  # Node.js/Express API
│   ├── .env.example          # Environment variables template
│   ├── package.json          # Backend dependencies
│   └── server.js             # Main backend server code
├── frontend/                 # Next.js Application
│   ├── package.json          # Frontend dependencies
│   ├── postcss.config.mjs    # PostCSS configs
│   ├── tailwind.config.mjs   # Tailwind configs
│   ├── jsconfig.json
│   ├── next.config.mjs       # Next JS config
│   ├── public/               
│   └── src/
│       ├── app/              # Next.js App Router pages
│       │   ├── globals.css   # Main stylesheet with beautiful UI themes
│       │   ├── layout.js     # Top-level layout and Sidebar
│       │   ├── page.js       # Home Page Dashboard
│       │   ├── chat/         # AI Chat mentor page
│       │   ├── speaking/     # Voice conversation module
│       │   ├── vocabulary/   # Daily vocabulary builder
│       │   └── dashboard/    # User learning tracking module
│       └── components/       # Shared UI components
│           └── Sidebar.jsx   # Global sidebar navigation
└── prompts/                  # AI System configuration
    └── system_prompt.txt     # The core prompt giving the AI its personality
\`\`\`

## Quick Start Guide 🚀

To get this project running locally on your machine, you'll need two terminals open: one for the backend and one for the frontend.

### 1. Prerequisites
- Node.js installed (v18+)
- An OpenAI API Key

### 2. Setting up the Backend
1. Open a terminal and navigate to the backend folder:
   \`\`\`bash
   cd backend
   \`\`\`
2. Install the dependencies:
   \`\`\`bash
   npm install
   \`\`\`
3. Set up the environment variables:
   - Copy \`.env.example\` to a new file named \`.env\`.
   - Add your OpenAI API Key into the \`.env\` file:
     \`\`\`
     OPENAI_API_KEY=your_actual_key_here
     \`\`\`
4. Start the backend server:
   \`\`\`bash
   npm run dev
   \`\`\`
   *(The server should start on port 5000)*

### 3. Setting up the Frontend
1. Open a **second** terminal and navigate to the frontend folder:
   \`\`\`bash
   cd frontend
   \`\`\`
2. Install the dependencies:
   \`\`\`bash
   npm install
   \`\`\`
3. Start the Next.js development server:
   \`\`\`bash
   npm run dev
   \`\`\`
4. Open your browser and go to: [http://localhost:3000](http://localhost:3000)

## Troubleshooting 💡
*   **Speech Recognition isn't working:** Ensure you are using Google Chrome or Edge and that you have granted microphone permissions when prompted. The SpeechRecognition API may have limited support in Firefox or Safari.
*   **Chat Mentor isn't responding:** Double-check that your backend is running on `http://localhost:5000` and that you've correctly added your `OPENAI_API_KEY` in the backend `.env` file.
