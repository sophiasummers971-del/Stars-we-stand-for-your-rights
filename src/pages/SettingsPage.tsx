import React, { useState } from 'react'
import { useI18n } from '../i18n/I18nContext'
import { LanguageSelector } from '../components/LanguageSelector'

export function SettingsPage() {
  const { t } = useI18n()
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const CARD: React.CSSProperties = {
    background: 'linear-gradient(135deg, rgba(28,20,8,0.85), rgba(16,12,4,0.95))',
    border: '1px solid rgba(210,180,100,0.22)',
    borderRadius: 3, padding: '24px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.45)',
  }

  const sectionHeading: React.CSSProperties = {
    fontSize: 15, fontFamily: "'Cinzel', serif",
    letterSpacing: '0.07em', color: '#d4b87a',
    marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10,
  }

  const rowLabel: React.CSSProperties = {
    fontSize: 14, color: '#d4b87a',
    fontFamily: "'Cinzel', serif", letterSpacing: '0.04em', marginBottom: 2,
  }

  const rowDesc: React.CSSProperties = {
    fontSize: 13, color: '#6a4a18', fontStyle: 'italic',
  }

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: '32px 20px' }}>
      <h1 style={{ fontSize: 24, fontFamily: "'Cinzel', serif", letterSpacing: '0.06em', color: '#e8d08a', marginBottom: 4 }}>
        {t('settings.title')}
      </h1>
      <p style={{ color: '#6a4a18', fontSize: 13, fontStyle: 'italic', marginBottom: 32 }}>
        S.T.A.R.S. {t('app.version')}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Language */}
        <section style={CARD}>
          <h2 style={sectionHeading}>🌐 {t('settings.preferences')}</h2>
          <LanguageSelector />
        </section>

        {/* Appearance */}
        <section style={CARD}>
          <h2 style={sectionHeading}>{t('settings.preferences')}</h2>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderBottom: '1px solid rgba(210,180,100,0.1)' }}>
            <div>
              <p style={rowLabel}>{t('settings.darkMode')}</p>
              <p style={rowDesc}>{t('settings.darkModeDesc')}</p>
            </div>
            <button style={{
              position: 'relative', display: 'inline-flex', height: 24, width: 44,
              alignItems: 'center', borderRadius: 12,
              background: 'linear-gradient(135deg, #a06818, #7a4a08)',
              border: '1px solid rgba(210,180,100,0.3)',
              cursor: 'pointer', padding: 0,
            }}>
              <span style={{
                display: 'inline-block', width: 18, height: 18, borderRadius: '50%',
                background: '#f0e2c0',
                transform: 'translateX(22px)',
                transition: 'transform 0.2s',
                boxShadow: '0 1px 4px rgba(0,0,0,0.4)',
              }} />
            </button>
          </div>
        </section>

        {/* Security */}
        <section style={CARD}>
          <h2 style={sectionHeading}>{t('settings.security')}</h2>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderBottom: '1px solid rgba(210,180,100,0.1)' }}>
            <div>
              <p style={rowLabel}>{t('settings.twoFactor')}</p>
              <p style={rowDesc}>{t('settings.twoFactorDesc')}</p>
            </div>
            <button style={{
              padding: '8px 16px',
              background: 'rgba(28,20,8,0.8)', border: '1px solid rgba(210,180,100,0.25)',
              borderRadius: 2, color: '#d4b87a',
              fontSize: 12, fontFamily: "'Cinzel', serif", letterSpacing: '0.08em',
              cursor: 'pointer',
            }}>
              Configure
            </button>
          </div>
        </section>

        {/* Save */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button
            onClick={handleSave}
            style={{
              padding: '12px 28px',
              background: saved ? 'rgba(60,120,60,0.5)' : 'linear-gradient(135deg, #a06818, #7a4a08)',
              border: `1px solid ${saved ? 'rgba(80,160,80,0.4)' : 'rgba(210,180,100,0.35)'}`,
              borderRadius: 2, color: saved ? '#6ac870' : '#f0e2c0',
              fontSize: 13, fontFamily: "'Cinzel', serif", letterSpacing: '0.1em',
              cursor: 'pointer', transition: 'all 0.3s',
              boxShadow: saved ? 'none' : '0 0 10px rgba(180,120,20,0.2)',
            }}
          >
            {saved ? `✓ ${t('common.saved')}` : t('settings.saveChanges')}
          </button>
        </div>
      </div>
    </div>
  )
}
