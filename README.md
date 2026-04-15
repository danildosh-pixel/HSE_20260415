# 🎬 Anime Lesson Creator ✨

A beautiful, anime-styled single-page web application for creating foreign language lessons from movie subtitles.

## 🌟 Features

- **Anime-inspired UI** with pastel colors, glassmorphism cards, and sakura animations
- **Subtitle Input** - Paste your favorite anime/movie subtitles
- **Language Selection** - English, Spanish, French, Japanese
- **Lesson Generation**:
  - Key vocabulary with translations and romaji
  - Fill-in-the-blank exercises (cloze test)
  - Comprehension quiz questions
  - Role-play dialog in anime style
- **Save/Load** lessons to localStorage
- **Export/Import** lessons as JSON
- **XP System** - Track your learning progress with levels
- **Mascot Companion** - A cute fox that cheers you on! 🦊

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## 🎨 Design Features

- **Color Scheme**: Pastel peach (#FFB7B2), lavender (#E6E6FA), soft blue (#A0D6FF)
- **Dark Background**: #1A1A2E with neon accents
- **Fonts**: Inter for body text, M PLUS Rounded 1c for headings
- **Effects**: Glassmorphism cards, glowing borders, floating animations
- **Animations**: Sakura petals, pulsing buttons, XP bar shine

## 🔮 AI Integration Guide

The app includes a mock AI generator. To integrate real AI:

### OpenAI API

1. Get your API key from https://platform.openai.com/api-keys
2. Replace the `mockGenerateLesson` function in `src/App.tsx`:

```typescript
const generateLesson = async (subtitles: string, language: string) => {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${YOUR_API_KEY}`
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [{
        role: 'user',
        content: `Create a language lesson from these subtitles (${language}): ${subtitles}`
      }]
    })
  });
  const data = await response.json();
  return JSON.parse(data.choices[0].message.content);
};
```

### Local Models (Ollama)

```typescript
const response = await fetch('http://localhost:11434/api/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    model: 'llama2',
    prompt: `Create lesson from: ${subtitles}`,
    stream: false
  })
});
```

## 📁 Project Structure

```
/workspace
├── index.html          # HTML entry point
├── package.json        # Dependencies & scripts
├── tsconfig.json       # TypeScript config
├── vite.config.ts      # Vite config
└── src/
    ├── main.tsx        # React entry point
    ├── App.tsx         # Main component (all logic here)
    └── index.css       # All styles
```

## 🎮 Usage

1. **Enter Subtitles** - Paste text from your favorite anime scenes
2. **Select Language** - Choose your target learning language
3. **Click "Create Lesson"** - Watch the magic happen! ✨
4. **Study** - Review vocabulary, complete exercises, take the quiz
5. **Save** - Store lessons for later review
6. **Track XP** - Level up as you learn!

## 🌸 Anime Elements

- **Sakura Petals** - Falling cherry blossoms in the background
- **Mascot** - Cute fox companion with speech bubbles
- **Glassmorphism** - Frosted glass card design
- **Neon Glow** - Glowing buttons and borders
- **XP Bar** - Game-style progress tracking
- **Notification** - "Урок создан, сенпай!" message

## 📝 License

MIT - Made with 💖 for anime lovers everywhere

---

*Ganbatte, senpai! 頑張って！* 🎌✨
