# 🤖 Persona Bot — AI-Powered Conversation Simulator

An AI-powered chatbot that uses Google's Gemini LLM to simulate conversations with **Hitesh Choudhary** and **Piyush Garg**. The bot closely mimics each person's communication style, teaching approach, and personality based on their publicly available content.

🔗 **Live Demo:** [https://persona-bot-cs2x.vercel.app](https://persona-bot-cs2x.vercel.app)

## ✨ Features

- 🎭 **Dual Persona Mode** — Switch between Hitesh Choudhary and Piyush Garg mid-conversation
- 🧠 **Gemini-Powered** — Uses Google Gemini 2.5 Flash for fast, intelligent responses
- 💬 **Hinglish Support** — Responses in natural Hinglish, just like the real creators
- 📝 **Markdown Rendering** — Bot responses are beautifully formatted with headings, bold, code blocks, and lists
- 🖼️ **Avatar Display** — Real profile pictures for each persona
- 🌙 **Dark Theme** — Sleek, modern dark UI built with Shadcn/UI components

## 🛠️ Tech Stack

| Layer    | Technology                          |
| -------- | ----------------------------------- |
| Frontend | React, Vite, Tailwind CSS, Shadcn/UI |
| Backend  | Node.js, Express.js                 |
| AI       | Google Gemini API (`@google/genai`) |

## 📦 Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- A [Google Gemini API Key](https://aistudio.google.com/apikey)

## 🚀 Setup & Installation

### 1. Clone the repository

```bash
git clone https://github.com/Sameer-ts-tech/Persona-Bot.git
cd Persona-Bot
```

### 2. Setup the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
```

> ⚠️ **Never commit your `.env` file.** It is already included in `.gitignore`.

### 3. Setup the Frontend

```bash
cd ../frontend
npm install
```

### 4. Run the Application

Open **two terminals**:

**Terminal 1 — Start the backend:**

```bash
cd backend
node server.js
```

**Terminal 2 — Start the frontend:**

```bash
cd frontend
npm run dev
```

The app will be available at `http://localhost:5173` (or the port Vite assigns).

## 🎮 Usage

1. Open the app in your browser.
2. Use the **dropdown** in the top-right to select a persona (Hitesh Choudhary or Piyush Garg).
3. Type your message and hit **Send**.
4. The bot will respond in the selected creator's unique style!

## 📁 Project Structure

```
Persona-Bot/
├── backend/
│   ├── server.js        # Express server with Gemini API integration
│   ├── .env             # API keys (not committed)
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx      # Main chat UI component
│   │   ├── index.css     # Tailwind + Shadcn styles
│   │   ├── components/ui/ # Shadcn UI components
│   │   └── lib/utils.js
│   ├── vite.config.js
│   ├── jsconfig.json
│   └── package.json
├── .gitignore
└── README.md
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---