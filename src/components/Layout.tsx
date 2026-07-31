import React, { useState } from 'react'
import { Outlet, Link, useLocation, useNavigate } from 'react-router'
import { useI18n } from '../i18n/I18nContext'
import { LanguageSelector } from '../components/LanguageSelector'

function DustLayer() {
  const particles = Array.from({ length: 28 }, (_, i) => ({
    id: i,
    left: `${((i * 3.57) % 100).toFixed(1)}%`,
    size: i % 3 === 0 ? 3.5 : i % 3 === 1 ? 2.2 : 1.4,
    duration: 14 + (i * 1.7) % 16,
    delay: (i * 0.9) % 22,
    anim: i % 3 === 0 ? 'floatDust' : i % 3 === 1 ? 'floatDust2' : 'floatDust3',
    opacity: 0.2 + (i % 5) * 0.08,
  }))
  return (
    <>
      {particles.map((p) => (
        <div
          key={p.id}
          className="dust-particle"
          style={{
            left: p.left,
            bottom: '-4px',
            width: `${p.size}px`,
            height: `${p.size}px`,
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

const GOLD = '#d4b87a'
const GOLD_BRIGHT = '#e8d08a'
const GOLD_DIM = '#8a6a30'
const GOLD_DARK = '#4a3010'
const GOLD_BORDER = 'rgba(210,180,100,0.25)'

export function Layout() {
  const { t } = useI18n()
  const location = useLocation()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  const navItems = [
    { path: '/dashboard', label: t('nav.dashboard'), icon: '📜' },
    { path: '/new-case', label: t('nav.newCase'), icon: '⚔️' },
    { path: '/faq', label: t('nav.helpAndLaws'), icon: '📚' },
    { path: '/funding', label: t('nav.accessToJustice'), icon: '⚖️' },
    { path: '/admin', label: t('nav.admin'), icon: '🔐' },
  ]

  const handleLogout = () => {
    localStorage.removeItem('stars_token')
    navigate('/login')
  }

  const isActive = (path: string) =>
    location.pathname === path || (path === '/dashboard' && location.pathname === '/')

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(160deg, #1a1205 0%, #100c03 45%, #0d0a02 100%)',
        color: GOLD,
        fontFamily: "'EB Garamond', Georgia, serif",
        position: 'relative',
        overflowX: 'hidden',
      }}
    >
      <DustLayer />

      {/* ── Top Navigation ── */}
      <nav
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          background: `linear-gradient(to bottom, rgba(10,7,2,0.98), rgba(7,5,1,0.99))`,
          borderBottom: `1px solid ${GOLD_BORDER}`,
          backdropFilter: 'blur(8px)',
        }}
      >
        <div className="anim-scan-line" />
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 58 }}>

            {/* Logo */}
            <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
              <div className="anim-logo-pulse" style={{
                width: 34, height: 34, borderRadius: 2,
                background: 'linear-gradient(135deg, #b07820 0%, #7a4a08 100%)',
                border: '1px solid rgba(210,180,100,0.45)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 10px rgba(190,140,40,0.25)',
                flexShrink: 0,
              }}>
                <span style={{ fontSize: 15, fontWeight: 700, fontFamily: "'Cinzel', serif", color: '#f0e2c0', lineHeight: 1 }}>S</span>
              </div>
              <div style={{ display: 'none' }} className="sm-show">
                <span style={{ fontSize: 15, fontWeight: 700, fontFamily: "'Cinzel', serif", color: GOLD_BRIGHT, letterSpacing: '0.08em' }}>
                  {t('app.name')}
                </span>
                <span style={{ fontSize: 10, color: GOLD_DIM, marginLeft: 8, fontStyle: 'italic', letterSpacing: '0.04em' }}>
                  {t('app.tagline')}
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex" style={{ gap: 2 }}>
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  style={{
                    padding: '5px 13px',
                    borderRadius: 2,
                    fontSize: 12,
                    fontFamily: "'Cinzel', serif",
                    letterSpacing: '0.07em',
                    textDecoration: 'none',
                    transition: 'all 0.2s',
                    background: isActive(item.path) ? 'rgba(210,180,100,0.1)' : 'transparent',
                    color: isActive(item.path) ? GOLD_BRIGHT : GOLD_DIM,
                    border: `1px solid ${isActive(item.path) ? 'rgba(210,180,100,0.3)' : 'transparent'}`,
                    display: 'flex', alignItems: 'center', gap: 6,
                  }}
                >
                  <span>{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Right Side */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <LanguageSelector compact />

              {/* User Menu */}
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 7,
                    padding: '5px 10px', borderRadius: 2,
                    background: 'transparent',
                    border: `1px solid ${GOLD_BORDER}`,
                    cursor: 'pointer', color: GOLD,
                  }}
                >
                  <div style={{
                    width: 28, height: 28, borderRadius: '50%',
                    background: 'linear-gradient(135deg, #b07820, #7a4a08)',
                    border: '1px solid rgba(210,180,100,0.4)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: "'Cinzel', serif", fontWeight: 700, fontSize: 10, color: '#f0e2c0',
                  }}>OP</div>
                  <span className="hidden sm:block" style={{ fontSize: 12, fontFamily: "'Cinzel', serif", letterSpacing: '0.05em', color: '#b89040' }}>
                    Operator
                  </span>
                  <svg style={{ width: 11, height: 11, color: GOLD_DARK }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {userMenuOpen && (
                  <div style={{
                    position: 'absolute', right: 0, top: '100%', marginTop: 4, width: 172,
                    background: 'linear-gradient(135deg, rgba(22,15,6,0.99), rgba(12,8,2,0.99))',
                    border: `1px solid rgba(210,180,100,0.28)`,
                    borderRadius: 2, boxShadow: '0 10px 40px rgba(0,0,0,0.85)',
                    zIndex: 200, overflow: 'hidden',
                  }}>
                    {[
                      { to: '/profile', label: t('nav.profile') },
                      { to: '/settings', label: t('nav.settings') },
                    ].map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setUserMenuOpen(false)}
                        style={{
                          display: 'block', padding: '9px 14px',
                          fontSize: 12, fontFamily: "'Cinzel', serif", letterSpacing: '0.05em',
                          color: '#b89040', textDecoration: 'none',
                          borderBottom: '1px solid rgba(210,180,100,0.08)',
                          transition: 'background 0.15s',
                        }}
                        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(210,180,100,0.07)')}
                        onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                      >
                        {item.label}
                      </Link>
                    ))}
                    <button
                      onClick={handleLogout}
                      style={{
                        display: 'block', width: '100%', textAlign: 'left',
                        padding: '9px 14px', fontSize: 12,
                        fontFamily: "'Cinzel', serif", letterSpacing: '0.05em',
                        color: '#c04040', background: 'transparent', border: 'none', cursor: 'pointer',
                        borderTop: '1px solid rgba(210,180,100,0.1)',
                      }}
                    >
                      {t('nav.logout')}
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile Hamburger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden"
                style={{ padding: 7, borderRadius: 2, background: 'transparent', border: `1px solid ${GOLD_BORDER}`, color: GOLD_DIM, cursor: 'pointer' }}
              >
                <svg style={{ width: 18, height: 18 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div style={{ borderTop: `1px solid ${GOLD_BORDER}`, padding: '10px 16px' }}>
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '9px 12px', borderRadius: 2,
                  fontSize: 12, fontFamily: "'Cinzel', serif", letterSpacing: '0.06em',
                  textDecoration: 'none', marginBottom: 3,
                  background: isActive(item.path) ? 'rgba(210,180,100,0.09)' : 'transparent',
                  color: isActive(item.path) ? GOLD_BRIGHT : GOLD_DIM,
                  border: `1px solid ${isActive(item.path) ? 'rgba(210,180,100,0.22)' : 'transparent'}`,
                }}
              >
                <span>{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <Outlet />
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: `1px solid rgba(210,180,100,0.13)`,
        marginTop: 48, padding: '22px 20px',
        textAlign: 'center', position: 'relative', zIndex: 1,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center', marginBottom: 10 }}>
          <div style={{ flex: 1, maxWidth: 160, height: 1, background: 'linear-gradient(to right, transparent, rgba(210,180,100,0.28))' }} />
          <span style={{ color: GOLD_DARK, fontSize: 14 }}>✦</span>
          <div style={{ flex: 1, maxWidth: 160, height: 1, background: 'linear-gradient(to left, transparent, rgba(210,180,100,0.28))' }} />
        </div>
        <p style={{ fontSize: 10, letterSpacing: '0.18em', color: GOLD_DARK, fontFamily: "'Cinzel', serif", textTransform: 'uppercase' }}>
          {t('app.name')} {t('app.version')} — {t('app.poweredBy')} · {t('app.featuredBy')}
        </p>
        <p style={{ fontSize: 10, color: '#2a1a06', marginTop: 3, letterSpacing: '0.08em', fontFamily: "'Cinzel', serif" }}>
          Prototype · Local Browser Storage · Not Legal Advice
        </p>
      </footer>
    </div>
  )
}
