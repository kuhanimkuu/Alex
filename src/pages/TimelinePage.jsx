import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';


const timelineEvents = [
  { photo: 1, title: "The Beginning", text: "When our paths first crossed and everything changed forever..." },
  { photo: 3, title: "Getting Closer", text: "Every conversation made me fall a little more..." },
  { photo: 5, title: "First Adventures", text: "Exploring the world with you by my side..." },
  { photo: 7, title: "Growing Together", text: "Learning, laughing, and loving every moment..." },
  { photo: 9, title: "Making Memories", text: "Every day with you is a new favorite memory..." },
  { photo: 11, title: "Our Bond", text: "A connection so deep, words can't describe it..." },
  { photo: 13, title: "Through Everything", text: "The highs, the lows, always together..." },
  { photo: 15, title: "Today & Forever", text: "Still falling in love with you every single day..." },
];

const TimelinePage = () => {
  const navigate = useNavigate();
  const [visibleItems, setVisibleItems] = useState(new Set());
  const itemRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            setVisibleItems(prev => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.2 }
    );

    itemRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="timeline-page">
      <div className="timeline-header">
        <h2 className="timeline-title">Our Love Story</h2>
        <p className="timeline-subtitle">A journey through our most precious moments</p>
        <div className="timeline-heart-divider">
          <span className="divider-line" />
          <span className="divider-heart">❤</span>
          <span className="divider-line" />
        </div>
      </div>

      <div className="timeline-container">
        <div className="timeline-line" />

        {timelineEvents.map((event, index) => (
          <div
            key={index}
            ref={el => itemRefs.current[index] = el}
            data-index={index}
            className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'} ${visibleItems.has(index) ? 'visible' : ''}`}
          >
            <div className="timeline-dot">
              <span>❤</span>
            </div>

            <div className="timeline-card">
              <div className="timeline-card-image">
                <img
                  src={`${process.env.PUBLIC_URL}/photos/photo${event.photo}.jpeg`}
                  alt={event.title}
                />
                <div className="card-image-overlay" />
              </div>
              <div className="timeline-card-content">
                <h3 className="card-title">{event.title}</h3>
                <p className="card-text">{event.text}</p>
              </div>
              <div className="card-corner-decor">✦</div>
            </div>
          </div>
        ))}
      </div>

      <div className="timeline-end">
        <div className="timeline-end-heart">
          <span className="big-heart">❤</span>
          <p className="end-text">And the best is yet to come...</p>
        </div>
        <button className="valentine-btn" onClick={() => navigate('/forever')}>
          One Last Surprise ✨
        </button>
      </div>
    </div>
  );
};

export default TimelinePage;
