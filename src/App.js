import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [distance, setDistance] = useState(2);
  const [efficiency, setEfficiency] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    const effMap = { 2: 84.8, 4: 78, 6: 70, 8: 62, 10: 54, 12: 46 };
    setEfficiency(effMap[distance] || 84.8);
  }, [distance]);

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="brand">Wireless Charging System</h1>
          <ul className="nav-links">
            <li><a href="#overview">Overview</a></li>
            <li><a href="#demo">Demo</a></li>
            <li><a href="#how">How It Works</a></li>
            <li><a href="#approach">Our Method</a></li>
            <li><a href="#results">Results</a></li>
          </ul>
        </div>
      </nav>

      <section id="overview" className="hero">
        <div className="hero-content">
          <h1>Wireless Charging for Electric Vehicles</h1>
          <h2>Using Capacitive Resonant Coupling</h2>
          <p>
            We designed and built a wireless charging system that reduces power loss 
            through capacitive resonance. The system achieves 84.8% efficiency at optimal distance.
          </p>
          
          <div className="key-metrics">
            <div className="metric-box">
              <div className="metric-value">84.8%</div>
              <div className="metric-name">Peak Efficiency</div>
            </div>
            <div className="metric-box">
              <div className="metric-value">55 kHz</div>
              <div className="metric-name">Resonant Frequency</div>
            </div>
            <div className="metric-box">
              <div className="metric-value">15%</div>
              <div className="metric-name">Better than Standard</div>
            </div>
            <div className="metric-box">
              <div className="metric-value">2-12cm</div>
              <div className="metric-name">Operating Range</div>
            </div>
          </div>
        </div>
      </section>

      <section id="demo" className="demo">
        <div className="demo-wrapper">
          <h2>Interactive Demo</h2>
          
          <div className="demo-layout">
            <div className="control-panel">
              <div className="control-item">
                <label>Distance Between Coils</label>
                <input 
                  type="range" 
                  min="2" 
                  max="12" 
                  step="2"
                  value={distance}
                  onChange={(e) => setDistance(Number(e.target.value))}
                  className="slider"
                />
                <span className="distance-display">{distance} cm</span>
              </div>

              <div className="efficiency-meter">
                <div className="meter-label">Efficiency</div>
                <div className="meter-bar">
                  <div className="meter-fill" style={{width: `${efficiency}%`}}>
                    <span className="meter-text">{efficiency.toFixed(1)}%</span>
                  </div>
                </div>
              </div>

              <div className="specs-display">
                <div className="spec-row">
                  <span>Input Voltage</span>
                  <strong>24-25V DC</strong>
                </div>
                <div className="spec-row">
                  <span>Output Voltage</span>
                  <strong>20.5V DC</strong>
                </div>
                <div className="spec-row">
                  <span>Frequency</span>
                  <strong>~55 kHz</strong>
                </div>
              </div>

              <button 
                className={`toggle-btn ${isRunning ? 'running' : ''}`}
                onClick={() => setIsRunning(!isRunning)}
              >
                {isRunning ? 'Stop' : 'Start'} Simulation
              </button>
            </div>

            <div className={`visualization-area ${isRunning ? 'active' : ''}`}>
              <div className="coil-tx">
                <svg className="coil-icon" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="35" fill="none" stroke="#2d3436" strokeWidth="3"/>
                  <circle cx="50" cy="50" r="25" fill="none" stroke="#636e72" strokeWidth="2"/>
                  <circle cx="50" cy="50" r="15" fill="none" stroke="#b2bec3" strokeWidth="1.5"/>
                </svg>
                <span className="coil-label">Transmitter</span>
                <span className="coil-info">3µF | 100µH</span>
              </div>

              <div className="power-transfer">
                <svg className="transfer-animation" viewBox="0 0 200 120">
                  <defs>
                    <style>{`
                      .energy-pulse {
                        fill: none;
                        stroke: #0984e3;
                        stroke-width: 2;
                      }
                      .pulse-dot {
                        fill: #0984e3;
                        opacity: 0;
                      }
                      @keyframes energyMove {
                        0% { opacity: 0; transform: translate(-50px, 0); }
                        10% { opacity: 1; }
                        90% { opacity: 1; }
                        100% { opacity: 0; transform: translate(150px, 0); }
                      }
                      .p1 { animation: energyMove 1.2s ease-in-out infinite; }
                      .p2 { animation: energyMove 1.2s ease-in-out 0.3s infinite; }
                      .p3 { animation: energyMove 1.2s ease-in-out 0.6s infinite; }
                    `}</style>
                  </defs>
                  
                  <path className="energy-pulse" d="M20,60 Q50,20 100,60 Q150,100 200,60"/>
                  
                  <circle className="pulse-dot p1" cx="20" cy="60" r="4"/>
                  <circle className="pulse-dot p2" cx="20" cy="60" r="4"/>
                  <circle className="pulse-dot p3" cx="20" cy="60" r="4"/>
                </svg>
                <span className="transfer-label">Wireless Power Transfer</span>
              </div>

              <div className="coil-rx">
                <svg className="coil-icon" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="35" fill="none" stroke="#2d3436" strokeWidth="3"/>
                  <circle cx="50" cy="50" r="25" fill="none" stroke="#636e72" strokeWidth="2"/>
                  <circle cx="50" cy="50" r="15" fill="none" stroke="#b2bec3" strokeWidth="1.5"/>
                </svg>
                <span className="coil-label">Receiver</span>
                <span className="coil-info">3µF | 100µH</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="how-it-works">
        <div className="section-container">
          <h2>How It Works</h2>
          
          <div className="explanation">
            <div className="exp-card">
              <h3>Capacitive Resonance</h3>
              <p>
                Both transmitter and receiver have 3µF capacitors that resonate at ~55 kHz. 
                When both sides vibrate at the same frequency, power transfers efficiently 
                between them.
              </p>
            </div>

            <div className="exp-card">
              <h3>Zero Voltage Switching</h3>
              <p>
                The ZVS driver converts DC power to high-frequency AC. MOSFETs handle 
                the switching at ~55 kHz to create the electromagnetic field.
              </p>
            </div>

            <div className="exp-card">
              <h3>Energy Transfer</h3>
              <p>
                Power flows wirelessly from transmitter to receiver through the resonant 
                magnetic field. Rectifier converts AC back to DC for charging.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="approach" className="approach">
        <div className="section-container">
          <h2>Why This Works Better</h2>

          <div className="method-comparison">
            <div className="our-method">
              <h3>Our Approach: Capacitive Resonance</h3>
              <p>
                We matched the capacitors on both sides (3µF each). When the system resonates 
                at 55 kHz, the coupling becomes much more efficient.
              </p>
              <ul>
                <li>Matched 3µF capacitors on TX and RX</li>
                <li>System resonates at ~55 kHz</li>
                <li>Works from 2cm to 12cm</li>
                <li>Simpler circuit design</li>
              </ul>
            </div>

            <div className="other-methods">
              <div className="other-method">
                <h3>Magnetic Resonance</h3>
                <p>Uses magnetic coupling without capacitive matching. Less efficient and harder to tune.</p>
              </div>
              <div className="other-method">
                <h3>RF Methods</h3>
                <p>Works at higher frequencies. More complex and wastes more energy in transmission.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="results" className="results">
        <div className="section-container">
          <h2>Results</h2>

          <div className="results-summary">
            <div className="result-card">
              <h3>System Performance</h3>
              <p>
                Tested from 2cm to 12cm distance. At 2cm achieved 84.8% efficiency. 
                As distance increased, efficiency decreased but remained functional up to 12cm.
              </p>
            </div>
            <div className="result-card">
              <h3>Improvement</h3>
              <p>
                15% better efficiency compared to standard wireless charging methods. 
                Improvement comes from precise capacitor matching and frequency alignment.
              </p>
            </div>
          </div>

          <div className="specs-full">
            <h3>Complete Specifications</h3>
            <table>
              <tbody>
                <tr><td>Method</td><td>Capacitive Resonant Coupling</td></tr>
                <tr><td>Frequency</td><td>~55 kHz (Target: 50 kHz)</td></tr>
                <tr><td>Transmitter Capacitor</td><td>3µF</td></tr>
                <tr><td>Receiver Capacitor</td><td>3µF</td></tr>
                <tr><td>Inductors</td><td>100µH Copper Tube Coils</td></tr>
                <tr><td>Coil Configuration</td><td>1 Turn Each</td></tr>
                <tr><td>MOSFETs</td><td>2 Units (ZVS)</td></tr>
                <tr><td>Diodes</td><td>BA-159 (Rectification)</td></tr>
                <tr><td>Input Voltage</td><td>24-25V DC</td></tr>
                <tr><td>Output Voltage</td><td>20.5V DC</td></tr>
                <tr><td>Peak Efficiency</td><td>84.8% at 2cm</td></tr>
                <tr><td>Operating Range</td><td>2cm - 12cm</td></tr>
                <tr><td>Efficiency vs Standard</td><td>15% Better</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>Wireless Charging Through Resonant Coupling - Engineering Project 2025</p>
      </footer>
    </div>
  );
}

export default App;
