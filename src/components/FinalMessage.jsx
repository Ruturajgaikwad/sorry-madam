import React, { useEffect, useRef, useState } from 'react'
import './FinalMessage.css'

function FinalMessage() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className={`final-section ${isVisible ? 'visible' : ''}`} ref={ref}>
      <div className="final-glow"></div>

      <div className="final-content">
        <div className="final-emojis">
          <span style={{ animationDelay: '0s' }}>🌙</span>
          <span style={{ animationDelay: '0.2s' }}>⭐</span>
          <span style={{ animationDelay: '0.4s' }}>✨</span>
          <span style={{ animationDelay: '0.6s' }}>💫</span>
          <span style={{ animationDelay: '0.8s' }}>🌟</span>
        </div>

        <h2 className="final-title">You Are My Universe</h2>

        <div className="final-heart-container">
          <div className="big-heart">
            <div className="heart-shape">💖</div>
            <div className="heart-ring ring-1"></div>
            <div className="heart-ring ring-2"></div>
            <div className="heart-ring ring-3"></div>
          </div>
        </div>

        <p className="final-text">
          I know I haven't been perfect. I know I've made you feel ignored and unimportant.
          But please know that not a single moment passes where I don't think about you.
          You are the first thing on my mind when I wake up and the last thought before I sleep.
        </p>

        <p className="final-text delay-1">
          I don't want to just say sorry — I want to <strong>show</strong> you.
          Starting today, starting right now, I choose you. I choose us.
          Every single day, I'll choose to be better for you.
        </p>

        <div className="final-question">
          <p>So... can you forgive your Riroru? 🥺👉👈</p>
        </div>

        <div className="final-hearts-row">
          {'💖💕💗💓💝💘💖💕💗💓💝💘'.split('').map((h, i) => (
            <span key={i} style={{ animationDelay: `${i * 0.1}s` }}>{h}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FinalMessage