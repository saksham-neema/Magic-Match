// src/components/Card.jsx
import React from 'react';
import './Card.css'; // We'll create this next

function Card({ card, handleChoice, flipped, matched, disabled }) {
  const handleClick = () => {
    if (!disabled) {
      handleChoice(card);
    }
  };

  return (
    <div className="card">
      <div className={flipped ? "flipped" : ""}>
        <img className="front" src={card.src} alt="card front" /> {/* Using src for images */}
        <img
          className="back"
          src="/img/cover.png" // We'll create a cover image
          onClick={handleClick}
          alt="card back"
        />
      </div>
    </div>
  );
}

export default Card;