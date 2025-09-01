import React from 'react';
import './ControlButtons.css';

const ControlButtons = ({ 
  onWin, 
  onLoss, 
  onRemoveWin, 
  onRemoveLoss, 
  onReset, 
  disabled 
}) => {
  return (
    <div className="control-buttons">
      <div className="button-group">
        <h3 className="button-group-title">Spielergebnisse</h3>
        
        <div className="button-row">
          <button 
            className="control-btn win-btn"
            onClick={onWin}
            disabled={disabled}
            title="Sieg hinzufügen"
          >
            <span className="btn-icon">🏆</span>
            <span className="btn-text">+ Sieg</span>
          </button>
          
          <button 
            className="control-btn loss-btn"
            onClick={onLoss}
            disabled={disabled}
            title="Niederlage hinzufügen"
          >
            <span className="btn-icon">💔</span>
            <span className="btn-text">+ Niederlage</span>
          </button>
        </div>
        
        <div className="button-row">
          <button 
            className="control-btn remove-win-btn"
            onClick={onRemoveWin}
            title="Sieg entfernen"
          >
            <span className="btn-icon">↩️</span>
            <span className="btn-text">- Sieg</span>
          </button>
          
          <button 
            className="control-btn remove-loss-btn"
            onClick={onRemoveLoss}
            title="Niederlage entfernen"
          >
            <span className="btn-icon">↩️</span>
            <span className="btn-text">- Niederlage</span>
          </button>
        </div>
      </div>
      
      <div className="reset-section">
        <button 
          className="reset-btn"
          onClick={onReset}
          title="Alle Werte zurücksetzen"
        >
          <span className="btn-icon">🔄</span>
          <span className="btn-text">Alles zurücksetzen</span>
        </button>
      </div>
    </div>
  );
};

export default ControlButtons;
