import React from 'react'
import { Link } from 'react-router'

function DustLayer() {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${((i * 5.5) % 100).toFixed(1)}%`,
    size: i % 3 === 0 ? 3 : i % 3 === 1 ? 2 : 1.2,
    duration: 16 + (i * 1.6) % 14,
    delay: (i * 1.3) % 20,
    anim: i % 3 === 0 ? 'floatDust' : i % 3 === 1 ? 'floatDust2' : 'floatDust3',
    opacity: 0.15 + (i % 4) * 0.06,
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

const values = [
  { icon: '⚖️', title: 'Equal Access', desc: 'Every person, regardless of means, deserves expert legal research. We built S.T.A.R.S. because the alternative — no representation — is almost always worse.' },
  { icon: '🔬', title: 'Relentless Accuracy', desc: 'Ten agents cross-validate every finding. Statute hunters, precedent matchers and procedural checkers all interrogate the same case from different angles.' },
  { icon: '🔒', title: 'Privacy by Design', desc: 'The current prototype stores information locally in your browser. Secure accounts, encrypted server storage and formal compliance controls are planned, not yet certified.' },
  { icon: '🌍', title: 'No Language Barrier', desc: 'Fifteen languages, full interface localisation, RTL support. Justice speaks every language, and so do we.' },
]

const agents = [
  { name: 'Statute Hunter', role: 'Identifies every applicable statute across all relevant jurisdictions' },
  { name: 'Case Law Miner', role: 'Excavates precedents, landmark rulings and comparable decisions' },
  { name: 'Defence Architect', role: 'Constructs the strongest available legal defences for the facts given' },
  { name: 'Precedent Matcher', role: 'Maps your facts to the most analogous decided cases' },
  { name: 'Jurisdiction Scout', role: 'Resolves conflicts and forum shopping across multi-jurisdiction matters' },
  { name: 'Procedural Checker', role: 'Audits compliance, deadlines, and procedural vulnerabilities' },
  { name: 'Sentencing Advisor', role: 'Analyses sentencing ranges, mitigation factors and comparable outcomes' },
  { name: 'Appeal Strategist', role: 'Identifies grounds of appeal and prospects of success' },
  { name: 'Closing Argument Architect', role: 'Builds structured closing arguments with rhetorical strategies' },
  { name: 'Funding Advisor', role: 'Navigates Legal Aid, pro bono, no-win-no-fee and crowdfunding options' },
]

export function AboutPage() {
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
            <span style={{ fontSize: 15, fontWeight: 700, fontFamily: "'Cinzel', serif", color: GOLD_BRIGHT, letterSpacing: '0.08em' }}>S.T.A.R.S.</span>
          </Link>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <Link to="/" style={{ padding: '5px 14px', borderRadius: 2, fontSize: 12, fontFamily: "'Cinzel', serif", letterSpacing: '0.07em', textDecoration: 'none', color: GOLD_DIM }}>
              Home
            </Link>
            <Link to="/login" style={{
              padding: '6px 18px', borderRadius: 2, fontSize: 12,
              fontFamily: "'Cinzel', serif", letterSpacing: '0.1em', fontWeight: 700,
              textDecoration: 'none', color: '#f0e2c0',
              background: 'linear-gradient(135deg, #b07820, #7a4a08)',
              border: '1px solid rgba(210,180,100,0.35)',
            }}>
              ⚔ Sign In
            </Link>
          </div>
        </div>
      </nav>

      <div style={{ maxWidth: 900, margin: '0 auto', padding: '64px 24px 80px', position: 'relative', zIndex: 1 }}>

        {/* ── Header ── */}
        <div className="anim-fade-in-up" style={{ textAlign: 'center', marginBottom: 60 }}>
          <p style={{ fontSize: 10, letterSpacing: '0.4em', color: '#5a3a10', fontFamily: "'Cinzel', serif", textTransform: 'uppercase', marginBottom: 14 }}>
            The Mission
          </p>
          <h1 style={{ fontSize: 'clamp(28px, 5vw, 48px)', fontFamily: "'Cinzel Decorative', 'Cinzel', serif", color: GOLD_BRIGHT, marginBottom: 14, textShadow: '0 2px 30px rgba(210,180,100,0.4)', lineHeight: 1.2 }}>
            Who We Are
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'center', marginBottom: 20 }}>
            <div style={{ width: 70, height: 1, background: 'linear-gradient(to right, transparent, rgba(210,180,100,0.5))' }} />
            <span style={{ color: '#b8902a', fontSize: 18, animation: 'shimmerOrnament 3s ease-in-out infinite' }}>❧</span>
            <div style={{ width: 70, height: 1, background: 'linear-gradient(to left, transparent, rgba(210,180,100,0.5))' }} />
          </div>
          <p style={{ fontSize: 18, color: '#9a7a40', lineHeight: 1.8, fontStyle: 'italic', maxWidth: 680, margin: '0 auto' }}>
            S.T.A.R.S. — Special Tactics and Rescue Services — began with a single conviction:
            that the quality of your legal defence should not be a function of the size of your bank account.
          </p>
        </div>

        {/* ── Origin story ── */}
        <div className="ancient-card" style={{ padding: '36px 40px', borderRadius: 3, marginBottom: 32 }}>
          <h2 style={{ fontSize: 15, fontFamily: "'Cinzel', serif", letterSpacing: '0.15em', color: GOLD_BRIGHT, marginBottom: 20, textTransform: 'uppercase' }}>
            Origin
          </h2>
          <p style={{ fontSize: 16, color: '#a88040', lineHeight: 1.9, marginBottom: 16 }}>
            The legal system is one of the most consequential arenas in any person's life. A wrong charge,
            a missed statute, an overlooked precedent — these are not abstractions. They translate into
            years of liberty, livelihoods, families, and futures.
          </p>
          <p style={{ fontSize: 16, color: '#9a7a40', lineHeight: 1.9, fontStyle: 'italic' }}>
            Yet most people facing legal proceedings cannot access the depth of research available to large
            firms. S.T.A.R.S. was built to close that gap — to give any operator, solicitor, or individual
            the same research firepower as the best-resourced legal teams in the world.
          </p>
        </div>

        {/* ── Values ── */}
        <div style={{ marginBottom: 48 }}>
          <h2 style={{ fontSize: 14, fontFamily: "'Cinzel', serif", letterSpacing: '0.2em', color: GOLD_DIM, textTransform: 'uppercase', textAlign: 'center', marginBottom: 28 }}>
            Core Principles
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18 }}>
            {values.map((v) => (
              <div key={v.title} className="ancient-card" style={{ padding: '24px 22px', borderRadius: 3 }}>
                <div style={{ fontSize: 24, marginBottom: 12 }}>{v.icon}</div>
                <h3 style={{ fontSize: 13, fontFamily: "'Cinzel', serif", letterSpacing: '0.12em', color: GOLD_BRIGHT, marginBottom: 10, textTransform: 'uppercase' }}>
                  {v.title}
                </h3>
                <p style={{ fontSize: 14, color: '#9a7a40', lineHeight: 1.7, fontStyle: 'italic' }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Agent roster ── */}
        <div className="ancient-card" style={{ padding: '36px 40px', borderRadius: 3, marginBottom: 48 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
            <h2 style={{ fontSize: 14, fontFamily: "'Cinzel', serif", letterSpacing: '0.15em', color: GOLD_BRIGHT, textTransform: 'uppercase', margin: 0 }}>
              The Agent Roster
            </h2>
            <div style={{ flex: 1, height: 1, background: `rgba(210,180,100,0.2)` }} />
            <span style={{ fontSize: 11, color: GOLD_DARK, fontStyle: 'italic', letterSpacing: '0.05em' }}>10 specialists</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 0 }}>
            {agents.map((a, i) => (
              <div key={a.name} style={{
                display: 'flex', alignItems: 'flex-start', gap: 14, padding: '14px 0',
                borderBottom: i < agents.length - 1 ? '1px solid rgba(210,180,100,0.07)' : 'none',
              }}>
                <div style={{
                  width: 6, height: 6, borderRadius: '50%', marginTop: 7, flexShrink: 0,
                  background: 'rgba(210,180,100,0.5)',
                  boxShadow: '0 0 6px rgba(210,180,100,0.3)',
                }} />
                <div>
                  <div style={{ fontSize: 13, fontFamily: "'Cinzel', serif", color: GOLD_BRIGHT, letterSpacing: '0.06em', marginBottom: 3 }}>
                    {a.name}
                  </div>
                  <div style={{ fontSize: 13, color: '#7a5a20', fontStyle: 'italic', lineHeight: 1.5 }}>{a.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── CTA ── */}
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 11, letterSpacing: '0.3em', color: '#5a3a10', fontFamily: "'Cinzel', serif", textTransform: 'uppercase', marginBottom: 18 }}>
            Ready for your first operation?
          </p>
          <Link to="/login" style={{
            padding: '14px 40px', borderRadius: 2, fontSize: 13,
            fontFamily: "'Cinzel', serif", letterSpacing: '0.12em', fontWeight: 700,
            textDecoration: 'none', color: '#f0e2c0',
            backgroundSize: '200% auto',
            backgroundImage: 'linear-gradient(90deg, #8a5010 0%, #d4a840 40%, #f0d070 50%, #d4a840 60%, #8a5010 100%)',
            animation: 'goldShimmer 3s linear infinite',
            border: '1px solid rgba(210,180,100,0.45)',
            boxShadow: '0 0 20px rgba(180,120,20,0.3)',
            display: 'inline-block',
          }}>
            ⚔ Deploy Your First Mission
          </Link>
          <p style={{ fontSize: 12, color: GOLD_DARK, marginTop: 14, fontStyle: 'italic' }}>
            Need funding support?{' '}
            <Link to="/login" style={{ color: GOLD_DIM, textDecoration: 'none' }}>
              Sign in and explore the Access to Justice guide →
            </Link>
          </p>
        </div>

      </div>

      {/* Footer */}
      <footer style={{ borderTop: `1px solid rgba(210,180,100,0.13)`, padding: '22px 24px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center', marginBottom: 10 }}>
          <div style={{ flex: 1, maxWidth: 140, height: 1, background: 'linear-gradient(to right, transparent, rgba(210,180,100,0.28))' }} />
          <span style={{ color: GOLD_DARK }}>✦</span>
          <div style={{ flex: 1, maxWidth: 140, height: 1, background: 'linear-gradient(to left, transparent, rgba(210,180,100,0.28))' }} />
        </div>
        <p style={{ fontSize: 9, letterSpacing: '0.28em', color: '#2a1a06', fontFamily: "'Cinzel', serif", textTransform: 'uppercase' }}>
          Sigillum Officii Imperialis · MMXXIV · Not Legal Advice
        </p>
      </footer>
    </div>
  )
}
