import React, { useState } from 'react';
import PlayerSetup from './components/PlayerSetup';
import PassAndPlay from './components/PassAndPlay';
import GameActive from './components/GameActive';
import Results from './components/Results';
import { getRandomCategoryAndWords } from './data/words';

function App() {
  const [gameState, setGameState] = useState('setup'); // 'setup', 'pass', 'active', 'results'
  const [players, setPlayers] = useState([]);
  const [imposterCount, setImposterCount] = useState(1);
  const [isChaosMode, setIsChaosMode] = useState(false);
  
  const [assignments, setAssignments] = useState([]);
  const [startingPlayer, setStartingPlayer] = useState('');
  const [finalVotes, setFinalVotes] = useState({});

  const startGame = () => {
    // 1. Rastgele kelime ve kategori seç (yeni data yapısıyla)
    const { categoryName, normal, imposter } = getRandomCategoryAndWords();

    // 2. Kaos modu kontrolü ve casus sayısı belirleme
    let actualImposterCount = imposterCount;
    if (isChaosMode) {
      // %30 ihtimalle 0 casus seçilir
      const isZeroImposter = Math.random() < 0.3;
      if (isZeroImposter) {
        actualImposterCount = 0;
      }
    }

    // 3. Casusları belirle
    const shuffledPlayers = [...players].sort(() => 0.5 - Math.random());
    const imposterNames = shuffledPlayers.slice(0, actualImposterCount);

    // 4. Tartışmaya başlayacak rastgele kişiyi seç
    const randomStarterIndex = Math.floor(Math.random() * players.length);
    setStartingPlayer(players[randomStarterIndex]);

    // 5. Kelimeleri dağıt
    const newAssignments = players.map(player => ({
      name: player,
      category: categoryName,
      word: imposterNames.includes(player) ? imposter : normal,
      isImposter: imposterNames.includes(player)
    }));

    setAssignments(newAssignments);
    setGameState('pass');
  };

  const handlePassComplete = () => {
    setGameState('active');
  };

  const handleFinishVoting = (votes) => {
    setFinalVotes(votes);
    setGameState('results');
  };

  const resetGame = () => {
    setAssignments([]);
    setFinalVotes({});
    setGameState('setup');
  };

  return (
    <>
      <h1>Köstebek</h1>
      
      {gameState === 'setup' && (
        <PlayerSetup 
          players={players} 
          setPlayers={setPlayers}
          imposterCount={imposterCount}
          setImposterCount={setImposterCount}
          isChaosMode={isChaosMode}
          setIsChaosMode={setIsChaosMode}
          onStartGame={startGame}
        />
      )}

      {gameState === 'pass' && (
        <PassAndPlay 
          assignments={assignments}
          onComplete={handlePassComplete}
        />
      )}

      {gameState === 'active' && (
        <GameActive 
          players={players}
          startingPlayer={startingPlayer}
          onFinishVoting={handleFinishVoting}
        />
      )}

      {gameState === 'results' && (
        <Results 
          players={players}
          assignments={assignments}
          votes={finalVotes}
          imposterCount={imposterCount}
          onRestart={resetGame}
        />
      )}
    </>
  );
}

export default App;
