import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Monitor, Clock, FileText, ChevronRight } from 'lucide-react';

// Custom Hook 1: useWindowSize
function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowSize;
}

// Custom Hook 2: useTimer
function useTimer() {
  const [time, setTime] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const increment = useRef(null);

  const startTimer = () => {
    if (isActive) return;
    setIsActive(true);
    increment.current = setInterval(() => {
      setTime((prevTime) => prevTime + 10); // add 10ms
    }, 10);
  };

  const pauseTimer = () => {
    clearInterval(increment.current);
    setIsActive(false);
  };

  const resetTimer = () => {
    clearInterval(increment.current);
    setIsActive(false);
    setTime(0);
  };

  useEffect(() => {
    return () => clearInterval(increment.current);
  }, []);

  return { time, isActive, startTimer, pauseTimer, resetTimer };
}

function HooksLabTab() {
  const { width, height } = useWindowSize();
  const { time, isActive, startTimer, pauseTimer, resetTimer } = useTimer();
  const [splits, setSplits] = useState([]);

  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);

    const pad = (num) => String(num).padStart(2, '0');
    return `${pad(minutes)}:${pad(seconds)}.${pad(centiseconds)}`;
  };

  const handleSplit = () => {
    if (time === 0) return;
    setSplits(prev => [
      { id: Date.now(), index: prev.length + 1, value: formatTime(time) },
      ...prev
    ]);
  };

  const clearSplits = () => {
    setSplits([]);
  };

  return (
    <div className="hooks-lab-container">
      {/* Introduction */}
      <div className="hooks-intro-card">
        <span className="eyebrow-mono">Dynamic Logic Abstraction</span>
        <h3>Custom Hooks Playground</h3>
        <p>
          Custom hooks let you extract component logic into reusable functions.
          Below are two live labs showing custom hooks executing in isolated renders.
        </p>
      </div>

      <div className="hooks-grid-layout">
        {/* Hook Lab 1: useWindowSize */}
        <div className="hook-card">
          <div className="hook-card-header">
            <div className="hook-title-block">
              <Monitor size={18} className="hook-header-icon" />
              <h4>useWindowSize</h4>
            </div>
            <span className="hook-type-badge">DOM Hook</span>
          </div>
          <p className="hook-description">
            Subscribes to browser resize events on mount, tracks width/height, and automatically cleans up handlers on unmount.
          </p>

          <div className="window-visualizer-box">
            <div className="dimension-display">
              <div className="dimension-metric">
                <span className="metric-lbl">WIDTH</span>
                <span className="metric-val">{width}px</span>
              </div>
              <div className="dimension-divider">×</div>
              <div className="dimension-metric">
                <span className="metric-lbl">HEIGHT</span>
                <span className="metric-val">{height}px</span>
              </div>
            </div>
            <div className="window-scale-container">
              <div 
                className="window-scale-preview" 
                style={{ 
                  width: `${Math.min(100, (width / 1920) * 100)}%`,
                  height: `${Math.min(100, (height / 1080) * 100)}%`,
                }}
              />
            </div>
          </div>

          <div className="code-snippet-box">
            <pre>
              <code>
{`// Usage in Component
const { width, height } = useWindowSize();`}
              </code>
            </pre>
          </div>
        </div>

        {/* Hook Lab 2: useTimer */}
        <div className="hook-card">
          <div className="hook-card-header">
            <div className="hook-title-block">
              <Clock size={18} className="hook-header-icon" />
              <h4>useTimer</h4>
            </div>
            <span className="hook-type-badge">State Hook</span>
          </div>
          <p className="hook-description">
            Encapsulates high-frequency timer intervals using React state references, maintaining strict performance without memory leaks.
          </p>

          {/* Stopwatch UI */}
          <div className="stopwatch-display-container">
            <div className="time-display">{formatTime(time)}</div>
            <div className="stopwatch-controls">
              {isActive ? (
                <button className="timer-btn btn-pause" onClick={pauseTimer}>
                  <Pause size={14} /> Pause
                </button>
              ) : (
                <button className="timer-btn btn-start" onClick={startTimer}>
                  <Play size={14} /> Start
                </button>
              )}
              <button className="timer-btn btn-split" onClick={handleSplit} disabled={time === 0}>
                Split
              </button>
              <button className="timer-btn btn-reset" onClick={resetTimer} disabled={time === 0 && !isActive}>
                <RotateCcw size={14} />
              </button>
            </div>

            {/* Split Times Log */}
            {splits.length > 0 && (
              <div className="splits-log-panel">
                <div className="splits-log-header">
                  <h5>Interval Log</h5>
                  <button onClick={clearSplits} className="clear-splits-btn">Clear</button>
                </div>
                <div className="splits-list">
                  {splits.map(split => (
                    <div key={split.id} className="split-row">
                      <span>Lap {split.index}</span>
                      <span className="split-val">{split.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="code-snippet-box">
            <pre>
              <code>
{`// Usage in Component
const { time, isActive, startTimer } = useTimer();`}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HooksLabTab;
