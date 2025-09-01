import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import StatsDisplay from './components/StatsDisplay';
import ControlButtons from './components/ControlButtons';
import ProgressBar from './components/ProgressBar';

function App() {
  const [mode, setMode] = useState('champions');
  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);
  const [totalGames, setTotalGames] = useState(15);

  // LocalStorage laden beim Start
  useEffect(() => {
    const savedWins = localStorage.getItem('eafc26_wins');
    const savedLosses = localStorage.getItem('eafc26_losses');
    const savedMode = localStorage.getItem('eafc26_mode');
    
    if (savedWins !== null) setWins(parseInt(savedWins));
    if (savedLosses !== null) setLosses(parseInt(savedLosses));
    if (savedMode) setMode(savedMode);
  }, []);

  // LocalStorage speichern bei Änderungen
  useEffect(() => {
    localStorage.setItem('eafc26_wins', wins.toString());
    localStorage.setItem('eafc26_losses', losses.toString());
    localStorage.setItem('eafc26_mode', mode);
  }, [wins, losses, mode]);

  const handleWin = () => {
    if (wins + losses < totalGames) {
      setWins(prev => prev + 1);
    }
  };

  const handleLoss = () => {
    if (wins + losses < totalGames) {
      setLosses(prev => prev + 1);
    }
  };

  const handleRemoveWin = () => {
    if (wins > 0) {
      setWins(prev => prev - 1);
    }
  };

  const handleRemoveLoss = () => {
    if (losses > 0) {
      setLosses(prev => prev - 1);
    }
  };

  const handleReset = () => {
    setWins(0);
    setLosses(0);
  };

  const playedGames = wins + losses;
  const remainingGames = totalGames - playedGames;

  return (
    <div className="app">
      <Header mode={mode} onModeChange={setMode} />
      
      <main className="main-content">
        <StatsDisplay 
          wins={wins}
          losses={losses}
          playedGames={playedGames}
          remainingGames={remainingGames}
          totalGames={totalGames}
        />
        
        <ProgressBar 
          playedGames={playedGames}
          totalGames={totalGames}
        />
        
        <ControlButtons 
          onWin={handleWin}
          onLoss={handleLoss}
          onRemoveWin={handleRemoveWin}
          onRemoveLoss={handleRemoveLoss}
          onReset={handleReset}
          disabled={playedGames >= totalGames}
        />
      </main>
    </div>
  );
}

export default App;
