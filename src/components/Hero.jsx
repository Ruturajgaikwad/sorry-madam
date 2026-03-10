import React, { useState, useEffect } from 'react'
import './Hero.css'

function Hero() {
  const [visible, setVisible] = useState(false)
  const [textIndex, setTextIndex] = useState(0)

  const texts = ["I'm so sorry, baby...", "I miss your smile 🥺", "Please forgive me? 💖"]

  useEffect(() => {
    setTimeout(() => setVisible(true), 300)
    const interval = setInterval(() => {
      setTextIndex(prev => (prev + 1) % texts.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className={`hero ${visible ? 'visible' : ''}`}>
      <div className="hero-glow"></div>
      <div className="hero-content">
        <div className="hero-emoji-ring">
          {'💖💕💗💓💝💘'.split('').map((emoji, i) => (
            <span
              key={i}
              className="ring-emoji"
              style={{
                transform: `rotate(${i * 60}deg) translateY(-80px) rotate(-${i * 60}deg)`,
                animationDelay: `${i * 0.3}s`,
              }}
            >
              {emoji}
            </span>
          ))}
        </div>
        <h1 className="hero-title">
          {texts[textIndex]}
        </h1>
        <p className="hero-subtitle">
          Scroll down to see what's in my heart...
        </p>
        <div className="scroll-indicator">
          <div className="scroll-arrow">↓</div>
          <div className="scroll-arrow delay">↓</div>
        </div>
      </div>
      <div className="hero-wave">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0,60 C360,120 1080,0 1440,60 L1440,120 L0,120 Z" fill="#1a0a2e" />
        </svg>
      </div>
    </section>
  )
}

export default Hero