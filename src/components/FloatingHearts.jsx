import React, { useEffect, useState } from 'react';

const FloatingHearts = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const createParticle = () => {
      const id = Date.now() + Math.random();
      const particle = {
        id,
        left: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 8 + 12,
      };
      setParticles(prev => [...prev.slice(-15), particle]);
      setTimeout(() => {
        setParticles(prev => prev.filter(p => p.id !== id));
      }, particle.duration * 1000);
    };

    const interval = setInterval(createParticle, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="floating-hearts-container">
      {particles.map(p => (
        <div
          key={p.id}
          className="floating-item"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            borderRadius: '50%',
            background: 'rgba(201,72,91,0.6)',
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingHearts;
