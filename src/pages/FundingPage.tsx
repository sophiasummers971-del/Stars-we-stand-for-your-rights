import React from 'react'
import { useI18n } from '../i18n/I18nContext'

const fundingOptions = [
  { name: 'Legal Aid (Criminal)', pros: ['Free representation', 'Choice of solicitor', 'Covers all hearings'], cons: ['Means test required', 'Merits test for some cases', 'Limited choice in some areas'], eligibility: 'Pass means test + case has merit', howToApply: 'Apply through a solicitor immediately. Do not delay.', estimatedCost: '£0 (if eligible)', timeline: 'Immediate upon arrest/charge', contact: 'find-a-solicitor.lawsociety.org.uk', website: 'gov.uk/legal-aid' },
  { name: 'Pro Bono (LawWorks)', pros: ['Free for eligible clients', 'Quality-assured lawyers', 'Civil and criminal'], cons: ['Limited availability', 'Not all cases covered', 'May not cover full trial'], eligibility: 'Low income, meritorious case, no other funding', howToApply: 'Complete online application at lawworks.org.uk', estimatedCost: '£0', timeline: '2–4 weeks assessment', contact: '020 7092 3960', website: 'lawworks.org.uk' },
  { name: 'Citizens Advice', pros: ['Free advice', 'Local offices', 'Wide range of issues'], cons: ['Advice only, not representation', 'Long waiting times', 'Limited capacity'], eligibility: 'Open to all', howToApply: 'Walk-in or phone your local office', estimatedCost: '£0', timeline: 'Same day (walk-in) or appointment', contact: '0800 144 8848 (England)', website: 'citizensadvice.org.uk' },
  { name: 'Private Fixed Fee', pros: ['Predictable costs', 'Choice of solicitor', 'Full representation'], cons: ['Upfront payment required', 'May not cover all eventualities', 'Expensive for complex cases'], eligibility: 'Anyone who can pay', howToApply: 'Contact solicitors for quotes. Shop around.', estimatedCost: '£2,000–£10,000+', timeline: 'Immediate upon agreement', contact: 'Solicitors in your area', website: 'solicitors.lawsociety.org.uk' },
  { name: 'Crowdfunding', pros: ['Community support', 'Can raise significant funds', 'Raises awareness'], cons: ['Public exposure', 'No guarantee of funds', 'Platform fees apply'], eligibility: 'Strong case with public interest angle', howToApply: 'Create campaign on CrowdJustice or GoFundMe', estimatedCost: 'Variable (platform fees ~5%)', timeline: 'Weeks to months', contact: 'crowdjustice.com', website: 'crowdjustice.com' },
]

export function FundingPage() {
  const { t } = useI18n()

  const CARD: React.CSSProperties = {
    background: 'linear-gradient(135deg, rgba(28,20,8,0.85), rgba(16,12,4,0.95))',
    border: '1px solid rgba(210,180,100,0.22)',
    borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.45)',
  }

  return (
    <div style={{ maxWidth: 1024, margin: '0 auto', padding: '32px 20px' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontFamily: "'Cinzel', serif", letterSpacing: '0.06em', color: '#e8d08a', marginBottom: 6 }}>
          {t('funding.title')}
        </h1>
        <p style={{ color: '#8a6a30', fontStyle: 'italic', fontSize: 15 }}>{t('funding.subtitle')}</p>
      </div>

      {/* Warning Banner */}
      <div style={{ background: 'rgba(180,50,50,0.1)', border: '1px solid rgba(180,50,50,0.3)', borderRadius: 3, padding: '20px 24px', marginBottom: 28, display: 'flex', alignItems: 'flex-start', gap: 16 }}>
        <span style={{ fontSize: 28, flexShrink: 0 }}>🚨</span>
        <div>
          <h2 style={{ fontSize: 15, fontFamily: "'Cinzel', serif", color: '#c05050', letterSpacing: '0.06em', marginBottom: 6 }}>{t('funding.important')}</h2>
          <p style={{ color: '#c0a060', fontSize: 15, lineHeight: 1.7 }}>{t('funding.hiddenCostWarning')}</p>
        </div>
      </div>

      {/* Rescue Ladder */}
      <div style={{ ...CARD, padding: '24px', marginBottom: 28 }}>
        <h2 style={{ fontSize: 16, fontFamily: "'Cinzel', serif", letterSpacing: '0.07em', color: '#d4b87a', marginBottom: 20 }}>
          {t('funding.fundingStaircase')}
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[{ step: 'step1', stepDesc: 'step1Desc', num: 1 }, { step: 'step2', stepDesc: 'step2Desc', num: 2 }, { step: 'step3', stepDesc: 'step3Desc', num: 3 }].map(item => (
            <div key={item.step} style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(180,120,20,0.15)', border: '1px solid rgba(210,180,100,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d4a840', fontFamily: "'Cinzel', serif", fontWeight: 700, fontSize: 14, flexShrink: 0 }}>
                {item.num}
              </div>
              <div>
                <h3 style={{ fontSize: 14, color: '#e8d08a', fontFamily: "'Cinzel', serif", letterSpacing: '0.04em', marginBottom: 4 }}>{t(`funding.${item.step}`)}</h3>
                <p style={{ fontSize: 14, color: '#8a6a30', lineHeight: 1.6 }}>{t(`funding.${item.stepDesc}`)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Funding Options */}
      <h2 style={{ fontSize: 16, fontFamily: "'Cinzel', serif", letterSpacing: '0.07em', color: '#d4b87a', marginBottom: 14 }}>{t('funding.fundingOptions')}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 14, marginBottom: 24 }} className="md:grid-cols-2">
        {fundingOptions.map(option => (
          <div key={option.name} style={{ ...CARD, padding: '20px' }}>
            <h3 style={{ fontSize: 15, fontFamily: "'Cinzel', serif", color: '#d4a840', letterSpacing: '0.04em', marginBottom: 14 }}>{option.name}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, marginBottom: 14 }}>
              {[['eligibility', option.eligibility], ['estimatedCost', option.estimatedCost], ['timeline', option.timeline], ['contact', option.contact], ['website', option.website]].map(([key, val]) => (
                <div key={key}>
                  <p style={{ fontSize: 10, color: '#6a4a18', letterSpacing: '0.12em', textTransform: 'uppercase', fontFamily: "'Cinzel', serif", marginBottom: 2 }}>{t(`funding.${key}`)}</p>
                  <p style={{ color: key === 'website' ? '#6496dc' : '#c0a060' }}>{val}</p>
                </div>
              ))}
            </div>
            <div style={{ borderTop: '1px solid rgba(210,180,100,0.12)', paddingTop: 12, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <p style={{ fontSize: 11, color: '#6ac870', fontFamily: "'Cinzel', serif", letterSpacing: '0.06em', marginBottom: 6 }}>{t('funding.pros')}</p>
                <ul style={{ fontSize: 12, color: '#8a6a30', display: 'flex', flexDirection: 'column', gap: 3, padding: 0, margin: 0, listStyle: 'none' }}>
                  {option.pros.map((pro, i) => <li key={i}>✓ {pro}</li>)}
                </ul>
              </div>
              <div>
                <p style={{ fontSize: 11, color: '#c05050', fontFamily: "'Cinzel', serif", letterSpacing: '0.06em', marginBottom: 6 }}>{t('funding.cons')}</p>
                <ul style={{ fontSize: 12, color: '#8a6a30', display: 'flex', flexDirection: 'column', gap: 3, padding: 0, margin: 0, listStyle: 'none' }}>
                  {option.cons.map((con, i) => <li key={i}>✗ {con}</li>)}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* You Are Not Alone */}
      <div style={{ background: 'linear-gradient(135deg, rgba(180,120,20,0.08), rgba(140,90,10,0.1))', border: '1px solid rgba(210,180,100,0.28)', borderRadius: 3, padding: '24px' }}>
        <h2 style={{ fontSize: 16, fontFamily: "'Cinzel', serif", color: '#d4a840', letterSpacing: '0.06em', marginBottom: 8 }}>{t('funding.youAreNotAlone')}</h2>
        <p style={{ color: '#c0a060', fontSize: 15, lineHeight: 1.7 }}>{t('funding.notAloneDesc')}</p>
      </div>
    </div>
  )
}
