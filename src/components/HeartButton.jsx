import React, { useState } from 'react'
import './HeartButton.css'

function HeartButton() {
  const [explosions, setExplosions] = useState([])
  const [clickCount, setClickCount] = useState(0)

  const messages = [
    "I love you! 💖",
    "You're my everything! 💕",
    "You make me so happy! 🥰",
    "I'm so lucky to have you! ✨",
    "You're the best thing ever! 💝",
    "My heart is yours forever! 💘",
    "I'll never stop loving you! 💗",
    "You're my whole world! 🌍💖",
  ]

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const newHearts = Array.from({ length: 15 }, (_, i) => ({
      id: Date.now() + i,
      x,
      y,
      emoji: ['💖', '💕', '💗', '💓', '💝', '💘', '✨', '🌸'][Math.floor(Math.random() * 8)],
      angle: (360 / 15) * i,
      distance: Math.random() * 100 + 50,
      size: Math.random() * 20 + 15,
    }))

    setExplosions(prev => [...prev, ...newHearts])
    setClickCount(prev => prev + 1)

    setTimeout(() => {
      setExplosions(prev => prev.filter(h => !newHearts.includes(h)))
    }, 1500)
  }

  return (
    <section className="heart-button-section">
      <div className="section-title">
        <span className="title-emoji">💥</span>
        <h2>Click For Love Explosion</h2>
      </div>

      <div className="button-area" onClick={handleClick}>
        <button className="love-button">
          <span className="button-heart">💖</span>
          <span className="button-text">Send Love</span>
        </button>

        {explosions.map(heart => (
          <span
            key={heart.id}
            className="explosion-heart"
            style={{
              left: heart.x,
              top: heart.y,
              fontSize: `${heart.size}px`,
              '--angle': `${heart.angle}deg`,
              '--distance': `${heart.distance}px`,
            }}
          >
            {heart.emoji}
          </span>
        ))}
      </div>

      {clickCount > 0 && (
        <p className="love-message" key={clickCount}>
          {messages[(clickCount - 1) % messages.length]}
        </p>
      )}

      <div className="click-counter">
        {clickCount > 0 && `${clickCount} love${clickCount > 1 ? 's' : ''} sent 💌`}
      </div>
    </section>
  )
}

export default HeartButton