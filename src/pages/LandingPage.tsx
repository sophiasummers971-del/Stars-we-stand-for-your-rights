import React from 'react'
import { Link } from 'react-router'

function DustLayer() {
  const particles = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    left: `${((i * 4.17) % 100).toFixed(1)}%`,
    size: i % 3 === 0 ? 3.5 : i % 3 === 1 ? 2 : 1.4,
    duration: 15 + (i * 1.8) % 14,
    delay: (i * 1.2) % 22,
    anim: i % 3 === 0 ? 'floatDust' : i % 3 === 1 ? 'floatDust2' : 'floatDust3',
    opacity: 0.18 + (i % 4) * 0.07,
  }))
  return (
    <>
      {particles.map((p) => (
        <div key={p.id} className="dust-particle" style={{
          left: p.left, bottom: '-4px',
          width: `${p.size}px`, height: `${p.size}px`,
          animationName: p.anim,
          animationDuration: `${p.duration}s`,
          animationDelay: `${p.delay}s`,
          animationTimingFunction: 'linear',
          animationIterationCount: 'infinite',
          opacity: p.opacity,
        }} />
      ))}
    </>
  )
}

const GOLD = '#d4b87a'
const GOLD_BRIGHT = '#e8d08a'
const GOLD_DIM = '#8a6a30'
const GOLD_DARK = '#4a3010'
const GOLD_BORDER = 'rgba(210,180,100,0.25)'

const features = [
  {
    icon: '⚖️',
    title: 'Multi-Agent Research',
    desc: 'Ten specialist AI agents work in parallel — statute hunters, case law miners, defence architects and more — all deployed simultaneously on your case.',
  },
  {
    icon: '📜',
    title: '15 Languages',
    desc: 'Full interface localisation across English, Dutch, French, German, Spanish, Arabic, Mandarin and more. Justice has no language barrier.',
  },
  {
    icon: '🛡️',
    title: 'Privacy-First Prototype',
    desc: 'This prototype keeps case information in your browser. Do not enter confidential or privileged material until secure server storage is implemented.',
  },
  {
    icon: '📡',
    title: 'Real-Time Briefings',
    desc: 'Watch agents deploy live. Track progress across statute hunting, precedent matching and cross-validation as it happens.',
  },
  {
    icon: '⚔️',
    title: 'Defence Architecture',
    desc: 'AI-generated defence strategies, closing argument architecture, persuasion tactics and sentencing mitigation — structured for court.',
  },
  {
    icon: '🏛️',
    title: 'Access to Justice',
    desc: 'Built-in funding navigator covering Legal Aid, pro bono referrals, no-win-no-fee and crowdfunding — because cost should never deny justice.',
  },
]

const stats = [
  { value: 'Prototype', label: 'Current Release' },
  { value: 'Local', label: 'Browser Storage' },
  { value: '10', label: 'Specialist Agents' },
  { value: '15', label: 'Languages' },
]

const steps = [
  { n: 'I', title: 'File Your Operation', desc: 'Enter your case facts, charges, jurisdiction and documents. The more intelligence, the sharper the research.' },
  { n: 'II', title: 'Agents Deploy', desc: 'Ten AI specialists fan out simultaneously — hunting statutes, mining precedents, stress-testing defences.' },
  { n: 'III', title: 'Receive Your Briefing', desc: 'A complete legal brief: strategy, risk matrix, applicable law, arguments and closing architecture. Ready for court.' },
]

export function LandingPage() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #1a1205 0%, #100c03 45%, #0d0a02 100%)',
      color: GOLD,
      fontFamily: "'EB Garamond', Georgia, serif",
      position: 'relative',
      overflowX: 'hidden',
    }}>
      <DustLayer />

      {/* ── Nav ── */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'linear-gradient(to bottom, rgba(10,7,2,0.97), rgba(7,5,1,0.98))',
        borderBottom: `1px solid ${GOLD_BORDER}`,
        backdropFilter: 'blur(8px)',
      }}>
        <div className="anim-scan-line" />
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 58 }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <div className="anim-logo-pulse" style={{
              width: 34, height: 34, borderRadius: 2,
              background: 'linear-gradient(135deg, #b07820 0%, #7a4a08 100%)',
              border: '1px solid rgba(210,180,100,0.45)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ fontSize: 15, fontWeight: 700, fontFamily: "'Cinzel', serif", color: '#f0e2c0' }}>S</span>
            </div>
            <span style={{ fontSize: 15, fontWeight: 700, fontFamily: "'Cinzel', serif", color: GOLD_BRIGHT, letterSpacing: '0.08em' }}>
              S.T.A.R.S.
            </span>
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Link to="/about" style={{
              padding: '5px 14px', borderRadius: 2, fontSize: 12,
              fontFamily: "'Cinzel', serif", letterSpacing: '0.07em',
              textDecoration: 'none', color: GOLD_DIM,
              border: '1px solid transparent',
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.color = GOLD; e.currentTarget.style.borderColor = GOLD_BORDER }}
              onMouseLeave={e => { e.currentTarget.style.color = GOLD_DIM; e.currentTarget.style.borderColor = 'transparent' }}
            >
              About
            </Link>
            <Link to="/login" style={{
              padding: '6px 18px', borderRadius: 2, fontSize: 12,
              fontFamily: "'Cinzel', serif", letterSpacing: '0.1em', fontWeight: 700,
              textDecoration: 'none', color: '#f0e2c0',
              background: 'linear-gradient(135deg, #b07820, #7a4a08)',
              border: '1px solid rgba(210,180,100,0.35)',
              boxShadow: '0 0 10px rgba(180,120,20,0.2)',
            }}>
              ⚔ Sign In
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 24px 72px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        {/* Glow behind hero */}
        <div style={{
          position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)',
          width: 700, height: 500, borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(160,110,20,0.09) 0%, transparent 68%)',
          pointerEvents: 'none',
          animation: 'torchFlicker 6s ease-in-out infinite',
        }} />

        <p className="anim-fade-in-up" style={{ fontSize: 11, letterSpacing: '0.4em', color: '#5a3a10', marginBottom: 20, fontFamily: "'Cinzel', serif", textTransform: 'uppercase' }}>
          Est. MMXXIV · Special Tactics and Rescue Services
        </p>

        <h1 className="anim-fade-in-up" style={{
          fontSize: 'clamp(38px, 7vw, 72px)',
          fontWeight: 700, fontFamily: "'Cinzel Decorative', 'Cinzel', serif",
          letterSpacing: '0.06em', color: GOLD_BRIGHT,
          textShadow: '0 2px 30px rgba(210,180,100,0.45), 0 0 60px rgba(180,130,40,0.2)',
          lineHeight: 1.15, marginBottom: 10, animationDelay: '0.1s',
        }}>
          S.T.A.R.S.
        </h1>

        <p className="anim-fade-in-up" style={{ fontSize: 'clamp(16px, 2.5vw, 22px)', color: '#b89040', fontStyle: 'italic', letterSpacing: '0.04em', marginBottom: 8, animationDelay: '0.2s' }}>
          AI Legal Research · Multi-Agent Intelligence Engine
        </p>

        <div className="anim-fade-in-up" style={{ display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'center', margin: '12px 0 24px', animationDelay: '0.25s' }}>
          <div style={{ width: 80, height: 1, background: 'linear-gradient(to right, transparent, rgba(210,180,100,0.5))' }} />
          <span style={{ color: '#b8902a', fontSize: 20, animation: 'shimmerOrnament 3s ease-in-out infinite' }}>❧</span>
          <div style={{ width: 80, height: 1, background: 'linear-gradient(to left, transparent, rgba(210,180,100,0.5))' }} />
        </div>

        <p className="anim-fade-in-up" style={{ fontSize: 'clamp(15px, 2vw, 19px)', color: '#9a7a40', maxWidth: 620, margin: '0 auto 40px', lineHeight: 1.75, animationDelay: '0.3s' }}>
          Deploy ten specialist AI agents simultaneously on any legal case.
          From statute hunting to closing argument architecture — complete briefings
          in minutes, not months.
        </p>

        <div className="anim-fade-in-up" style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', animationDelay: '0.42s' }}>
          <Link to="/login" style={{
            padding: '14px 36px', borderRadius: 2, fontSize: 14,
            fontFamily: "'Cinzel', serif", letterSpacing: '0.12em', fontWeight: 700,
            textDecoration: 'none', color: '#f0e2c0',
            backgroundSize: '200% auto',
            backgroundImage: 'linear-gradient(90deg, #8a5010 0%, #d4a840 40%, #f0d070 50%, #d4a840 60%, #8a5010 100%)',
            animation: 'goldShimmer 3s linear infinite',
            border: '1px solid rgba(210,180,100,0.45)',
            boxShadow: '0 0 20px rgba(180,120,20,0.3)',
          }}>
            ⚔ Deploy Agents — Sign In
          </Link>
          <Link to="/about" style={{
            padding: '14px 36px', borderRadius: 2, fontSize: 14,
            fontFamily: "'Cinzel', serif", letterSpacing: '0.1em',
            textDecoration: 'none', color: GOLD_DIM,
            background: 'transparent',
            border: `1px solid ${GOLD_BORDER}`,
          }}>
            Our Mission
          </Link>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section style={{ borderTop: `1px solid ${GOLD_BORDER}`, borderBottom: `1px solid ${GOLD_BORDER}`, background: 'rgba(5,3,1,0.5)', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 24px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0 }}>
          {stats.map((s, i) => (
            <div key={s.label} style={{
              textAlign: 'center', padding: '16px 10px',
              borderRight: i < 3 ? `1px solid ${GOLD_BORDER}` : 'none',
            }}>
              <div style={{ fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 700, fontFamily: "'Cinzel', serif", color: GOLD_BRIGHT, lineHeight: 1, marginBottom: 6, textShadow: '0 0 20px rgba(210,180,100,0.3)' }}>
                {s.value}
              </div>
              <div style={{ fontSize: 11, letterSpacing: '0.2em', color: GOLD_DARK, textTransform: 'uppercase', fontFamily: "'Cinzel', serif" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features grid ── */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '72px 24px 64px', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <p style={{ fontSize: 10, letterSpacing: '0.35em', color: '#5a3a10', fontFamily: "'Cinzel', serif", textTransform: 'uppercase', marginBottom: 12 }}>
            Capabilities
          </p>
          <h2 style={{ fontSize: 'clamp(20px, 3.5vw, 32px)', fontFamily: "'Cinzel', serif", color: GOLD_BRIGHT, marginBottom: 0, textShadow: '0 2px 20px rgba(210,180,100,0.3)' }}>
            The Arsenal
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center', marginTop: 14 }}>
            <div style={{ width: 60, height: 1, background: 'linear-gradient(to right, transparent, rgba(210,180,100,0.4))' }} />
            <span style={{ color: GOLD_DARK, fontSize: 13 }}>✦</span>
            <div style={{ width: 60, height: 1, background: 'linear-gradient(to left, transparent, rgba(210,180,100,0.4))' }} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
          {features.map((f) => (
            <div key={f.title} className="ancient-card" style={{ padding: '28px 24px', borderRadius: 3 }}>
              <div style={{ fontSize: 28, marginBottom: 14 }}>{f.icon}</div>
              <h3 style={{ fontSize: 14, fontFamily: "'Cinzel', serif", letterSpacing: '0.12em', color: GOLD_BRIGHT, marginBottom: 10, textTransform: 'uppercase' }}>
                {f.title}
              </h3>
              <p style={{ fontSize: 14, color: '#9a7a40', lineHeight: 1.7, fontStyle: 'italic' }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ── */}
      <section style={{ background: 'rgba(5,3,1,0.4)', borderTop: `1px solid ${GOLD_BORDER}`, borderBottom: `1px solid ${GOLD_BORDER}`, position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', padding: '72px 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <p style={{ fontSize: 10, letterSpacing: '0.35em', color: '#5a3a10', fontFamily: "'Cinzel', serif", textTransform: 'uppercase', marginBottom: 12 }}>
              Protocol
            </p>
            <h2 style={{ fontSize: 'clamp(20px, 3.5vw, 30px)', fontFamily: "'Cinzel', serif", color: GOLD_BRIGHT, textShadow: '0 2px 20px rgba(210,180,100,0.3)' }}>
              How Operations Work
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 32 }}>
            {steps.map((s, i) => (
              <div key={s.n} style={{ textAlign: 'center', position: 'relative' }}>
                {i < steps.length - 1 && (
                  <div style={{ position: 'absolute', top: 30, left: 'calc(50% + 40px)', right: '-50%', height: 1, background: 'linear-gradient(to right, rgba(210,180,100,0.3), transparent)', display: 'none' }} className="md-show" />
                )}
                <div style={{
                  width: 60, height: 60, borderRadius: '50%',
                  background: 'linear-gradient(145deg, #3a2808, #1a1004)',
                  border: '1px solid rgba(210,180,100,0.4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 20px',
                  boxShadow: '0 0 20px rgba(180,130,40,0.2)',
                }}>
                  <span style={{ fontFamily: "'Cinzel', serif", fontSize: 16, color: GOLD_BRIGHT, fontWeight: 700 }}>{s.n}</span>
                </div>
                <h3 style={{ fontSize: 13, fontFamily: "'Cinzel', serif", letterSpacing: '0.1em', color: GOLD_BRIGHT, marginBottom: 10, textTransform: 'uppercase' }}>
                  {s.title}
                </h3>
                <p style={{ fontSize: 14, color: '#9a7a40', lineHeight: 1.7, fontStyle: 'italic' }}>
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Access to Justice callout ── */}
      <section style={{ maxWidth: 800, margin: '0 auto', padding: '72px 24px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div style={{
          padding: '48px 40px',
          background: 'linear-gradient(145deg, rgba(28,20,8,0.88), rgba(16,11,3,0.96))',
          border: '1px solid rgba(210,180,100,0.28)',
          borderRadius: 3,
          boxShadow: '0 0 40px rgba(0,0,0,0.6)',
          animation: 'borderGlow 4s ease-in-out infinite',
          position: 'relative',
        }}>
          {[{ top: 6, left: 6 }, { top: 6, right: 6 }, { bottom: 6, left: 6 }, { bottom: 6, right: 6 }].map((pos, i) => (
            <div key={i} style={{
              position: 'absolute', ...pos, width: 14, height: 14,
              borderTop: i < 2 ? '1px solid rgba(210,180,100,0.4)' : 'none',
              borderBottom: i >= 2 ? '1px solid rgba(210,180,100,0.4)' : 'none',
              borderLeft: i % 2 === 0 ? '1px solid rgba(210,180,100,0.4)' : 'none',
              borderRight: i % 2 === 1 ? '1px solid rgba(210,180,100,0.4)' : 'none',
            }} />
          ))}
          <div style={{ fontSize: 32, marginBottom: 16 }}>⚖️</div>
          <h2 style={{ fontSize: 'clamp(18px, 3vw, 26px)', fontFamily: "'Cinzel', serif", color: GOLD_BRIGHT, marginBottom: 16, textShadow: '0 2px 20px rgba(210,180,100,0.35)' }}>
            Justice Should Not Be a Luxury
          </h2>
          <p style={{ fontSize: 16, color: '#9a7a40', lineHeight: 1.8, fontStyle: 'italic', marginBottom: 24 }}>
            The hidden cost of no legal representation — longer proceedings, worse outcomes,
            lost earnings — almost always exceeds the cost of counsel itself.
            S.T.A.R.S. was built so that access to expert legal research is no longer
            determined by the size of your wallet.
          </p>
          <Link to="/login" style={{
            padding: '11px 28px', borderRadius: 2, fontSize: 12,
            fontFamily: "'Cinzel', serif", letterSpacing: '0.1em',
            textDecoration: 'none', color: GOLD_DIM,
            border: `1px solid ${GOLD_BORDER}`, display: 'inline-block',
          }}>
            Explore Funding Routes →
          </Link>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section style={{ textAlign: 'center', padding: '0 24px 80px', position: 'relative', zIndex: 1 }}>
        <p style={{ fontSize: 11, letterSpacing: '0.3em', color: '#5a3a10', fontFamily: "'Cinzel', serif", textTransform: 'uppercase', marginBottom: 16 }}>
          Ready to deploy?
        </p>
        <Link to="/login" style={{
          padding: '15px 44px', borderRadius: 2, fontSize: 14,
          fontFamily: "'Cinzel', serif", letterSpacing: '0.12em', fontWeight: 700,
          textDecoration: 'none', color: '#f0e2c0',
          backgroundSize: '200% auto',
          backgroundImage: 'linear-gradient(90deg, #8a5010 0%, #d4a840 40%, #f0d070 50%, #d4a840 60%, #8a5010 100%)',
          animation: 'goldShimmer 3s linear infinite',
          border: '1px solid rgba(210,180,100,0.45)',
          boxShadow: '0 0 24px rgba(180,120,20,0.35)',
          display: 'inline-block',
        }}>
          ⚔ Begin Your Mission
        </Link>
        <p style={{ fontSize: 12, color: GOLD_DARK, marginTop: 16, fontStyle: 'italic' }}>
          Already have access?{' '}
          <Link to="/login" style={{ color: GOLD_DIM, textDecoration: 'none' }}>Sign in here</Link>
          {' '}·{' '}
          <Link to="/about" style={{ color: GOLD_DARK, textDecoration: 'none' }}>Learn more</Link>
        </p>
      </section>

      {/* ── Footer ── */}
      <footer style={{ borderTop: `1px solid rgba(210,180,100,0.13)`, padding: '24px 24px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center', marginBottom: 10 }}>
          <div style={{ flex: 1, maxWidth: 160, height: 1, background: 'linear-gradient(to right, transparent, rgba(210,180,100,0.28))' }} />
          <span style={{ color: GOLD_DARK, fontSize: 14 }}>✦</span>
          <div style={{ flex: 1, maxWidth: 160, height: 1, background: 'linear-gradient(to left, transparent, rgba(210,180,100,0.28))' }} />
        </div>
        <p style={{ fontSize: 10, letterSpacing: '0.18em', color: GOLD_DARK, fontFamily: "'Cinzel', serif", textTransform: 'uppercase', marginBottom: 4 }}>
          S.T.A.R.S. v3.0 · Independent Prototype
        </p>
        <p style={{ fontSize: 9, letterSpacing: '0.3em', color: '#2a1a06', fontFamily: "'Cinzel', serif", textTransform: 'uppercase' }}>
          Sigillum Officii Imperialis · MMXXIV · Not Legal Advice
        </p>
      </footer>
    </div>
  )
}
