import React, { useState, useEffect } from 'react';
import { Play, Pause, Activity, RefreshCw } from 'lucide-react';

const PAD_STATIONS = [
  { id: 'synth', label: 'Synth Pad', hz: '440Hz', color: '#aa3bff' },
  { id: 'sub', label: 'Sub Bass', hz: '60Hz', color: '#3b82f6' },
  { id: 'ambient', label: 'Ambient Air', hz: '1200Hz', color: '#00cf8d' },
  { id: 'glitch', label: 'Glitch Beat', hz: '120Hz', color: '#ff3b7e' }
];

function VisualizerPad() {
  const [activePad, setActivePad] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [tempo, setTempo] = useState(120);
  const [signals, setSignals] = useState(Array(15).fill(20));

  // Generate random visual frequencies when playing
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setSignals(
          Array(15)
            .fill(0)
            .map(() => Math.floor(Math.random() * 60) + 10)
        );
      }, 150);
    } else {
      setSignals(Array(15).fill(15));
    }
    return () => clearInterval(interval);
  }, [isPlaying, activePad]);

  const handlePadClick = (padId) => {
    if (activePad === padId) {
      // Toggle play state if clicking already active pad
      setIsPlaying(!isPlaying);
    } else {
      setActivePad(padId);
      setIsPlaying(true);
    }
  };

  const getActiveColor = () => {
    if (!activePad) return 'var(--accent)';
    return PAD_STATIONS.find(p => p.id === activePad)?.color || 'var(--accent)';
  };

  return (
    <div className="visualizer-pad-card">
      <div className="widget-header">
        <span className="eyebrow-mono">Interactions & Physics</span>
        <h3>Frequency Pad</h3>
      </div>

      {/* Playback Controls */}
      <div className="pad-controls-bar">
        <button 
          className={`playback-toggle-btn ${isPlaying ? 'active' : ''}`}
          onClick={() => {
            if (!activePad) setActivePad('synth');
            setIsPlaying(!isPlaying);
          }}
          style={{ '--btn-accent': getActiveColor() }}
        >
          {isPlaying ? (
            <>
              <Pause size={14} /> Stop Signal
            </>
          ) : (
            <>
              <Play size={14} /> Emit Signal
            </>
          )}
        </button>
        <div className="tempo-control">
          <label>Tempo: {tempo} BPM</label>
          <input 
            type="range" 
            min="60" 
            max="240" 
            value={tempo} 
            onChange={(e) => setTempo(Number(e.target.value))}
            className="tempo-slider"
          />
        </div>
      </div>

      {/* Visualizer Display Panel */}
      <div className="visualizer-display">
        <div className="bars-track">
          {signals.map((height, index) => (
            <div 
              key={index} 
              className="frequency-bar" 
              style={{ 
                height: `${height}%`,
                backgroundColor: getActiveColor(),
                boxShadow: isPlaying ? `0 0 10px ${getActiveColor()}4d` : 'none',
                transition: isPlaying ? 'height 0.15s ease' : 'height 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            />
          ))}
        </div>
        <div className="display-overlay-text">
          <Activity size={14} className={`overlay-icon ${isPlaying ? 'pulse' : ''}`} style={{ color: getActiveColor() }} />
          <span>
            {activePad 
              ? `${PAD_STATIONS.find(p => p.id === activePad)?.label} @ ${PAD_STATIONS.find(p => p.id === activePad)?.hz}` 
              : 'Idle System - Select Pad'}
          </span>
        </div>
      </div>

      {/* Pads Selection Grid */}
      <div className="pads-grid">
        {PAD_STATIONS.map((pad) => {
          const isActive = activePad === pad.id;
          return (
            <button
              key={pad.id}
              className={`pad-trigger-btn ${isActive ? 'active' : ''}`}
              onClick={() => handlePadClick(pad.id)}
              style={{ 
                '--pad-color': pad.color,
                boxShadow: isActive && isPlaying ? `inset 0 0 15px ${pad.color}3d, 0 4px 12px ${pad.color}24` : 'none'
              }}
            >
              <span className="pad-lbl">{pad.label}</span>
              <span className="pad-sub">{pad.hz}</span>
              {isActive && isPlaying && <div className="pad-ping-glow" style={{ backgroundColor: pad.color }}></div>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default VisualizerPad;
