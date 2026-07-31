import React from 'react'
import { useParams, useNavigate } from 'react-router'
import { useI18n } from '../i18n/I18nContext'
import { getCase } from '../store/caseStore'

export function BriefPage() {
  const { t } = useI18n()
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const caseRecord = id ? getCase(id) : null
  const brief = caseRecord?.brief ?? null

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
          <h2 style={{ fontSize: 18, fontFamily: "'Cinzel', serif", color: '#d4b87a', marginBottom: 8 }}>
            Operation Not Found
          </h2>
          <p style={{ color: '#6a4a18', fontStyle: 'italic', marginBottom: 24 }}>
            No briefing exists for this operation ID.
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            style={{
              padding: '10px 22px', background: 'linear-gradient(135deg, #a06818, #7a4a08)',
              border: '1px solid rgba(210,180,100,0.35)', borderRadius: 2,
              color: '#f0e2c0', fontSize: 13, fontFamily: "'Cinzel', serif", cursor: 'pointer',
            }}
          >Return to Command Centre</button>
        </div>
      </div>
    )
  }

  if (!brief) {
    return (
      <div style={{ maxWidth: 1024, margin: '0 auto', padding: '32px 20px' }}>
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 24, fontFamily: "'Cinzel', serif", letterSpacing: '0.06em', color: '#e8d08a', marginBottom: 4 }}>
            {t('brief.title')}
          </h1>
          <p style={{ color: '#6a4a18', fontSize: 13, fontStyle: 'italic' }}>
            {caseRecord.title} · {caseRecord.offenceType} · {caseRecord.jurisdiction}
          </p>
        </div>

        <div style={{
          ...CARD,
          padding: 48, textAlign: 'center',
          border: '1px solid rgba(210,160,40,0.25)',
          boxShadow: '0 0 30px rgba(210,160,40,0.06), 0 4px 20px rgba(0,0,0,0.5)',
        }}>
          <div style={{ fontSize: 56, marginBottom: 20 }}>🔍</div>
          <h2 style={{ fontSize: 20, fontFamily: "'Cinzel', serif", color: '#d4a840', letterSpacing: '0.06em', marginBottom: 12 }}>
            Research In Progress
          </h2>
          <p style={{ color: '#8a6a30', fontStyle: 'italic', maxWidth: 480, margin: '0 auto 8px' }}>
            Your agents are currently working on this operation. The briefing document will be generated
            automatically once all agents have completed their analysis.
          </p>
          <p style={{ color: '#6a4a18', fontSize: 13, marginBottom: 28 }}>
            Progress: {caseRecord.progress}% · {caseRecord.agents.filter(a => a.status === 'complete').length}/{caseRecord.agents.length} agents complete
          </p>
          <div style={{ width: '100%', maxWidth: 320, margin: '0 auto 28px', background: 'rgba(210,180,100,0.08)', borderRadius: 2, height: 6, overflow: 'hidden' }}>
            <div style={{
              height: '100%', borderRadius: 2,
              background: 'linear-gradient(to right, #7a5020, #d4a840)',
              width: `${caseRecord.progress}%`, transition: 'width 0.5s ease',
            }} />
          </div>
          <button
            onClick={() => navigate(`/cases/${id}`)}
            style={{
              padding: '10px 22px', background: 'linear-gradient(135deg, #a06818, #7a4a08)',
              border: '1px solid rgba(210,180,100,0.35)', borderRadius: 2,
              color: '#f0e2c0', fontSize: 13, fontFamily: "'Cinzel', serif", cursor: 'pointer',
            }}
          >View Agent Activity</button>
        </div>
      </div>
    )
  }

  const sections = [
    { key: 'executiveSummary', icon: '📜', content: brief.executiveSummary },
    { key: 'legalIssues',      icon: '⚖️', content: brief.legalIssues },
    { key: 'applicableLaw',    icon: '📚', content: brief.applicableLaw },
    { key: 'arguments',        icon: '🎯', content: brief.arguments },
    { key: 'strategy',         icon: '🗺️', content: brief.strategy },
    { key: 'risks',            icon: '⚠️', content: brief.risks },
  ]

  const agentLabels: Record<string, string> = {
    statute_hunter: 'Statute Hunter',
    jurisdiction_scout: 'Jurisdiction Scout',
    procedural_checker: 'Procedural Checker',
    case_law_miner: 'Case Law Miner',
    precedent_matcher: 'Precedent Matcher',
    defence_architect: 'Defence Architect',
    sentencing_advisor: 'Sentencing Advisor',
    funding_advisor: 'Funding Advisor',
    appeal_strategist: 'Appeal Strategist',
    closing_architect: 'Closing Argument Architect',
  }

  return (
    <div style={{ maxWidth: 1024, margin: '0 auto', padding: '32px 20px' }}>
      <div style={{ marginBottom: 28, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontSize: 24, fontFamily: "'Cinzel', serif", letterSpacing: '0.06em', color: '#e8d08a', marginBottom: 4 }}>
            {t('brief.title')}
          </h1>
          <p style={{ color: '#6a4a18', fontSize: 13, fontStyle: 'italic' }}>
            {caseRecord.title} · {caseRecord.offenceType} · {caseRecord.jurisdiction}
          </p>
        </div>
        <button style={{
          padding: '8px 16px',
          background: 'rgba(28,20,8,0.85)', border: '1px solid rgba(210,180,100,0.25)',
          borderRadius: 2, color: '#d4b87a',
          fontSize: 12, fontFamily: "'Cinzel', serif", letterSpacing: '0.06em',
          cursor: 'pointer',
        }}>
          📄 {t('brief.exportPDF')}
        </button>
      </div>

      <div style={{
        ...CARD,
        background: 'linear-gradient(135deg, rgba(40,28,10,0.9), rgba(22,15,5,0.97))',
        border: '1px solid rgba(210,180,100,0.32)',
        padding: '24px 28px', marginBottom: 24,
        boxShadow: '0 0 20px rgba(210,180,100,0.08), 0 4px 20px rgba(0,0,0,0.5)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
          <div>
            <p style={{ fontSize: 10, color: '#8a6a30', fontFamily: "'Cinzel', serif", letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 8 }}>
              {t('brief.winProbability')}
            </p>
            <p style={{ fontSize: 48, fontWeight: 900, fontFamily: "'Cinzel', serif", color: '#d4a840', lineHeight: 1 }}>
              {brief.winProbability}%
            </p>
            <p style={{ fontSize: 13, color: '#8a6a30', marginTop: 6, fontStyle: 'italic' }}>
              Probability of Favourable Outcome
            </p>
          </div>
          <div style={{ width: 110, height: 110, position: 'relative' }}>
            <svg style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }} viewBox="0 0 36 36">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none" stroke="rgba(60,40,10,0.8)" strokeWidth="3"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none" stroke="#d4a840" strokeWidth="3"
                strokeDasharray={`${brief.winProbability}, 100`}
              />
            </svg>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {sections.map(section => (
          <div key={section.key} style={{ ...CARD, padding: '20px 24px' }}>
            <h2 style={{ fontSize: 14, fontFamily: "'Cinzel', serif", letterSpacing: '0.08em', color: '#d4b87a', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
              <span>{section.icon}</span>
              {t(`brief.${section.key}`)}
            </h2>
            <p style={{ color: '#c0a060', whiteSpace: 'pre-line', lineHeight: 1.85, fontSize: 15, fontFamily: "'EB Garamond', Georgia, serif" }}>
              {section.content}
            </p>
          </div>
        ))}
      </div>

      <div style={{ ...CARD, padding: '20px 24px', marginTop: 16 }}>
        <h2 style={{ fontSize: 14, fontFamily: "'Cinzel', serif", letterSpacing: '0.08em', color: '#d4b87a', marginBottom: 16 }}>
          {t('brief.confidenceHeatmap')}
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {Object.entries(brief.confidenceScores).map(([agentId, score]) => {
            const pct = Math.round(score)
            const barColor = pct >= 80 ? 'rgba(80,160,80' : pct >= 60 ? 'rgba(210,160,40' : 'rgba(180,60,60'
            return (
              <div key={agentId} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <span style={{ fontSize: 12, color: '#8a6a30', width: 190, flexShrink: 0, fontFamily: "'Cinzel', serif", letterSpacing: '0.03em', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {agentLabels[agentId] || agentId}
                </span>
                <div style={{ flex: 1, background: 'rgba(210,180,100,0.06)', borderRadius: 2, height: 8, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', borderRadius: 2,
                    background: `linear-gradient(to right, ${barColor},0.3), ${barColor},0.85))`,
                    width: `${pct}%`, transition: 'width 0.5s ease',
                  }} />
                </div>
                <span style={{ fontSize: 12, color: '#d4b87a', width: 36, textAlign: 'right', fontFamily: "'Cinzel', serif", flexShrink: 0 }}>
                  {pct}%
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {caseRecord.documents && caseRecord.documents.length > 0 && (
        <div style={{ ...CARD, padding: '20px 24px', marginTop: 16 }}>
          <h2 style={{ fontSize: 14, fontFamily: "'Cinzel', serif", letterSpacing: '0.08em', color: '#d4b87a', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span>📂</span> Uploaded Document Evidence
          </h2>
          {caseRecord.documents.map(doc => (
            <div key={doc.name} style={{ marginBottom: 20 }}>
              <p style={{ fontSize: 12, color: '#8a6a30', fontFamily: "'Cinzel', serif", letterSpacing: '0.06em', marginBottom: 10, paddingBottom: 6, borderBottom: '1px solid rgba(210,180,100,0.1)' }}>
                📄 {doc.name}
              </p>
              {([
                { key: 'proven',    label: 'Proven Facts',       icon: '✅', color: '#6ac870', bg: 'rgba(80,160,80,0.07)',  border: 'rgba(80,160,80,0.2)'  },
                { key: 'unproven',  label: 'Unproven / Alleged', icon: '⚠️', color: '#d4a840', bg: 'rgba(210,160,40,0.07)', border: 'rgba(210,160,40,0.2)' },
                { key: 'nextSteps', label: 'Next Steps',         icon: '🎯', color: '#6496dc', bg: 'rgba(80,120,200,0.07)', border: 'rgba(80,120,200,0.2)' },
              ] as const).map(cat => {
                const items = (doc as unknown as Record<string, string[]>)[cat.key] || []
                if (items.length === 0) return null
                return (
                  <div key={cat.key} style={{ marginBottom: 12, padding: '12px 14px', background: cat.bg, border: `1px solid ${cat.border}`, borderRadius: 2 }}>
                    <p style={{ fontSize: 10, fontFamily: "'Cinzel', serif", letterSpacing: '0.12em', color: cat.color, textTransform: 'uppercase', marginBottom: 8 }}>
                      {cat.icon} {cat.label} ({items.length})
                    </p>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 5 }}>
                      {items.map((item, i) => (
                        <li key={i} style={{ fontSize: 13, color: '#b09050', fontFamily: "'EB Garamond', Georgia, serif", lineHeight: 1.6, paddingLeft: 14, position: 'relative' }}>
                          <span style={{ position: 'absolute', left: 0, color: cat.color, opacity: 0.7 }}>›</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      )}

      <div style={{ ...CARD, padding: '16px 24px', marginTop: 16 }}>
        <h2 style={{ fontSize: 13, fontFamily: "'Cinzel', serif", letterSpacing: '0.08em', color: '#6a4a18', marginBottom: 12 }}>
          Raw Agent Intelligence
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {caseRecord.agents.filter(a => a.findings).map(agent => (
            <div key={agent.id} style={{ padding: '10px 14px', background: 'rgba(8,6,2,0.5)', borderRadius: 2, border: '1px solid rgba(210,180,100,0.1)' }}>
              <p style={{ fontSize: 11, color: '#6a4a18', fontFamily: "'Cinzel', serif", letterSpacing: '0.06em', marginBottom: 4 }}>
                {agentLabels[agent.id] || agent.id}
              </p>
              <p style={{ fontSize: 13, color: '#9a7a40', fontFamily: "'EB Garamond', Georgia, serif", lineHeight: 1.6 }}>
                {agent.findings}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
