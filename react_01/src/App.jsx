import React, { useState, useEffect } from 'react';
import RoadmapTab from './components/RoadmapTab';
import PlaygroundTab from './components/PlaygroundTab';
import HooksLabTab from './components/HooksLabTab';
import { BookOpen, Play, Code2, Moon, Sun, Award, Quote, HelpCircle } from 'lucide-react';
import './App.css';

const QUOTES = [
  {
    text: "Simplicity is about subtracting the obvious and adding the meaningful.",
    author: "John Maeda",
    role: "Designer & Author"
  },
  {
    text: "Design is not just what it looks like and feels like. Design is how it works.",
    author: "Steve Jobs",
    role: "Co-founder at Apple"
  },
  {
    text: "Make it work, make it right, make it fast.",
    author: "Kent Beck",
    role: "Creator of Extreme Programming"
  }
];

function App() {
  const [activeTab, setActiveTab] = useState('roadmap');
  const [completed, setCompleted] = useState(() => {
    const saved = localStorage.getItem('react_learning_completed');
    return saved ? JSON.parse(saved) : {};
  });
  
  const [quoteIndex, setQuoteIndex] = useState(0);

  // Sync completed states to local storage
  useEffect(() => {
    localStorage.setItem('react_learning_completed', JSON.stringify(completed));
  }, [completed]);

  // Rotate quotes every 10 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setQuoteIndex(prev => (prev + 1) % QUOTES.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const toggleTopic = (topicId) => {
    setCompleted(prev => ({
      ...prev,
      [topicId]: !prev[topicId]
    }));
  };

  // Calculations for global progress
  const totalTopics = 24; // 6 sections * 4 topics each
  const completedCount = Object.values(completed).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / totalTopics) * 100);

  // Get dynamic greeting based on current hour
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="dashboard-root">
      {/* Sidebar Navigation */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-logo-section">
          <div className="logo-icon-box">
            <Code2 size={22} className="logo-accent" />
          </div>
          <div>
            <h2>React.labs</h2>
            <span className="eyebrow-mono">Playground & Hub</span>
          </div>
        </div>

        {/* Tab Triggers */}
        <nav className="sidebar-navigation">
          <button 
            className={`nav-tab-btn ${activeTab === 'roadmap' ? 'active' : ''}`}
            onClick={() => setActiveTab('roadmap')}
          >
            <BookOpen size={18} />
            <span>Learning Roadmap</span>
          </button>
          <button 
            className={`nav-tab-btn ${activeTab === 'playground' ? 'active' : ''}`}
            onClick={() => setActiveTab('playground')}
          >
            <Play size={18} />
            <span>Interactive Labs</span>
          </button>
          <button 
            className={`nav-tab-btn ${activeTab === 'hooks' ? 'active' : ''}`}
            onClick={() => setActiveTab('hooks')}
          >
            <Code2 size={18} />
            <span>Hooks Playground</span>
          </button>
        </nav>

        {/* Mini Progress Card */}
        <div className="sidebar-stats-card">
          <div className="stats-header">
            <Award size={16} />
            <h4>Overall Progress</h4>
          </div>
          <div className="stats-meta">
            <span className="stats-percent">{progressPercent}%</span>
            <span className="stats-count">{completedCount}/{totalTopics} Units</span>
          </div>
          <div className="mini-progress-track">
            <div className="mini-progress-fill" style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>

        {/* Quote Section (Self-contained, conforms to guidelines) */}
        <div className="sidebar-quote-panel">
          <Quote size={14} className="quote-icon" />
          <p className="quote-body">"{QUOTES[quoteIndex].text}"</p>
          <div className="quote-author">
            — {QUOTES[quoteIndex].author}, <span>{QUOTES[quoteIndex].role}</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="dashboard-main-content">
        <header className="main-header">
          <div className="header-greeting-block">
            <h3>{getGreeting()}, Ganesh</h3>
            <p>Welcome to your React UI/UX sandbox. Explore modules and component labs.</p>
          </div>
          <div className="header-badge">
            <span className="badge-pulse"></span>
            <span>React 19 Active</span>
          </div>
        </header>

        {/* Render Active Tab */}
        <section className="main-viewport">
          {activeTab === 'roadmap' && (
            <RoadmapTab completed={completed} toggleTopic={toggleTopic} />
          )}
          {activeTab === 'playground' && (
            <PlaygroundTab />
          )}
          {activeTab === 'hooks' && (
            <HooksLabTab />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;