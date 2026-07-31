import React from 'react'
import { useI18n } from '../i18n/I18nContext'

export function ProfilePage() {
  const { t } = useI18n()

  const user = {
    name: 'Operator Alpha',
    email: 'operator@stars.ai',
    role: 'Senior Counsel',
    organisation: 'Angel Investigations',
    location: 'London, UK',
    phone: '+44 20 7946 0958',
    barNumber: 'SRA-78432-London',
    memberSince: '2024-01-10',
    lastLogin: '2024-01-15 14:30:00',
    status: 'Active',
  }

  const recentActivity = [
    { action: 'Launched Operation Dewey', time: '2 hours ago', type: 'case' },
    { action: 'Exported briefing to PDF', time: '3 hours ago', type: 'export' },
    { action: 'Updated security settings', time: '1 day ago', type: 'settings' },
    { action: 'Completed Operation Hanna', time: '2 days ago', type: 'case' },
  ]

  const CARD: React.CSSProperties = {
    background: 'linear-gradient(135deg, rgba(28,20,8,0.85), rgba(16,12,4,0.95))',
    border: '1px solid rgba(210,180,100,0.22)',
    borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.45)',
  }

  const label: React.CSSProperties = {
    fontSize: 10, color: '#6a4a18',
    fontFamily: "'Cinzel', serif", letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 3,
  }

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: '32px 20px' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontFamily: "'Cinzel', serif", letterSpacing: '0.06em', color: '#e8d08a' }}>
          {t('profile.title')}
        </h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 16 }} className="md:grid-cols-3">
        {/* Profile Card */}
        <div style={{ gridColumn: '1 / 2' }}>
          <div style={{ ...CARD, padding: '28px 20px', textAlign: 'center' }}>
            <div style={{
              width: 80, height: 80, borderRadius: '50%', margin: '0 auto 16px',
              background: 'linear-gradient(135deg, #b07820, #7a4a08)',
              border: '2px solid rgba(210,180,100,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: "'Cinzel Decorative', 'Cinzel', serif", fontWeight: 700, fontSize: 20, color: '#f0e2c0',
              boxShadow: '0 0 20px rgba(180,120,20,0.25)',
            }}>
              OA
            </div>
            <h2 style={{ fontSize: 16, fontFamily: "'Cinzel', serif", color: '#e8d08a', letterSpacing: '0.05em', marginBottom: 4 }}>{user.name}</h2>
            <p style={{ color: '#d4a840', fontSize: 13, fontFamily: "'Cinzel', serif", letterSpacing: '0.04em', marginBottom: 2 }}>{user.role}</p>
            <p style={{ color: '#6a4a18', fontSize: 12, marginBottom: 16 }}>{user.organisation}</p>

            <div style={{ borderTop: '1px solid rgba(210,180,100,0.12)', paddingTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div>
                <p style={label}>{t('profile.memberSince')}</p>
                <p style={{ fontSize: 13, color: '#c0a060' }}>{user.memberSince}</p>
              </div>
              <div>
                <p style={label}>{t('profile.lastLogin')}</p>
                <p style={{ fontSize: 13, color: '#c0a060' }}>{user.lastLogin}</p>
              </div>
              <div>
                <span style={{ padding: '4px 12px', background: 'rgba(60,140,60,0.12)', border: '1px solid rgba(60,140,60,0.28)', borderRadius: 2, fontSize: 11, color: '#6ac870', fontFamily: "'Cinzel', serif", letterSpacing: '0.08em' }}>
                  ● {user.status}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Details */}
        <div style={{ gridColumn: '1 / 2', display: 'flex', flexDirection: 'column', gap: 16 }} className="md:col-span-2">
          <div style={{ ...CARD, padding: '20px 24px' }}>
            <h2 style={{ fontSize: 14, fontFamily: "'Cinzel', serif", letterSpacing: '0.07em', color: '#d4b87a', marginBottom: 16 }}>
              {t('profile.professionalInfo')}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[
                [t('profile.role'), user.role],
                [t('profile.organisation'), user.organisation],
                [t('profile.location'), user.location],
                [t('profile.phone'), user.phone],
              ].map(([lbl, val]) => (
                <div key={lbl}>
                  <p style={label}>{lbl}</p>
                  <p style={{ fontSize: 14, color: '#c0a060' }}>{val}</p>
                </div>
              ))}
              <div style={{ gridColumn: '1 / 3' }}>
                <p style={label}>{t('profile.barNumber')}</p>
                <p style={{ fontSize: 14, color: '#c0a060', fontFamily: 'monospace' }}>{user.barNumber}</p>
              </div>
            </div>
          </div>

          <div style={{ ...CARD, padding: '20px 24px' }}>
            <h2 style={{ fontSize: 14, fontFamily: "'Cinzel', serif", letterSpacing: '0.07em', color: '#d4b87a', marginBottom: 16 }}>
              {t('profile.recentActivity')}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {recentActivity.map((activity, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: index < recentActivity.length - 1 ? '1px solid rgba(210,180,100,0.08)' : 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 16 }}>
                      {activity.type === 'case' ? '🎯' : activity.type === 'export' ? '📄' : '⚙️'}
                    </span>
                    <span style={{ fontSize: 14, color: '#c0a060' }}>{activity.action}</span>
                  </div>
                  <span style={{ fontSize: 11, color: '#4a3010', flexShrink: 0, marginLeft: 12 }}>{activity.time}</span>
                </div>
              ))}
            </div>
          </div>

          <button style={{
            width: '100%', padding: 14,
            background: 'linear-gradient(135deg, #a06818, #7a4a08)',
            border: '1px solid rgba(210,180,100,0.35)',
            borderRadius: 2, color: '#f0e2c0',
            fontSize: 13, fontFamily: "'Cinzel', serif", letterSpacing: '0.1em',
            cursor: 'pointer', boxShadow: '0 0 10px rgba(180,120,20,0.2)',
          }}>
            {t('profile.editProfile')}
          </button>
        </div>
      </div>
    </div>
  )
}
