import { useEffect, useState, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Ticket, Map, ParkingCircle, CreditCard, Bell, Phone,
  Train, Ship, Bus, Users, Sun, TreePine, Globe,
  Leaf, Recycle, ArrowRight, ChevronDown
} from 'lucide-react';
import HomeMap from '../components/HomeMap/HomeMap';
import { NEWS } from '../data/news';
import heroAerial from '../assets/KeralaAerialView.jpg';
import metroCutout from '../assets/upscalemedia-transformed.png';
import './Home.css';

function useOnScreen(ref, rootMargin = '0px') {
  const [isIntersecting, setIntersecting] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIntersecting(true); },
      { rootMargin, threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => { if (ref.current) observer.unobserve(ref.current); };
  }, [ref, rootMargin]);
  return isIntersecting;
}

function useCountUp(target, duration = 2000, inView) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return count;
}

const QUICK_SERVICES = [
  { Icon: Ticket, label: 'Buy Ticket', sub: 'Online booking', href: 'https://kochimetro.org' },
  { Icon: Map, label: 'Plan Journey', sub: 'Routes & fares', href: '/ticketing' },
  { Icon: ParkingCircle, label: 'Parking', sub: 'Book a space online', href: 'https://kochimetro.org' },
  { Icon: CreditCard, label: 'Kochi1 Card', sub: 'Recharge & manage', href: 'https://kochimetro.org' },
  { Icon: Bell, label: 'Live Alerts', sub: 'Service status & updates', href: '#' },
  { Icon: Phone, label: 'Contact', sub: '1800-425-0355 | Free', href: '/help' },
];

// Spotlight card: track mouse position as CSS vars
function useSpotlightCards() {
  const handleMouseMove = useCallback((e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mouse-x', `${x}%`);
    card.style.setProperty('--mouse-y', `${y}%`);
  }, []);
  return handleMouseMove;
}

export default function Home() {
  const statsRef = useRef(null);
  const statsInView = useOnScreen(statsRef);
  const sustainRef = useRef(null);
  const sustainInView = useOnScreen(sustainRef);

  const riders = useCountUp(650000, 2000, statsInView);
  const solar = useCountUp(208, 1800, statsInView);
  const trees = useCountUp(30000, 2200, statsInView);
  const carbon = useCountUp(15000, 1900, statsInView);

  const handleSpotlight = useSpotlightCards();

  const [lang, setLang] = useState(localStorage.getItem('kmrl-lang') || 'EN');
  useEffect(() => {
    const onLangChange = (e) => setLang(e.detail);
    window.addEventListener('kmrl-lang-change', onLangChange);
    return () => window.removeEventListener('kmrl-lang-change', onLangChange);
  }, []);

  const isML = lang === 'ML';

  return (
    <div className="home-page">

      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text-block">
            <div className="hero-title-wrapper fade-up " data-aos-delay="100">
              <h1 
                className="hero-title clip-text-image"
                style={{ backgroundImage: `url(${heroAerial})` }}
              >
                {isML ? (
                  <>കൊച്ചി<br/>മെട്രോ</>
                ) : (
                  <>KOCHI<br/>METRO</>
                )}
              </h1>
              {/* 4TH WALL BREAKING LAYER */}
              <div 
                className="hero-title-popout" 
                style={{ '--popout-img': `url(${metroCutout})` }} 
                aria-hidden="true" 
              />
            </div>
            
            <div className="hero-actions fade-up " data-aos-delay="200">
              <Link to="/ticketing" className="btn-primary hero-btn">
                Plan Your Journey <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>

        {/* Premium Floating Quick Services (jeskojets style booking widget) */}
        <div className="hero-quick-services fade-up " data-aos-delay="500">
          <div className="container">
            <div className="hero-qs-glass">
              {QUICK_SERVICES.slice(0, 4).map((item, index) => (
                <a key={item.label} href={item.href} className="hero-qs-item">
                  <div className="hero-qs-icon"><item.Icon size={20} strokeWidth={1.5} /></div>
                  <div className="hero-qs-text">
                    <strong>{item.label}</strong>
                    <span>{item.sub}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="hero-ticker" aria-live="polite">
          <div className="ticker-track">
            <div className="ticker-content">
              <span className="ticker-live">LIVE</span>
              Next train from Aluva: 2 min · Ernakulam South: 5 min · M.G Road: 3 min · Vyttila: 4 min · Thripunithura: 7 min ·
            </div>
            <div className="ticker-content" aria-hidden="true">
              <span className="ticker-live">LIVE</span>
              Next train from Aluva: 2 min · Ernakulam South: 5 min · M.G Road: 3 min · Vyttila: 4 min · Thripunithura: 7 min ·
            </div>
          </div>
        </div>
      </section>

      <section className="mission-section">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-images " data-aos="fade-right">
              <div className="mission-card c1">
                <div className="mission-card-icon"><Train size={28} /></div>
                <span className="mission-card-label">{isML ? 'മെട്രോ' : 'Metro Rail'}</span>
                <span className="mission-card-sub">{isML ? '26 സ്റ്റേഷൻ · 30 കി.മി' : '26 Stations · 30 km'}</span>
              </div>
              <div className="mission-card c2">
                <div className="mission-card-icon"><Ship size={24} /></div>
                <span className="mission-card-label">{isML ? 'വാട്ടർ മെട്രോ' : 'Water Metro'}</span>
                <span className="mission-card-sub">{isML ? 'ജലമാർഗ ഗതാഗതം' : 'Electric vessel network'}</span>
              </div>
              <div className="mission-card c3">
                <div className="mission-card-icon"><Bus size={24} /></div>
                <span className="mission-card-label">{isML ? 'ഫീഡർ ബസ്' : 'Feeder Buses'}</span>
                <span className="mission-card-sub">{isML ? 'സംയോജിത ഗതാഗതം' : 'Last-mile connectivity'}</span>
              </div>
            </div>

            <div className="mission-content " data-aos-delay="200" data-aos="fade-up">
              <span className="section-label">{isML ? 'ഞങ്ങളുടെ ദൗത്യം' : 'Our Mission'}</span>
              <h2 className="section-title">
                {isML ? 'ഗതാഗതം ഒരുമിച്ചു ചിന്തിക്കുന്ന ആദ്യ നഗരം' : 'The First City Where Transport Thinks as One'}
              </h2>
              <p className="mission-body">
                {isML
                  ? 'കൊച്ചി മെട്രോ, ഫീഡർ ബസ്, വാട്ടർ മെട്രോ, ഓട്ടോ, ടാക്സി — ഇവ എല്ലാം ഒരൊറ്റ സംയോജിത ഗതാഗത ശൃംഖലയായി പ്രവർത്തിക്കുക എന്നതാണ് ഞങ്ങളുടെ ലക്ഷ്യം.'
                  : 'Our objective is to make Kochi the first city in the country where the entire public transport system — the Metro, the Feeder Buses, the Water Metro, the auto-rickshaws, and the taxis — work together as a seamless integrated system; with a common timetable, common ticketing, and a centralised command and control.'
                }
              </p>
              <div className="mission-stats">
                <div className="m-stat"><strong>2017</strong><span>{isML ? 'ആരംഭം' : 'Inception'}</span></div>
                <div className="m-stat"><strong>30 km</strong><span>{isML ? 'ശൃംഖല' : 'Network'}</span></div>
                <div className="m-stat"><strong>26</strong><span>{isML ? 'സ്റ്റേഷൻ' : 'Stations'}</span></div>
                <div className="m-stat"><strong>3</strong><span>{isML ? 'മോഡ്' : 'Modes'}</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="network" className="map-section">
        <HomeMap />
      </section>

      <section className="stats-section" ref={statsRef}>
        <div className="container">
          <div className="section-label-centered">
            <span className="section-label" style={{ color: 'var(--kmrl-teal-light)' }}>By The Numbers</span>
          </div>
          <div className="stats-grid">
            {[
              { value: riders.toLocaleString(), suffix: '+', label: 'Daily Riders', Icon: Users },
              { value: (solar / 10).toFixed(1), suffix: ' MWp', label: 'Solar Capacity', Icon: Sun },
              { value: trees.toLocaleString(), suffix: '+', label: 'Trees Planted', Icon: TreePine },
              { value: carbon.toLocaleString(), suffix: ' T', label: 'CO₂ Offset/Year', Icon: Globe },
            ].map((stat, i) => (
              <div key={stat.label} className={`stat-card ${statsInView ? 'is-visible stagger-' + (i + 1) : ''}`} data-aos="zoom-in">
                <div className="stat-icon"><stat.Icon size={28} strokeWidth={1.5} /></div>
                <div className="stat-number">{stat.value}<span>{stat.suffix}</span></div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="news-section">
        <div className="container">
          <div className="section-header " data-aos="fade-up">
            <h2>Latest News</h2>
            <Link to="/media" className="btn-outline">View All Updates <ArrowRight size={16} /></Link>
          </div>
          <div className="news-grid">
            {NEWS.slice(0, 3).map((item, i) => (
              <article key={item.id} className={`news-card stagger-${i + 1}`} data-aos="zoom-in">
                <div className="news-image-placeholder" style={{ background: `linear-gradient(135deg, ${item.tagColor}30, ${item.tagColor}08)` }}></div>
                <div className="news-content">
                  <span className="badge" style={{ backgroundColor: `${item.tagColor}15`, color: item.tagColor }}>{item.tag}</span>
                  <h3 className="news-title">{item.title}</h3>
                  <div className="news-meta">
                    <span className="news-date">{item.date}</span>
                    <span className="news-read-more">Read more <ArrowRight size={14} /></span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sustain-teaser" ref={sustainRef}>
        <div className="container">
          <div className="sustain-grid">
            <div className={`sustain-visual ${sustainInView ? 'is-visible' : ''}`} data-aos="fade-right">
              <div className="ring-container">
                <svg className="progress-ring" width="260" height="260" viewBox="0 0 260 260">
                  <circle className="progress-ring__circle-bg" cx="130" cy="130" r="110" fill="transparent" strokeWidth="10" />
                  <circle className="progress-ring__circle" cx="130" cy="130" r="110" fill="transparent" strokeWidth="10"
                    strokeDasharray="691" style={{ strokeDashoffset: sustainInView ? 90 : 691 }} />
                </svg>
                <div className="ring-content">
                  <span className="ring-value">87%</span>
                  <span className="ring-label">Renewable Energy Powered</span>
                </div>
              </div>
            </div>

            <div className="sustain-content">
              <h2 className={`section-title text-white ${sustainInView ? 'is-visible' : ''}`} data-aos="fade-up">Green Metro. Greener Kochi.</h2>
              <p className={`mission-body text-light`} data-aos-delay="100" data-aos="fade-up">
                How we're building a carbon-neutral future for Kerala.
              </p>
              <div className="sustain-initiatives">
                {[
                  { Icon: Sun, t: 'Solar Energy', d: '20.8 MWp panels across stations' },
                  { Icon: Leaf, t: 'Vertical Gardens', d: 'Living green walls at 12 stations' },
                  { Icon: Recycle, t: 'Plastic Recycling', d: '6,000+ kg recycled via RVMs' },
                  { Icon: Ship, t: 'Water Metro', d: 'Zero-emission electric vessels' }
                ].map((item, idx) => (
                  <div key={item.t} className={`initiative-row ${sustainInView ? 'is-visible stagger-' + (idx + 2) : ''}`} data-aos="fade-up">
                    <div className="init-icon"><item.Icon size={20} /></div>
                    <div className="init-text">
                      <h4>{item.t}</h4>
                      <p>{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div data-aos-delay="500" style={{ marginTop: '2rem' }} data-aos="fade-up">
                <Link to="/sustainability" className="btn-primary">
                  Explore Our Sustainability Journey <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="social-section">
        <div className="container">
          <div className="social-grid">
            <div className="social-card tw " data-aos-delay="100" data-aos="zoom-in">
              <div className="social-header">@MetroRailKochi</div>
              <p>Monsoon is here! Our trains are running on time. Stay dry, Kochi! #KochiMetro #RainyDay</p>
              <div className="social-meta">342 likes · 2h ago</div>
            </div>
            <div className="social-card ig " data-aos-delay="200" data-aos="zoom-in">
              <div className="social-header">Instagram</div>
              <div className="social-img-placeholder"></div>
              <p>When engineering meets nature. The Kochi Metro crosses the Petta waterway at dusk.</p>
              <div className="social-meta">2.4K likes · 5h ago</div>
            </div>
            <div className="social-card fb " data-aos-delay="300" data-aos="zoom-in">
              <div className="social-header">Facebook</div>
              <p>Service Alert: Slight delay on northbound trains from Edapally due to scheduled maintenance. Expected resolution: 20 minutes.</p>
              <div className="social-meta">145 reactions · 8h ago</div>
            </div>
            <div className="social-card yt " data-aos-delay="400" data-aos="zoom-in">
              <div className="social-header">YouTube</div>
              <div className="social-vid-placeholder">▶</div>
              <p>Kochi Metro — A Ride Through Kerala's Future</p>
              <div className="social-meta">184K views</div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
