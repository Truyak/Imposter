import React from 'react';

const Results = ({ players, assignments, votes, imposterCount, onRestart }) => {
  // Oyları büyükten küçüğe sırala ve hiç oy almayanları çıkar (opsiyonel ama mantıklı)
  const sortedVotes = Object.entries(votes)
    .sort((a, b) => b[1] - a[1])
    .filter(item => item[1] > 0);

  // Gerekli olan seçilecek kişi sayısı (ayarlardan gelen sayı)
  // Eğer hiç kimse oy almadıysa oylama boştur.
  let isTie = false;
  let tiedPlayers = [];
  let tieVoteCount = 0;
  
  let votedOutPlayers = [];

  if (sortedVotes.length > 0) {
    // Sınırda eşitlik var mı kontrolü:
    // Örneğin 2 casus aranıyorsa, 2. ve 3. sıradakinin oyları eşit mi?
    if (sortedVotes.length > imposterCount) {
      const thresholdVote = sortedVotes[imposterCount - 1]?.[1];
      const nextVote = sortedVotes[imposterCount]?.[1];
      
      if (thresholdVote === nextVote && thresholdVote !== undefined) {
        isTie = true;
        tieVoteCount = thresholdVote;
        // O sınırda oyu eşit olan herkesi bul
        tiedPlayers = sortedVotes.filter(item => item[1] === tieVoteCount).map(item => item[0]);
      }
    }

    if (!isTie) {
      // Eşitlik yoksa tam olarak imposterCount kadar (veya oy alan kişi sayısı kadar) kişiyi ihraç et
      votedOutPlayers = sortedVotes.slice(0, imposterCount).map(item => item[0]);
    }
  }

  // Gerçek casusları bul
  const imposters = assignments.filter(a => a.isImposter).map(a => a.name);
  
  let didImpostersWin = false;
  let resultMessage = "";
  let warningMessage = "";

  if (isTie) {
    resultMessage = "Oylamada Eşitlik! Masumlar Karar Veremedi!";
    warningMessage = `Uyarı: ${tiedPlayers.join(" ve ")} aynı oyu (${tieVoteCount} oy) aldığı için kimse asılamadı!`;
    didImpostersWin = true;
  } else if (imposters.length === 0) {
    if (votedOutPlayers.length > 0) {
      resultMessage = "Masumları astınız! Oyunda hiç casus yoktu! 🤦‍♂️";
      didImpostersWin = true;
    } else {
      resultMessage = "Kimseye oy vermediniz. Zaten casus da yoktu, barış kazandı! 🕊️";
      didImpostersWin = false;
    }
  } else {
    // Eşitlik yok ve casuslar var. İhraç edilenler arasında casuslar kim?
    const caughtImposters = votedOutPlayers.filter(p => imposters.includes(p));
    
    if (caughtImposters.length === imposters.length) {
      resultMessage = imposters.length > 1 
        ? "Tüm casuslar yakalandı! Masumlar kazandı! 🕵️‍♀️🎉" 
        : "Casus yakalandı! Masumlar kazandı! 🕵️‍♀️🎉";
      didImpostersWin = false;
    } else if (caughtImposters.length > 0) {
      resultMessage = `Masumlar sadece ${caughtImposters.length} casus yakalayabildi! Diğerleri kaçtı! Casuslar kazandı! 😈`;
      didImpostersWin = true;
    } else {
      resultMessage = "Casuslar kaçmayı başardı! Casuslar kazandı! 😈";
      didImpostersWin = true;
    }
  }

  const normalWord = assignments.find(a => !a.isImposter)?.word;
  const imposterWord = assignments.find(a => a.isImposter)?.word;

  return (
    <div className="card">
      <h2 style={{ textAlign: 'center', color: didImpostersWin ? 'var(--danger-color)' : 'var(--primary-color)' }}>
        {resultMessage}
      </h2>
      
      {warningMessage && (
        <div style={{ margin: '1rem 0', padding: '1rem', backgroundColor: 'rgba(239, 68, 68, 0.2)', borderRadius: '8px', color: 'var(--danger-color)', fontWeight: '600', textAlign: 'center' }}>
          {warningMessage}
        </div>
      )}

      <div style={{ margin: '2rem 0', padding: '1rem', backgroundColor: '#0f172a', borderRadius: '8px' }}>
        <p style={{ textAlign: 'center', fontSize: '1.2rem', marginBottom: '1rem' }}>Gerçekler:</p>
        
        <p><strong>Asıl Kelime:</strong> {normalWord}</p>
        {imposterWord && <p><strong>Casus Kelimesi:</strong> {imposterWord}</p>}
        
        <div style={{ marginTop: '1rem' }}>
          <strong>Gerçek Casuslar: </strong> 
          {imposters.length > 0 ? (
            <span style={{ color: 'var(--danger-color)', fontWeight: 'bold' }}>{imposters.join(", ")}</span>
          ) : (
            <span style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>Yoktu! (Kaos Modu)</span>
          )}
        </div>

        {!isTie && votedOutPlayers.length > 0 && (
          <div style={{ marginTop: '1rem' }}>
            <strong>İhraç Edilenler: </strong>
            <span style={{ fontWeight: 'bold' }}>
              {votedOutPlayers.join(", ")}
            </span>
          </div>
        )}
      </div>

      <button className="primary" onClick={onRestart}>
        Yeni Tur Başlat
      </button>
    </div>
  );
};

export default Results;
