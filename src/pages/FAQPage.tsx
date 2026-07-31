import React, { useState } from 'react'
import { useI18n } from '../i18n/I18nContext'

const legislationSummaries = [
  { title: 'Sexual Offences Act 2003', summary: 'Primary legislation governing sexual offences in England & Wales. Key sections: s.103 (SHPO), s.122 (SRO), notification requirements for registered sex offenders.', keySections: ['s.103 — SHPO', 's.122 — SRO', 's.80 — Notification'] },
  { title: 'Human Rights Act 1998', summary: 'Incorporates ECHR into UK law. Article 8 (right to private/family life) is critical for SHPO proportionality challenges. Article 6 (fair trial) applies throughout.', keySections: ['Art. 8 — Private Life', 'Art. 6 — Fair Trial', 's.3 — Interpretation'] },
  { title: 'PACE 1984', summary: 'Police and Criminal Evidence Act. Governs arrest, detention, evidence gathering. s.58 (right to legal advice), s.78 (exclusion of unfair evidence).', keySections: ['s.58 — Legal Advice', 's.78 — Unfair Evidence', 'Code C — Detention'] },
  { title: 'Criminal Procedure Rules 2020', summary: 'Procedural rules for criminal cases. r.28.7 governs SHPO applications, notice requirements, and contested hearings.', keySections: ['r.28.7 — SHPO', 'r.24 — Evidence', 'r.3 — Case Management'] },
]

const faqs = [
  { question: 'What is a SHPO and how does it work?', answer: 'A Sexual Harm Prevention Order (SHPO) is a civil order under SOA 2003 s.103. It can impose restrictions on a person\'s behaviour to protect the public from sexual harm. Unlike a conviction, it requires only a civil standard of proof (balance of probabilities).' },
  { question: 'How long does a SHPO last?', answer: 'Minimum 5 years. Can be indefinite. Subject to annual review. Can be varied or discharged on application.' },
  { question: 'What defences are available against a SHPO?', answer: '1. Proportionality challenge (Article 8 ECHR)\n2. Necessity test — are the restrictions necessary?\n3. Procedural challenge — PACE compliance, disclosure\n4. Factual challenge — disputed evidence\n5. Jurisdictional challenge — wrong court, wrong procedure' },
  { question: 'Can I appeal a SHPO?', answer: 'Yes. Appeal to the Crown Court within 21 days of the order. Grounds include: wrong in law, wrong in fact, disproportionate, procedural irregularity.' },
  { question: 'What funding is available for legal representation?', answer: 'Legal Aid (subject to means/merits test), pro bono schemes (LawWorks, Advocate), fixed-fee private representation, crowdfunding, union legal support.' },
]

export function FAQPage() {
  const { t } = useI18n()
  const [search, setSearch] = useState('')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const filteredFaqs = faqs.filter(f => f.question.toLowerCase().includes(search.toLowerCase()) || f.answer.toLowerCase().includes(search.toLowerCase()))
  const filteredLeg = legislationSummaries.filter(l => l.title.toLowerCase().includes(search.toLowerCase()) || l.summary.toLowerCase().includes(search.toLowerCase()))

  const CARD: React.CSSProperties = {
    background: 'linear-gradient(135deg, rgba(28,20,8,0.85), rgba(16,12,4,0.95))',
    border: '1px solid rgba(210,180,100,0.22)',
    borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.45)',
  }

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: '32px 20px' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontFamily: "'Cinzel', serif", letterSpacing: '0.06em', color: '#e8d08a', marginBottom: 4 }}>
          {t('faq.title')}
        </h1>
      </div>

      {/* Search */}
      <div style={{ ...CARD, padding: '16px', marginBottom: 24 }}>
        <div style={{ position: 'relative' }}>
          <input
            type="text" value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={t('faq.searchPlaceholder')}
            style={{
              width: '100%', padding: '11px 14px 11px 40px',
              background: 'rgba(8,6,2,0.85)',
              border: '1px solid rgba(210,180,100,0.2)',
              borderRadius: 2, color: '#e8d08a',
              fontSize: 15, fontFamily: "'EB Garamond', Georgia, serif",
              outline: 'none', boxSizing: 'border-box',
            }}
          />
          <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#6a4a18', fontSize: 16 }}>🔍</span>
        </div>
      </div>

      {/* Legislation Summaries */}
      <div style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 16, fontFamily: "'Cinzel', serif", letterSpacing: '0.07em', color: '#d4b87a', marginBottom: 14 }}>
          {t('faq.legislationSummaries')}
        </h2>
        {filteredLeg.length === 0 ? (
          <p style={{ color: '#4a3010', textAlign: 'center', padding: 32, fontStyle: 'italic' }}>{t('faq.noResults')}</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 14 }} className="md:grid-cols-2">
            {filteredLeg.map((leg) => (
              <div key={leg.title} style={{ ...CARD, padding: '20px' }}>
                <h3 style={{ fontSize: 15, fontFamily: "'Cinzel', serif", color: '#d4a840', letterSpacing: '0.04em', marginBottom: 8 }}>{leg.title}</h3>
                <p style={{ fontSize: 14, color: '#c0a060', lineHeight: 1.7, marginBottom: 12 }}>{leg.summary}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {leg.keySections.map(s => (
                    <span key={s} style={{ padding: '3px 10px', background: 'rgba(10,8,2,0.7)', border: '1px solid rgba(210,180,100,0.15)', borderRadius: 2, fontSize: 11, color: '#9a7a40', fontFamily: "'Cinzel', serif", letterSpacing: '0.04em' }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* FAQs */}
      <div>
        <h2 style={{ fontSize: 16, fontFamily: "'Cinzel', serif", letterSpacing: '0.07em', color: '#d4b87a', marginBottom: 14 }}>
          Frequently Asked Questions
        </h2>
        {filteredFaqs.length === 0 ? (
          <p style={{ color: '#4a3010', textAlign: 'center', padding: 32, fontStyle: 'italic' }}>{t('faq.noResults')}</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {filteredFaqs.map((faq, index) => (
              <div key={index} style={{ ...CARD, overflow: 'hidden' }}>
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  style={{
                    width: '100%', padding: '14px 20px',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    background: 'transparent', border: 'none', cursor: 'pointer',
                    textAlign: 'left', transition: 'background 0.15s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(210,180,100,0.04)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <span style={{ fontSize: 15, color: '#d4b87a', fontFamily: "'EB Garamond', Georgia, serif", lineHeight: 1.4 }}>{faq.question}</span>
                  <span style={{ color: '#8a6a30', fontSize: 20, marginLeft: 16, flexShrink: 0, fontFamily: "'Cinzel', serif" }}>
                    {openIndex === index ? '−' : '+'}
                  </span>
                </button>
                {openIndex === index && (
                  <div style={{ padding: '0 20px 16px', borderTop: '1px solid rgba(210,180,100,0.1)' }}>
                    <p style={{ color: '#c0a060', whiteSpace: 'pre-line', lineHeight: 1.8, fontSize: 15, fontFamily: "'EB Garamond', Georgia, serif", paddingTop: 12 }}>
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
