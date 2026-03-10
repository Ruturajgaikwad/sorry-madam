import React, { useState, useEffect } from 'react'
import './FloatingHearts.css'

const heartEmojis = ['💖', '💕', '💗', '💓', '💝', '💘', '💞', '✨', '🌸', '🦋']

function FloatingHearts() {
  const [hearts, setHearts] = useState([])

  useEffect(() => {
    const interval = setInterval(() => {
      const newHeart = {
        id: Date.now() + Math.random(),
        emoji: heartEmojis[Math.floor(Math.random() * heartEmojis.length)],
        left: Math.random() * 100,
        size: Math.random() * 20 + 15,
        duration: Math.random() * 5 + 5,
        delay: 0,
      }
      setHearts(prev => [...prev.slice(-20), newHeart])
    }, 600)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="floating-hearts">
      {hearts.map(heart => (
        <span
          key={heart.id}
          className="floating-heart"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            animationDuration: `${heart.duration}s`,
          }}
        >
          {heart.emoji}
        </span>
      ))}
    </div>
  )
}

export default FloatingHearts