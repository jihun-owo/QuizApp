import React from 'react';

function LoadingScreen({ message }) {
  return (
    <div className="glass-card fade-in" style={{ 
      display: 'flex', flexDirection: 'column', alignItems: 'center', 
      justifyContent: 'center', height: '100%', 
      border: 'none', background: 'transparent', boxShadow: 'none' 
    }}>
      <div className="spinner" style={{ marginBottom: '30px' }}></div>
      <h2 style={{ color: 'var(--color-text)', textShadow: '0 2px 5px rgba(0,0,0,0.5)', textAlign: 'center', lineHeight: '1.5' }}>
        {message}
      </h2>
    </div>
  );
}

export default LoadingScreen;
