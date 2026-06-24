import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Terminal, 
  Cpu, 
  Zap, 
  RefreshCw, 
  GitFork, 
  TrendingUp,
  Compass
} from 'lucide-react';

const ROADMAP_DATA = [
  {
    id: 'js',
    title: '1. JavaScript Essentials',
    icon: Terminal,
    description: 'The foundation of modern React syntax and operations.',
    topics: [
      { id: 'destructure', name: 'Object & Array Destructuring', details: 'Extracting values cleanly' },
      { id: 'arrow', name: 'Arrow Functions & Closures', details: 'Compact syntax and lexical scopes' },
      { id: 'arrays', name: 'Array Methods (map, filter, reduce)', details: 'Transforming collections for rendering' },
      { id: 'async', name: 'Promises & Async/Await', details: 'Handling non-blocking API calls' }
    ]
  },
  {
    id: 'core',
    title: '2. React Core Elements',
    icon: Cpu,
    description: 'Component architecture, properties, and composition.',
    topics: [
      { id: 'jsx', name: 'JSX & Compilation', details: 'Understanding markup compilation' },
      { id: 'components', name: 'Functional Components', details: 'Reusable, modular UI building blocks' },
      { id: 'props', name: 'Props & Unidirectional Flow', details: 'Passing read-only parameters down the tree' },
      { id: 'conditional', name: 'Conditional Rendering', details: 'Rendering elements dynamically using ternary/logical operators' }
    ]
  },
  {
    id: 'state',
    title: '3. State & Event Systems',
    icon: Zap,
    description: 'Interactivity, stateful memory, and event handling.',
    topics: [
      { id: 'usestate', name: 'useState Hook', details: 'Adding reactive local memory to elements' },
      { id: 'events', name: 'React Event Binding', details: 'Handling onClick, onChange, onSubmit events' },
      { id: 'lists', name: 'Lists & Keys', details: 'Rendering arrays with stable unique key IDs' },
      { id: 'lifting', name: 'Lifting State Up', details: 'Synchronizing state across sibling elements' }
    ]
  },
  {
    id: 'effects',
    title: '4. Lifecycle & Side Effects',
    icon: RefreshCw,
    description: 'Synchronization with external systems (APIs, DOM, timers).',
    topics: [
      { id: 'useeffect', name: 'useEffect Hook & Dependencies', details: 'Syncing UI with local storage, events, and API data' },
      { id: 'cleanup', name: 'Effect Cleanup Functions', details: 'Preventing memory leaks (cancelling subscriptions, timers)' },
      { id: 'fetching', name: 'Async Data Fetching', details: 'Handling loading, error, and resolved data states' },
      { id: 'useref', name: 'useRef Hook', details: 'Direct DOM references and non-reactive values' }
    ]
  },
  {
    id: 'advanced',
    title: '5. Custom Hooks & Optimization',
    icon: GitFork,
    description: 'Building custom hooks, reusing state logic, and optimization.',
    topics: [
      { id: 'customhooks', name: 'Writing Custom Hooks', details: 'Extracting stateful routines (e.g. useFetch)' },
      { id: 'usereducer', name: 'useReducer Hook', details: 'Managing complex state action-reducer patterns' },
      { id: 'memoization', name: 'useMemo & useCallback', details: 'Caching computations and callbacks' },
      { id: 'compiler', name: 'React Compiler (React 19)', details: 'Automatic memoization in modern React' }
    ]
  },
  {
    id: 'ecosystem',
    title: '6. State Architecture & Next.js',
    icon: Compass,
    description: 'Global state, routing, and meta-framework architectures.',
    topics: [
      { id: 'context', name: 'Context API', details: 'Global app context (auth, themes) without drilling' },
      { id: 'zustand', name: 'Global Stores (Zustand/Jotai)', details: 'High-frequency external state systems' },
      { id: 'routing', name: 'Client Routing (React Router)', details: 'Path navigation, dynamic layouts' },
      { id: 'nextjs', name: 'Next.js & Server Components', details: 'Server Actions, SSR, App Router architecture' }
    ]
  }
];

function RoadmapTab({ completed, toggleTopic }) {
  const [expandedSection, setExpandedSection] = useState('js');

  const totalTopics = ROADMAP_DATA.reduce((acc, section) => acc + section.topics.length, 0);
  const completedCount = Object.values(completed).filter(Boolean).length;
  const progressPercent = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;

  return (
    <div className="roadmap-container">
      {/* Progress Card */}
      <div className="progress-banner-card">
        <div className="progress-header">
          <div className="progress-title-block">
            <span className="eyebrow-mono">Mastery Progress</span>
            <h3>Syllabus Completion</h3>
          </div>
          <div className="progress-stats">
            <span className="stats-number">{progressPercent}%</span>
            <span className="stats-fraction">{completedCount}/{totalTopics} Units</span>
          </div>
        </div>
        <div className="progress-bar-track">
          <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
        </div>
        <p className="progress-tip">
          {progressPercent === 100 
            ? "Congratulations! You are ready to build production systems." 
            : progressPercent > 50 
              ? "Great momentum! You have covered core mechanics. Continue building custom integrations." 
              : "Focus on building small, functional components to reinforce state and hooks basics."}
        </p>
      </div>

      {/* Sections Accordion */}
      <div className="roadmap-sections-list">
        {ROADMAP_DATA.map((section) => {
          const Icon = section.icon;
          const sectionCompletedCount = section.topics.filter(t => completed[t.id]).length;
          const isExpanded = expandedSection === section.id;

          return (
            <div 
              key={section.id} 
              className={`roadmap-section-card ${isExpanded ? 'active' : ''} ${sectionCompletedCount === section.topics.length ? 'all-done' : ''}`}
            >
              <div 
                className="section-header-click" 
                onClick={() => setExpandedSection(isExpanded ? null : section.id)}
              >
                <div className="section-title-left">
                  <div className="section-icon-wrapper">
                    <Icon size={20} className="section-icon" />
                  </div>
                  <div>
                    <h4>{section.title}</h4>
                    <p>{section.description}</p>
                  </div>
                </div>
                <div className="section-status-right">
                  <span className="section-fraction-badge">
                    {sectionCompletedCount}/{section.topics.length}
                  </span>
                </div>
              </div>

              {isExpanded && (
                <div className="section-topics-body">
                  <div className="topics-grid">
                    {section.topics.map((topic) => {
                      const isDone = !!completed[topic.id];
                      return (
                        <div 
                          key={topic.id} 
                          className={`topic-row-item ${isDone ? 'checked' : ''}`}
                          onClick={() => toggleTopic(topic.id)}
                        >
                          <div className="topic-check-btn">
                            {isDone ? (
                              <CheckCircle2 size={18} className="icon-checked" />
                            ) : (
                              <Circle size={18} className="icon-unchecked" />
                            )}
                          </div>
                          <div className="topic-info-text">
                            <h5>{topic.name}</h5>
                            <p>{topic.details}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default RoadmapTab;
