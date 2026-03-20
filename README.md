# AstroMind 🌌 — Space Exploration AI Chatbot

> A beautifully crafted AI chatbot purpose-built for exploring the cosmos — built for the Thinkly Labs Frontend Intern assignment.

## 🚀 Live Demo

**[https://astromind-chatbot.vercel.app](https://astromind-chatbot.vercel.app)**

---

## 🪐 What I Built

**AstroMind** is a space-themed AI chatbot powered by Google Gemini, designed to answer questions about astronomy, space missions, black holes, exoplanets, and everything in the cosmos.

### Why Space?

Space is universally captivating — it has depth (literally and figuratively), beautiful visuals, and infinite content. It's the perfect topic to build a chatbot that feels purpose-built rather than generic. The visual identity naturally lends itself to a dark, immersive UI with stars, gradients, and orbital animations.

---

## ✨ Features

- **Purpose-built AI persona** — "AstroMind" with a detailed system prompt covering all of astronomy
- **Animated starfield** — Multi-layer CSS star animation with nebula glows
- **Suggested questions** — 6 starter chips shown on empty state to guide first-time users
- **Typing indicator** — Pulsar-style animated dots while AI generates a response
- **Markdown rendering** — AI responses render `**bold**`, lists, code, and more
- **Error state** — Branded "Signal lost in deep space" error with retry button
- **Chat history** — Full conversation context sent to Gemini for coherent multi-turn chats
- **Keyboard shortcut** — `Enter` to send, `Shift+Enter` for new line
- **New Chat** — Clear conversation and start fresh
- **Fully responsive** — Works on mobile and desktop

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| AI | Google Gemini 1.5 Flash |
| Styling | Vanilla CSS + CSS Modules |
| Animations | CSS Keyframes |
| Deployment | Vercel |

---

## 🎨 Frontend Thinking

**Empty state**: Not just a blank screen — a hero section with orbital animations, a tagline, and 6 suggested questions to guide the user's first interaction.

**Loading state**: A dedicated `TypingIndicator` component with a galaxy avatar and three pulsing dots — matches the space theme.

**Error state**: Branded copy ("Signal lost in deep space"), subtle red glow, and a retry button scoped to the last message.

**Micro-details**:
- Floating logo animation
- Orbital ring on the logo and hero icon
- Send button only lights up when there's input
- Auto-scroll to latest message
- Input focuses automatically after response

---

## ⚙️ Getting Started

```bash
# Clone the repo
git clone https://github.com/yourusername/astromind-chatbot
cd astromind-chatbot

# Install dependencies
npm install

# Set up environment variables
echo "GEMINI_API_KEY=your_key_here" > .env.local

# Run locally
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to explore the cosmos.

---

## 🔑 Environment Variables

| Variable | Description |
|----------|-------------|
| `GEMINI_API_KEY` | Google Gemini API key from [aistudio.google.com](https://aistudio.google.com) |

---

## 📁 Project Structure

```
app/
├── api/chat/route.ts     # Gemini API route with space system prompt
├── page.tsx              # Main chat page with all state logic
├── page.module.css       # Page-level styles
├── layout.tsx            # Root layout + SEO metadata
└── globals.css           # Design system, animations, markdown styles

components/
├── StarField.tsx          # Animated CSS starfield background
├── MessageBubble.tsx      # Chat message with markdown rendering
├── TypingIndicator.tsx    # Pulsar-style loading indicator
└── SuggestedQuestions.tsx # Starter question chips
```

---

## 🌠 Sample Questions to Try

- *"What exactly happens at the event horizon of a black hole?"*
- *"Tell me about the Artemis missions and when humans will return to the Moon"*
- *"What did the James Webb Space Telescope discover?"*
- *"How does a star die, and what's the difference between a neutron star and a black hole?"*
- *"Is there really a possibility of life on Europa?"*
