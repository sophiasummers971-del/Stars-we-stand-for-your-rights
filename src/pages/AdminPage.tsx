import React from 'react'
import { useI18n } from '../i18n/I18nContext'

const mockStats = { totalOperations: 156, activeResearch: 12, completed: 134, failed: 3, queued: 7 }

const mockAgentStatus = [
  { agent: 'statute_hunter', active: 3, queued: 1, failed: 0 },
  { agent: 'case_law_miner', active: 2, queued: 2, failed: 0 },
  { agent: 'defence_architect', active: 4, queued: 0, failed: 1 },
  { agent: 'precedent_matcher', active: 1, queued: 1, failed: 0 },
  { agent: 'jurisdiction_scout', active: 0, queued: 2, failed: 0 },
  { agent: 'procedural_checker', active: 2, queued: 0, failed: 0 },
  { agent: 'sentencing_advisor', active: 0, queued: 1, failed: 0 },
  { agent: 'appeal_strategist', active: 0, queued: 0, failed: 2 },
]

const mockAuditLog = [
  { id: 1, action: 'Operation launched', user: 'operator@stars.ai', timestamp: '2024-01-15 14:32:01', ip: '192.168.1.45' },
  { id: 2, action: 'Agent completed: Statute Hunter', user: 'system', timestamp: '2024-01-15 14:35:22', ip: 'internal' },
  { id: 3, action: 'Brief exported to PDF', user: 'operator@stars.ai', timestamp: '2024-01-15 14:40:15', ip: '192.168.1.45' },
  { id: 4, action: 'Login successful', user: 'admin@lexcore.ai', timestamp: '2024-01-15 15:01:33', ip: '10.0.0.12' },
  { id: 5, action: 'Settings updated: language', user: 'operator@stars.ai', timestamp: '2024-01-15 15:05:47', ip: '192.168.1.45' },
]

export function AdminPage() {
  const { t } = useI18n()

  const CARD: React.CSSProperties = {
    background: 'linear-gradient(135deg, rgba(28,20,8,0.85), rgba(16,12,4,0.95))',
    border: '1px solid rgba(210,180,100,0.22)',
    borderRadius: 3, overflow: 'hidden',
    boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
  }

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 20px' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontFamily: "'Cinzel', serif", letterSpacing: '0.06em', color: '#e8d08a', marginBottom: 6 }}>
          {t('admin.title')}
        </h1>
        <p style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#6ac870', fontSize: 13, fontFamily: "'Cinzel', serif", letterSpacing: '0.06em' }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#6ac870', display: 'inline-block', animation: 'pulse 2s infinite' }} />
          {t('admin.systemOperational')}
        </p>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, marginBottom: 28 }}
           className="md:grid-cols-5">
        {Object.entries(mockStats).map(([key, value]) => (
          <div key={key} style={{ ...CARD, padding: '18px 20px' }}>
            <p style={{ fontSize: 28, fontWeight: 900, fontFamily: "'Cinzel', serif", color: '#e8d08a', lineHeight: 1, marginBottom: 6 }}>{value}</p>
            <p style={{ fontSize: 10, color: '#8a6a30', letterSpacing: '0.1em', fontFamily: "'Cinzel', serif", textTransform: 'uppercase' }}>
              {key.replace(/([A-Z])/g, ' $1').trim()}
            </p>
          </div>
        ))}
      </div>

      {/* Agent Deployment Status */}
      <div style={{ ...CARD, marginBottom: 20 }}>
        <div style={{ padding: '14px 24px', borderBottom: '1px solid rgba(210,180,100,0.12)' }}>
          <h2 style={{ fontSize: 14, fontFamily: "'Cinzel', serif", letterSpacing: '0.08em', color: '#d4b87a' }}>{t('admin.agentTaskStatus')}</h2>
        </div>
        <div style={{ overflowX: 'auto', padding: '0 24px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(210,180,100,0.12)' }}>
                {['Agent', 'Active', 'Queued', 'Failed', 'Status'].map(h => (
                  <th key={h} style={{ padding: '12px 12px 12px 0', textAlign: 'left', fontSize: 10, fontFamily: "'Cinzel', serif", letterSpacing: '0.1em', color: '#6a4a18', textTransform: 'uppercase' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mockAgentStatus.map((item, idx) => (
                <tr key={item.agent} style={{ borderBottom: idx < mockAgentStatus.length - 1 ? '1px solid rgba(210,180,100,0.07)' : 'none' }}>
                  <td style={{ padding: '12px 12px 12px 0', color: '#d4b87a', fontFamily: "'Cinzel', serif", fontSize: 12, letterSpacing: '0.04em' }}>
                    {t(`agents.${item.agent}`) || item.agent}
                  </td>
                  <td style={{ padding: '12px 12px 12px 0', color: '#d4a840', fontFamily: "'Cinzel', serif", fontWeight: 700 }}>{item.active}</td>
                  <td style={{ padding: '12px 12px 12px 0', color: '#6496dc', fontFamily: "'Cinzel', serif", fontWeight: 700 }}>{item.queued}</td>
                  <td style={{ padding: '12px 12px 12px 0', color: '#c05050', fontFamily: "'Cinzel', serif", fontWeight: 700 }}>{item.failed}</td>
                  <td style={{ padding: '12px 0' }}>
                    <div style={{ display: 'flex', gap: 5 }}>
                      {item.active > 0 && <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#d4a840' }} title="Active" />}
                      {item.queued > 0 && <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#6496dc' }} title="Queued" />}
                      {item.failed > 0 && <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#c05050' }} title="Failed" />}
                      {item.active === 0 && item.queued === 0 && item.failed === 0 && (
                        <span style={{ fontSize: 11, color: '#4a3010', fontStyle: 'italic' }}>Idle</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Audit Log */}
      <div style={CARD}>
        <div style={{ padding: '14px 24px', borderBottom: '1px solid rgba(210,180,100,0.12)' }}>
          <h2 style={{ fontSize: 14, fontFamily: "'Cinzel', serif", letterSpacing: '0.08em', color: '#d4b87a' }}>{t('admin.auditLog')}</h2>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(210,180,100,0.12)' }}>
                {['Timestamp', 'Action', 'User', 'IP Address'].map(h => (
                  <th key={h} style={{ padding: '10px 24px', textAlign: 'left', fontSize: 10, fontFamily: "'Cinzel', serif", letterSpacing: '0.1em', color: '#6a4a18', textTransform: 'uppercase' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mockAuditLog.map((log, idx) => (
                <tr key={log.id} style={{ borderBottom: idx < mockAuditLog.length - 1 ? '1px solid rgba(210,180,100,0.07)' : 'none' }}>
                  <td style={{ padding: '10px 24px', color: '#4a3010', fontFamily: 'monospace', fontSize: 11 }}>{log.timestamp}</td>
                  <td style={{ padding: '10px 24px', color: '#d4b87a' }}>{log.action}</td>
                  <td style={{ padding: '10px 24px', color: '#8a6a30' }}>{log.user}</td>
                  <td style={{ padding: '10px 24px', color: '#4a3010', fontFamily: 'monospace', fontSize: 11 }}>{log.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
    </div>
  )
}
