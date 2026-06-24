import React from 'react';
import ProfileWidget from './ProfileWidget';
import TaskList from './TaskList';
import VisualizerPad from './VisualizerPad';

function PlaygroundTab() {
  return (
    <div className="playground-container">
      {/* Tab Description Banner */}
      <div className="playground-intro-card">
        <span className="eyebrow-mono">State, Props, and Lifecycle</span>
        <h3>Interactive UI/UX Lab Components</h3>
        <p>
          Interact with the widgets below to see React concepts in action. 
          Each card isolatedly implements separate props inputs, dynamic states, and hook updates.
        </p>
      </div>

      {/* Grid Container for Widgets */}
      <div className="playground-widgets-grid">
        <div className="grid-item-span-1">
          <ProfileWidget />
        </div>
        <div className="grid-item-span-1">
          <TaskList />
        </div>
        <div className="grid-item-span-2">
          <VisualizerPad />
        </div>
      </div>
    </div>
  );
}

export default PlaygroundTab;
