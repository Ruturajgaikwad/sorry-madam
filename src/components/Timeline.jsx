import React, { useEffect, useRef, useState } from 'react'
import './Timeline.css'

const promises = [
  { emoji: "📱", text: "I'll put my phone down when we're together" },
  { emoji: "👂", text: "I'll listen — really listen — when you talk" },
  { emoji: "🌅", text: "Good morning texts, every single day" },
  { emoji: "🌙", text: "Goodnight calls, no matter how tired I am" },
  { emoji: "🗓️", text: "Planned date nights, just you and me" },
  { emoji: "💬", text: "I'll ask about your day and remember the details" },
  { emoji: "🤝", text: "I'll be there — present, not just around" },
  { emoji: "♾️", text: "I'll never stop trying to make you smile" },
]

function Timeline() {
  const [isVisible, setIsVisible] = useState(false)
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

  return (
    <section className={`timeline-section ${isVisible ? 'visible' : ''}`} ref={ref}>
      <div className="section-title">
        <span className="title-emoji">🤞</span>
        <h2>My Promises To You</h2>
      </div>

      <div className="timeline">
        <div className="timeline-line"></div>
        {promises.map((promise, index) => (
          <div
            key={index}
            className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            <div className="timeline-dot">{promise.emoji}</div>
            <div className="timeline-card">
              <p>{promise.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Timeline