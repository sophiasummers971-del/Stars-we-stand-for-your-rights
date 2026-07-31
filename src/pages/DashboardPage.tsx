import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'
import { useI18n } from '../i18n/I18nContext'
import { getAllCases, computeAgentStates, saveCase, assembleBrief, CaseRecord } from '../store/caseStore'

export function DashboardPage() {
  const { t } = useI18n()
  const navigate = useNavigate()
  const [cases, setCases] = useState<CaseRecord[]>([])

  useEffect(() => {
    const refresh = () => {
      const all = getAllCases()
      const updated = all.map(c => {
        if (c.status !== 'researching') return c
        const agents = computeAgentStates(c)
        const completed = agents.filter(a => a.status === 'complete').length
        const progress = Math.round((completed / agents.length) * 100)
        const allDone = completed === agents.length
        const next: CaseRecord = {
          ...c,
          agents,
          progress,
          status: allDone ? 'complete' : 'researching',
          brief: allDone && !c.brief ? assembleBrief({ ...c, agents }) : c.brief,
          updatedAt: Date.now(),
        }
        if (allDone && !c.brief) saveCase(next)
        return next
      })
      setCases(updated)
    }
    refresh()
    const timer = setInterval(refresh, 2000)
    return () => clearInterval(timer)
  }, [])

  const totalCases = cases.length
  const active = cases.filter(c => c.status === 'researching').length
  const completed = cases.filter(c => c.status === 'complete').length
  const highPriority = cases.filter(c => c.priority === 'high' || c.priority === 'urgent').length

  const stats = [
    { label: 'totalCases', value: totalCases, color: '#6496dc' },
    { label: 'activeResearch', value: active, color: '#d4a840' },
    { label: 'completed', value: completed, color: '#6ac870' },
    { label: 'highPriority', value: highPriority, color: '#c05050' },
  ]

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'complete': return { background: 'rgba(80,160,80,0.12)', color: '#6ac870', border: '1px solid rgba(80,160,80,0.25)' }
      case 'researching': return { background: 'rgba(210,160,40,0.12)', color: '#d4a840', border: '1px solid rgba(210,160,40,0.28)' }
      default: return { background: 'rgba(100,80,40,0.12)', color: '#8a6a30', border: '1px solid rgba(100,80,40,0.25)' }
    }
  }

  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'urgent': return { color: '#c05050', background: 'rgba(180,60,60,0.1)' }
      case 'high': return { color: '#d4a840', background: 'rgba(210,160,40,0.1)' }
      case 'normal': return { color: '#6496dc', background: 'rgba(80,120,200,0.1)' }
      default: return { color: '#8a6a30', background: 'rgba(100,80,40,0.1)' }
    }
  }

  const formatAge = (ts: number) => {
    const sec = Math.floor((Date.now() - ts) / 1000)
    if (sec < 60) return `${sec}s ago`
    if (sec < 3600) return `${Math.floor(sec / 60)}m ago`
    if (sec < 86400) return `${Math.floor(sec / 3600)}h ago`
    return `${Math.floor(sec / 86400)}d ago`
  }

  return (
    <div style={{ maxWidth: 1024, margin: '0 auto', padding: '32px 20px' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, fontFamily: "'Cinzel', serif", letterSpacing: '0.06em', color: '#e8d08a', marginBottom: 6 }}>
          {t('dashboard.title')}
        </h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <div style={{ flex: 1, maxWidth: 120, height: 1, background: 'linear-gradient(to right, rgba(210,180,100,0.4), transparent)' }} />
        </div>
        <p style={{ fontSize: 15, color: '#8a6a30', fontStyle: 'italic' }}>{t('dashboard.subtitle')}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14, marginBottom: 32 }}
           className="md:grid-cols-4">
        {stats.map(stat => (
          <div key={stat.label} style={{
            background: 'linear-gradient(135deg, rgba(30,22,10,0.85), rgba(18,13,4,0.95))',
            border: '1px solid rgba(210,180,100,0.22)',
            borderRadius: 3, padding: '18px 20px',
            boxShadow: '0 2px 12px rgba(0,0,0,0.4)',
          }}>
            <p style={{ fontSize: 32, fontWeight: 900, color: stat.color, fontFamily: "'Cinzel', serif", lineHeight: 1, marginBottom: 6 }}>
              {stat.value}
            </p>
            <p style={{ fontSize: 11, color: '#8a6a30', letterSpacing: '0.1em', fontFamily: "'Cinzel', serif", textTransform: 'uppercase' }}>
              {t(`dashboard.${stat.label}`)}
            </p>
          </div>
        ))}
      </div>

      <div style={{
        background: 'linear-gradient(135deg, rgba(28,20,8,0.85), rgba(16,12,4,0.95))',
        border: '1px solid rgba(210,180,100,0.22)',
        borderRadius: 3, overflow: 'hidden',
        boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
      }}>
        <div style={{
          padding: '16px 24px', borderBottom: '1px solid rgba(210,180,100,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <h2 style={{ fontSize: 15, fontFamily: "'Cinzel', serif", letterSpacing: '0.07em', color: '#d4b87a' }}>
            {t('dashboard.recentCases')}
          </h2>
          <button
            onClick={() => navigate('/new-case')}
            style={{
              padding: '7px 16px',
              background: 'linear-gradient(135deg, #a06818, #7a4a08)',
              border: '1px solid rgba(210,180,100,0.35)',
              borderRadius: 2, color: '#f0e2c0',
              fontSize: 12, fontFamily: "'Cinzel', serif",
              letterSpacing: '0.08em', cursor: 'pointer',
              boxShadow: '0 0 8px rgba(180,120,20,0.2)',
            }}
          >
            ⚔ {t('dashboard.createCase')}
          </button>
        </div>

        {cases.length === 0 ? (
          <div style={{ padding: 48, textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>⚖️</div>
            <h3 style={{ fontSize: 16, color: '#d4b87a', fontFamily: "'Cinzel', serif" }}>{t('dashboard.noCases')}</h3>
            <p style={{ color: '#6a4a18', marginTop: 8, fontSize: 14 }}>{t('dashboard.noCasesDesc')}</p>
          </div>
        ) : (
          <div>
            {[...cases].reverse().map((c, idx) => (
              <div
                key={c.id}
                onClick={() => navigate(c.status === 'complete' ? `/cases/${c.id}/brief` : `/cases/${c.id}`)}
                style={{
                  padding: '16px 24px',
                  borderBottom: idx < cases.length - 1 ? '1px solid rgba(210,180,100,0.1)' : 'none',
                  cursor: 'pointer', transition: 'background 0.2s',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = 'rgba(210,180,100,0.04)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = 'transparent' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 8 }}>
                      <h3 style={{ fontSize: 15, color: '#e8d08a', fontFamily: "'Cinzel', serif", letterSpacing: '0.03em', margin: 0 }}>
                        {c.title}
                      </h3>
                      <span style={{
                        padding: '2px 8px', borderRadius: 2, fontSize: 10,
                        fontFamily: "'Cinzel', serif", letterSpacing: '0.08em',
                        ...getPriorityStyle(c.priority),
                      }}>
                        {t(`common.${c.priority}`)}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                      <span style={{
                        padding: '2px 8px', borderRadius: 2, fontSize: 11,
                        fontFamily: "'Cinzel', serif", letterSpacing: '0.06em',
                        ...getStatusStyle(c.status),
                      }}>
                        {c.status === 'complete' ? 'Complete' : 'Researching'}
                      </span>
                      <span style={{ fontSize: 12, color: '#6a4a18' }}>
                        {c.offenceType}
                      </span>
                      <span style={{ fontSize: 12, color: '#6a4a18' }}>
                        {c.jurisdiction}
                      </span>
                      <span style={{ fontSize: 12, color: '#4a3010' }}>{formatAge(c.createdAt)}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 80, background: 'rgba(210,180,100,0.08)', borderRadius: 2, height: 4, overflow: 'hidden' }}>
                      <div style={{
                        height: '100%', borderRadius: 2,
                        background: 'linear-gradient(to right, #7a5020, #d4a840)',
                        width: `${c.progress}%`, transition: 'width 0.5s ease',
                      }} />
                    </div>
                    <span style={{ fontSize: 12, color: '#8a6a30', width: 34, textAlign: 'right', fontFamily: "'Cinzel', serif" }}>
                      {c.progress}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
