import React, { useState } from 'react';

const PlayerSetup = ({ 
  players, setPlayers, 
  imposterCount, setImposterCount, 
  isChaosMode, setIsChaosMode,
  onStartGame 
}) => {
  const [newPlayerName, setNewPlayerName] = useState('');

  const addPlayer = (e) => {
    e.preventDefault();
    if (newPlayerName.trim() && !players.includes(newPlayerName.trim())) {
      setPlayers([...players, newPlayerName.trim()]);
      setNewPlayerName('');
    }
  };

  const removePlayer = (nameToRemove) => {
    setPlayers(players.filter(name => name !== nameToRemove));
  };

  const incrementImposters = () => {
    if (imposterCount < players.length - 1) {
      setImposterCount(prev => prev + 1);
    }
  };

  const decrementImposters = () => {
    // Kaos modundaysa 0 yapamazsın, kaos modu kendi 0 yapıyor.
    // Kullanıcıya seçtirirken en az 1 seçmeli ki kaos modu kafa karıştırsın.
    if (imposterCount > 1) {
      setImposterCount(prev => prev - 1);
    }
  };

  const canStart = players.length >= 3 && imposterCount < players.length;

  return (
    <div className="card">
      <h2>Oyuncu Ekle</h2>
      <form onSubmit={addPlayer} className="input-group">
        <input 
          type="text" 
          value={newPlayerName} 
          onChange={(e) => setNewPlayerName(e.target.value)} 
          placeholder="Oyuncu adı..." 
          maxLength={20}
        />
        <button type="submit" className="secondary">Ekle</button>
      </form>

      {players.length > 0 && (
        <ul className="player-list">
          {players.map((player, index) => (
            <li key={index} className="player-item">
              <span className="player-name">{player}</span>
              <button 
                className="danger" 
                onClick={() => removePlayer(player)}
                title="Sil"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="settings-group">
        <span>Köstebek Sayısı</span>
        <div className="settings-controls">
          <button className="settings-btn" onClick={decrementImposters}>-</button>
          <span>{imposterCount}</span>
          <button className="settings-btn" onClick={incrementImposters}>+</button>
        </div>
      </div>

      <div className="settings-group" style={{ cursor: 'pointer' }} onClick={() => setIsChaosMode(!isChaosMode)}>
        <span>Kaos Modu 🌪️</span>
        <div className="settings-controls">
          <span>{isChaosMode ? 'AÇIK' : 'KAPALI'}</span>
        </div>
      </div>
      {isChaosMode && (
        <p style={{ fontSize: '0.8rem', textAlign: 'center', marginTop: '-1rem', marginBottom: '1rem', color: 'var(--danger-color)' }}>
          (Rastgele olarak HİÇ köstebek olmayabilir!)
        </p>
      )}

      <button 
        className="primary" 
        onClick={onStartGame} 
        disabled={!canStart}
      >
        Oyuna Başla {players.length < 3 ? '(En az 3 kişi)' : ''}
      </button>
    </div>
  );
};

export default PlayerSetup;
