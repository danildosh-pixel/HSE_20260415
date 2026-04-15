import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, BookOpen, Download, Upload, Save, Trash2, Film, Languages } from 'lucide-react';

// ============================================================================
// TYPES
// ============================================================================

interface Keyword {
  word: string;
  translation: string;
  romaji?: string;
}

interface ClozeSentence {
  sentence: string;
  answer: string;
  hint?: string;
}

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
}

interface DialogLine {
  speaker: string;
  text: string;
  avatar: string;
}

interface Lesson {
  id: string;
  title: string;
  language: string;
  createdAt: number;
  keywords: Keyword[];
  clozeSentences: ClozeSentence[];
  quizQuestions: QuizQuestion[];
  dialog: DialogLine[];
  xpEarned: number;
}

// ============================================================================
// AI INTEGRATION - REPLACE THIS SECTION WITH REAL API CALLS
// ============================================================================

/**
 * 🔮 AI INTEGRATION GUIDE
 * 
 * To use OpenAI API or any other AI service:
 * 
 * 1. Install axios or use fetch: npm install axios
 * 2. Get your API key from https://platform.openai.com/api-keys
 * 3. Replace the mockGenerateLesson function below with real API calls
 * 
 * Example OpenAI integration:
 * 
 * ```typescript
 * const response = await fetch('https://api.openai.com/v1/chat/completions', {
 *   method: 'POST',
 *   headers: {
 *     'Content-Type': 'application/json',
 *     'Authorization': `Bearer ${YOUR_API_KEY}`
 *   },
 *   body: JSON.stringify({
 *     model: 'gpt-4',
 *     messages: [{
 *       role: 'user',
 *       content: prompt
 *     }]
 *   })
 * });
 * const data = await response.json();
 * return JSON.parse(data.choices[0].message.content);
 * ```
 * 
 * For local models (Ollama, LM Studio):
 * ```typescript
 * const response = await fetch('http://localhost:11434/api/generate', {
 *   method: 'POST',
 *   headers: { 'Content-Type': 'application/json' },
 *   body: JSON.stringify({
 *     model: 'llama2',
 *     prompt: prompt,
 *     stream: false
 *   })
 * });
 * ```
 */

const mockGenerateLesson = async (subtitles: string, language: string): Promise<Omit<Lesson, 'id' | 'createdAt' | 'xpEarned'>> => {
  // Simulate AI processing delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Extract words from subtitles (simple parsing)
  const words = subtitles
    .replace(/[.,!?;:\n]/g, ' ')
    .split(' ')
    .filter(w => w.length > 3)
    .filter((w, i, arr) => arr.indexOf(w) === i)
    .slice(0, 10);

  // Mock translations based on language
  const translations: Record<string, Record<string, string>> = {
    english: {
      'hello': 'привет',
      'world': 'мир',
      'love': 'любовь',
      'friend': 'друг',
      'dream': 'мечта',
      'hope': 'надежда',
      'light': 'свет',
      'dark': 'тьма',
      'heart': 'сердце',
      'soul': 'душа',
    },
    spanish: {
      'hello': 'hola',
      'world': 'mundo',
      'love': 'amor',
      'friend': 'amigo',
      'dream': 'sueño',
      'hope': 'esperanza',
      'light': 'luz',
      'dark': 'oscuridad',
      'heart': 'corazón',
      'soul': 'alma',
    },
    french: {
      'hello': 'bonjour',
      'world': 'monde',
      'love': 'amour',
      'friend': 'ami',
      'dream': 'rêve',
      'hope': 'espoir',
      'light': 'lumière',
      'dark': 'obscurité',
      'heart': 'cœur',
      'soul': 'âme',
    },
    japanese: {
      'hello': 'こんにちは (konnichiwa)',
      'world': '世界 (sekai)',
      'love': '愛 (ai)',
      'friend': '友達 (tomodachi)',
      'dream': '夢 (yume)',
      'hope': '希望 (kibou)',
      'light': '光 (hikari)',
      'dark': '闇 (yami)',
      'heart': '心 (kokoro)',
      'soul': '魂 (tamashii)',
    },
  };

  const langKey = language.toLowerCase() as keyof typeof translations;
  const langTranslations = translations[langKey] || translations.english;

  // Generate keywords
  const keywords: Keyword[] = words.slice(0, 8).map(word => {
    const lowerWord = word.toLowerCase();
    const translation = langTranslations[lowerWord] || `[${language} translation]`;
    const romaji = language === 'Japanese' ? translation.split('(')[1]?.replace(')', '') : undefined;
    
    return {
      word: word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
      translation: translation.split('(')[0].trim(),
      romaji,
    };
  });

  // Generate cloze sentences from subtitles
  const sentences = subtitles
    .split(/[.!?]+/)
    .filter(s => s.trim().length > 20)
    .slice(0, 7);

  const clozeSentences: ClozeSentence[] = sentences.map(sentence => {
    const sentenceWords = sentence.trim().split(' ');
    if (sentenceWords.length < 5) {
      return {
        sentence: sentence.trim(),
        answer: 'unknown',
        hint: 'Look at the context',
      };
    }
    const blankIndex = Math.floor(Math.random() * (sentenceWords.length - 2)) + 1;
    const answer = sentenceWords[blankIndex];
    sentenceWords[blankIndex] = '_____';
    
    return {
      sentence: sentenceWords.join(' '),
      answer: answer.replace(/[^a-zA-Zа-яА-ЯёЁ\u3040-\u309F\u30A0-\u30FF]/g, ''),
      hint: `Starts with "${answer.charAt(0)}"`,
    };
  });

  // Generate quiz questions
  const quizQuestions: QuizQuestion[] = [
    {
      question: `What is the main theme of this dialogue?`,
      options: ['Friendship', 'Adventure', 'Romance', 'Mystery'],
      correctAnswer: 0,
    },
    {
      question: `Which emotion is expressed most frequently?`,
      options: ['Joy', 'Sadness', 'Determination', 'Fear'],
      correctAnswer: 2,
    },
    {
      question: `What can you infer about the characters?`,
      options: [
        'They are strangers',
        'They are close friends',
        'They are enemies',
        'They are family',
      ],
      correctAnswer: 1,
    },
  ];

  // Generate anime-style dialog
  const dialog: DialogLine[] = [
    {
      speaker: 'Character A',
      text: subtitles.split('\n')[0]?.slice(0, 100) || 'Hey, did you hear about the upcoming festival?',
      avatar: '🌸',
    },
    {
      speaker: 'Character B',
      text: subtitles.split('\n')[1]?.slice(0, 100) || 'Yes! I\'ve been waiting for it all year!',
      avatar: '✨',
    },
    {
      speaker: 'Character A',
      text: 'Let\'s go together and make some memories!',
      avatar: '🌸',
    },
    {
      speaker: 'Character B',
      text: 'It\'s a promise then! See you there!',
      avatar: '✨',
    },
  ];

  return {
    title: `Lesson from Subtitles #${Date.now().toString().slice(-4)}`,
    language,
    keywords,
    clozeSentences: clozeSentences.filter(c => c.answer !== 'unknown'),
    quizQuestions,
    dialog,
  };
};

// ============================================================================
// SAKURA ANIMATION COMPONENT
// ============================================================================

const SakuraPetals: React.FC = () => {
  const [petals, setPetals] = useState<Array<{ id: number; left: number; delay: number; duration: number }>>([]);

  useEffect(() => {
    const newPetals = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 7,
    }));
    setPetals(newPetals);
  }, []);

  return (
    <div className="sakura-container">
      {petals.map(petal => (
        <div
          key={petal.id}
          className="sakura-petal"
          style={{
            left: `${petal.left}%`,
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
          }}
        />
      ))}
    </div>
  );
};

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================

const App: React.FC = () => {
  // State
  const [subtitles, setSubtitles] = useState('');
  const [language, setLanguage] = useState('English');
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [savedLessons, setSavedLessons] = useState<Lesson[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState('');
  const [showNotification, setShowNotification] = useState(false);
  const [totalXP, setTotalXP] = useState(0);
  const [mascotHovered, setMascotHovered] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  // Load saved lessons from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('animeLessons');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSavedLessons(parsed);
        const xp = parsed.reduce((sum: number, lesson: Lesson) => sum + lesson.xpEarned, 0);
        setTotalXP(xp);
      } catch (e) {
        console.error('Failed to load lessons:', e);
      }
    }
  }, []);

  // Save lessons to localStorage
  useEffect(() => {
    localStorage.setItem('animeLessons', JSON.stringify(savedLessons));
  }, [savedLessons]);

  // Show notification
  const showNotificationMessage = useCallback((message: string) => {
    setNotification(message);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  }, []);

  // Generate lesson
  const handleGenerateLesson = async () => {
    if (!subtitles.trim()) {
      showNotificationMessage('Please enter some subtitles first! 📝');
      return;
    }

    setIsLoading(true);
    try {
      const lessonData = await mockGenerateLesson(subtitles, language);
      
      const newLesson: Lesson = {
        ...lessonData,
        id: Date.now().toString(),
        createdAt: Date.now(),
        xpEarned: lessonData.keywords.length * 10 + lessonData.clozeSentences.length * 5,
      };

      setCurrentLesson(newLesson);
      setTotalXP(prev => prev + newLesson.xpEarned);
      showNotificationMessage('Урок создан, сенпай! ✨');
    } catch (error) {
      showNotificationMessage('Oops! Something went wrong... 😿');
    } finally {
      setIsLoading(false);
    }
  };

  // Save current lesson
  const handleSaveLesson = () => {
    if (currentLesson && !savedLessons.find(l => l.id === currentLesson.id)) {
      setSavedLessons([...savedLessons, currentLesson]);
      showNotificationMessage('Lesson saved successfully! 💾');
    }
  };

  // Delete lesson
  const handleDeleteLesson = (id: string) => {
    setSavedLessons(savedLessons.filter(l => l.id !== id));
    if (currentLesson?.id === id) {
      setCurrentLesson(null);
    }
    showNotificationMessage('Lesson deleted 🗑️');
  };

  // Load lesson
  const handleLoadLesson = (lesson: Lesson) => {
    setCurrentLesson(lesson);
    showNotificationMessage('Lesson loaded! 📖');
  };

  // Export lessons
  const handleExport = () => {
    const dataStr = JSON.stringify(savedLessons, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `anime-lessons-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showNotificationMessage('Lessons exported! 📤');
  };

  // Import lessons
  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target?.result as string);
        if (Array.isArray(imported)) {
          setSavedLessons([...savedLessons, ...imported]);
          showNotificationMessage('Lessons imported successfully! 📥');
        }
      } catch {
        showNotificationMessage('Invalid file format! 😿');
      }
    };
    reader.readAsText(file);
  };

  // Handle quiz answer
  const handleQuizAnswer = (questionIndex: number, answerIndex: number) => {
    setQuizAnswers(prev => ({ ...prev, [questionIndex]: answerIndex }));
  };

  // XP percentage (max 1000 for display)
  const xpPercentage = Math.min((totalXP % 1000) / 10, 100);
  const xpLevel = Math.floor(totalXP / 1000) + 1;

  return (
    <>
      <SakuraPetals />
      
      {/* Notification */}
      <div className={`notification ${showNotification ? 'show' : ''}`}>
        {notification}
      </div>

      {/* Mascot */}
      <div 
        className="mascot-container"
        onMouseEnter={() => setMascotHovered(true)}
        onMouseLeave={() => setMascotHovered(false)}
      >
        <div 
          className="mascot"
          style={{
            transform: mascotHovered ? 'scale(1.2) rotate(10deg)' : 'scale(1)',
          }}
        >
          🦊
        </div>
        <div className="mascot-bubble">
          {mascotHovered ? 'Ganbatte, senpai! 💪' : 'Welcome! ✨'}
        </div>
      </div>

      <div className="container">
        {/* Header */}
        <header className="header fade-in-up">
          <h1>🎬 Anime Lesson Creator ✨</h1>
          <p style={{ marginTop: '10px', color: 'var(--color-blue)', fontFamily: 'var(--font-accent)' }}>
            Learn languages through your favorite anime! 🎌
          </p>
        </header>

        {/* XP Bar */}
        <div className="glass-card fade-in-up delay-1" style={{ marginBottom: '30px', padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span style={{ fontFamily: 'var(--font-accent)', fontWeight: 700 }}>
              Level {xpLevel} 🌟
            </span>
            <span style={{ color: 'var(--color-peach)' }}>
              {totalXP % 1000} / 1000 XP
            </span>
          </div>
          <div className="xp-bar-container">
            <div 
              className="xp-bar-fill" 
              style={{ width: `${xpPercentage}%` }}
            />
          </div>
        </div>

        {/* Input Section */}
        <div className="glass-card fade-in-up delay-2" style={{ padding: '30px', marginBottom: '30px' }}>
          <h2 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Film size={28} />
            Enter Subtitles
          </h2>
          
          <textarea
            className="anime-textarea"
            style={{ width: '100%', marginBottom: '20px' }}
            placeholder="Paste your anime subtitles here...&#10;&#10;Example:&#10;Hello, my friend!&#10;How are you today?&#10;I'm doing great, thanks!"
            value={subtitles}
            onChange={(e) => setSubtitles(e.target.value)}
            rows={8}
          />

          <div className="grid grid-2" style={{ marginBottom: '20px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontFamily: 'var(--font-accent)' }}>
                <Languages size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                Target Language
              </label>
              <select
                className="anime-select"
                style={{ width: '100%' }}
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="English">English 🇬🇧</option>
                <option value="Spanish">Spanish 🇪🇸</option>
                <option value="French">French 🇫🇷</option>
                <option value="Japanese">Japanese 🇯🇵</option>
              </select>
            </div>
          </div>

          <button
            className={`anime-btn anime-btn-primary pulsing`}
            onClick={handleGenerateLesson}
            disabled={isLoading}
            style={{
              width: '100%',
              opacity: isLoading ? 0.7 : 1,
              cursor: isLoading ? 'not-allowed' : 'pointer',
            }}
          >
            {isLoading ? (
              <span>Creating magic... ✨</span>
            ) : (
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                <Sparkles size={20} />
                Create Lesson
              </span>
            )}
          </button>
        </div>

        {/* Generated Lesson */}
        {currentLesson && (
          <div className="fade-in-up delay-3">
            {/* Lesson Header */}
            <div className="glass-card" style={{ padding: '20px', marginBottom: '30px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
                <div>
                  <h2 style={{ marginBottom: '5px' }}>{currentLesson.title}</h2>
                  <p style={{ color: 'var(--color-blue)' }}>
                    {currentLesson.language} • +{currentLesson.xpEarned} XP 🎉
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    className="anime-btn anime-btn-secondary"
                    onClick={handleSaveLesson}
                    disabled={savedLessons.some(l => l.id === currentLesson.id)}
                  >
                    <Save size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                    Save
                  </button>
                </div>
              </div>
            </div>

            {/* Keywords */}
            <div className="lesson-section glass-card fade-in-up delay-4" style={{ padding: '25px' }}>
              <h3 style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <BookOpen size={22} />
                Key Vocabulary ({currentLesson.keywords.length})
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                {currentLesson.keywords.map((keyword, index) => (
                  <div key={index} className="keyword-card">
                    <div className="keyword-word">{keyword.word}</div>
                    <div className="keyword-translation">{keyword.translation}</div>
                    {keyword.romaji && <div className="keyword-romaji">{keyword.romaji}</div>}
                  </div>
                ))}
              </div>
            </div>

            {/* Cloze Test */}
            <div className="lesson-section glass-card fade-in-up delay-4" style={{ padding: '25px' }}>
              <h3 style={{ marginBottom: '15px' }}>📝 Fill in the Blanks</h3>
              {currentLesson.clozeSentences.map((cloze, index) => (
                <div key={index} className="cloze-sentence">
                  {cloze.sentence.split('_____').map((part, i, arr) => (
                    <React.Fragment key={i}>
                      {part}
                      {i < arr.length - 1 && (
                        <span className="cloze-blank">{cloze.answer}</span>
                      )}
                    </React.Fragment>
                  ))}
                  <div style={{ marginTop: '8px', fontSize: '0.85rem', color: 'var(--color-blue)' }}>
                    💡 Hint: {cloze.hint}
                  </div>
                </div>
              ))}
            </div>

            {/* Quiz */}
            <div className="lesson-section glass-card fade-in-up delay-4" style={{ padding: '25px' }}>
              <h3 style={{ marginBottom: '15px' }}>❓ Comprehension Quiz</h3>
              {currentLesson.quizQuestions.map((question, qIndex) => (
                <div key={qIndex} style={{ marginBottom: '25px' }}>
                  <p style={{ marginBottom: '12px', fontWeight: 600 }}>
                    {qIndex + 1}. {question.question}
                  </p>
                  {question.options.map((option, oIndex) => {
                    const isSelected = quizAnswers[qIndex] === oIndex;
                    const isCorrect = oIndex === question.correctAnswer;
                    const showResult = quizAnswers[qIndex] !== undefined;
                    
                    let className = 'quiz-option';
                    if (showResult) {
                      if (isCorrect) className += ' correct';
                      else if (isSelected && !isCorrect) className += ' incorrect';
                    }
                    
                    return (
                      <div
                        key={oIndex}
                        className={className}
                        onClick={() => handleQuizAnswer(qIndex, oIndex)}
                        style={{
                          pointerEvents: showResult ? 'none' : 'auto',
                        }}
                      >
                        {option}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Dialog */}
            <div className="lesson-section glass-card fade-in-up delay-4" style={{ padding: '25px' }}>
              <h3 style={{ marginBottom: '15px' }}>🎭 Role-Play Dialog</h3>
              {currentLesson.dialog.map((line, index) => (
                <div key={index} className="dialog-line">
                  <div className="dialog-avatar">{line.avatar}</div>
                  <div className="dialog-content">
                    <div className="dialog-speaker">{line.speaker}</div>
                    <div className="dialog-text">{line.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Saved Lessons */}
        {savedLessons.length > 0 && (
          <div className="glass-card fade-in-up delay-4" style={{ padding: '25px', marginTop: '30px' }}>
            <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              📚 Saved Lessons ({savedLessons.length})
            </h3>
            
            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
              <button className="anime-btn anime-btn-secondary" onClick={handleExport}>
                <Download size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                Export All
              </button>
              
              <label className="anime-btn anime-btn-secondary" style={{ cursor: 'pointer' }}>
                <Upload size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                Import
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImport}
                  style={{ display: 'none' }}
                />
              </label>
            </div>

            <div className="grid grid-2">
              {savedLessons.map(lesson => (
                <div
                  key={lesson.id}
                  className="glass-card"
                  style={{ padding: '15px', cursor: 'pointer' }}
                  onClick={() => handleLoadLesson(lesson)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ flex: 1 }}>
                      <h4 style={{ marginBottom: '5px', color: 'var(--color-peach)' }}>
                        {lesson.title}
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--color-blue)' }}>
                        {lesson.language} • {new Date(lesson.createdAt).toLocaleDateString()}
                      </p>
                      <p style={{ fontSize: '0.85rem', marginTop: '5px' }}>
                        ⭐ {lesson.xpEarned} XP
                      </p>
                    </div>
                    <button
                      className="anime-btn anime-btn-secondary"
                      style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteLesson(lesson.id);
                      }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <footer style={{ textAlign: 'center', marginTop: '40px', padding: '20px', color: 'var(--color-blue)', opacity: 0.7 }}>
          <p style={{ fontFamily: 'var(--font-accent)' }}>
            Made with 💖 for anime lovers everywhere
          </p>
          <p style={{ fontSize: '0.85rem', marginTop: '5px' }}>
            🔮 AI Integration Ready - Check App.tsx comments for setup guide
          </p>
        </footer>
      </div>
    </>
  );
};

export default App;
