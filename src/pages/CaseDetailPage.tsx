import React, { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router'
import { useI18n } from '../i18n/I18nContext'
import {
  getCase, saveCase, computeAgentStates, assembleBrief,
  AgentRecord, CaseRecord,
} from '../store/caseStore'

export function CaseDetailPage() {
  const { t } = useI18n()
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [caseRecord, setCaseRecord] = useState<CaseRecord | null>(null)
  const [agents, setAgents] = useState<AgentRecord[]>([])
  const [overallProgress, setOverallProgress] = useState(0)
  const [elapsed, setElapsed] = useState('00:00:00')
  const [showComplete, setShowComplete] = useState(false)
  const completeTriggered = useRef(false)

  useEffect(() => {
    if (!id) return
    const c = getCase(id)
    if (!c) return
    setCaseRecord(c)
    if (c.status === 'complete') {
      setAgents(c.agents)
      setOverallProgress(100)
      setShowComplete(true)
      completeTriggered.current = true
    }
  }, [id])

  useEffect(() => {
    if (!caseRecord || caseRecord.status === 'complete') return

    const tick = () => {
      const updated = computeAgentStates(caseRecord)
      setAgents(updated)
      const completed = updated.filter(a => a.status === 'complete').length
      const progress = Math.round((completed / updated.length) * 100)
      setOverallProgress(progress)

      const sec = Math.floor((Date.now() - caseRecord.createdAt) / 1000)
      const hh = String(Math.floor(sec / 3600)).padStart(2, '0')
      const mm = String(Math.floor((sec % 3600) / 60)).padStart(2, '0')
      const ss = String(sec % 60).padStart(2, '0')
      setElapsed(`${hh}:${mm}:${ss}`)

      if (completed === updated.length && !completeTriggered.current) {
        completeTriggered.current = true
        const brief = assembleBrief({ ...caseRecord, agents: updated })
        const finalCase: CaseRecord = {
          ...caseRecord,
          agents: updated,
          progress: 100,
          status: 'complete',
          brief,
          updatedAt: Date.now(),
        }
        saveCase(finalCase)
        setCaseRecord(finalCase)
        setTimeout(() => setShowComplete(true), 1200)
      }
    }

    tick()
    const timer = setInterval(tick, 1000)
    return () => clearInterval(timer)
  }, [caseRecord])

  const getAgentStatusStyle = (status: string) => {
    switch (status) {
      case 'complete':    return { bg: 'rgba(80,160,80,0.10)', color: '#6ac870', border: 'rgba(80,160,80,0.25)', bar: 'linear-gradient(to right, #3a8a3a, #6ac870)' }
      case 'researching': return { bg: 'rgba(210,160,40,0.10)', color: '#d4a840', border: 'rgba(210,160,40,0.28)', bar: 'linear-gradient(to right, #7a5020, #d4a840)' }
      case 'failed':      return { bg: 'rgba(180,60,60,0.10)', color: '#c05050', border: 'rgba(180,60,60,0.25)', bar: '#c05050' }
      default:            return { bg: 'rgba(100,80,40,0.06)', color: '#4a3010', border: 'rgba(100,80,40,0.15)', bar: 'rgba(100,80,40,0.2)' }
    }
  }

  const CARD: React.CSSProperties = {
    background: 'linear-gradient(135deg, rgba(28,20,8,0.85), rgba(16,12,4,0.95))',
    border: '1px solid rgba(210,180,100,0.22)',
    borderRadius: 3,
    boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
  }

  if (!caseRecord) {
    return (
      <div style={{ maxWidth: 640, margin: '60px auto', padding: '0 20px', textAlign: 'center' }}>
        <div style={{ ...CARD, padding: 48 }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>⚖️</div>
          <h2 style={{ fontSize: 18, fontFamily: "'Cinzel', serif", color: '#d4b87a', marginBottom: 8 }}>Operation Not Found</h2>
          <p style={{ color: '#6a4a18', fontStyle: 'italic', marginBottom: 24 }}>No case record matches this operation ID.</p>
          <button
            onClick={() => navigate('/dashboard')}
            style={{
              padding: '10px 22px', background: 'linear-gradient(135deg, #a06818, #7a4a08)',
              border: '1px solid rgba(210,180,100,0.35)', borderRadius: 2,
              color: '#f0e2c0', fontSize: 13, fontFamily: "'Cinzel', serif",
              cursor: 'pointer',
            }}
          >Return to Command Centre</button>
        </div>
      </div>
    )
  }

  if (showComplete) {
    return (
      <div style={{ maxWidth: 640, margin: '0 auto', padding: '40px 20px', textAlign: 'center' }}>
        <div style={{
          ...CARD,
          border: '1px solid rgba(80,160,80,0.35)', padding: 48,
          boxShadow: '0 0 30px rgba(80,160,80,0.1)',
        }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
          <h1 style={{ fontSize: 22, fontFamily: "'Cinzel', serif", color: '#6ac870', letterSpacing: '0.06em', marginBottom: 8 }}>
            {t('caseDetail.researchComplete')}
          </h1>
          <p style={{ color: '#8a6a30', fontStyle: 'italic', marginBottom: 8 }}>
            {caseRecord.title}
          </p>
          <p style={{ color: '#6a4a18', fontSize: 13, marginBottom: 24 }}>
            {caseRecord.offenceType} · {caseRecord.jurisdiction}
          </p>
          <button
            onClick={() => navigate(`/cases/${id}/brief`)}
            style={{
              padding: '12px 28px',
              background: 'linear-gradient(135deg, #a06818, #7a4a08)',
              border: '1px solid rgba(210,180,100,0.4)',
              borderRadius: 2, color: '#f0e2c0',
              fontSize: 13, fontFamily: "'Cinzel', serif", letterSpacing: '0.08em',
              cursor: 'pointer', boxShadow: '0 0 12px rgba(180,120,20,0.25)',
            }}
          >
            {t('caseDetail.viewNow')}
          </button>
        </div>
      </div>
    )
  }

  const completedCount = agents.filter(a => a.status === 'complete').length

  return (
    <div style={{ maxWidth: 1024, margin: '0 auto', padding: '32px 20px' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontFamily: "'Cinzel', serif", letterSpacing: '0.06em', color: '#e8d08a', marginBottom: 4 }}>
          {caseRecord.title}
        </h1>
        <p style={{ color: '#6a4a18', fontSize: 13, fontStyle: 'italic' }}>
          {caseRecord.offenceType} · {caseRecord.jurisdiction} · Operation ID: {id}
        </p>
      </div>

      <div style={{ ...CARD, padding: '20px 24px', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h2 style={{ fontSize: 14, fontFamily: "'Cinzel', serif", letterSpacing: '0.08em', color: '#d4b87a' }}>
            {t('caseDetail.overallProgress')}
          </h2>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: 28, fontWeight: 900, fontFamily: "'Cinzel', serif", color: '#d4a840', lineHeight: 1 }}>
              {overallProgress}%
            </p>
            <p style={{ fontSize: 11, color: '#6a4a18', marginTop: 2 }}>
              {t('caseDetail.elapsed')}: {elapsed} · {completedCount}/{agents.length} agents
            </p>
          </div>
        </div>
        <div style={{ width: '100%', background: 'rgba(210,180,100,0.08)', borderRadius: 2, height: 8, overflow: 'hidden' }}>
          <div style={{
            height: '100%', borderRadius: 2,
            background: 'linear-gradient(to right, #7a5020, #d4a840)',
            width: `${overallProgress}%`, transition: 'width 0.8s ease',
          }} />
        </div>
        <p style={{ marginTop: 10, fontSize: 12, color: '#6a4a18', fontStyle: 'italic' }}>
          {overallProgress < 30
            ? 'Agents initialising — scanning statutes and jurisdictional databases…'
            : overallProgress < 60
            ? 'Cross-referencing case law and matching precedents…'
            : overallProgress < 90
            ? 'Synthesising defence strategy and procedural analysis…'
            : 'Finalising briefing document — almost complete…'}
        </p>
      </div>

      <div style={{ ...CARD, overflow: 'hidden' }}>
        <div style={{ padding: '14px 24px', borderBottom: '1px solid rgba(210,180,100,0.12)' }}>
          <h2 style={{ fontSize: 14, fontFamily: "'Cinzel', serif", letterSpacing: '0.08em', color: '#d4b87a' }}>
            {t('caseDetail.agentActivityLog')}
          </h2>
        </div>
        {agents.map((agent, idx) => {
          const s = getAgentStatusStyle(agent.status)
          return (
            <div
              key={agent.id}
              style={{
                padding: '14px 24px',
                borderBottom: idx < agents.length - 1 ? '1px solid rgba(210,180,100,0.07)' : 'none',
                transition: 'background 0.3s',
                background: agent.status === 'researching' ? 'rgba(210,160,40,0.025)' : 'transparent',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 18 }}>
                    {agent.status === 'complete' ? '✅' : agent.status === 'researching' ? '🔍' : '⏳'}
                  </span>
                  <div>
                    <p style={{ fontSize: 14, color: '#d4b87a', fontFamily: "'Cinzel', serif", letterSpacing: '0.04em', marginBottom: 2 }}>
                      {agent.name}
                    </p>
                    <p style={{ fontSize: 12, color: agent.findings ? '#9a7a40' : '#4a3010', fontStyle: 'italic', maxWidth: 560, lineHeight: 1.4 }}>
                      {agent.findings || (agent.status === 'researching' ? 'Scanning databases…' : 'Awaiting prior agents…')}
                    </p>
                  </div>
                </div>
                <span style={{
                  padding: '3px 10px', borderRadius: 2, fontSize: 10,
                  fontFamily: "'Cinzel', serif", letterSpacing: '0.08em',
                  background: s.bg, color: s.color, border: `1px solid ${s.border}`,
                  flexShrink: 0,
                }}>
                  {agent.status === 'complete' ? 'COMPLETE' : agent.status === 'researching' ? 'RESEARCHING' : 'WAITING'}
                </span>
              </div>
              <div style={{ width: '100%', background: 'rgba(210,180,100,0.06)', borderRadius: 2, height: 4, overflow: 'hidden' }}>
                <div style={{
                  height: '100%', borderRadius: 2,
                  background: s.bar, width: `${agent.progress}%`,
                  transition: 'width 0.8s ease',
                }} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
