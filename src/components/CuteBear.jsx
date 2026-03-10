import React, { useState } from 'react'
import './CuteBear.css'

function CuteBear() {
  const [hugged, setHugged] = useState(false)

  return (
    <section className="bear-section">
      <div className="section-title">
        <span className="title-emoji">🧸</span>
        <h2>This little bear misses you...</h2>
      </div>

      <div className={`bear-container ${hugged ? 'hugged' : ''}`} onClick={() => setHugged(!hugged)}>
        <div className="bear">
          {/* Ears */}
          <div className="bear-ear left"></div>
          <div className="bear-ear right"></div>

          {/* Face */}
          <div className="bear-face">
            {/* Inner ears */}
            <div className="bear-inner-ear left"></div>
            <div className="bear-inner-ear right"></div>

            {/* Eyes */}
            <div className="bear-eye left">
              <div className="bear-pupil"></div>
              <div className="bear-eye-shine"></div>
            </div>
            <div className="bear-eye right">
              <div className="bear-pupil"></div>
              <div className="bear-eye-shine"></div>
            </div>

            {/* Blush */}
            <div className="bear-blush left"></div>
            <div className="bear-blush right"></div>

            {/* Nose & Mouth */}
            <div className="bear-nose"></div>
            <div className="bear-mouth"></div>

            {/* Tears (when not hugged) */}
            {!hugged && (
              <>
                <div className="bear-tear left">💧</div>
                <div className="bear-tear right">💧</div>
              </>
            )}

            {/* Heart (when hugged) */}
            {hugged && <div className="bear-heart">💖</div>}
          </div>

          {/* Body */}
          <div className="bear-body">
            <div className="bear-belly"></div>
            <div className={`bear-arm left ${hugged ? 'hug' : ''}`}></div>
            <div className={`bear-arm right ${hugged ? 'hug' : ''}`}></div>
            {hugged && <div className="bear-holding-heart">💝</div>}
          </div>
        </div>

        <p className="bear-text">
          {hugged ? "Yay! I love your hugs! 🥰" : "Click me for a hug? 🥺"}
        </p>
      </div>

      {hugged && (
        <div className="hug-hearts">
          {[...Array(12)].map((_, i) => (
            <span key={i} className="hug-heart" style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 1}s`,
              fontSize: `${Math.random() * 20 + 15}px`
            }}>💖</span>
          ))}
        </div>
      )}
    </section>
  )
}

export default CuteBear