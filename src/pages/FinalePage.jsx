import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


const photos = Array.from({ length: 16 }, (_, i) => ({
  id: i + 1,
  src: `${process.env.PUBLIC_URL}/photos/photo${i + 1}.jpeg`,
}));

const loveReasons = [
  "Your beautiful smile",
  "The way you laugh",
  "Your kind heart",
  "How you make me feel",
  "Your strength",
  "The way you care",
  "Your amazing soul",
  "Every little thing about you",
  "The way you love",
  "Just being you",
];

const FinalePage = () => {
  const navigate = useNavigate();
  const [showReasons, setShowReasons] = useState(false);
  const [currentReason, setCurrentReason] = useState(0);
  const [showFinale, setShowFinale] = useState(false);
  const [heartBurst, setHeartBurst] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowReasons(true), 1500);
  }, []);

  useEffect(() => {
    if (!showReasons) return;
    const timer = setInterval(() => {
      setCurrentReason(prev => {
        if (prev >= loveReasons.length - 1) {
          clearInterval(timer);
          setTimeout(() => setShowFinale(true), 1000);
          return prev;
        }
        return prev + 1;
      });
    }, 600);
    return () => clearInterval(timer);
  }, [showReasons]);

  const triggerHeartBurst = () => {
    setHeartBurst(true);
    setTimeout(() => setHeartBurst(false), 2000);
  };

  return (
    <div className="finale-page">
      {/* Heart burst effect */}
      {heartBurst && (
        <div className="heart-burst">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="burst-heart"
              style={{
                '--angle': `${(i * 360) / 30}deg`,
                '--distance': `${100 + Math.random() * 200}px`,
                '--delay': `${Math.random() * 0.3}s`,
                '--size': `${15 + Math.random() * 25}px`,
              }}
            >
              ❤
            </div>
          ))}
        </div>
      )}

      {/* Rotating photo circle */}
      <div className="photo-orbit">
        {photos.map((photo, i) => (
          <div
            key={photo.id}
            className="orbit-photo"
            style={{
              '--angle': `${(i * 360) / photos.length}deg`,
              '--delay': `${i * 0.15}s`,
            }}
          >
            <img src={photo.src} alt={`Memory ${photo.id}`} />
          </div>
        ))}
        <div className="orbit-center" onClick={triggerHeartBurst}>
          <span className="center-heart">❤</span>
          <p className="center-text">Us</p>
        </div>
      </div>

      {/* Reasons section */}
      {showReasons && (
        <div className="reasons-section">
          <h2 className="reasons-title">Why I Love You</h2>
          <div className="reasons-list">
            {loveReasons.map((reason, i) => (
              <div
                key={i}
                className={`reason-item ${i <= currentReason ? 'visible' : ''}`}
              >
                <span className="reason-heart">♥</span>
                <span className="reason-text">{reason}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Finale message */}
      {showFinale && (
        <div className="finale-message">
          <div className="finale-glow" />
          <h1 className="finale-text">
            I Love You
          </h1>
          <p className="finale-sub">
            Today, tomorrow, and for all the days after that.
          </p>
          <p className="finale-sub small">
            You are my everything, and I am so grateful for you.
          </p>

          <div className="finale-photo-collage">
            {photos.slice(0, 6).map((photo, i) => (
              <div
                key={photo.id}
                className="collage-item"
                style={{
                  '--rotation': `${-15 + i * 6}deg`,
                  animationDelay: `${i * 0.15}s`,
                }}
              >
                <img src={photo.src} alt={`Memory ${photo.id}`} />
              </div>
            ))}
          </div>

          <div className="forever-badge" onClick={triggerHeartBurst}>
            <span className="badge-hearts">💕</span>
            <span className="badge-text">Forever & Always</span>
            <span className="badge-hearts">💕</span>
          </div>

          <button className="valentine-btn restart-btn" onClick={() => navigate('/')}>
            Start From Beginning ❤
          </button>
        </div>
      )}
    </div>
  );
};

export default FinalePage;
