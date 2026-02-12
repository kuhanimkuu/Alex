import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


const LandingPage = () => {
  const navigate = useNavigate();
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 300);
  }, []);

  const handleEnvelopeClick = () => {
    setEnvelopeOpen(true);
    setTimeout(() => setShowContent(true), 800);
  };

  const handleContinue = () => {
    navigate('/letter');
  };

  return (
    <div className="landing-page">
      <div className="landing-bg">
        <div className="rose-petals">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="petal"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${Math.random() * 5 + 8}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className={`landing-content ${loaded ? 'visible' : ''}`}>
        <div className="landing-sparkles">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="sparkle-star"
              style={{
                left: `${10 + Math.random() * 80}%`,
                top: `${10 + Math.random() * 80}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            >
              ✦
            </div>
          ))}
        </div>

        <h1 className="landing-title">
          <span className="title-line">Happy</span>
          <span className="title-line accent">Valentine's</span>
          <span className="title-line">Day</span>
        </h1>

        <p className="landing-subtitle">A special message awaits you...</p>

        <div
          className={`envelope ${envelopeOpen ? 'open' : ''}`}
          onClick={!envelopeOpen ? handleEnvelopeClick : undefined}
        >
          <div className="envelope-flap" />
          <div className="envelope-body">
            <div className="envelope-heart">❤</div>
          </div>
          {!envelopeOpen && (
            <p className="envelope-hint">Tap to open</p>
          )}
        </div>

        {showContent && (
          <div className="reveal-content">
            <p className="reveal-text">
              Every love story is beautiful, but ours is my favorite...
            </p>
            <button className="valentine-btn glow-btn" onClick={handleContinue}>
              Begin Our Journey ❤
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LandingPage;
