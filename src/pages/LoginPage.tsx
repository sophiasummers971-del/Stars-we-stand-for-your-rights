import React, { useState } from 'react'
import { useNavigate } from 'react-router'
import { useI18n } from '../i18n/I18nContext'
import { LanguageSelector } from '../components/LanguageSelector'

function DustLayer() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${((i * 5.1) % 100).toFixed(1)}%`,
    size: i % 3 === 0 ? 3 : i % 3 === 1 ? 2 : 1.3,
    duration: 16 + (i * 1.9) % 14,
    delay: (i * 1.1) % 20,
    anim: i % 3 === 0 ? 'floatDust' : i % 3 === 1 ? 'floatDust2' : 'floatDust3',
    opacity: 0.18 + (i % 4) * 0.07,
  }))
  return (
    <>
      {particles.map((p) => (
        <div
          key={p.id}
          className="dust-particle"
          style={{
            left: p.left, bottom: '-4px',
            width: `${p.size}px`, height: `${p.size}px`,
            animationName: p.anim,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            opacity: p.opacity,
          }}
        />
      ))}
    </>
  )
}

export function LoginPage() {
  const { t } = useI18n()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      localStorage.setItem('stars_token', 'prototype_local_session')
      navigate('/dashboard')
    }, 400)
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(160deg, #1a1205 0%, #100c03 45%, #0d0a02 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        fontFamily: "'EB Garamond', Georgia, serif",
        color: '#d4b87a',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <DustLayer />

      {/* Background glow — torch flicker */}
      <div className="anim-torch" style={{
        position: 'absolute', top: '20%', left: '50%',
        transform: 'translateX(-50%)',
        width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(160,110,20,0.10) 0%, rgba(100,60,10,0.04) 50%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      {/* Secondary flicker glow offset */}
      <div style={{
        position: 'absolute', bottom: '10%', left: '30%',
        width: 300, height: 300, borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(120,80,15,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
        animation: 'torchFlicker 7s 1.5s ease-in-out infinite',
      }} />

      <div style={{ width: '100%', maxWidth: 420, position: 'relative', zIndex: 1 }}>

        {/* ── Seal / Logo ── */}
        <div className="anim-fade-in-up" style={{ textAlign: 'center', marginBottom: 36 }}>
          {/* Pulsing halo behind seal */}
          <div style={{ position: 'relative', display: 'inline-block', marginBottom: 20 }}>
            <div className="anim-pulse-halo" style={{
              position: 'absolute', inset: -14, borderRadius: '50%',
              border: '1px solid rgba(210,180,100,0.35)',
              pointerEvents: 'none',
            }} />
            {/* Outer ring — slowly rotates */}
            <div className="anim-seal-rotate" style={{
              width: 100, height: 100, borderRadius: '50%',
              border: '2px solid rgba(210,180,100,0.35)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative',
              boxShadow: '0 0 20px rgba(180,130,40,0.18), inset 0 0 16px rgba(0,0,0,0.6)',
            }}>
              {/* Inner face — counter-rotates so S stays upright */}
              <div className="anim-seal-counter" style={{
                width: 80, height: 80, borderRadius: '50%',
                background: 'linear-gradient(145deg, #3a2808, #1a1004)',
                border: '1px solid rgba(210,180,100,0.5)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 14px rgba(180,130,40,0.25)',
              }}>
                <span style={{ fontSize: 36, fontWeight: 900, fontFamily: "'Cinzel Decorative', 'Cinzel', serif", color: '#e8c860', lineHeight: 1 }}>S</span>
              </div>
              {/* Tick marks */}
              {Array.from({length: 12}).map((_, i) => (
                <div key={i} style={{
                  position: 'absolute', width: 2, height: 6,
                  background: 'rgba(210,180,100,0.4)', borderRadius: 1,
                  top: '50%', left: '50%',
                  transformOrigin: '1px 52px',
                  transform: `rotate(${i * 30}deg) translateY(-52px)`,
                }} />
              ))}
            </div>
          </div>

          <p style={{ fontSize: 10, letterSpacing: '0.35em', color: '#5a3a10', marginBottom: 12, fontFamily: "'Cinzel', serif", textTransform: 'uppercase' }}>
            Est. MMXXIV · Operator Access
          </p>
          <h1 style={{ fontSize: 24, fontWeight: 700, fontFamily: "'Cinzel', serif", letterSpacing: '0.15em', color: '#e8d08a', marginBottom: 8, lineHeight: 1.2, textShadow: '0 2px 24px rgba(210,180,100,0.4), 0 0 50px rgba(180,130,40,0.18)' }}>
            {t('login.title')}
          </h1>
          <p style={{ fontSize: 13, color: '#b89040', fontStyle: 'italic', letterSpacing: '0.06em', marginBottom: 6 }}>
            {t('login.subtitle')}
          </p>
          {/* Ornamental divider with shimmer hedera */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center', marginBottom: 6 }}>
            <div style={{ width: 60, height: 1, background: 'linear-gradient(to right, transparent, rgba(210,180,100,0.4))' }} />
            <span style={{ color: '#b8902a', fontSize: 16, animation: 'shimmerOrnament 3s ease-in-out infinite' }}>❧</span>
            <div style={{ width: 60, height: 1, background: 'linear-gradient(to left, transparent, rgba(210,180,100,0.4))' }} />
          </div>
          <p style={{ fontSize: 11, color: '#6a4a18', letterSpacing: '0.12em', textTransform: 'uppercase', fontFamily: "'Cinzel', serif" }}>
            {t('app.tagline')}
          </p>
        </div>

        {/* ── Login Card ── */}
        <div className="anim-fade-in-up" style={{
          background: 'linear-gradient(145deg, rgba(28,20,8,0.92), rgba(16,11,3,0.97))',
          border: '1px solid rgba(210,180,100,0.3)',
          borderRadius: 3,
          padding: '32px 28px',
          boxShadow: '0 8px 40px rgba(0,0,0,0.8), 0 0 16px rgba(210,180,100,0.06)',
          position: 'relative',
          animationDelay: '0.1s',
        }}>
          {/* Corner ornaments */}
          {[
            { top: 4, left: 4 },
            { top: 4, right: 4 },
            { bottom: 4, left: 4 },
            { bottom: 4, right: 4 },
          ].map((pos, i) => (
            <div key={i} style={{
              position: 'absolute', ...pos,
              width: 10, height: 10,
              borderTop: i < 2 ? '1px solid rgba(210,180,100,0.4)' : 'none',
              borderBottom: i >= 2 ? '1px solid rgba(210,180,100,0.4)' : 'none',
              borderLeft: i % 2 === 0 ? '1px solid rgba(210,180,100,0.4)' : 'none',
              borderRight: i % 2 === 1 ? '1px solid rgba(210,180,100,0.4)' : 'none',
            }} />
          ))}

          <div style={{
            marginBottom: 16, padding: '10px 14px',
            background: 'rgba(180,120,20,0.10)', border: '1px solid rgba(210,180,100,0.24)',
            borderRadius: 2, color: '#b89040', fontSize: 12, textAlign: 'center', lineHeight: 1.5,
          }}>
            Prototype access only. Authentication is not yet connected; do not use a real password or submit confidential case information.
          </div>

          <form onSubmit={handleSubmit}>
            {/* Email */}
            <div className="anim-row-1" style={{ marginBottom: 18 }}>
              <label style={{ display: 'block', fontSize: 11, fontFamily: "'Cinzel', serif", letterSpacing: '0.12em', color: '#9a7a40', marginBottom: 8, textTransform: 'uppercase' }}>
                {t('login.email')}
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="operator@stars.ai"
                required
                style={{
                  width: '100%', padding: '11px 14px',
                  background: 'rgba(8,6,2,0.85)',
                  border: '1px solid rgba(210,180,100,0.2)',
                  borderRadius: 2, color: '#e8d08a',
                  fontSize: 15, fontFamily: "'EB Garamond', Georgia, serif",
                  outline: 'none', boxSizing: 'border-box',
                  transition: 'border-color 0.2s',
                }}
                onFocus={e => e.currentTarget.style.borderColor = 'rgba(210,180,100,0.55)'}
                onBlur={e => e.currentTarget.style.borderColor = 'rgba(210,180,100,0.2)'}
              />
            </div>

            {/* Password */}
            <div className="anim-row-2" style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', fontSize: 11, fontFamily: "'Cinzel', serif", letterSpacing: '0.12em', color: '#9a7a40', marginBottom: 8, textTransform: 'uppercase' }}>
                {t('login.password')}
              </label>
              <input
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                style={{
                  width: '100%', padding: '11px 14px',
                  background: 'rgba(8,6,2,0.85)',
                  border: '1px solid rgba(210,180,100,0.2)',
                  borderRadius: 2, color: '#e8d08a',
                  fontSize: 15, fontFamily: "'EB Garamond', Georgia, serif",
                  outline: 'none', boxSizing: 'border-box',
                  transition: 'border-color 0.2s',
                }}
                onFocus={e => e.currentTarget.style.borderColor = 'rgba(210,180,100,0.55)'}
                onBlur={e => e.currentTarget.style.borderColor = 'rgba(210,180,100,0.2)'}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className={`anim-row-3${!loading ? ' anim-shimmer-btn' : ''}`}
              style={{
                width: '100%', padding: '12px',
                border: '1px solid rgba(210,180,100,0.35)',
                borderRadius: 2, color: '#f0e2c0',
                fontSize: 13, fontFamily: "'Cinzel', serif",
                letterSpacing: '0.12em', fontWeight: 700, textTransform: 'uppercase',
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                transition: 'opacity 0.2s',
                boxShadow: loading ? 'none' : '0 0 14px rgba(180,120,20,0.3)',
                opacity: loading ? 0.5 : 1,
              }}
            >
              {loading ? (
                <>
                  <svg style={{ width: 18, height: 18, animation: 'spin 1s linear infinite' }} viewBox="0 0 24 24">
                    <circle opacity="0.25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path opacity="0.75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  {t('login.signingIn')}
                </>
              ) : (
                <>⚔ {t('login.signIn')}</>
              )}
            </button>
          </form>

          {/* Security Note */}
          <p style={{ textAlign: 'center', fontSize: 11, color: '#3a2010', marginTop: 20, fontStyle: 'italic' }}>
            🔒 {t('login.securityNote')}
          </p>
        </div>

        {/* Language Selector */}
        <div style={{ marginTop: 20, display: 'flex', justifyContent: 'center' }}>
          <LanguageSelector compact />
        </div>

        <p style={{ textAlign: 'center', fontSize: 10, color: '#3a2010', marginTop: 12, letterSpacing: '0.1em', fontFamily: "'Cinzel', serif" }}>
          {t('app.poweredBy')} · {t('app.featuredBy')}
        </p>

        {/* Sigillum footer */}
        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center', marginBottom: 8 }}>
            <div style={{ width: 40, height: 1, background: 'linear-gradient(to right, transparent, rgba(210,180,100,0.2))' }} />
            <span style={{ color: '#3a2010', fontSize: 12 }}>✦ ✦ ✦</span>
            <div style={{ width: 40, height: 1, background: 'linear-gradient(to left, transparent, rgba(210,180,100,0.2))' }} />
          </div>
          <p style={{ fontSize: 9, letterSpacing: '0.3em', color: '#2a1a06', fontFamily: "'Cinzel', serif", textTransform: 'uppercase' }}>
            Sigillum Officii Imperialis · {t('app.version')}
          </p>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}
