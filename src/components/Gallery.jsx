import { useState, useRef, useEffect } from 'react'
import trainer1 from '../assets/trainer_1.png'
import trainer2 from '../assets/trainer_2.png'
import trainer3 from '../assets/trainer_3.png'
import heroBg from '../assets/hero_bg.png'

function Gallery() {
  const [sliderPos, setSliderPos] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef(null)

  const handleMove = (clientX) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    let percentage = (x / rect.width) * 100
    if (percentage < 0) percentage = 0
    if (percentage > 100) percentage = 100
    setSliderPos(percentage)
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return
    handleMove(e.clientX)
  }

  const handleTouchMove = (e) => {
    if (!isDragging) return
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault()
      setSliderPos((prev) => Math.max(0, prev - 5))
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault()
      setSliderPos((prev) => Math.min(100, prev + 5))
    } else if (e.key === 'Home') {
      e.preventDefault()
      setSliderPos(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setSliderPos(100)
    }
  }

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false)
    window.addEventListener('mouseup', handleMouseUp)
    window.addEventListener('touchend', handleMouseUp)
    return () => {
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('touchend', handleMouseUp)
    }
  }, [])

  const gridItems = [
    { title: 'Sarah M.', tag: 'Lost 35 lbs', bg: trainer2 },
    { title: 'Jason D.', tag: 'Gained 22 lbs Muscle', bg: trainer1 },
    { title: 'Robert K.', tag: 'HIIT Speed Boost', bg: trainer3 },
    { title: 'Emily T.', tag: 'Core Strength Recomp', bg: heroBg }
  ]

  return (
    <section id="gallery">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Real Results</span>
          <h2 className="section-title">Transformation <span>Gallery</span></h2>
          <p className="section-desc">
            Slide to see the interactive comparison or browse our member achievements below.
          </p>
        </div>

        <div className="gallery-wrapper">
          {/* Interactive Before/After slider */}
          <div className="gallery-interactive">
            <div 
              ref={containerRef}
              className="before-after-container"
              onMouseDown={(e) => { e.preventDefault(); setIsDragging(true); }}
              onTouchStart={() => setIsDragging(true)}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              style={{ cursor: isDragging ? 'ew-resize' : 'default' }}
            >
              {/* After Image (Base) */}
              <img 
                src={trainer1} 
                alt="After Transformation" 
                className="before-after-img" 
              />
              <span className="label-badge after">After (Color)</span>
              
              {/* Before Image (Clipping Overlay) */}
              <div 
                style={{ 
                  position: 'absolute', 
                  top: 0, 
                  left: 0, 
                  right: 0,
                  bottom: 0,
                  clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)`,
                  zIndex: 5
                }}
              >
                <img 
                  src={trainer1} 
                  alt="Before Transformation" 
                  className="before-after-img"
                  style={{ 
                    filter: 'grayscale(1) brightness(0.7) contrast(1.1)' 
                  }} 
                />
                <span className="label-badge before">Before (Grayscale)</span>
              </div>
              
              <div className="before-after-overlay"></div>

              {/* Slider Controller Handle */}
              <div 
                className="slider-handle"
                style={{ left: `${sliderPos}%` }}
                role="slider"
                tabIndex={0}
                aria-label="Before and after comparison slider"
                aria-valuenow={Math.round(sliderPos)}
                aria-valuemin={0}
                aria-valuemax={100}
                onKeyDown={handleKeyDown}
              >
                <div className="slider-button">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6.99 11L3 15l3.99 4v-3H14v-2H6.99v-3zM21 9l-3.99-4v3H10v2h7.01v3L21 9z"/>
                  </svg>
                </div>
              </div>
            </div>
            <p style={{ fontSize: '13px', fontStyle: 'italic', opacity: 0.7 }}>
              Drag the slider handle or use arrow keys to compare states
            </p>
          </div>

          {/* Success Story Grid */}
          <div className="gallery-grid">
            {gridItems.map((item, idx) => (
              <div key={idx} className="gallery-grid-item">
                <img src={item.bg} alt={item.title} />
                <div className="gallery-grid-overlay">
                  <h4>{item.title}</h4>
                  <p>{item.tag}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Ambient decorative glow */}
      <div className="glow-blur" style={{ bottom: '15%', left: '50%', width: '400px', height: '400px', background: 'rgba(255, 69, 0, 0.04)' }}></div>
    </section>
  )
}

export default Gallery
