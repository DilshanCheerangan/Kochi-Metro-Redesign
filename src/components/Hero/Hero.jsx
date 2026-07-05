import { useState, useEffect, useCallback, useRef } from 'react';
import { ArrowUpDown, ChevronLeft, ChevronRight, Zap, Leaf, MapPin, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { STATIONS } from '../../data/stations';
import slide1 from '../../assets/slide1.png';
import slide2 from '../../assets/slide2.png';
import slide3 from '../../assets/slide3.png';
import './Hero.css';

const SLIDES = [
  {
    bg: slide1,
    accent: '#00A8B5',
    eyebrow: 'Phase 2 Now Operational',
    title: ['Kochi,', 'Moving', 'Forward'],
    titleEm: 1,
    tagline: '26 stations · 28 km elevated metro connecting Aluva to Thripunithura through the heart of Kerala.',
    cta: { label: 'Explore Stations', href: '/stations' },
    cta2: { label: 'Plan Your Journey', href: '/ticketing' },
    stat: { value: '28', unit: 'km', label: 'Network Length' },
  },
  {
    bg: slide2,
    accent: '#2A9D8F',
    eyebrow: 'World-Class Infrastructure',
    title: ['Stations', 'Built for', 'People'],
    titleEm: 2,
    tagline: 'Every station designed with passenger comfort first — air-conditioned, fully accessible, and city-integrated.',
    cta: { label: 'Station Guide', href: '/stations' },
    cta2: { label: 'Accessibility Info', href: '/help' },
    stat: { value: '26', unit: '+', label: 'Stations' },
  },
  {
    bg: slide3,
    accent: '#8FB339',
    eyebrow: 'Green & Sustainable',
    title: ['A City', 'United by', 'Green Transit'],
    titleEm: 2,
    tagline: 'Powered 65% by solar energy. Kochi Metro is the most sustainable rapid transit system in India.',
    cta: { label: 'Sustainability', href: '/sustainability' },
    cta2: { label: 'About KMRL', href: '/about' },
    stat: { value: '65', unit: '%', label: 'Solar Powered' },
  },
];

const TICKER_ITEMS = [
  { icon: '●', text: 'All services operating normally across all lines' },
  { icon: '●', text: 'Phase 2 extension: Vyttila → Thripunithura fully operational' },
  { icon: '●', text: 'Use Kochi1 Smart Card for 20% off all journeys' },
  { icon: '●', text: 'Park & Ride available at Aluva, Edapally and Vyttila' },
  { icon: '●', text: 'Next train at MG Road in 3 minutes' },
];

const STATS = [
  { icon: <MapPin size={16} />, value: '26', label: 'Stations' },
  { icon: <Clock size={16} />, value: '3 min', label: 'Avg. Wait' },
  { icon: <Zap size={16} />, value: '1M+', label: 'Daily Riders' },
  { icon: <Leaf size={16} />, value: '65%', label: 'Solar Power' },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const [direction, setDirection] = useState('next');
  const [progressKey, setProgressKey] = useState(0);
  const [fromStation, setFromStation] = useState('');
  const [toStation, setToStation] = useState('');
  const [plannerFocused, setPlannerFocused] = useState(false);
  const intervalRef = useRef(null);
  const heroRef = useRef(null);

  const goTo = useCallback((idx, dir = 'next') => {
    setPrev(current);
    setDirection(dir);
    setCurrent(idx);
    setProgressKey(k => k + 1);
  }, [current]);

  const goNext = useCallback(() => {
    goTo((current + 1) % SLIDES.length, 'next');
  }, [current, goTo]);

  const goPrev = useCallback(() => {
    goTo((current - 1 + SLIDES.length) % SLIDES.length, 'prev');
  }, [current, goTo]);

  // Auto advance every 8 seconds
  useEffect(() => {
    intervalRef.current = setInterval(goNext, 8000);
    return () => clearInterval(intervalRef.current);
  }, [goNext]);

  // Reset prev after transition
  useEffect(() => {
    const t = setTimeout(() => setPrev(null), 1400);
    return () => clearTimeout(t);
  }, [current]);

  const handleSwap = () => {
    setFromStation(toStation);
    setToStation(fromStation);
  };

  // Ticker doubled for seamless loop
  const tickerItems = [...TICKER_ITEMS, ...TICKER_ITEMS];

  const slide = SLIDES[current];

  return (
    <section className="hero-section" ref={heroRef} aria-label="Hero slideshow">

      {/* ── BACKGROUND SLIDES ─────────────────────── */}
      {SLIDES.map((s, i) => (
        <div
          key={i}
          className={`hero-slide ${i === current ? 'hero-slide--active' : ''} ${i === prev ? 'hero-slide--prev' : ''}`}
          aria-hidden={i !== current}
        >
          <div
            className="slide-bg"
            style={{ backgroundImage: `url(${s.bg})` }}
          />
          <div className="slide-overlay" style={{ '--accent': s.accent }} />
        </div>
      ))}

      {/* ── NOISE TEXTURE ───────────────────────── */}
      <div className="hero-noise" aria-hidden="true" />

      {/* ── AMBIENT ORBS ────────────────────────── */}
      <div className="hero-orb hero-orb--1" style={{ '--c': slide.accent }} aria-hidden="true" />
      <div className="hero-orb hero-orb--2" style={{ '--c': slide.accent }} aria-hidden="true" />

      {/* ── MAIN CONTENT AREA ───────────────────── */}
      <div className="hero-body">

        {/* TEXT COLUMN */}
        <div className="hero-text-col">

          {/* Eyebrow badge */}
          <div className="slide-eyebrow" key={`ey-${current}`}>
            <span className="eyebrow-dot" />
            {slide.eyebrow}
          </div>

          {/* Title */}
          <h1 className="slide-title" key={`t-${current}`}>
            {slide.title.map((line, li) => (
              <span key={li} className={`title-line title-line--${li}`}>
                {li === slide.titleEm
                  ? <em>{line}</em>
                  : line}
              </span>
            ))}
          </h1>

          {/* Tagline */}
          <p className="slide-tagline" key={`tg-${current}`}>
            {slide.tagline}
          </p>

          {/* CTAs */}
          <div className="slide-ctas" key={`cta-${current}`}>
            <Link to={slide.cta.href} className="btn-hero-primary">
              {slide.cta.label}
              <span className="btn-arrow">→</span>
            </Link>
            <Link to={slide.cta2.href} className="btn-hero-ghost">
              {slide.cta2.label}
            </Link>
          </div>

          {/* Slide counter */}
          <div className="slide-counter" aria-live="polite">
            <strong>{String(current + 1).padStart(2, '0')}</strong>
            <span className="counter-sep">/</span>
            {String(SLIDES.length).padStart(2, '0')}
          </div>
        </div>

        {/* ── FLOATING PLANNER ──────────────────── */}
        <aside
          className={`hero-planner${plannerFocused ? ' hero-planner--focused' : ''}`}
          aria-label="Quick journey planner"
        >
          {/* Planner header */}
          <div className="planner-header">
            <span className="planner-kicker">Quick Planner</span>
            <h2 className="planner-title">Plan Your Metro Journey</h2>
          </div>

          {/* From field */}
          <div className="planner-field">
            <label htmlFor="hero-from" className="planner-label">
              <span className="field-dot field-dot--from" />
              From
            </label>
            <div className="planner-select-wrap">
              <select
                id="hero-from"
                className="planner-select"
                value={fromStation}
                onChange={e => setFromStation(e.target.value)}
                onFocus={() => setPlannerFocused(true)}
                onBlur={() => setPlannerFocused(false)}
              >
                <option value="" disabled>Select starting station</option>
                {STATIONS.map(s => (
                  <option key={`from-${s.id}`} value={s.id}>{s.name}</option>
                ))}
              </select>
              <span className="select-chevron" aria-hidden="true">▾</span>
            </div>
          </div>

          {/* Swap */}
          <div className="planner-swap-row">
            <div className="planner-track" aria-hidden="true" />
            <button
              className="planner-swap"
              onClick={handleSwap}
              aria-label="Swap origin and destination"
            >
              <ArrowUpDown size={13} />
            </button>
            <div className="planner-track" aria-hidden="true" />
          </div>

          {/* To field */}
          <div className="planner-field">
            <label htmlFor="hero-to" className="planner-label">
              <span className="field-dot field-dot--to" />
              To
            </label>
            <div className="planner-select-wrap">
              <select
                id="hero-to"
                className="planner-select"
                value={toStation}
                onChange={e => setToStation(e.target.value)}
                onFocus={() => setPlannerFocused(true)}
                onBlur={() => setPlannerFocused(false)}
              >
                <option value="" disabled>Select destination</option>
                {STATIONS.map(s => (
                  <option key={`to-${s.id}`} value={s.id}>{s.name}</option>
                ))}
              </select>
              <span className="select-chevron" aria-hidden="true">▾</span>
            </div>
          </div>

          {/* Submit */}
          <Link to="/ticketing" className="planner-submit">
            <span>Find Route &amp; Fare</span>
            <span className="submit-arrow">→</span>
          </Link>

          {/* Quick links */}
          <div className="planner-links">
            <a href="https://kochimetro.org" target="_blank" rel="noreferrer" className="planner-link">
              Buy Ticket
            </a>
            <span className="planner-link-sep" aria-hidden="true">·</span>
            <a href="https://kochimetro.org" target="_blank" rel="noreferrer" className="planner-link">
              Kochi1 Card
            </a>
            <span className="planner-link-sep" aria-hidden="true">·</span>
            <a href="https://kochimetro.org" target="_blank" rel="noreferrer" className="planner-link">
              Season Pass
            </a>
          </div>
        </aside>
      </div>

      {/* ── PROGRESS BAR ────────────────────────── */}
      <div
        className="slide-progress"
        key={progressKey}
        role="progressbar"
        aria-hidden="true"
      />

      {/* ── DOT NAVIGATION ──────────────────────── */}
      <nav className="hero-dots" role="tablist" aria-label="Slide navigation">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`hero-dot${i === current ? ' hero-dot--active' : ''}`}
            onClick={() => { clearInterval(intervalRef.current); goTo(i, i > current ? 'next' : 'prev'); }}
            aria-label={`Go to slide ${i + 1}`}
            role="tab"
            aria-selected={i === current}
          />
        ))}
      </nav>

      {/* ── ARROW NAVIGATION ────────────────────── */}
      <button
        className="hero-arrow hero-arrow--left"
        onClick={() => { clearInterval(intervalRef.current); goPrev(); }}
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        className="hero-arrow hero-arrow--right"
        onClick={() => { clearInterval(intervalRef.current); goNext(); }}
        aria-label="Next slide"
      >
        <ChevronRight size={20} />
      </button>

      {/* ── STATS STRIP (above ticker) ──────────── */}
      <div className="hero-stats" aria-label="Key statistics">
        {STATS.map((stat, i) => (
          <div key={i} className="hero-stat">
            <span className="stat-icon">{stat.icon}</span>
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* ── LIVE TICKER ─────────────────────────── */}
      <div className="hero-ticker" role="marquee" aria-live="polite" aria-label="Live service updates">
        <div className="ticker-badge">
          <span className="ticker-pulse" aria-hidden="true" />
          Live
        </div>
        <div className="ticker-track" aria-hidden="true">
          <div className="ticker-scroll">
            {tickerItems.map((item, i) => (
              <span key={i} className="ticker-item">
                <span className="ticker-bullet" aria-hidden="true">●</span>
                {item.text}
              </span>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
