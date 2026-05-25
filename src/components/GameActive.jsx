import React, { useState } from 'react';

const GameActive = ({ players, startingPlayer, onFinishVoting }) => {
  // Her oyuncunun aldığı oy sayısını tutar { "Ali": 2, "Veli": 1 }
  const [votes, setVotes] = useState(() => {
    const initialVotes = {};
    players.forEach(p => initialVotes[p] = 0);
    return initialVotes;
  });

  const handleVote = (playerName) => {
    setVotes(prev => ({
      ...prev,
      [playerName]: prev[playerName] + 1
    }));
  };

  const handleRemoveVote = (playerName, e) => {
    e.stopPropagation();
    if (votes[playerName] > 0) {
      setVotes(prev => ({
        ...prev,
        [playerName]: prev[playerName] - 1
      }));
    }
  };

  return (
    <div className="card">
      <div className="game-active-header">
        <h2>Söze Başlayan: <span style={{ color: 'var(--primary-color)' }}>{startingPlayer}</span></h2>
        <p>Herkes sırayla kelimesi hakkında konuşsun. Kimin yalan söylediğini düşünüyorsanız, ismine tıklayarak oy verin!</p>
      </div>

      <ul className="player-list" style={{ maxHeight: '350px' }}>
        {players.map((player, index) => (
          <li 
            key={index} 
            className="player-item" 
            onClick={() => handleVote(player)}
            style={{ cursor: 'pointer', transition: 'background-color 0.2s' }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--surface-hover)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#0f172a'}
          >
            <span className="player-name">{player}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary-color)' }}>
                {votes[player]} Oy
              </span>
              <button 
                className="danger" 
                onClick={(e) => handleRemoveVote(player, e)}
                style={{ padding: '0.25rem 0.5rem', minWidth: 'auto' }}
                title="Oyu Azalt"
              >
                -
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div style={{ textAlign: 'center', marginTop: '1rem' }}>
        <button className="primary" onClick={() => onFinishVoting(votes)}>
          Oylamayı Bitir
        </button>
      </div>
    </div>
  );
};

export default GameActive;
