import React, { useState } from 'react';

const PassAndPlay = ({ assignments, onComplete }) => {
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);

  const currentPlayer = assignments[currentPlayerIndex];
  const isLastPlayer = currentPlayerIndex === assignments.length - 1;

  const handleNext = () => {
    if (isLastPlayer) {
      onComplete();
    } else {
      setCurrentPlayerIndex(prev => prev + 1);
      setIsRevealed(false);
    }
  };

  return (
    <div className="card">
      <h2 style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
        Cihazı ver: <span style={{ color: 'var(--text-main)', fontSize: '2rem', display: 'block', marginTop: '0.5rem' }}>{currentPlayer.name}</span>
      </h2>
      
      <div 
        className="reveal-area"
        onMouseDown={() => setIsRevealed(true)}
        onMouseUp={() => setIsRevealed(false)}
        onTouchStart={() => setIsRevealed(true)}
        onTouchEnd={() => setIsRevealed(false)}
      >
        {isRevealed ? (
          <div>
            <p style={{ marginBottom: '1rem', color: 'var(--primary-color)', fontWeight: '600' }}>
              Kategori: {currentPlayer.category}
            </p>
            <div className="word-display">{currentPlayer.word}</div>
          </div>
        ) : (
          <div className="reveal-text">
            Kelimenizi görmek için<br/>basılı tutun
          </div>
        )}
      </div>

      <div style={{ textAlign: 'center', marginTop: '1rem' }}>
        <p style={{ marginBottom: '1.5rem', fontSize: '0.9rem' }}>
          Kelimenizi kimseye göstermeyin! Öğrendikten sonra sonrakine geçin.
        </p>
        <button 
          className="primary" 
          onClick={handleNext}
          disabled={isRevealed} // Basılı tutarken geçemesin
        >
          {isLastPlayer ? 'Oyuna Başla!' : 'Sıradakine Geç'}
        </button>
      </div>
    </div>
  );
};

export default PassAndPlay;
