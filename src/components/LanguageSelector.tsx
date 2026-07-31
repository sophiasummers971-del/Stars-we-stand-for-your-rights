import React from 'react'
import { useI18n } from '../i18n/I18nContext'
import { Language } from '../i18n/translations'

export function LanguageSelector({ compact = false }: { compact?: boolean }) {
  const { language, setLanguage, languageNames, languageFlags, availableLanguages } = useI18n()

  if (compact) {
    return (
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value as Language)}
        aria-label="Select language"
        style={{
          background: 'rgba(12,9,3,0.85)',
          border: '1px solid rgba(210,180,100,0.2)',
          color: '#b89040',
          fontSize: 12,
          borderRadius: 2,
          padding: '4px 8px',
          fontFamily: "'Cinzel', serif",
          letterSpacing: '0.04em',
          cursor: 'pointer',
          outline: 'none',
        }}
      >
        {availableLanguages.map((lang) => (
          <option key={lang} value={lang} style={{ background: '#1a1108', color: '#d4b87a' }}>
            {languageFlags[lang]} {languageNames[lang]}
          </option>
        ))}
      </select>
    )
  }

  return (
    <div>
      <label style={{ display: 'block', fontSize: 11, fontFamily: "'Cinzel', serif", letterSpacing: '0.1em', color: '#6a4a18', textTransform: 'uppercase', marginBottom: 10 }}>
        🌐 Language / Taal / Sprache
      </label>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }} className="sm:grid-cols-5">
        {availableLanguages.map((lang) => (
          <button
            key={lang}
            onClick={() => setLanguage(lang)}
            style={{
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              padding: '10px 8px', borderRadius: 2,
              cursor: 'pointer', transition: 'all 0.15s',
              background: language === lang ? 'rgba(180,120,20,0.15)' : 'rgba(10,8,2,0.7)',
              border: `1px solid ${language === lang ? 'rgba(210,180,100,0.4)' : 'rgba(210,180,100,0.12)'}`,
              color: language === lang ? '#e8c840' : '#6a4a18',
            }}
          >
            <span style={{ fontSize: 22, marginBottom: 4 }}>{languageFlags[lang]}</span>
            <span style={{ fontSize: 10, fontFamily: "'Cinzel', serif", letterSpacing: '0.04em', whiteSpace: 'nowrap' }}>
              {languageNames[lang]}
            </span>
          </button>
        ))}
      </div>
      <p style={{ fontSize: 11, color: '#3a2010', marginTop: 8, fontStyle: 'italic' }}>
        {language === 'en' && 'More languages coming soon. Contributions welcome!'}
        {language === 'nl' && 'Meer talen binnenkort beschikbaar. Bijdragen welkom!'}
        {language !== 'en' && language !== 'nl' && 'More languages coming soon. Contributions welcome!'}
      </p>
    </div>
  )
}
