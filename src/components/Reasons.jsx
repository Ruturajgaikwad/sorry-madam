import React, { useState, useEffect, useRef } from 'react'
import './Reasons.css'

const reasons = [
  { emoji: "😊", title: "Your Smile", text: "The way your smile lights up the entire room and makes everything better" },
  { emoji: "💪", title: "Your Strength", text: "How you put up with my nonsense and still choose to love me" },
  { emoji: "🤗", title: "Your Hugs", text: "I just crave them so much that i can't wait till we meet" },
  { emoji: "😂", title: "Your Laugh", text: "That adorable laugh that makes me want to be funny forever" },
  { emoji: "💖", title: "Your Heart", text: "The way you care about everyone and everything so deeply" },
  { emoji: "✨", title: "Your Soul", text: "Everything about you is magical and I'm so lucky you're mine" },
  { emoji: "🌙", title: "Late Night Talks", text: "No late night talks yet" },
  { emoji: "🦋", title: "The Butterflies", text: "You still give me butterflies every single time I think about you" },
]

function Reasons() {
  const [isVisible, setIsVisible] = useState(false)
  const [flipped, setFlipped] = useState({})
  const ref = useRef()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const toggleFlip = (index) => {
    setFlipped(prev => ({ ...prev, [index]: !prev[index] }))
  }

  return (
    <section className={`reasons-section ${isVisible ? 'visible' : ''}`} ref={ref}>
      <div className="section-title">
        <span className="title-emoji">💝</span>
        <h2>Things I Love About You</h2>
        <p className="section-subtitle">tap each card to reveal 💕</p>
      </div>

      <div className="reasons-grid">
        {reasons.map((reason, index) => (
          <div
            key={index}
            className={`reason-card ${flipped[index] ? 'flipped' : ''}`}
            onClick={() => toggleFlip(index)}
            style={{ animationDelay: `${index * 0.15}s` }}
          >
            <div className="card-inner">
              <div className="card-front">
                <span className="card-emoji">{reason.emoji}</span>
                <span className="card-question">?</span>
              </div>
              <div className="card-back">
                <h4>{reason.title}</h4>
                <p>{reason.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Reasons