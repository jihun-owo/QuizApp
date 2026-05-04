import React, { useState, useEffect, useRef } from 'react';
import { playCorrectSound, playWrongSound, playComboSound, playTimeoutSound, playFinishSound } from '../utils/audio';

function QuizScreen({ quizData, finishGame, timerDuration, fallbackMode }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(timerDuration);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [combo, setCombo] = useState(0);
  const [score, setScore] = useState(0);

  // Stats & History
  const [stats, setStats] = useState({ correct: 0, wrong: 0, maxCombo: 0 });
  const [history, setHistory] = useState([]);

  // Toggles & Anims
  const [showOriginal, setShowOriginal] = useState(false);
  const [shake, setShake] = useState(false);
  const [showComboPopup, setShowComboPopup] = useState(false);

  const timerRef = useRef(null);

  const questionBase = quizData[currentIdx];
  // Determine if we should show English original
  const activeQuestion = (showOriginal && questionBase.originalText) ? questionBase.originalText : questionBase;

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, [currentIdx]);

  const startTimer = () => {
    setTimeLeft(timerDuration);
    setIsAnswered(false);
    setSelectedOpt(null);
    setShowOriginal(false);
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleTimeout = () => {
    playTimeoutSound();
    handleAnswerResult(null);
  };

  const handleOptionClick = (index) => {
    if (isAnswered) return;
    clearInterval(timerRef.current);
    setSelectedOpt(index);
    handleAnswerResult(index);
  };

  const handleAnswerResult = (selectedIndex) => {
    setIsAnswered(true);
    const isCorrect = selectedIndex === questionBase.answer;

    let newCombo = combo;
    let earnedScore = 0;
    const nextStats = { ...stats };

    if (isCorrect) {
      newCombo += 1;
      earnedScore = 10;
      if (newCombo >= 3) {
        earnedScore += newCombo; 
        setShowComboPopup(true);
        setTimeout(() => setShowComboPopup(false), 1000);
        playComboSound(newCombo);
      } else {
        playCorrectSound();
      }
      nextStats.correct += 1;
      nextStats.maxCombo = Math.max(nextStats.maxCombo, newCombo);
    } else {
      newCombo = 0;
      setShake(true);
      setTimeout(() => setShake(false), 400);
      playWrongSound();
      nextStats.wrong += 1;
    }

    setCombo(newCombo);
    const newScore = score + earnedScore;
    setScore(newScore);

    const historyEntry = {
      questionText: questionBase.question,
      originalQuestionText: questionBase.originalText?.question || null,
      userAnsText: selectedIndex !== null ? questionBase.options[selectedIndex] : '시간 초과',
      correctAnsText: questionBase.options[questionBase.answer],
      originalCorrectAnsText: questionBase.originalText?.correct_answer || null,
      isCorrect,
      explanation: questionBase.explanation
    };

    setStats(nextStats);
    setHistory(prev => [...prev, historyEntry]);

    setTimeout(() => {
      if (currentIdx < quizData.length - 1) {
        setCurrentIdx(prev => prev + 1);
      } else {
        playFinishSound();
        finishGame(newScore, nextStats, [...history, historyEntry]);
      }
    }, 2800);
  };

  const timerPerc = (timeLeft / timerDuration) * 100;
  let timerColor = 'var(--color-correct)';
  if (timeLeft <= 5) timerColor = 'var(--color-wrong)';
  else if (timeLeft <= (timerDuration / 2)) timerColor = 'var(--color-combo)';

  return (
    <div className={`fade-in ${shake ? 'shake' : ''}`} style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column' }}>

      {/* Fallback Banner */}
      {fallbackMode !== 'normal' && (
        <div style={{ background: fallbackMode==='fallback3' ? '#ef4444' : '#eab308', color: '#fff', textAlign: 'center', padding: '6px', fontSize: '0.8rem', borderRadius: '8px', marginBottom: '10px' }}>
          {fallbackMode === 'fallback3' ? 'API 연동 실패: 내장된 임시 퀴즈로 진행합니다.' : '번역 실패: 영어 원문 퀴즈로 진행합니다.'}
        </div>
      )}

      {showComboPopup && (
        <div style={{
          position: 'absolute', top: '40%', left: '50%',
          fontSize: '3.5rem', fontWeight: '900', color: 'var(--color-combo)',
          textShadow: '0 0 20px rgba(234, 179, 8, 0.8), 3px 3px 0px #000',
          zIndex: 10, animation: 'comboPopupAnim 1s ease-out forwards', pointerEvents: 'none'
        }}>
          {combo}COMBO!
        </div>
      )}

      {/* Header Info */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <div style={{ background: 'rgba(255,255,255,0.1)', padding: '6px 12px', borderRadius: '20px', fontSize: '0.9rem', color: '#cbd5e1' }}>
          문제 {currentIdx + 1} / {quizData.length}
        </div>
        
        {/* Toggle Translation Button */}
        {questionBase.originalText && (
          <button 
            onClick={() => setShowOriginal(!showOriginal)}
            style={{ 
              background: showOriginal ? 'var(--color-primary)' : 'rgba(255,255,255,0.1)', 
              border: 'none', borderRadius: '15px', color: 'white', padding: '6px 12px', 
              fontSize: '0.8rem', cursor: 'pointer', transition: '0.2s'
            }}
          >
            {showOriginal ? '한국어 보기' : '영어 원문 보기'}
          </button>
        )}
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <div>
          {combo >= 2 && <span className="text-combo" style={{ animation: 'fadeIn 0.3s' }}>🔥 {combo} 콤보</span>}
        </div>
        <div className="text-score" style={{ background: 'rgba(59, 130, 246, 0.2)', padding: '6px 12px', borderRadius: '20px' }}>
          점수: {score}
        </div>
      </div>

      {/* Timer Bar */}
      <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.15)', borderRadius: '4px', marginBottom: '15px', overflow: 'hidden' }}>
        <div style={{
          height: '100%', width: `${timerPerc}%`, background: timerColor,
          transition: 'width 1s linear, background-color 0.5s',
          animation: timeLeft <= 5 ? 'pulseTimer 0.5s infinite' : 'none'
        }} />
      </div>

      <div className="glass-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '30px 20px', overflowY: 'auto' }}>
        <h2 style={{ fontSize: '1.25rem', lineHeight: '1.5', flexShrink: 0, marginBottom: '24px', wordBreak: 'keep-all' }}>
          {activeQuestion.question}
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
          {activeQuestion.options.map((opt, idx) => {
            let btnClass = 'option-btn slide-up-item';
            if (isAnswered) {
              if (idx === activeQuestion.answer) btnClass += ' correct';
              else if (idx === selectedOpt) btnClass += ' wrong';
            }
            return (
              <button
                key={`${currentIdx}-${idx}-${showOriginal}`} // force re-render for anim
                className={btnClass}
                onClick={() => handleOptionClick(idx)}
                disabled={isAnswered}
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                {idx + 1}. {opt}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="fade-in" style={{
            marginTop: 'auto', padding: '15px', borderRadius: '12px',
            background: (selectedOpt === questionBase.answer) ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
            border: `1px solid ${selectedOpt === questionBase.answer ? 'var(--color-correct)' : 'var(--color-wrong)'}`
          }}>
            <p style={{ fontWeight: 'bold', marginBottom: '8px', fontSize: '1.1rem', color: selectedOpt === questionBase.answer ? 'var(--color-correct)' : 'var(--color-wrong)' }}>
              {selectedOpt === questionBase.answer ? '🎉 정답입니다!' : '❌ 오답입니다!'}
            </p>
            <p style={{ fontSize: '0.95rem', color: '#e2e8f0', margin: 0, lineHeight: '1.5' }}>{questionBase.explanation}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default QuizScreen;
