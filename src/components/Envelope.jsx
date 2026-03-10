import React, { useState, useEffect, useRef } from 'react'
import './Envelope.css'

function Envelope() {
  const [isOpen, setIsOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className={`envelope-section ${isVisible ? 'visible' : ''}`} ref={ref}>
      <div className="section-title">
        <span className="title-emoji">💌</span>
        <h2>A Letter From My Heart</h2>
      </div>

      <div className={`envelope-wrapper ${isOpen ? 'open' : ''}`}>
        {/* Letter slides UP and sits ABOVE the envelope */}
        <div className={`letter ${isOpen ? 'show' : ''}`}>
          <div className="letter-content">
            <div className="letter-decoration">🌸 ✨ 🌸</div>
            <h3>My Dearest Baby,</h3>
            <p>
              I know I've been messing up lately, and I want you to know that I see it.
              I see how I haven't been giving you the attention you deserve — the attention
              that someone as amazing as you should always receive.
            </p>
            <p>
              You are the most important person in my life, and somewhere along the way,
              I let the little things distract me from what truly matters — <strong>you</strong>.
              I stopped noticing the small moments. I stopped making you feel like the
              priority you are. And for that, I am deeply, truly sorry.
            </p>
            <p>
              You deserve someone who listens to every word you say, who notices when
              something is wrong, who makes you feel like the only person in the room.
              You deserve good morning texts, random "I love you"s, late-night conversations,
              and someone who shows up — not just physically, but emotionally.
            </p>
            <p>
              I promise to do better. I promise to put my phone down when you're talking.
              I promise to ask about your day and actually <em>listen</em>. I promise to
              make you feel loved not just in words, but in actions. Every. Single. Day.
            </p>
            <p>
              You are my whole world, and I'm so scared of losing you over something I
              can fix. Please give me a chance to prove that I can be the person you fell
              in love with. I love you more than you'll ever know. 💖
            </p>
            <div className="letter-signature">
              <p>Forever & always yours,</p>
              <p className="signature">Your Dummy 🥺💕</p>
            </div>
            <div className="letter-decoration">🌸 ✨ 🌸</div>
          </div>
        </div>

        {/* Envelope stays at the bottom */}
        <div className="envelope" onClick={() => setIsOpen(!isOpen)}>
          <div className="envelope-flap"></div>
          <div className="envelope-body">
            {!isOpen && (
              <p className="envelope-prompt">✨ Tap to open ✨</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Envelope