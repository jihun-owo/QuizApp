import React, { useState } from 'react';

function StartScreen({ startGame, highScore }) {
  const [category, setCategory] = useState('18');
  const [difficulty, setDifficulty] = useState('medium');

  const categories = [
    { id: '18', name: '컴퓨터 과학 (Computer Science)' },
    { id: '9', name: '일반 상식 (General Knowledge)' },
    { id: '17', name: '과학 및 자연 (Science & Nature)' },
    { id: '23', name: '역사 (History)' },
    { id: '22', name: '지리 (Geography)' },
    { id: '15', name: '비디오 게임 (Video Games)' },
    { id: '11', name: '영화 (Film)' },
    { id: '12', name: '음악 (Music)' },
  ];

  return (
    <div className="glass-card fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', border: 'none', background: 'transparent', boxShadow: 'none' }}>
      
      <div className="glass-card" style={{ width: '100%', textAlign: 'center', marginBottom: '20px' }}>
        <h1 style={{ marginBottom: '10px', fontSize: '2.2rem', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>AI &amp; 오픈 상식 퀴즈</h1>
        <p style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>번역 API로 다양한 주제의 글로벌 퀴즈에 도전하세요!</p>
      </div>
      
      <div className="glass-card" style={{ width: '100%', marginBottom: '20px', padding: '20px' }}>
        <h3 style={{ marginBottom: '10px', color: 'var(--color-primary)' }}>카테고리 선택</h3>
        <select 
          className="select-input" 
          value={category} 
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

        <h3 style={{ marginBottom: '10px', color: 'var(--color-primary)' }}>난이도 선택</h3>
        <div className="difficulty-group">
          <button 
            className={`diff-btn ${difficulty === 'easy' ? 'active' : ''}`}
            onClick={() => setDifficulty('easy')}
          >
            쉬움 (20초)
          </button>
          <button 
            className={`diff-btn ${difficulty === 'medium' ? 'active' : ''}`}
            onClick={() => setDifficulty('medium')}
          >
            보통 (15초)
          </button>
          <button 
            className={`diff-btn ${difficulty === 'hard' ? 'active' : ''}`}
            onClick={() => setDifficulty('hard')}
          >
            어려움 (10초)
          </button>
        </div>
        
        <ul style={{ listStyleType: 'none', padding: 0, margin: 0, lineHeight: '2', color: '#f8fafc', fontSize: '0.9rem', marginTop: '10px' }}>
          <li style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>🔥 콤보 보너스:</span> <strong className="text-combo">연속 정답 시 점수 추가!</strong>
          </li>
        </ul>
      </div>

      <div className="glass-card" style={{ width: '100%', textAlign: 'center', marginBottom: '20px' }}>
        <p style={{ fontSize: '1rem', color: '#94a3b8', marginBottom: '5px' }}>최고 기록</p>
        <p className="text-score" style={{ fontSize: '2.5rem', fontWeight: '900', textShadow: '0 2px 5px rgba(0,0,0,0.3)' }}>{highScore}점</p>
      </div>

      <button className="btn" style={{ padding: '18px', fontSize: '1.2rem' }} onClick={() => startGame(category, difficulty)}>
        게임 시작
      </button>
    </div>
  );
}

export default StartScreen;
