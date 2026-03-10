import React, { useState, useEffect } from 'react'
import FloatingHearts from './components/FloatingHearts'
import Hero from './components/Hero'
import Envelope from './components/Envelope'
import CuteBear from './components/CuteBear'
import Reasons from './components/Reasons'
import Timeline from './components/Timeline'
import HeartButton from './components/HeartButton'
import FinalMessage from './components/FinalMessage'
import './App.css'

function App() {
  const [stars, setStars] = useState([])

  useEffect(() => {
    const generated = Array.from({ length: 80 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 3,
      duration: Math.random() * 2 + 1,
    }))
    setStars(generated)
  }, [])

  return (
    <div className="app">
      {/* Twinkling Stars Background */}
      <div className="stars-container">
        {stars.map(star => (
          <div
            key={star.id}
            className="star"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: `${star.delay}s`,
              animationDuration: `${star.duration}s`,
            }}
          />
        ))}
      </div>

      <FloatingHearts />
      <Hero />
      <CuteBear />
      <Envelope />
      <Reasons />
      <Timeline />
      <HeartButton />
      <FinalMessage />

      <footer className="footer">
        <p>Made with all my love 💖 just for you</p>
        <div className="footer-hearts">
          {'💕💖💗💓💝💘'.split('').map((h, i) => (
            <span key={i} className="footer-heart" style={{ animationDelay: `${i * 0.2}s` }}>
              {h}
            </span>
          ))}
        </div>
      </footer>
    </div>
  )
}

export default App