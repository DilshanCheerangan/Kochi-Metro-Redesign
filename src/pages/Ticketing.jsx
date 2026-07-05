import { useState } from 'react';
import { STATIONS } from '../data/stations';
import { FARES } from '../data/fares';
import { ArrowDownUp, Train, MapPin, Clock, CreditCard, CalendarDays, Ticket } from 'lucide-react';
import './Ticketing.css';

export default function Ticketing() {
  const [fromStation, setFromStation] = useState('aluva');
  const [toStation, setToStation] = useState('mg-road');
  const [journeyResult, setJourneyResult] = useState(null);

  const handleSwap = () => {
    const temp = fromStation;
    setFromStation(toStation);
    setToStation(temp);
  };

  const calculateJourney = () => {
    if (fromStation === toStation) {
      setJourneyResult({ error: 'Origin and destination cannot be the same.' });
      return;
    }

    const start = STATIONS.find(s => s.id === fromStation);
    const end = STATIONS.find(s => s.id === toStation);

    if (!start || !end) return;

    const startIndex = STATIONS.findIndex(s => s.id === fromStation);
    const endIndex = STATIONS.findIndex(s => s.id === toStation);
    
    const stops = Math.abs(endIndex - startIndex);
    const time = stops * 2.5;
    
    const fare = FARES.matrix[start.zone][end.zone];
    const smartCardFare = fare * (1 - FARES.discounts.smartCard);

    const path = [];
    const step = startIndex < endIndex ? 1 : -1;
    for (let i = startIndex; i !== endIndex + step; i += step) {
      path.push(STATIONS[i]);
    }

    setJourneyResult({
      start, end, stops, time: Math.round(time), fare, smartCardFare, path
    });
  };

  return (
    <div className="ticketing-page">
      <section className="page-hero small-hero ticketing-hero">
        <div className="container">
          <h1 className="page-title " data-aos="fade-down">Plan Your Journey</h1>
          <p className="page-subtitle " data-aos-delay="100" data-aos="fade-up">
            Find the quickest route, check fares, and explore ticketing options.
          </p>
        </div>
      </section>

      {/* STICKY SUB-NAVIGATION */}
      <div className="sticky-sub-nav">
        <div className="sub-nav-glass">
          <button onClick={() => document.getElementById('planner').scrollIntoView({ behavior: 'smooth', block: 'center' })}>
            <MapPin size={18} /> Route Planner
          </button>
          <button onClick={() => document.getElementById('timetable').scrollIntoView({ behavior: 'smooth', block: 'center' })}>
            <Clock size={18} /> Timetable & Frequency
          </button>
          <button onClick={() => document.getElementById('fares').scrollIntoView({ behavior: 'smooth', block: 'center' })}>
            <Ticket size={18} /> Fares & Passes
          </button>
        </div>
      </div>

      {/* SECTION 1: ROUTE PLANNER */}
      <section id="planner" className="ticketing-content-section" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
        <div className="container">
          <div className="section-header " data-aos="fade-up">
            <h2><MapPin size={28} style={{ display: 'inline', marginRight: '10px', verticalAlign: 'middle', color: 'var(--kmrl-teal)' }}/> Route Planner</h2>
          </div>
          
          <div className="planner-card glass-card " data-aos-delay="100" style={{ marginBottom: '4rem' }} data-aos="zoom-in">
            <div className="planner-inputs-horizontal">
              <div className="input-group">
                <span className="input-label">Origin Station</span>
                <div className="input-row">
                  <div className="input-icon from-icon"></div>
                  <select
                    className="input-base station-select"
                    value={fromStation}
                    onChange={(e) => setFromStation(e.target.value)}
                  >
                    {STATIONS.map(s => <option key={`from-${s.id}`} value={s.id}>{s.name}</option>)}
                  </select>
                </div>
              </div>

              <button className="swap-btn-large" onClick={handleSwap} aria-label="Swap stations">
                <ArrowDownUp size={20} />
              </button>

              <div className="input-group">
                <span className="input-label">Destination Station</span>
                <div className="input-row">
                  <div className="input-icon to-icon"></div>
                  <select
                    className="input-base station-select"
                    value={toStation}
                    onChange={(e) => setToStation(e.target.value)}
                  >
                    {STATIONS.map(s => <option key={`to-${s.id}`} value={s.id}>{s.name}</option>)}
                  </select>
                </div>
              </div>

              <button className="btn-primary calc-btn" onClick={calculateJourney}>
                Find Route →
              </button>
            </div>

            {journeyResult && (
              <div className="journey-results fade-in-up">
                {journeyResult.error ? (
                  <div className="error-msg">{journeyResult.error}</div>
                ) : (
                  <div className="results-grid">
                    <div className="route-details">
                      <div className="route-summary">
                        <h3>{journeyResult.start.name} <span className="arrow">→</span> {journeyResult.end.name}</h3>
                        <div className="route-meta">
                          <span className="meta-badge"><Clock size={16}/> ~{journeyResult.time} mins</span>
                          <span className="meta-badge"><Train size={16} /> {journeyResult.stops} stops</span>
                          <span className="meta-badge">Zones: {journeyResult.start.zone} → {journeyResult.end.zone}</span>
                        </div>
                      </div>
                      
                      <div className="route-timeline">
                        <div className="timeline-stop start">
                          <div className="dot"></div>
                          <span>{journeyResult.start.name}</span>
                        </div>
                        <div className="timeline-middle">
                          <div className="dots-vert"></div>
                          <span>{journeyResult.stops - 1} stops in between</span>
                        </div>
                        <div className="timeline-stop end">
                          <div className="dot"></div>
                          <span>{journeyResult.end.name}</span>
                        </div>
                      </div>
                    </div>

                    <div className="fare-details">
                      <div className="fare-box">
                        <div className="fare-standard">
                          <span className="fare-label">Standard Ticket</span>
                          <span className="fare-amount">₹{journeyResult.fare}</span>
                        </div>
                        <div className="fare-smart">
                          <span className="fare-label">Kochi1 Card (10% off)</span>
                          <span className="fare-amount">₹{journeyResult.smartCardFare.toFixed(2)}</span>
                        </div>
                      </div>
                      <div className="buy-actions">
                        <a href="https://kochimetro.org" target="_blank" rel="noreferrer" className="btn-primary full-width">Book Ticket Now</a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 2: TIMETABLE */}
      <section id="timetable" className="ticketing-content-section" style={{ paddingBottom: '2rem', background: 'rgba(255,255,255,0.4)', backdropFilter: 'blur(10px)' }}>
        <div className="container" style={{ paddingTop: '3rem' }}>
          <div className="section-header " data-aos="fade-up">
            <h2><Clock size={28} style={{ display: 'inline', marginRight: '10px', verticalAlign: 'middle', color: 'var(--kmrl-teal)' }}/> Timetable & Frequency</h2>
          </div>
          
          <div className="info-grid " data-aos-delay="100" data-aos="zoom-in">
            <div className="info-card glass-card">
              <div className="card-header-icon">
                <Clock size={28} />
              </div>
              <h3>Operating Hours</h3>
              <p className="card-desc">Metro trains run daily to get you where you need to be.</p>
              <div className="time-highlight-row">
                <div className="time-block">
                  <span className="time-label">First Train</span>
                  <span className="time-value">06:00 AM</span>
                </div>
                <div className="time-block">
                  <span className="time-label">Last Train</span>
                  <span className="time-value">10:00 PM</span>
                </div>
              </div>
            </div>

            <div className="info-card glass-card highlight-card">
              <div className="card-header-icon">
                <Train size={28} />
              </div>
              <h3>Train Frequency</h3>
              <p className="card-desc">Consistent frequency ensuring you never wait long.</p>
              <ul className="frequency-list">
                <li>
                  <span className="freq-period">Peak Hours (7am-10am, 5pm-8pm)</span>
                  <span className="freq-time">Every 5 mins</span>
                </li>
                <li>
                  <span className="freq-period">Off-peak Hours</span>
                  <span className="freq-time">Every 10 mins</span>
                </li>
                <li>
                  <span className="freq-period">Sundays & Holidays</span>
                  <span className="freq-time">Every 12 mins</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: FARES & PASSES */}
      <section id="fares" className="ticketing-content-section">
        <div className="container" style={{ paddingTop: '3rem' }}>
          <div className="section-header " data-aos="fade-up">
            <h2><Ticket size={28} style={{ display: 'inline', marginRight: '10px', verticalAlign: 'middle', color: 'var(--kmrl-teal)' }}/> Fares & Passes</h2>
          </div>
          
          <div className="passes-grid " data-aos-delay="100" data-aos="zoom-in">
            <div className="pass-card glass-card">
              <div className="pass-icon"><CalendarDays size={24}/></div>
              <h4>Tourist Day Pass</h4>
              <p>Unlimited travel across all stations for a single day. Perfect for sightseeing.</p>
              <div className="pass-price">₹150 <span className="period">/day</span></div>
            </div>
            
            <div className="pass-card glass-card">
              <div className="pass-icon"><CreditCard size={24}/></div>
              <h4>Kochi1 Smart Card</h4>
              <p>The smartest way to travel. Get instant 10% discount on every metro journey.</p>
              <ul className="perk-list">
                <li>10% journey discount</li>
                <li>Contactless payments</li>
              </ul>
            </div>

            <div className="pass-card glass-card">
              <div className="pass-icon"><Ticket size={24}/></div>
              <h4>Concessions</h4>
              <p>Special discounts for eligible commuters using the Kochi1 Card.</p>
              <ul className="perk-list">
                <li>15% off - Senior Citizens</li>
                <li>15% off - Group Bookings</li>
              </ul>
            </div>
          </div>

          <div className="matrix-wrapper glass-card mt-xl " data-aos-delay="200" data-aos="zoom-in">
            <h3 className="matrix-title">Complete Fare Chart</h3>
            <div className="table-responsive">
              <table className="fare-matrix">
                <thead>
                  <tr>
                    <th>From \ To</th>
                    <th>Zone 1</th>
                    <th>Zone 2</th>
                    <th>Zone 3</th>
                    <th>Zone 4</th>
                    <th>Zone 5</th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3, 4, 5].map(zoneY => (
                    <tr key={`row-${zoneY}`}>
                      <td className="zone-header">Zone {zoneY}</td>
                      {[1, 2, 3, 4, 5].map(zoneX => (
                        <td key={`cell-${zoneY}-${zoneX}`} className={zoneX === zoneY ? 'same-zone' : ''}>
                          ₹{FARES.matrix[zoneY][zoneX]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
