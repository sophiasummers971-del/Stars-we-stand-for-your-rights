import React, { useState, useRef } from 'react'

export interface AnalysedDoc {
  name: string
  proven: string[]
  unproven: string[]
  nextSteps: string[]
  raw: string
}

async function extractText(file: File): Promise<string> {
  const ext = file.name.split('.').pop()?.toLowerCase()

  if (ext === 'txt') {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = e => resolve(e.target?.result as string || '')
      reader.onerror = reject
      reader.readAsText(file)
    })
  }

  if (ext === 'docx') {
    const mammoth = await import('mammoth')
    const buf = await file.arrayBuffer()
    const result = await mammoth.extractRawText({ arrayBuffer: buf })
    return result.value
  }

  if (ext === 'pdf') {
    try {
      const pdfjs = await import('pdfjs-dist')
      pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`
      const buf = await file.arrayBuffer()
      const pdf = await pdfjs.getDocument({ data: buf }).promise
      const pages: string[] = []
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i)
        const content = await page.getTextContent()
        const text = content.items.map((item) => ('str' in item ? (item.str ?? '') : '')).join(' ')
        pages.push(text)
      }
      return pages.join('\n')
    } catch {
      return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = e => resolve(e.target?.result as string || '')
        reader.onerror = reject
        reader.readAsText(file)
      })
    }
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = e => resolve(e.target?.result as string || '')
    reader.onerror = reject
    reader.readAsText(file)
  })
}

const PROVEN_RE = /\b(confirmed|admitted|evidence shows|documented|recorded|cctv|forensic|found to be|established|it is proved|it is clear|undisputed|agreed|stipulated|was found|were found|showed|demonstrated|it has been|the court found|the record shows|exhibit|statement confirms)\b/i

const UNPROVEN_RE = /\b(alleged|allegedly|claims|claimed|reportedly|supposedly|denies|denied|disputed|may have|might have|could have|believed to|said to|accused|suspected|appears to|seems to|it is alleged|unverified|unconfirmed|witness claims|according to|it is suggested|purportedly)\b/i

const NEXTSTEP_RE = /\b(need to|must obtain|should|ought to|apply for|file a|instruct|prepare|seek|consider|review|challenge|require|will need|to be obtained|must be|action required|outstanding|pending|follow up|obtain|request|serve|draft|lodge|submit|commission|gather|verify|confirm|challenge)\b/i

function splitSentences(text: string): string[] {
  const lines = text.split(/\n+/)
  const sentences: string[] = []
  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.length < 12) continue
    const parts = trimmed.match(/[^.!?]+[.!?]+/g)
    if (parts && parts.length > 1) {
      parts.forEach(p => { if (p.trim().length >= 12) sentences.push(p.trim()) })
    } else {
      sentences.push(trimmed)
    }
  }
  return sentences
}

function categorise(text: string): { proven: string[]; unproven: string[]; nextSteps: string[] } {
  const proven: string[] = []
  const unproven: string[] = []
  const nextSteps: string[] = []

  for (const sentence of splitSentences(text)) {
    if (NEXTSTEP_RE.test(sentence)) {
      nextSteps.push(sentence)
    } else if (PROVEN_RE.test(sentence)) {
      proven.push(sentence)
    } else if (UNPROVEN_RE.test(sentence)) {
      unproven.push(sentence)
    } else {
      unproven.push(sentence)
    }
  }

  return { proven, unproven, nextSteps }
}

interface Props {
  onDocumentsChange: (docs: AnalysedDoc[]) => void
}

export function DocumentAnalyser({ onDocumentsChange }: Props) {
  const [docs, setDocs] = useState<AnalysedDoc[]>([])
  const [loading, setLoading] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const processFile = async (file: File) => {
    setLoading(file.name)
    try {
      const raw = await extractText(file)
      const { proven, unproven, nextSteps } = categorise(raw)
      const doc: AnalysedDoc = { name: file.name, proven, unproven, nextSteps, raw }
      setDocs(prev => {
        const next = [...prev.filter(d => d.name !== file.name), doc]
        onDocumentsChange(next)
        return next
      })
      setExpanded(file.name)
    } finally {
      setLoading(null)
    }
  }

  const handleFiles = (files: FileList | null) => {
    if (!files) return
    Array.from(files).forEach(processFile)
  }

  const removeDoc = (name: string) => {
    setDocs(prev => {
      const next = prev.filter(d => d.name !== name)
      onDocumentsChange(next)
      return next
    })
  }

  const CAT_STYLES: Record<string, { color: string; border: string; bg: string; label: string; icon: string }> = {
    proven:    { color: '#6ac870', border: 'rgba(80,160,80,0.25)',   bg: 'rgba(80,160,80,0.07)',   label: 'Proven Facts',   icon: '✅' },
    unproven:  { color: '#d4a840', border: 'rgba(210,160,40,0.25)',  bg: 'rgba(210,160,40,0.07)',  label: 'Unproven / Alleged', icon: '⚠️' },
    nextSteps: { color: '#6496dc', border: 'rgba(80,120,200,0.25)',  bg: 'rgba(80,120,200,0.07)',  label: 'Next Steps',     icon: '🎯' },
  }

  const CARD: React.CSSProperties = {
    background: 'linear-gradient(135deg, rgba(28,20,8,0.85), rgba(16,12,4,0.95))',
    border: '1px solid rgba(210,180,100,0.22)',
    borderRadius: 3,
    boxShadow: '0 4px 20px rgba(0,0,0,0.45)',
  }

  return (
    <div style={{ ...CARD, padding: 0, overflow: 'hidden' }}>
      <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(210,180,100,0.15)' }}>
        <p style={{ fontSize: 11, fontFamily: "'Cinzel', serif", letterSpacing: '0.12em', color: '#8a6a30', textTransform: 'uppercase', marginBottom: 4 }}>
          Intelligence Documents
        </p>
        <p style={{ fontSize: 12, color: '#6a4a18', fontStyle: 'italic' }}>
          Upload case files — automatically sorted into Proven Facts, Unproven Allegations & Next Steps
        </p>
      </div>

      <div
        style={{
          margin: 16, border: '2px dashed rgba(210,180,100,0.2)', borderRadius: 3,
          padding: 24, textAlign: 'center', cursor: 'pointer', transition: 'border-color 0.2s',
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(210,180,100,0.42)' }}
        onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(210,180,100,0.2)' }}
        onDrop={e => { e.preventDefault(); handleFiles(e.dataTransfer.files) }}
        onDragOver={e => e.preventDefault()}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef} type="file" multiple
          accept=".txt,.pdf,.docx"
          className="hidden"
          onChange={e => handleFiles(e.target.files)}
        />
        {loading ? (
          <div>
            <div style={{ fontSize: 32, marginBottom: 8 }}>⚙️</div>
            <p style={{ color: '#d4b87a', fontFamily: "'Cinzel', serif", fontSize: 12 }}>
              Analysing: {loading}
            </p>
          </div>
        ) : (
          <div>
            <div style={{ fontSize: 32, marginBottom: 8 }}>📂</div>
            <p style={{ color: '#d4b87a', fontFamily: "'Cinzel', serif", fontSize: 12, letterSpacing: '0.05em', marginBottom: 4 }}>
              Drop documents here or click to browse
            </p>
            <p style={{ fontSize: 11, color: '#6a4a18', fontStyle: 'italic' }}>
              Supports .txt · .pdf · .docx — content auto-analysed on upload
            </p>
          </div>
        )}
      </div>

      {docs.length > 0 && (
        <div style={{ padding: '0 16px 16px' }}>
          {docs.map(doc => (
            <div key={doc.name} style={{ marginBottom: 12 }}>
              <div
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '10px 14px', cursor: 'pointer',
                  background: expanded === doc.name ? 'rgba(210,180,100,0.06)' : 'rgba(8,6,2,0.6)',
                  border: '1px solid rgba(210,180,100,0.18)', borderRadius: expanded === doc.name ? '3px 3px 0 0' : 3,
                }}
                onClick={() => setExpanded(expanded === doc.name ? null : doc.name)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 16 }}>📄</span>
                  <div>
                    <p style={{ fontSize: 13, color: '#d4b87a', fontFamily: "'Cinzel', serif", letterSpacing: '0.03em' }}>
                      {doc.name}
                    </p>
                    <p style={{ fontSize: 11, color: '#6a4a18' }}>
                      {doc.proven.length} proven · {doc.unproven.length} unproven · {doc.nextSteps.length} next steps
                    </p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 11, color: '#6a4a18' }}>{expanded === doc.name ? '▲' : '▼'}</span>
                  <button
                    type="button"
                    onClick={ev => { ev.stopPropagation(); removeDoc(doc.name) }}
                    style={{ color: '#c05050', background: 'none', border: 'none', cursor: 'pointer', fontSize: 14, lineHeight: 1 }}
                  >✕</button>
                </div>
              </div>

              {expanded === doc.name && (
                <div style={{ border: '1px solid rgba(210,180,100,0.18)', borderTop: 'none', borderRadius: '0 0 3px 3px', overflow: 'hidden' }}>
                  {(['proven', 'unproven', 'nextSteps'] as const).map(cat => {
                    const items = doc[cat]
                    const s = CAT_STYLES[cat]
                    return (
                      <div key={cat} style={{ borderBottom: '1px solid rgba(210,180,100,0.08)', padding: '12px 16px', background: s.bg }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                          <span style={{ fontSize: 14 }}>{s.icon}</span>
                          <span style={{
                            fontSize: 10, fontFamily: "'Cinzel', serif", letterSpacing: '0.12em',
                            color: s.color, textTransform: 'uppercase',
                          }}>
                            {s.label}
                          </span>
                          <span style={{
                            fontSize: 10, padding: '2px 7px', borderRadius: 2,
                            background: 'rgba(0,0,0,0.3)', color: s.color,
                            border: `1px solid ${s.border}`,
                            fontFamily: "'Cinzel', serif",
                          }}>
                            {items.length}
                          </span>
                        </div>
                        {items.length === 0 ? (
                          <p style={{ fontSize: 12, color: '#4a3010', fontStyle: 'italic' }}>None identified in this document.</p>
                        ) : (
                          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                            {items.map((item, i) => (
                              <li key={i} style={{
                                fontSize: 13, color: '#b09050',
                                fontFamily: "'EB Garamond', Georgia, serif",
                                lineHeight: 1.6, paddingLeft: 14, position: 'relative',
                              }}>
                                <span style={{ position: 'absolute', left: 0, color: s.color, opacity: 0.7 }}>›</span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
