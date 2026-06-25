import React, { useState, useEffect } from 'react';
import { Search, CheckCircle, Clock, Lock, CreditCard, Stethoscope, RefreshCw, Activity, ShieldCheck } from 'lucide-react';

function App() {
  const [step, setStep] = useState(1);
  const [logs, setLogs] = useState([]);
  
  // To simulate the backend logs appearing progressively based on the step.
  const backendLogs = [
    { id: 1, step: 1, time: '10:28:01', status: 'green', msg: 'Webhook received from Dr. Sharma calendar' },
    { id: 2, step: 1, time: '10:28:01', status: 'green', msg: 'Slot 10:30 AM status: AVAILABLE → pushed to cache' },
    { id: 3, step: 2, time: '10:31:14', status: 'yellow', msg: 'User [Ravi K.] entered payment flow' },
    { id: 4, step: 2, time: '10:31:14', status: 'yellow', msg: 'Optimistic lock placed on slot 10:30 AM (3:00 min hold)' },
    { id: 5, step: 3, time: '10:31:45', status: 'red', msg: 'User [Priya M.] attempted same slot → BLOCKED (lock active)' },
    { id: 6, step: 4, time: '10:33:52', status: 'green', msg: 'Payment confirmed by Ravi K.' },
    { id: 7, step: 4, time: '10:33:52', status: 'green', msg: 'Slot 10:30 AM → BOOKED, lock converted to permanent reservation' },
    { id: 8, step: 4, time: '10:34:00', status: 'white', msg: 'Webhook sync: Practo calendar updated via outbound push' }
  ];

  useEffect(() => {
    // Add logs depending on current step
    const currentLogs = backendLogs.filter(log => log.step <= step);
    setLogs(currentLogs);
  }, [step]);

  const resetDemo = () => {
    setStep(1);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Real-Time Slot Sync Layer</h1>
        <p>Eliminating phantom availability — the trust-destroying moment at booking.</p>
      </div>

      <div className="panels-container">
        {/* Left Panel - Patient View */}
        <div className="panel">
          <div className="panel-header">Patient view / Simulating the MediBuddy app experience</div>
          <div className="panel-content">
            
            <div className="step-flow">
              {[
                { num: 1, label: 'Search' },
                { num: 2, label: 'Select' },
                { num: 3, label: 'Pay' },
                { num: 4, label: 'Confirmed' }
              ].map(s => (
                <div key={s.num} className={`step-item ${step === s.num ? 'active' : ''} ${step > s.num ? 'completed' : ''}`}>
                  <div className="step-circle">{step > s.num ? <CheckCircle size={16} /> : s.num}</div>
                  <div className="step-label">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Step 1: Search */}
            {step === 1 && (
              <div className="fade-in">
                <div className="card">
                  <div className="doctor-info">
                    <div className="doctor-avatar"><Stethoscope size={32} /></div>
                    <div>
                      <div className="doc-name">Dr. Sharma</div>
                      <div className="doc-spec">Neurologist</div>
                      <div className="badge badge-green">Available Now</div>
                    </div>
                  </div>
                  <button className="btn" onClick={() => setStep(2)}>Book Appointment</button>
                </div>
              </div>
            )}

            {/* Step 2: Select */}
            {step === 2 && (
              <div className="fade-in">
                <div className="card">
                  <div className="doc-name" style={{ marginBottom: '16px' }}>Select a time slot</div>
                  <div className="slots-grid">
                    <button className="slot-btn">10:00 AM</button>
                    <button className="slot-btn selected">10:30 AM</button>
                    <button className="slot-btn">11:00 AM</button>
                    <button className="slot-btn">11:30 AM</button>
                    <button className="slot-btn">12:00 PM</button>
                    <button className="slot-btn">12:30 PM</button>
                  </div>
                  <div className="confidence-badge">
                    <ShieldCheck size={18} />
                    Availability confidence: High ✓
                  </div>
                  <button className="btn" style={{ marginTop: '24px' }} onClick={() => setStep(3)}>Continue</button>
                </div>
              </div>
            )}

            {/* Step 3: Pay */}
            {step === 3 && (
              <div className="fade-in">
                <div className="payment-banner">
                  <Clock size={18} />
                  Slot held for you — 2:47 remaining
                  <Lock size={16} style={{ marginLeft: 'auto' }} />
                </div>
                <div className="card">
                  <div className="payment-row">
                    <span>Consultation Fee</span>
                    <span>₹800</span>
                  </div>
                  <div className="payment-row">
                    <span>Corporate Wallet Balance</span>
                    <span style={{ color: '#1D9E75' }}>-₹300</span>
                  </div>
                  <div className="payment-row payment-total">
                    <span>To Pay</span>
                    <span>₹500</span>
                  </div>
                  <button className="btn" style={{ marginTop: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }} onClick={() => setStep(4)}>
                    <CreditCard size={18} />
                    Pay Now
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Confirmed */}
            {step === 4 && (
              <div className="fade-in">
                <div className="card success-container">
                  <div className="success-icon">
                    <CheckCircle size={36} />
                  </div>
                  <div className="success-title">Booking Confirmed!</div>
                  <div className="success-subtitle">Your slot is confirmed and locked.</div>
                  
                  <div className="success-details">
                    <div className="payment-row" style={{ marginBottom: '8px' }}>
                      <span style={{ color: '#6b7280' }}>Doctor</span>
                      <span style={{ fontWeight: 600 }}>Dr. Sharma</span>
                    </div>
                    <div className="payment-row" style={{ marginBottom: '0' }}>
                      <span style={{ color: '#6b7280' }}>Time</span>
                      <span style={{ fontWeight: 600 }}>10:30 AM</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Restart Button */}
            <div className="restart-demo">
              <button className="btn btn-secondary" onClick={resetDemo} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', width: 'auto' }}>
                <RefreshCw size={16} />
                Restart Demo
              </button>
            </div>

          </div>
        </div>

        {/* Right Panel - Backend View */}
        <div className="panel">
          <div className="panel-header">Backend view / Simulating the slot sync engine</div>
          <div className="panel-content">
            
            <div className="terminal">
              {logs.map(log => (
                <div key={log.id} className="log-entry fade-in">
                  <div className={`dot dot-${log.status}`}></div>
                  <span className="log-time">{log.time}</span>
                  <span>{log.msg}</span>
                </div>
              ))}
            </div>

            <div className="metrics-row">
              <div className="metric-card">
                <div className="metric-value">98.2%</div>
                <div className="metric-label">Slot Accuracy</div>
              </div>
              <div className="metric-card">
                <div className="metric-value" style={{ color: '#1D9E75' }}>-82%</div>
                <div className="metric-label">Phantom Slot Errors</div>
              </div>
              <div className="metric-card">
                <div className="metric-value">1m 43s</div>
                <div className="metric-label">Avg Lock → Confirm Time</div>
              </div>
            </div>

            <div className="confidence-engine">
              <div className="ce-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Activity size={18} color="#1D9E75" />
                Availability Confidence Engine
              </div>
              
              <div className="ce-row">
                <div className="ce-doc">
                  <div className="ce-doc-name">Dr. Sharma</div>
                  <div className="ce-doc-spec">Neurologist</div>
                </div>
                <div className="ce-badge ce-badge-high">High</div>
                <div className="ce-bar-container">
                  <div className="ce-bar ce-bar-high"></div>
                </div>
              </div>

              <div className="ce-row">
                <div className="ce-doc">
                  <div className="ce-doc-name">Dr. Gupta</div>
                  <div className="ce-doc-spec">Cardiologist</div>
                </div>
                <div className="ce-badge ce-badge-medium">Medium</div>
                <div className="ce-bar-container">
                  <div className="ce-bar ce-bar-medium"></div>
                </div>
              </div>

              <div className="ce-row">
                <div className="ce-doc">
                  <div className="ce-doc-name">Dr. Reddy</div>
                  <div className="ce-doc-spec">Dermatologist</div>
                </div>
                <div className="ce-badge ce-badge-low">Low</div>
                <div className="ce-bar-container">
                  <div className="ce-bar ce-bar-low"></div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
