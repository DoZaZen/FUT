import React from 'react';
import './ProgressBar.css';

const ProgressBar = ({ playedGames, totalGames }) => {
  const progressPercentage = (playedGames / totalGames) * 100;
  
  return (
    <div className="progress-container">
      <div className="progress-header">
        <h3 className="progress-title">Weekend League Fortschritt</h3>
        <div className="progress-stats">
          <span className="progress-current">{playedGames}</span>
          <span className="progress-separator">/</span>
          <span className="progress-total">{totalGames}</span>
        </div>
      </div>
      
      <div className="progress-bar-container">
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        
        <div className="progress-labels">
          <span className="progress-start">Start</span>
          <span className="progress-end">Finale</span>
        </div>
      </div>
      
      <div className="progress-message">
        {playedGames === 0 && "Bereit für den Weekend League Start! 🚀"}
        {playedGames > 0 && playedGames < totalGames && `Noch ${totalGames - playedGames} Spiele übrig! 💪`}
        {playedGames === totalGames && "Weekend League abgeschlossen! 🎉"}
      </div>
    </div>
  );
};

export default ProgressBar;
