
import { useState } from "react";
import {
  LayoutDashboard,
  ScanText,
  History,
  Info,
  BrainCircuit,
  Sparkles,
  Menu,
  X,
  ArrowRight,
  WandSparkles,
  Activity,
  Type,
  AlignLeft,
  Clock3,
  Copy,
  Download,
  Trash2,
  RefreshCw,
  ChevronRight,
  Smile,
  FileText,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

import "./App.css";

// ALL 20 EMOTION DESCRIPTIONS

const MOODS = {
  Happy: {
    emoji: "😊",
    color: "green",
    description: "Your sentence expresses happiness, joy, and positivity."
  },
  Sad: {
    emoji: "😢",
    color: "blue",
    description: "Your sentence expresses sadness, emotional pain, or disappointment."
  },
  Angry: {
    emoji: "😡",
    color: "red",
    description: "Your sentence expresses anger, irritation, or strong displeasure."
  },
  Excited: {
    emoji: "🤩",
    color: "purple",
    description: "Your sentence expresses excitement, enthusiasm, and anticipation."
  },
  Bored: {
    emoji: "😴",
    color: "orange",
    description: "Your sentence expresses boredom, disinterest, or lack of stimulation."
  },
  Anxious: {
    emoji: "😰",
    color: "orange",
    description: "Your sentence expresses worry, nervousness, uncertainty, or overthinking."
  },
  Fearful: {
    emoji: "😨",
    color: "red",
    description: "Your sentence expresses fear, fright, or concern about possible danger."
  },
  Calm: {
    emoji: "😌",
    color: "green",
    description: "Your sentence expresses peace, relaxation, comfort, and inner balance."
  },
  Confused: {
    emoji: "😕",
    color: "blue",
    description: "Your sentence expresses confusion, uncertainty, or difficulty understanding something."
  },
  Surprised: {
    emoji: "😲",
    color: "purple",
    description: "Your sentence expresses shock, amazement, or an unexpected reaction."
  },
  Hopeful: {
    emoji: "🌈",
    color: "green",
    description: "Your sentence expresses hope, optimism, and belief in a better future."
  },
  Lonely: {
    emoji: "🥺",
    color: "blue",
    description: "Your sentence expresses loneliness, isolation, or a desire for companionship."
  },
  Grateful: {
    emoji: "🙏",
    color: "green",
    description: "Your sentence expresses thankfulness, appreciation, and gratitude."
  },
  Frustrated: {
    emoji: "😣",
    color: "red",
    description: "Your sentence expresses frustration, difficulty, or feeling stuck."
  },
  Disappointed: {
    emoji: "😞",
    color: "blue",
    description: "Your sentence expresses dissatisfaction, sadness, or unmet expectations."
  },
  Proud: {
    emoji: "🏆",
    color: "purple",
    description: "Your sentence expresses pride, confidence, and satisfaction in personal achievements."
  },
  Guilty: {
    emoji: "😔",
    color: "blue",
    description: "Your sentence expresses guilt, regret, or responsibility for a mistake."
  },
  Jealous: {
    emoji: "😒",
    color: "orange",
    description: "Your sentence expresses jealousy, envy, or insecurity about another person's advantages."
  },
  Loved: {
    emoji: "❤️",
    color: "red",
    description: "Your sentence expresses affection, care, belonging, and emotional support."
  },
  Curious: {
    emoji: "🤔",
    color: "purple",
    description: "Your sentence expresses curiosity, interest, and a desire to learn or discover."
  }
};

// SIDEBAR

function Sidebar({ activePage, setActivePage, mobileOpen, setMobileOpen }) {
  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Text Analyzer", icon: ScanText },
    { name: "History", icon: History },
    { name: "About", icon: Info }
  ];

  return (
    <>
      {mobileOpen && (
        <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} />
      )}

      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><BrainCircuit size={25} /></div>
          <div>
            <h2>TextMind<span> AI</span></h2>
            <small>TEXT INTELLIGENCE</small>
          </div>
          <button className="mobile-close" onClick={() => setMobileOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav>
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                className={`nav-item ${activePage === item.name ? "active" : ""}`}
                onClick={() => {
                  setActivePage(item.name);
                  setMobileOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
                {activePage === item.name && <ChevronRight size={16} className="nav-arrow" />}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-promo">
            <Sparkles size={22} />
            <h4>Smart Text Analysis</h4>
            <p>Understand your words with intelligent text insights.</p>
          </div>
          <div className="sidebar-footer">
            <div className="avatar">TM</div>
            <div><strong>TextMind AI</strong><small>Student Edition</small></div>
          </div>
        </div>
      </aside>
    </>
  );
}

// HEADER

function Header({ activePage, setMobileOpen }) {
  return (
    <header className="top-header">
      <div className="header-left">
        <button className="menu-button" onClick={() => setMobileOpen(true)}>
          <Menu size={22} />
        </button>
        <div>
          <span className="breadcrumb">Workspace / </span>
          <strong>{activePage}</strong>
        </div>
      </div>
      <div className="header-right">
        <div className="status-indicator"><span className="status-dot" />AI Workspace</div>
        <div className="header-avatar">TM</div>
      </div>
    </header>
  );
}

// MOOD CARD

function MoodCard({ mood }) {
  const details = MOODS[mood] || {
    emoji: "🧠",
    color: "blue",
    description: "Your text has been analyzed. The predicted emotion is not yet included in the emotion description list."
  };

  return (
    <div className={`result-card mood-card ${details.color}`}>
      <div className="card-heading">
        <div>
          <span className="eyebrow">AI MOOD DETECTION</span>
          <h3>Detected Mood</h3>
        </div>
        <div className="card-icon"><BrainCircuit size={20} /></div>
      </div>

      <div className="mood-content">
        <div className="mood-emoji">{details.emoji}</div>
        <div>
          <h2>{mood}</h2>
          <p>{details.description}</p>
        </div>
      </div>

      <div className="mood-footer">
        <CheckCircle2 size={16} />
        Mood analysis complete
      </div>
    </div>
  );
}

// STATISTICS CARDS

function StatisticsCards({ result }) {
  const cards = [
    { title: "Total Words", value: result.words, icon: Type, color: "purple" },
    { title: "Characters", value: result.characters, icon: AlignLeft, color: "blue" },
    { title: "Sentences", value: result.sentences, icon: FileText, color: "orange" },
    { title: "Reading Time", value: `${result.readingTime}s`, icon: Clock3, color: "green" }
  ];

  return (
    <div className="statistics-grid">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div className="stat-card" key={card.title}>
            <div className={`stat-icon ${card.color}`}><Icon size={21} /></div>
            <span>{card.title}</span>
            <h2>{card.value}</h2>
            <small>Text analysis result</small>
          </div>
        );
      })}
    </div>
  );
}

// VOWEL ANALYZER

function VowelAnalyzer({ result }) {
  const vowels = ["a", "e", "i", "o", "u"];

  return (
    <div className="panel vowel-panel">
      <div className="panel-header">
        <div><span className="eyebrow">LETTER ANALYTICS</span><h3>Vowel Analysis</h3></div>
        <div className="panel-icon purple-icon"><Type size={20} /></div>
      </div>

      <div className="vowel-summary">
        <div><span>Total Vowels</span><h1>{result.totalVowels}</h1></div>
        <div><span>Consonants</span><h1>{result.totalConsonants}</h1></div>
      </div>

      <div className="vowel-list">
        {vowels.map((vowel) => {
          const count = result.vowelCounts[vowel] || 0;
          const percentage = result.totalVowels ? (count / result.totalVowels) * 100 : 0;

          return (
            <div className="vowel-item" key={vowel}>
              <div className="vowel-letter">{vowel.toUpperCase()}</div>
              <div className="vowel-progress">
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${percentage}%` }} />
                </div>
              </div>
              <strong>{count}</strong>
            </div>
          );
        })}
      </div>

      <div className="vowel-total">
        Vowel percentage
        <strong>{result.characters ? ((result.totalVowels / result.characters) * 100).toFixed(1) : 0}%</strong>
      </div>
    </div>
  );
}

// WORD FREQUENCY

function WordFrequency({ result }) {
  const maxCount = Math.max(1, ...result.topWords.map((item) => item[1]));

  return (
    <div className="panel">
      <div className="panel-header">
        <div><span className="eyebrow">WORD INSIGHTS</span><h3>Most Used Words</h3></div>
        <div className="panel-icon blue-icon"><Activity size={20} /></div>
      </div>

      {result.topWords.length > 0 ? (
        <div className="word-list">
          {result.topWords.map(([word, count]) => (
            <div className="word-row" key={word}>
              <span>{word}</span>
              <div className="word-progress">
                <div className="progress-track">
                  <div className="word-fill" style={{ width: `${(count / maxCount) * 100}%` }} />
                </div>
              </div>
              <strong>{count}</strong>
            </div>
          ))}
        </div>
      ) : (
        <p className="empty-message">No significant words found.</p>
      )}

      <div className="word-footer">
        Average word length
        <strong>{result.averageWordLength} characters</strong>
      </div>
    </div>
  );
}

// TEXT INSIGHTS

function InsightsPanel({ result }) {
  return (
    <div className="panel insights-panel">
      <div className="panel-header">
        <div><span className="eyebrow">SMART FEEDBACK</span><h3>Text Quality Insights</h3></div>
        <div className="panel-icon orange-icon"><WandSparkles size={20} /></div>
      </div>

      {result.insights.map((insight, index) => (
        <div className="insight-item" key={index}>
          <div className="insight-check"><CheckCircle2 size={17} /></div>
          <p>{insight}</p>
        </div>
      ))}

      <div className="repeated-box">
        <strong>Repeated words</strong>
        <p>
          {result.repeatedWords.length
            ? result.repeatedWords.map(([word, count]) => `${word} (${count})`).join(", ")
            : "No repeated words found."}
        </p>
      </div>
    </div>
  );
}

// HISTORY PANEL

function HistoryPanel({ history, onClear, onSelect }) {
  return (
    <div className="panel history-panel">
      <div className="panel-header">
        <div><span className="eyebrow">RECENT ACTIVITY</span><h3>Analysis History</h3></div>
        {history.length > 0 && (
          <button className="text-button" onClick={onClear}><Trash2 size={15} /> Clear</button>
        )}
      </div>

      {history.length > 0 ? (
        history.slice(0, 5).map((item) => (
          <button className="history-item" key={item.id} onClick={() => onSelect(item)}>
            <span className="history-emoji">{MOODS[item.mood]?.emoji || "🧠"}</span>
            <span className="history-text"><strong>{item.text}</strong><small>{item.date}</small></span>
            <span className="history-mood">{item.mood}</span>
          </button>
        ))
      ) : (
        <div className="empty-history"><History size={28} /><p>Your analysis history will appear here.</p></div>
      )}
    </div>
  );
}

// DASHBOARD

function Dashboard({ history, onAnalyze, onClear, onSelect }) {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const examples = [
    "I am so happy about my achievements!",
    "I feel anxious about my upcoming exams.",
    "I feel peaceful and relaxed today."
  ];

  const handleAnalyze = async () => {
    if (!text.trim()) {
      setError("Please enter a sentence before analyzing.");
      setResult(null);
      return;
    }

    if (text.trim().length > 2000) {
      setError("Please keep your text below 2000 characters.");
      return;
    }

    setLoading(true);
    setError("");
    setCopied(false);

    try {
      const response = await fetch("https://text-mind-ai-88e2.vercel.app/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text.trim() })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Analysis failed.");
      }

      const analysis = {
        ...data,
        topWords: (data.topWords || []).map((item) => [item.word, item.count]),
        repeatedWords: (data.repeatedWords || []).map((item) => [item.word, item.count]),
        insights: [
          data.words < 8
            ? "Your text is quite short. Try adding more details."
            : "Your text contains a good amount of information.",
          data.repeatedWords?.length > 0
            ? "Some words appear multiple times in your text."
            : "No repeated words were detected.",
          `Your text contains ${data.sentences} sentence(s).`
        ]
      };

      setResult(analysis);
      onAnalyze(text.trim(), analysis);

    } catch (error) {
      console.error("Backend Error:", error);
      setError(
        error.message === "Failed to fetch"
          ? "Cannot connect to the backend. Please check whether Flask is running."
          : error.message
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!result) return;

    const report = `
TEXTMIND AI - ANALYSIS REPORT

Original Text:
${text}

Predicted Mood: ${result.mood}
Emotion Description: ${MOODS[result.mood]?.description || "Description unavailable."}

Total Words: ${result.words}
Characters: ${result.characters}
Sentences: ${result.sentences}

Total Vowels: ${result.totalVowels}
Total Consonants: ${result.totalConsonants}

Vowel Breakdown:
${Object.entries(result.vowelCounts).map(([vowel, count]) => `${vowel.toUpperCase()}: ${count}`).join("\n")}

Top Words:
${result.topWords.map(([word, count]) => `${word}: ${count}`).join("\n")}
`;

    try {
      await navigator.clipboard.writeText(report);
      setCopied(true);
    } catch {
      setError("Unable to copy. Please check browser permissions.");
    }
  };

  const handleDownload = () => {
    if (!result) return;

    const report = `TEXTMIND AI - ANALYSIS REPORT

Text: ${text}
Mood: ${result.mood}
Emotion Description: ${MOODS[result.mood]?.description || "Description unavailable."}
Words: ${result.words}
Characters: ${result.characters}
Sentences: ${result.sentences}
Vowels: ${result.totalVowels}
Consonants: ${result.totalConsonants}
Reading Time: ${result.readingTime} seconds

Vowel Counts:
${Object.entries(result.vowelCounts).map(([vowel, count]) => `${vowel.toUpperCase()}: ${count}`).join("\n")}
`;

    const file = new Blob([report], { type: "text/plain" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "TextMind-Analysis.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <section className="welcome-section">
        <div>
          <div className="welcome-tag"><Sparkles size={14} /> INTELLIGENT TEXT ANALYSIS</div>
          <h1>Understand your words.<br /><span>Discover the insights.</span></h1>
          <p>Explore the hidden patterns, emotions and statistics behind every sentence with TextMind AI.</p>
        </div>

        <div className="welcome-art">
          <div className="art-circle"><BrainCircuit size={70} /></div>
          <div className="floating-icon icon-one"><Smile size={22} /></div>
          <div className="floating-icon icon-two"><Type size={22} /></div>
          <div className="floating-icon icon-three"><Sparkles size={20} /></div>
        </div>
      </section>

      <section className="analyzer-panel">
        <div className="analyzer-title">
          <div>
            <span className="eyebrow">START ANALYZING</span>
            <h2>Enter your text</h2>
            <p>Write a sentence or paste a paragraph below.</p>
          </div>
          <div className="live-badge"><span className="status-dot" />Ready to analyze</div>
        </div>

        <textarea
          className="main-textarea"
          placeholder="Example: I am excited to learn new things and explore my future..."
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setError("");
          }}
        />

        <div className="input-footer">
          <span><AlignLeft size={15} />{text.length} / 2000 characters</span>
          <button className="clear-input" onClick={() => {
            setText("");
            setResult(null);
            setError("");
          }}>
            <RefreshCw size={14} />Clear text
          </button>
        </div>

        <div className="examples">
          <span>Try an example:</span>
          {examples.map((example, index) => (
            <button key={index} onClick={() => {
              setText(example);
              setError("");
            }}>
              Example {index + 1}
            </button>
          ))}
        </div>

        {error && <div className="error-message"><AlertCircle size={17} />{error}</div>}

        <button className="analyze-button" onClick={handleAnalyze} disabled={loading}>
          {loading ? (
            <><RefreshCw size={19} className="spin" />Analyzing your text...</>
          ) : (
            <><Sparkles size={19} />Analyze My Text<ArrowRight size={19} /></>
          )}
        </button>
      </section>

      {result && (
        <section className="results-section">
          <div className="results-heading">
            <div>
              <span className="eyebrow">YOUR ANALYSIS</span>
              <h2>Analysis Results</h2>
              <p>Here is what we discovered in your text.</p>
            </div>
            <div className="result-actions">
              <button onClick={handleCopy}><Copy size={16} />{copied ? "Copied!" : "Copy"}</button>
              <button onClick={handleDownload}><Download size={16} />Export</button>
            </div>
          </div>

          <MoodCard mood={result.mood} />
          <StatisticsCards result={result} />

          <div className="analysis-grid">
            <VowelAnalyzer result={result} />
            <WordFrequency result={result} />
          </div>

          <InsightsPanel result={result} />
        </section>
      )}

      <HistoryPanel
        history={history}
        onClear={onClear}
        onSelect={(item) => {
          setText(item.text);
          setResult(item.result);
          onSelect();
          setError("");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />

      <footer className="app-footer">
        <BrainCircuit size={17} />
        <span>TextMind AI</span>
        <span>•</span>
        <span>Intelligent Text Analysis Platform</span>
      </footer>
    </>
  );
}

// HISTORY PAGE

function HistoryPage({ history, onClear, onSelect }) {
  return (
    <div className="page-content">
      <div className="page-title">
        <span className="eyebrow">YOUR ACTIVITY</span>
        <h1>Analysis History</h1>
        <p>Review your previously analyzed sentences.</p>
      </div>
      <HistoryPanel history={history} onClear={onClear} onSelect={onSelect} />
    </div>
  );
}

// ABOUT PAGE

function AboutPage() {
  return (
    <div className="page-content">
      <div className="page-title">
        <span className="eyebrow">ABOUT THE PROJECT</span>
        <h1>About TextMind AI</h1>
        <p>An intelligent platform for understanding text.</p>
      </div>

      <div className="panel about-panel">
        <div className="about-logo"><BrainCircuit size={45} /></div>
        <h2>TextMind AI</h2>
        <p>
          TextMind AI is a hybrid text analysis application that uses
          machine learning and emotion rules to identify sentence moods
          and calculate meaningful text statistics.
        </p>

        <h3>Technologies used</h3>
        <div className="tech-list">
          {["React", "Python", "Flask", "Scikit-learn", "TF-IDF", "Logistic Regression"].map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <h3>Supported emotions</h3>
        <div className="tech-list">
          {Object.keys(MOODS).map((mood) => (
            <span key={mood}>{MOODS[mood].emoji} {mood}</span>
          ))}
        </div>

        <h3>Our features</h3>
        <ul>
          <li>AI-based mood prediction</li>
          <li>Vowel and consonant counting</li>
          <li>Word and character statistics</li>
          <li>Word frequency analysis</li>
          <li>Text quality insights</li>
          <li>Analysis history and report export</li>
        </ul>
      </div>
    </div>
  );
}

// MAIN APP

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [history, setHistory] = useState([]);

  const addHistory = (text, result) => {
    setHistory((old) => [
      {
        id: Date.now(),
        text,
        mood: result.mood,
        result,
        date: new Date().toLocaleString()
      },
      ...old
    ].slice(0, 30));
  };

  const clearHistory = () => setHistory([]);
  const selectHistory = () => setActivePage("Dashboard");

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main className="main-area">
        <Header activePage={activePage} setMobileOpen={setMobileOpen} />

        <div className="page-wrapper">
          {activePage === "Dashboard" && (
            <Dashboard
              history={history}
              onAnalyze={addHistory}
              onClear={clearHistory}
              onSelect={selectHistory}
            />
          )}

          {activePage === "Text Analyzer" && (
            <div className="page-content">
              <div className="page-title">
                <span className="eyebrow">TEXT INTELLIGENCE</span>
                <h1>Text Analyzer</h1>
                <p>Use the dashboard analyzer to explore your text.</p>
              </div>
              <button className="analyze-button" onClick={() => setActivePage("Dashboard")}>
                Open Text Analyzer <ArrowRight size={18} />
              </button>
            </div>
          )}

          {activePage === "History" && (
            <HistoryPage history={history} onClear={clearHistory} onSelect={selectHistory} />
          )}

          {activePage === "About" && <AboutPage />}
        </div>
      </main>
    </div>
  );
}

export default App;
