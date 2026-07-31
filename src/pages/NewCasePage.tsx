import React, { useState } from 'react'
import { useNavigate } from 'react-router'
import { useI18n } from '../i18n/I18nContext'
import { createCase } from '../store/caseStore'
import { DocumentAnalyser, AnalysedDoc } from '../components/DocumentAnalyser'

export function NewCasePage() {
  const { t } = useI18n()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [facts, setFacts] = useState('')
  const [offenceType, setOffenceType] = useState('')
  const [jurisdiction, setJurisdiction] = useState('')
  const [priority, setPriority] = useState('normal')
  const [analysedDocs, setAnalysedDocs] = useState<AnalysedDoc[]>([])
  const [loading, setLoading] = useState(false)

  const offenceTypes = [
    'Sexual Offences (SHPO/SRO)',
    'Violent Crime',
    'Fraud & Financial Crime',
    'Drug Offences',
    'Driving Offences',
    'Public Order',
    'Terrorism',
    'Other',
  ]
  const jurisdictions = ['England & Wales', 'Scotland', 'Northern Ireland', 'EU Law', 'Commonwealth']
  const priorities = [
    { value: 'low', label: t('common.low') },
    { value: 'normal', label: t('common.normal') },
    { value: 'high', label: t('common.high') },
    { value: 'urgent', label: t('common.urgent') },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title || !facts || !offenceType || !jurisdiction) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    const docs = analysedDocs.map(d => ({ name: d.name, proven: d.proven, unproven: d.unproven, nextSteps: d.nextSteps }))
    const record = createCase({ title, facts, offenceType, jurisdiction, priority, documents: docs })
    setLoading(false)
    navigate(`/cases/${record.id}`)
  }

  const canSubmit = title.trim().length > 0 && facts.trim().length >= 10 && offenceType !== '' && jurisdiction !== ''

  const CARD: React.CSSProperties = {
    background: 'linear-gradient(135deg, rgba(28,20,8,0.85), rgba(16,12,4,0.95))',
    border: '1px solid rgba(210,180,100,0.22)',
    borderRadius: 3, padding: '24px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.45)',
    marginBottom: 16,
  }
  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '11px 14px',
    background: 'rgba(8,6,2,0.85)',
    border: '1px solid rgba(210,180,100,0.2)',
    borderRadius: 2, color: '#e8d08a',
    fontSize: 15, fontFamily: "'EB Garamond', Georgia, serif",
    outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.2s',
  }
  const labelStyle: React.CSSProperties = {
    display: 'block', fontSize: 11,
    fontFamily: "'Cinzel', serif", letterSpacing: '0.12em',
    color: '#8a6a30', marginBottom: 8, textTransform: 'uppercase',
  }

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: '32px 20px' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontFamily: "'Cinzel', serif", letterSpacing: '0.06em', color: '#e8d08a', marginBottom: 4 }}>
          {t('newCase.title')}
        </h1>
        <p style={{ color: '#8a6a30', fontStyle: 'italic', fontSize: 15 }}>{t('newCase.subtitle')}</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={CARD}>
          <label style={labelStyle}>{t('newCase.caseTitle')}</label>
          <input
            type="text" value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder={t('newCase.caseTitlePlaceholder')}
            required style={inputStyle}
            onFocus={e => { e.currentTarget.style.borderColor = 'rgba(210,180,100,0.55)' }}
            onBlur={e => { e.currentTarget.style.borderColor = 'rgba(210,180,100,0.2)' }}
          />
        </div>

        <div style={CARD}>
          <label style={labelStyle}>{t('newCase.caseFacts')}</label>
          <p style={{ fontSize: 13, color: '#6a4a18', fontStyle: 'italic', marginBottom: 8 }}>{t('newCase.caseFactsHint')}</p>
          <textarea
            value={facts}
            onChange={e => setFacts(e.target.value)}
            placeholder={t('newCase.caseFactsPlaceholder')}
            rows={8} required minLength={10}
            style={{ ...inputStyle, resize: 'none' }}
            onFocus={e => { e.currentTarget.style.borderColor = 'rgba(210,180,100,0.55)' }}
            onBlur={e => { e.currentTarget.style.borderColor = 'rgba(210,180,100,0.2)' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 12, color: '#6a4a18' }}>
            <span>{facts.length} {t('newCase.characters')}</span>
            <span style={{ color: facts.length < 10 ? '#c05050' : '#6a4a18' }}>{t('newCase.minChars')}</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: 16, marginBottom: 16 }}
             className="md:grid-cols-3">
          <div style={CARD}>
            <label style={labelStyle}>{t('newCase.offenceType')}</label>
            <select
              value={offenceType}
              onChange={e => setOffenceType(e.target.value)}
              required
              style={{ ...inputStyle, cursor: 'pointer' }}
            >
              <option value="">Select classification...</option>
              {offenceTypes.map(type => <option key={type} value={type}>{type}</option>)}
            </select>
          </div>
          <div style={CARD}>
            <label style={labelStyle}>{t('newCase.jurisdiction')}</label>
            <select
              value={jurisdiction}
              onChange={e => setJurisdiction(e.target.value)}
              required
              style={{ ...inputStyle, cursor: 'pointer' }}
            >
              <option value="">Select theatre...</option>
              {jurisdictions.map(j => <option key={j} value={j}>{j}</option>)}
            </select>
          </div>
          <div style={CARD}>
            <label style={labelStyle}>{t('newCase.priority')}</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {priorities.map(p => (
                <button
                  key={p.value} type="button"
                  onClick={() => setPriority(p.value)}
                  style={{
                    padding: '9px 12px', borderRadius: 2, fontSize: 12,
                    fontFamily: "'Cinzel', serif", letterSpacing: '0.06em',
                    cursor: 'pointer', transition: 'all 0.15s',
                    background: priority === p.value ? 'rgba(180,120,20,0.18)' : 'rgba(10,8,2,0.7)',
                    color: priority === p.value ? '#e8c840' : '#6a4a18',
                    border: `1px solid ${priority === p.value ? 'rgba(210,180,100,0.4)' : 'rgba(210,180,100,0.12)'}`,
                  }}
                >{p.label}</button>
              ))}
            </div>
          </div>
        </div>

        <DocumentAnalyser onDocumentsChange={setAnalysedDocs} />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: 12, color: '#4a3010', fontStyle: 'italic' }}>🔒 {t('newCase.encryptionNote')}</p>
          <button
            type="submit"
            disabled={loading || !canSubmit}
            style={{
              padding: '12px 28px',
              background: (loading || !canSubmit) ? 'rgba(50,38,12,0.6)' : 'linear-gradient(135deg, #a06818, #7a4a08)',
              border: '1px solid rgba(210,180,100,0.35)',
              borderRadius: 2,
              color: (loading || !canSubmit) ? '#4a3010' : '#f0e2c0',
              fontSize: 13, fontFamily: "'Cinzel', serif", letterSpacing: '0.1em',
              cursor: (loading || !canSubmit) ? 'not-allowed' : 'pointer',
              display: 'flex', alignItems: 'center', gap: 8,
              boxShadow: (loading || !canSubmit) ? 'none' : '0 0 12px rgba(180,120,20,0.22)',
            }}
          >
            {loading ? (
              <>
                <svg style={{ width: 16, height: 16, animation: 'spin 1s linear infinite' }} viewBox="0 0 24 24">
                  <circle opacity="0.25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path opacity="0.75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                {t('newCase.launching')}
              </>
            ) : <>⚔ {t('newCase.launchResearch')}</>}
          </button>
        </div>
      </form>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
