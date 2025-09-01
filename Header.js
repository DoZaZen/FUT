import React from 'react';
import './Header.css';

const Header = ({ mode, onModeChange }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section">
          <h1 className="title">EA FC 26</h1>
          <p className="subtitle">Weekend League Tracker</p>
        </div>
        
        <div className="mode-selector">
          <label className="mode-label">Modus:</label>
          <div className="mode-buttons">
            <button
              className={`mode-btn ${mode === 'champions' ? 'active' : ''}`}
              onClick={() => onModeChange('champions')}
            >
              Champions
            </button>
            <button
              className={`mode-btn ${mode === 'challengers' ? 'active' : ''}`}
              onClick={() => onModeChange('challengers')}
            >
              Challengers
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
