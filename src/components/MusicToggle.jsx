import React, { useState, useRef } from 'react';

const SONG_URL = `${process.env.PUBLIC_URL}/Mariah the Scientist - Burning Blue (Official Music Video) [Jx9h3iWudTU].mp3`;

const MusicToggle = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggleMusic = () => {
    if (isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setIsPlaying(false);
    } else {
      if (!audioRef.current) {
        const audio = new Audio(SONG_URL);
        audio.loop = true;
        audio.volume = 0.5;
        audioRef.current = audio;
      }
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        setIsPlaying(false);
      });
    }
  };

  return (
    <button className="music-toggle" onClick={toggleMusic} title={isPlaying ? 'Pause music' : 'Play music'}>
      <span className={`music-icon ${isPlaying ? 'playing' : ''}`}>
        {isPlaying ? '♫' : '♪'}
      </span>
      <span className="music-label">{isPlaying ? 'Playing' : 'Music'}</span>
    </button>
  );
};

export default MusicToggle;
