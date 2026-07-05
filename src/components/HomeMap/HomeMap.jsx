import { STATIONS } from '../../data/stations';
import { Train, Bus } from 'lucide-react';
import { MapContainer, TileLayer, CircleMarker, Polyline, Tooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './HomeMap.css';

export default function HomeMap() {
  const mainLineStations = STATIONS.filter(s => s.line === 'main');
  const branchLineStations = STATIONS.filter(s => s.line === 'branch');
  const vyttila = STATIONS.find(s => s.id === 'vyttila');

  const mainLinePositions = mainLineStations.map(s => [s.lat, s.lng]);
  // Branch line starts from Vyttila and goes to Kakkanad
  const branchLinePositions = [
    [vyttila.lat, vyttila.lng],
    ...branchLineStations.map(s => [s.lat, s.lng])
  ];

  // Center roughly in the middle of Kochi Metro line
  const mapCenter = [10.005, 76.31];

  return (
    <div className="home-map-container" style={{ position: 'relative', height: '70vh', minHeight: '550px', width: '100%', padding: 0 }}>
      
      {/* Floating Header on the side */}
      <div className="floating-map-header glass-box" style={{ position: 'absolute', top: '30px', right: '30px', zIndex: 1000, padding: '20px', borderRadius: '16px', maxWidth: '300px' }}>
        <h2 className="section-title text-black" style={{ margin: 0, fontSize: '1.5rem', marginBottom: '8px' }}>Explore Our Network</h2>
        <p className="text-black" style={{ margin: 0, fontSize: '0.95rem', opacity: 0.8 }}>
          Hover over any station on the map to instantly view next departures and connectivity options.
        </p>
      </div>

      <MapContainer 
        center={mapCenter} 
        zoom={12} 
        scrollWheelZoom={false}
        style={{ width: '100%', height: '100%', zIndex: 1 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />

        {/* Main Line path */}
        <Polyline positions={mainLinePositions} color="var(--kmrl-teal)" weight={6} opacity={0.9} />
        
        {/* Branch Line path */}
        <Polyline positions={branchLinePositions} color="#8FB339" weight={6} opacity={0.9} dashArray="5, 10" />

        {STATIONS.map((s) => {
          const isInterchange = s.id === 'vyttila' || s.id === 'edapally';
          
          return (
            <CircleMarker 
              key={s.id}
              center={[s.lat, s.lng]}
              radius={isInterchange ? 9 : 6}
              fillColor="#ffffff"
              color="var(--kmrl-teal)"
              weight={3}
              fillOpacity={1}
            >
              <Tooltip direction="top" offset={[0, -10]} opacity={1} permanent={false} className="glass-map-tooltip">
                <div style={{ padding: '15px', minWidth: '240px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px', borderBottom: `2px solid var(--zone-${s.zone})`, paddingBottom: '10px' }}>
                    <span style={{ background: 'var(--ink-900)', color: 'white', padding: '3px 6px', borderRadius: '4px', fontWeight: 'bold', fontSize: '0.9rem' }}>{s.code}</span>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--ink-900)' }}>{s.name}</h4>
                      <span style={{ fontSize: '0.75rem', color: 'var(--ink-700)' }}>{s.malayalam}</span>
                    </div>
                  </div>
                  
                  <div style={{ marginBottom: '12px' }}>
                    <strong style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--kmrl-teal)', fontSize: '0.9rem', marginBottom: '6px' }}>
                      <Train size={14}/> Next Trains
                    </strong>
                    <div style={{ fontSize: '0.85rem', display: 'flex', justifyContent: 'space-between', marginTop: '2px', color: 'var(--ink-800)' }}>
                      <span>To Thripunithura:</span> <strong>{s.nextTrains?.up[0]} min</strong>
                    </div>
                    <div style={{ fontSize: '0.85rem', display: 'flex', justifyContent: 'space-between', marginTop: '2px', color: 'var(--ink-800)' }}>
                      <span>To Aluva:</span> <strong>{s.nextTrains?.down[0]} min</strong>
                    </div>
                  </div>

                  {(s.connectivity.bus.length > 0 || s.connectivity.waterMetro) && (
                    <div style={{ fontSize: '0.85rem', color: 'var(--ink-800)', borderTop: '1px solid rgba(0,0,0,0.1)', paddingTop: '10px' }}>
                      <strong style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--kmrl-teal)', marginBottom: '4px' }}>
                        <Bus size={14}/> Connectivity
                      </strong>
                      {s.connectivity.bus.length > 0 && <div>Buses: {s.connectivity.bus.join(', ')}</div>}
                      {s.connectivity.waterMetro && <div>Water Metro: Available</div>}
                    </div>
                  )}
                </div>
              </Tooltip>
            </CircleMarker>
          );
        })}
      </MapContainer>
    </div>
  );
}
