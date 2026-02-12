import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';


const photos = Array.from({ length: 16 }, (_, i) => ({
  id: i + 1,
  src: `${process.env.PUBLIC_URL}/photos/photo${i + 1}.jpeg`,
  caption: [
    "The moment it all began...",
    "Your smile that day...",
    "Making memories together",
    "Pure happiness",
    "Adventures with you",
    "My favorite person",
    "Laughing together",
    "You make everything better",
    "Our beautiful moments",
    "Forever grateful for you",
    "The best days of my life",
    "You are my home",
    "Every moment is precious",
    "My heart belongs to you",
    "Together is my favorite place",
    "Love you to the moon and back",
  ][i],
}));

const GalleryPage = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [viewMode, setViewMode] = useState('slideshow');
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const nextSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide(prev => (prev + 1) % photos.length);
    setTimeout(() => setIsTransitioning(false), 600);
  }, [isTransitioning]);

  const prevSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide(prev => (prev - 1 + photos.length) % photos.length);
    setTimeout(() => setIsTransitioning(false), 600);
  }, [isTransitioning]);

  useEffect(() => {
    if (viewMode !== 'slideshow') return;
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, [viewMode, nextSlide]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [nextSlide, prevSlide]);

  // Touch swipe support
  const touchStart = useRef(null);
  const handleTouchStart = (e) => {
    touchStart.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e) => {
    if (touchStart.current === null) return;
    const diff = touchStart.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchStart.current = null;
  };

  return (
    <div className="gallery-page">
      <div className="gallery-header">
        <h2 className="gallery-title">Our Beautiful Moments</h2>
        <p className="gallery-subtitle">Every picture tells our story</p>
        <div className="view-toggle">
          <button
            className={`toggle-btn ${viewMode === 'slideshow' ? 'active' : ''}`}
            onClick={() => setViewMode('slideshow')}
          >
            Slideshow
          </button>
          <button
            className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            Gallery
          </button>
        </div>
      </div>

      {viewMode === 'slideshow' ? (
        <div className="slideshow-container">
          <button className="slide-arrow left" onClick={prevSlide}>‹</button>

          <div className="slide-frame" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
            <div className="slide-inner">
              <img
                src={photos[currentSlide].src}
                alt={photos[currentSlide].caption}
                className={`slide-image ${isTransitioning ? 'transitioning' : ''}`}
              />
              <div className="slide-overlay">
                <p className="slide-caption">{photos[currentSlide].caption}</p>
                <p className="slide-count">{currentSlide + 1} / {photos.length}</p>
              </div>
            </div>

            <div className="polaroid-decoration">
              <div className="tape top-left" />
              <div className="tape top-right" />
            </div>
          </div>

          <button className="slide-arrow right" onClick={nextSlide}>›</button>

          <div className="slide-dots">
            {photos.map((_, i) => (
              <button
                key={i}
                className={`slide-dot ${i === currentSlide ? 'active' : ''}`}
                onClick={() => {
                  setIsTransitioning(true);
                  setCurrentSlide(i);
                  setTimeout(() => setIsTransitioning(false), 600);
                }}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="grid-container">
          {photos.map((photo, i) => (
            <div
              key={photo.id}
              className="grid-item"
              style={{ animationDelay: `${i * 0.1}s` }}
              onClick={() => setSelectedPhoto(photo)}
            >
              <img src={photo.src} alt={photo.caption} />
              <div className="grid-overlay">
                <p>{photo.caption}</p>
                <span className="grid-heart">❤</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedPhoto && (
        <div className="lightbox" onClick={() => setSelectedPhoto(null)}>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setSelectedPhoto(null)}>Close</button>
            <img src={selectedPhoto.src} alt={selectedPhoto.caption} />
            <p className="lightbox-caption">{selectedPhoto.caption}</p>
          </div>
        </div>
      )}

      <div className="gallery-nav">
        <button className="valentine-btn" onClick={() => navigate('/timeline')}>
          Our Love Timeline ❤
        </button>
      </div>
    </div>
  );
};

export default GalleryPage;
