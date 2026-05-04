import React, { useState } from 'react';

function ResultScreen({ score, stats, history, restartGame }) {
  const [showReview, setShowReview] = useState(false);
  const totalQuestions = history.length;
  const accuracy = totalQuestions > 0 ? Math.round((stats.correct / totalQuestions) * 100) : 0;

  let grade = 'C';
  let message = '조금 더 분발하세요!';
  let gradeColor = 'var(--color-wrong)';

  if (accuracy >= 90) {
    grade = 'S';
    message = '상위 1%!! 완벽한 지식의 소유자!';
    gradeColor = 'var(--color-combo)'; 
  } else if (accuracy >= 70) {
    grade = 'A';
    message = '훌륭합니다! 탄탄한 지식을 가지고 계시네요.';
    gradeColor = 'var(--color-correct)'; 
  } else if (accuracy >= 50) {
    grade = 'B';
    message = '좋은 시도입니다. 조금만 더 공부하면 완벽하겠어요!';
    gradeColor = 'var(--color-primary)'; 
  }

  return (
    <div className="fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      
      <div className="glass-card text-center slide-up" style={{ marginBottom: '20px' }}>
        <h2 style={{ marginBottom: '5px' }}>퀴즈 결과</h2>
        <p style={{ color: '#cbd5e1' }}>{message}</p>
        
        <div style={{ margin: '20px 0' }}>
          <div style={{ fontSize: '5rem', fontWeight: '900', color: gradeColor, textShadow: `0 0 30px ${gradeColor}80` }}>
            {grade}
          </div>
          <div className="text-score" style={{ fontSize: '1.8rem', marginTop: '10px' }}>총점: {score}점</div>
        </div>
      </div>

      <div className="glass-card slide-up" style={{ animationDelay: '0.1s', marginBottom: '20px' }}>
        <h3 className="text-center" style={{ marginBottom: '15px', color: 'var(--color-primary)' }}>통계</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '15px', borderRadius: '12px', textAlign: 'center' }}>
            <div style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '5px' }}>정답률</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{accuracy}%</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '15px', borderRadius: '12px', textAlign: 'center' }}>
            <div style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '5px' }}>최대 콤보</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-combo)' }}>{stats.maxCombo}</div>
          </div>
          <div style={{ background: 'rgba(34, 197, 94, 0.1)', padding: '15px', borderRadius: '12px', textAlign: 'center', color: 'var(--color-correct)' }}>
            <div style={{ fontSize: '0.9rem', marginBottom: '5px' }}>정답</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{stats.correct}개</div>
          </div>
          <div style={{ background: 'rgba(239, 68, 68, 0.1)', padding: '15px', borderRadius: '12px', textAlign: 'center', color: 'var(--color-wrong)' }}>
            <div style={{ fontSize: '0.9rem', marginBottom: '5px' }}>오답</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{stats.wrong}개</div>
          </div>
        </div>
      </div>

      <button className="btn slide-up" style={{ animationDelay: '0.2s', marginBottom: '20px', background: 'rgba(255,255,255,0.1)', border: '1px solid var(--glass-border)', flexShrink: 0 }} onClick={() => setShowReview(!showReview)}>
        {showReview ? '문제별 리뷰 닫기' : '문제별 리뷰 켜기'}
      </button>

      {showReview && (
        <div className="slide-up" style={{ overflowY: 'auto', marginBottom: '20px', paddingRight: '5px' }}>
          {history.map((item, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '15px', marginBottom: '15px', borderLeft: `4px solid ${item.isCorrect ? 'var(--color-correct)' : 'var(--color-wrong)'}` }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '10px' }}>
                <div style={{ 
                  background: item.isCorrect ? 'var(--color-correct)' : 'var(--color-wrong)',
                  color: 'white', padding: '3px 8px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 'bold', flexShrink: 0 
                }}>
                  Q{idx + 1}
                </div>
                <div>
                  <div style={{ fontWeight: 'bold', lineHeight: '1.4' }}>{item.questionText}</div>
                  {item.originalQuestionText && (
                    <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '4px', fontStyle: 'italic' }}>
                      {item.originalQuestionText}
                    </div>
                  )}
                </div>
              </div>
              
              <div style={{ fontSize: '0.9rem', marginBottom: '10px', background: 'rgba(0,0,0,0.3)', padding: '12px', borderRadius: '8px' }}>
                <div style={{ color: item.isCorrect ? 'var(--color-correct)' : 'var(--color-wrong)', marginBottom: '4px' }}>
                  내가 고른 답: {item.userAnsText}
                </div>
                {!item.isCorrect && (
                  <div style={{ color: 'var(--color-correct)', marginTop: '6px', paddingTop: '6px', borderTop: '1px dashed rgba(255,255,255,0.2)' }}>
                    정답: {item.correctAnsText}
                    {item.originalCorrectAnsText && (
                      <span style={{color: '#94a3b8', marginLeft: '5px', fontSize: '0.8rem'}}>({item.originalCorrectAnsText})</span>
                    )}
                  </div>
                )}
              </div>
              
            </div>
          ))}
        </div>
      )}

      <button className="btn slide-up" style={{ animationDelay: '0.3s', marginTop: 'auto', flexShrink: 0, padding: '18px', fontSize: '1.2rem' }} onClick={restartGame}>다른 카테고리 도전하기</button>
    </div>
  );
}

export default ResultScreen;
