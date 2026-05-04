import React, { useState, useEffect } from 'react';
import StartScreen from './components/StartScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import LoadingScreen from './components/LoadingScreen';
import { loadQuizFlow } from './services/api';

function App() {
  const [gameState, setGameState] = useState('start'); // 'start', 'loading', 'quiz', 'result'
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState({ correct: 0, wrong: 0, maxCombo: 0 });
  
  // New States for API
  const [loadingMessage, setLoadingMessage] = useState('');
  const [activeQuizData, setActiveQuizData] = useState([]);
  const [fallbackMode, setFallbackMode] = useState('normal'); // 'normal', 'fallback2', 'fallback3'
  const [timerDuration, setTimerDuration] = useState(15);

  useEffect(() => {
    const savedScore = localStorage.getItem('quizHighScore');
    if (savedScore) {
      setHighScore(parseInt(savedScore, 10));
    }
  }, []);

  const startGame = async (categoryId, difficultyStr) => {
    setGameState('loading');
    setLoadingMessage('퀴즈 문제를 가져올 준비 중입니다...');
    
    // Timer mapping
    let tDuration = 15;
    if (difficultyStr === 'easy') tDuration = 20;
    else if (difficultyStr === 'hard') tDuration = 10;
    setTimerDuration(tDuration);

    const result = await loadQuizFlow(categoryId, difficultyStr, setLoadingMessage);
    
    setActiveQuizData(result.data);
    setFallbackMode(result.mode);

    setScore(0);
    setHistory([]);
    setStats({ correct: 0, wrong: 0, maxCombo: 0 });
    setGameState('quiz');
  };

  const finishGame = (finalScore, finalStats, finalHistory) => {
    setScore(finalScore);
    setStats(finalStats);
    setHistory(finalHistory);
    
    if (finalScore > highScore) {
      setHighScore(finalScore);
      localStorage.setItem('quizHighScore', finalScore.toString());
    }
    
    setGameState('result');
  };

  return (
    <div className="app-container">
      {gameState === 'start' && (
        <StartScreen startGame={startGame} highScore={highScore} />
      )}
      {gameState === 'loading' && (
        <LoadingScreen message={loadingMessage} />
      )}
      {gameState === 'quiz' && (
        <QuizScreen 
          quizData={activeQuizData} 
          finishGame={finishGame}
          timerDuration={timerDuration}
          fallbackMode={fallbackMode}
        />
      )}
      {gameState === 'result' && (
        <ResultScreen 
          score={score} 
          stats={stats} 
          history={history} 
          restartGame={() => setGameState('start')} 
        />
      )}
    </div>
  );
}

export default App;
