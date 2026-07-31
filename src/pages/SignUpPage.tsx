import React, { useState } from 'react'
import { Link } from 'react-router'

function DustLayer() {
  const particles = Array.from({ length: 16 }, (_, i) => ({
    id: i,
    left: `${((i * 6.25) % 100).toFixed(1)}%`,
    size: i % 3 === 0 ? 2.8 : i % 3 === 1 ? 1.8 : 1.2,
    duration: 16 + (i * 2) % 12,
    delay: (i * 1.3) % 18,
    anim: i % 3 === 0 ? 'floatDust' : i % 3 === 1 ? 'floatDust2' : 'floatDust3',
    opacity: 0.14 + (i % 4) * 0.06,
  }))
  return (
    <>
      {particles.map((p) => (
        <div key={p.id} className="dust-particle" style={{
          left: p.left, bottom: '-4px',
          width: `${p.size}px`, height: `${p.size}px`,
          animationName: p.anim, animationDuration: `${p.duration}s`,
          animationDelay: `${p.delay}s`, animationTimingFunction: 'linear',
          animationIterationCount: 'infinite', opacity: p.opacity,
        }} />
      ))}
    </>
  )
}

export function SignUpPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [org, setOrg] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1800)
  }

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '11px 14px',
    background: 'rgba(8,6,2,0.85)',
    border: '1px solid rgba(210,180,100,0.2)',
    borderRadius: 2, color: '#e8d08a',
    fontSize: 15, fontFamily: "'EB Garamond', Georgia, serif",
    outline: 'none', boxSizing: 'border-box',
    transition: 'border-color 0.2s',
  }

  const labelStyle: React.CSSProperties = {
    display: 'block', fontSize: 11,
    fontFamily: "'Cinzel', serif", letterSpacing: '0.12em',
    color: '#9a7a40', marginBottom: 8, textTransform: 'uppercase',
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #1a1205 0%, #100c03 45%, #0d0a02 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '24px 20px',
      fontFamily: "'EB Garamond', Georgia, serif",
      color: '#d4b87a', position: 'relative', overflow: 'hidden',
    }}>
      <DustLayer />

      {/* Background flicker */}
      <div className="anim-torch" style={{
        position: 'absolute', top: '15%', left: '50%',
        width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(160,110,20,0.09) 0%, transparent 68%)',
        pointerEvents: 'none',
      }} />

      <div style={{ width: '100%', maxWidth: 460, position: 'relative', zIndex: 1 }}>

        {/* Logo */}
        <div className="anim-fade-in-up" style={{ textAlign: 'center', marginBottom: 32 }}>
          <Link to="/" style={{ textDecoration: 'none', display: 'inline-block' }}>
            <div style={{ position: 'relative', display: 'inline-block', marginBottom: 16 }}>
              <div className="anim-pulse-halo" style={{
                position: 'absolute', inset: -12, borderRadius: '50%',
                border: '1px solid rgba(210,180,100,0.3)', pointerEvents: 'none',
              }} />
              <div className="anim-seal-rotate" style={{
                width: 80, height: 80, borderRadius: '50%',
                border: '2px solid rgba(210,180,100,0.32)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                position: 'relative',
                boxShadow: '0 0 16px rgba(180,130,40,0.15)',
              }}>
                <div className="anim-seal-counter" style={{
                  width: 62, height: 62, borderRadius: '50%',
                  background: 'linear-gradient(145deg, #3a2808, #1a1004)',
                  border: '1px solid rgba(210,180,100,0.45)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <span style={{ fontSize: 28, fontWeight: 900, fontFamily: "'Cinzel Decorative', 'Cinzel', serif", color: '#e8c860' }}>S</span>
                </div>
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} style={{
                    position: 'absolute', width: 2, height: 5,
                    background: 'rgba(210,180,100,0.35)', borderRadius: 1,
                    top: '50%', left: '50%',
                    transformOrigin: '1px 42px',
                    transform: `rotate(${i * 30}deg) translateY(-42px)`,
                  }} />
                ))}
              </div>
            </div>
          </Link>
          <p style={{ fontSize: 10, letterSpacing: '0.35em', color: '#5a3a10', fontFamily: "'Cinzel', serif", textTransform: 'uppercase', marginBottom: 10 }}>
            Est. MMXXIV · Request Access
          </p>
          <h1 style={{ fontSize: 20, fontWeight: 700, fontFamily: "'Cinzel', serif", letterSpacing: '0.15em', color: '#e8d08a', marginBottom: 6, textShadow: '0 2px 20px rgba(210,180,100,0.35)' }}>
            Join the Roster
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', marginBottom: 6 }}>
            <div style={{ width: 50, height: 1, background: 'linear-gradient(to right, transparent, rgba(210,180,100,0.4))' }} />
            <span style={{ color: '#b8902a', fontSize: 14, animation: 'shimmerOrnament 3s ease-in-out infinite' }}>❧</span>
            <div style={{ width: 50, height: 1, background: 'linear-gradient(to left, transparent, rgba(210,180,100,0.4))' }} />
          </div>
          <p style={{ fontSize: 13, color: '#8a6a30', fontStyle: 'italic' }}>
            S.T.A.R.S. · AI Legal Research
          </p>
        </div>

        {/* Card */}
        {submitted ? (
          <div className="anim-fade-in-up" style={{
            background: 'linear-gradient(145deg, rgba(28,20,8,0.92), rgba(16,11,3,0.97))',
            border: '1px solid rgba(210,180,100,0.3)', borderRadius: 3,
            padding: '44px 32px', textAlign: 'center',
            animation: 'borderGlow 4s ease-in-out infinite',
          }}>
            <div style={{ fontSize: 36, marginBottom: 18 }}>📜</div>
            <h2 style={{ fontSize: 17, fontFamily: "'Cinzel', serif", color: '#e8d08a', marginBottom: 14, letterSpacing: '0.1em', textShadow: '0 0 20px rgba(210,180,100,0.3)' }}>
              Request Received
            </h2>
            <p style={{ fontSize: 15, color: '#9a7a40', lineHeight: 1.8, fontStyle: 'italic', marginBottom: 24 }}>
              Your request for operational clearance has been logged in the registry.
              An administrator will review your application and issue credentials
              within 24–48 hours.
            </p>
            <div style={{ padding: '12px 16px', background: 'rgba(180,130,40,0.06)', border: '1px solid rgba(210,180,100,0.15)', borderRadius: 2, marginBottom: 24 }}>
              <p style={{ fontSize: 12, color: '#6a4a18', fontFamily: "'Cinzel', serif", letterSpacing: '0.08em' }}>
                ACCESS BY INVITATION ONLY
              </p>
              <p style={{ fontSize: 13, color: '#8a6a30', marginTop: 6, fontStyle: 'italic' }}>
                S.T.A.R.S. is a closed-access platform. All accounts are manually reviewed
                to ensure operator suitability and data security.
              </p>
            </div>
            <Link to="/login" style={{
              padding: '11px 28px', borderRadius: 2, fontSize: 12,
              fontFamily: "'Cinzel', serif", letterSpacing: '0.1em', fontWeight: 700,
              textDecoration: 'none', color: '#f0e2c0',
              background: 'linear-gradient(135deg, #b07820, #7a4a08)',
              border: '1px solid rgba(210,180,100,0.35)', display: 'inline-block',
            }}>
              ← Return to Sign In
            </Link>
          </div>
        ) : (
          <div className="anim-fade-in-up" style={{
            background: 'linear-gradient(145deg, rgba(28,20,8,0.92), rgba(16,11,3,0.97))',
            border: '1px solid rgba(210,180,100,0.28)', borderRadius: 3,
            padding: '32px 28px', position: 'relative',
            animationDelay: '0.1s',
          }}>
            {/* Corner ornaments */}
            {[{ top: 4, left: 4 }, { top: 4, right: 4 }, { bottom: 4, left: 4 }, { bottom: 4, right: 4 }].map((pos, i) => (
              <div key={i} style={{
                position: 'absolute', ...pos, width: 10, height: 10,
                borderTop: i < 2 ? '1px solid rgba(210,180,100,0.4)' : 'none',
                borderBottom: i >= 2 ? '1px solid rgba(210,180,100,0.4)' : 'none',
                borderLeft: i % 2 === 0 ? '1px solid rgba(210,180,100,0.4)' : 'none',
                borderRight: i % 2 === 1 ? '1px solid rgba(210,180,100,0.4)' : 'none',
              }} />
            ))}

            {/* Access notice */}
            <div style={{ padding: '10px 14px', background: 'rgba(180,130,40,0.06)', border: '1px solid rgba(210,180,100,0.15)', borderRadius: 2, marginBottom: 22 }}>
              <p style={{ fontSize: 11, color: '#7a5a20', fontFamily: "'Cinzel', serif", letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>
                🔐 Access by Invitation Only
              </p>
              <p style={{ fontSize: 12, color: '#6a4a18', fontStyle: 'italic', lineHeight: 1.5 }}>
                S.T.A.R.S. is closed-access. Submitting this form places you on the
                waiting list — an administrator will review and issue credentials.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="anim-row-1" style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Full Name</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Your name" required style={inputStyle}
                  onFocus={e => e.currentTarget.style.borderColor = 'rgba(210,180,100,0.55)'}
                  onBlur={e => e.currentTarget.style.borderColor = 'rgba(210,180,100,0.2)'} />
              </div>

              <div className="anim-row-1" style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Email Address</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="operator@chambers.ai" required style={inputStyle}
                  onFocus={e => e.currentTarget.style.borderColor = 'rgba(210,180,100,0.55)'}
                  onBlur={e => e.currentTarget.style.borderColor = 'rgba(210,180,100,0.2)'} />
              </div>

              <div className="anim-row-2" style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Organisation <span style={{ color: '#4a3010', fontSize: 10 }}>(Optional)</span></label>
                <input type="text" value={org} onChange={e => setOrg(e.target.value)} placeholder="Chambers, firm or self-represented" style={inputStyle}
                  onFocus={e => e.currentTarget.style.borderColor = 'rgba(210,180,100,0.55)'}
                  onBlur={e => e.currentTarget.style.borderColor = 'rgba(210,180,100,0.2)'} />
              </div>

              <div className="anim-row-2" style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Access Code</label>
                <input type="password" autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required style={inputStyle}
                  onFocus={e => e.currentTarget.style.borderColor = 'rgba(210,180,100,0.55)'}
                  onBlur={e => e.currentTarget.style.borderColor = 'rgba(210,180,100,0.2)'} />
              </div>

              <div className="anim-row-3" style={{ marginBottom: 24 }}>
                <label style={labelStyle}>Confirm Access Code</label>
                <input type="password" autoComplete="new-password" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="••••••••" required style={inputStyle}
                  onFocus={e => e.currentTarget.style.borderColor = 'rgba(210,180,100,0.55)'}
                  onBlur={e => e.currentTarget.style.borderColor = 'rgba(210,180,100,0.2)'} />
              </div>

              <button type="submit" disabled={loading}
                className={!loading ? 'anim-shimmer-btn' : ''}
                style={{
                  width: '100%', padding: '12px',
                  border: '1px solid rgba(210,180,100,0.35)',
                  borderRadius: 2, color: '#f0e2c0',
                  fontSize: 13, fontFamily: "'Cinzel', serif",
                  letterSpacing: '0.12em', fontWeight: 700, textTransform: 'uppercase',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  opacity: loading ? 0.5 : 1,
                  boxShadow: loading ? 'none' : '0 0 12px rgba(180,120,20,0.25)',
                }}>
                {loading ? (
                  <>
                    <svg style={{ width: 18, height: 18, animation: 'spin 1s linear infinite' }} viewBox="0 0 24 24">
                      <circle opacity="0.25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path opacity="0.75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Submitting Request...
                  </>
                ) : (
                  <>📜 Request Clearance</>
                )}
              </button>
            </form>

            <p style={{ textAlign: 'center', fontSize: 11, color: '#3a2010', marginTop: 18, fontStyle: 'italic' }}>
              Prototype access request · Do not submit confidential information
            </p>
          </div>
        )}

        <p style={{ textAlign: 'center', fontSize: 12, color: '#4a3010', marginTop: 16 }}>
          Already have access?{' '}
          <Link to="/login" style={{ color: '#8a6a30', textDecoration: 'none' }}>Sign in here →</Link>
        </p>
        <p style={{ textAlign: 'center', fontSize: 10, color: '#2a1a06', marginTop: 6, fontFamily: "'Cinzel', serif", letterSpacing: '0.1em' }}>
          Sigillum Officii Imperialis · MMXXIV
        </p>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
