import React from 'react';
import './StatsDisplay.css';

const StatsDisplay = ({ wins, losses, playedGames, remainingGames, totalGames }) => {
  const winRate = playedGames > 0 ? ((wins / playedGames) * 100).toFixed(1) : 0;
  
  return (
    <div className="stats-display">
      <div className="stats-grid">
        <div className="stat-card wins">
          <div className="stat-icon">🏆</div>
          <div className="stat-value">{wins}</div>
          <div className="stat-label">Siege</div>
        </div>
        
        <div className="stat-card losses">
          <div className="stat-icon">💔</div>
          <div className="stat-value">{losses}</div>
          <div className="stat-label">Niederlagen</div>
        </div>
        
        <div className="stat-card games">
          <div className="stat-icon">⚽</div>
          <div className="stat-value">{playedGames}</div>
          <div className="stat-label">Gespielt</div>
          <div className="stat-subtitle">von {totalGames}</div>
        </div>
        
        <div className="stat-card remaining">
          <div className="stat-icon">🎯</div>
          <div className="stat-value">{remainingGames}</div>
          <div className="stat-label">Verbleibend</div>
        </div>
      </div>
      
      <div className="win-rate">
        <div className="win-rate-label">Gewinnrate</div>
        <div className="win-rate-value">{winRate}%</div>
        <div className="win-rate-bar">
          <div 
            className="win-rate-fill" 
            style={{ width: `${winRate}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default StatsDisplay;
