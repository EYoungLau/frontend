import { useEffect, useRef, useState } from 'react';
import img1 from '../assets/00002.jpg';
import img2 from '../assets/Teacher11.jpg';
import img3 from '../assets/TSlogo-orange.png';
import '../styles/carousel.css';

export default function Carousel({ interval = 4000, contain = true }){
  // Slides may optionally include `objectPosition` (CSS object-position value)
  // and `objectFit` ('cover' or 'contain'). Inline styles override global CSS.
  // We'll set the first slide to `cover` and the others to `contain` per your request.
  const slides = [
    { src: img1, alt: 'TimeSuper classroom', objectPosition: 'center top', objectFit: 'cover' },
    { src: img2, alt: 'Learning together', objectPosition: 'center', objectFit: 'contain' },
    { src: img3, alt: 'TimeSuper logo', objectPosition: 'center', objectFit: 'contain' },
  ];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);
  const touchStartX = useRef(null);
  const touchDeltaX = useRef(0);
  const prefersReduced = useRef(false);

  useEffect(()=>{
    // respect prefers-reduced-motion
    if (typeof window !== 'undefined' && window.matchMedia) {
      prefersReduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
  }, []);

  useEffect(()=>{
    if (prefersReduced.current) return; // don't autoplay if user prefers reduced motion
    if (paused) return;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(()=>{
      setIndex(i => (i+1) % slides.length);
    }, interval);
    return ()=> clearInterval(timerRef.current);
  },[paused, interval]);

  function go(i){
    setIndex((i+slides.length)%slides.length);
  }

  function handleTouchStart(e){
    touchStartX.current = e.touches ? e.touches[0].clientX : e.clientX;
    touchDeltaX.current = 0;
    setPaused(true);
  }
  function handleTouchMove(e){
    if (touchStartX.current == null) return;
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    touchDeltaX.current = x - touchStartX.current;
    // apply a subtle translate for feedback (optional)
    const track = e.currentTarget.querySelector('.carousel-track');
    if (track) track.style.transform = `translateX(${ -index * 100 + (touchDeltaX.current / track.clientWidth) * 100 }%)`;
  }
  function handleTouchEnd(e){
    const threshold = 50; // px
    if (Math.abs(touchDeltaX.current) > threshold){
      if (touchDeltaX.current > 0) go(index-1);
      else go(index+1);
    } else {
      // reset transform
      const track = e.currentTarget.querySelector('.carousel-track');
      if (track) track.style.transform = `translateX(${-index * 100}%)`;
    }
    touchStartX.current = null;
    touchDeltaX.current = 0;
    setPaused(false);
  }

  return (
    <div className={"carousel" + (contain ? ' carousel-contain' : '')} role="region" aria-roledescription="carousel" aria-label="Home carousel"
      onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}
      onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd}
      onPointerDown={handleTouchStart} onPointerMove={handleTouchMove} onPointerUp={handleTouchEnd}
    >
      <div className="carousel-track" style={{transform:`translateX(${-index * 100}%)`}}>
        {slides.map((s, i)=> (
          <div className="carousel-slide" key={i} aria-hidden={i!==index}>
            {/* Apply per-slide objectPosition and objectFit if provided; inline style overrides CSS */}
            <img
              src={s.src}
              alt={s.alt}
              style={{
                objectPosition: s.objectPosition || 'center',
                objectFit: s.objectFit || (contain ? 'contain' : 'cover')
              }}
            />
            <div className="carousel-gradient" />
            {i===0 && (
              <div className="carousel-overlay">
                <h2>TimeSuper English Learning Center</h2>
                <p>陪伴孩子成長，邁向卓越的教育平台</p>
                <button className="btn" onClick={()=>window.location.hash='#course-inquiry'}>了解課程</button>
              </div>
            )}
          </div>
        ))}
      </div>

      <button className="carousel-arrow prev" onClick={()=>go(index-1)} aria-label="Previous slide">‹</button>
      <button className="carousel-arrow next" onClick={()=>go(index+1)} aria-label="Next slide">›</button>

      <div className="carousel-dots">
        {slides.map((_,i)=> (
          <button key={i} className={"dot " + (i===index? 'active':'')} onClick={()=>go(i)} aria-label={`Go to slide ${i+1}`}></button>
        ))}
      </div>
    </div>
  );
}
