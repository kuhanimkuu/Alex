import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


const letterLines = [
  "My Dearest Love,",
  "",
  "From the very first moment I saw you,",
  "I knew something magical was about to happen.",
  "Your smile lights up my darkest days,",
  "and your laughter is the sweetest melody.",
  "",
  "Every moment with you feels like a dream",
  "I never want to wake up from.",
  "You are my sunshine, my moonlight,",
  "and every star in between.",
  "",
  "Thank you for being you,",
  "for loving me the way you do,",
  "and for making every ordinary day",
  "feel absolutely extraordinary.",
  "",
  "Happy Valentine's Day, my love.",
  "Today, tomorrow, and forever...",
  "",
  "With all my heart,",
  "Forever Yours ❤"
];

const LetterPage = () => {
  const navigate = useNavigate();
  const [visibleLines, setVisibleLines] = useState(0);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleLines(prev => {
        if (prev >= letterLines.length) {
          clearInterval(timer);
          setTimeout(() => setShowButton(true), 500);
          return prev;
        }
        return prev + 1;
      });
    }, 200);
    return () => clearInterval(timer);
  }, []);

  const skipAnimation = () => {
    setVisibleLines(letterLines.length);
    setShowButton(true);
  };

  return (
    <div className="letter-page">
      <div className="letter-bg-decor">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-rose" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${i * 0.5}s`,
          }}>
            🌹
          </div>
        ))}
      </div>

      <div className="letter-container">
        <div className="letter-paper">
          <div className="letter-wax-seal">❤</div>
          <div className="letter-content">
            {letterLines.map((line, index) => (
              <p
                key={index}
                className={`letter-line ${index < visibleLines ? 'visible' : ''} ${index === 0 ? 'greeting' : ''} ${line === '' ? 'spacer' : ''}`}
              >
                {line || '\u00A0'}
              </p>
            ))}
          </div>
          <div className="letter-footer-decor">
            <span></span>
          </div>
        </div>

        {visibleLines < letterLines.length && (
          <button className="skip-btn" onClick={skipAnimation}>
            Skip Animation
          </button>
        )}

        {showButton && (
          <div className="letter-nav">
            <button className="valentine-btn" onClick={() => navigate('/gallery')}>
              See Our Memories ✨
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LetterPage;
