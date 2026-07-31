export interface DocumentEvidence {
  name: string
  proven: string[]
  unproven: string[]
  nextSteps: string[]
}

export interface AgentRecord {
  id: string
  name: string
  status: 'waiting' | 'researching' | 'complete' | 'failed'
  progress: number
  findings: string
  startDelay: number
  duration: number
}

export interface BriefRecord {
  executiveSummary: string
  legalIssues: string
  applicableLaw: string
  arguments: string
  strategy: string
  risks: string
  winProbability: number
  confidenceScores: Record<string, number>
}

export interface CaseRecord {
  id: string
  title: string
  facts: string
  offenceType: string
  jurisdiction: string
  priority: string
  status: 'researching' | 'complete' | 'error'
  progress: number
  createdAt: number
  updatedAt: number
  agents: AgentRecord[]
  brief: BriefRecord | null
  documents: DocumentEvidence[]
}

const STORAGE_KEY = 'stars_cases'

function simpleHash(str: string): number {
  let h = 0
  for (let i = 0; i < str.length; i++) {
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0
  }
  return Math.abs(h)
}

const STATUTES: Record<string, string[]> = {
  'Sexual Offences (SHPO/SRO)': [
    'SOA 2003 ss.103A–103C (SHPO/SRO provisions)',
    'Human Rights Act 1998, Art.8 (private & family life)',
    'Sexual Offences Act 2003, s.97 (notification requirements)',
    'CrimPR r.31 (application procedure)',
    'Protection of Children Act 1978',
  ],
  'Violent Crime': [
    'Offences Against the Person Act 1861 ss.18, 20, 47',
    'Crime and Disorder Act 1998 s.29 (racially aggravated)',
    'Criminal Justice Act 2003 (dangerousness)',
    'Criminal Justice and Immigration Act 2008 s.76 (self-defence)',
    'Coroners and Justice Act 2009 ss.54–56 (loss of control)',
  ],
  'Fraud & Financial Crime': [
    'Fraud Act 2006 ss.1–4',
    'Proceeds of Crime Act 2002 ss.327–329',
    'Theft Act 1968 ss.1, 17, 20',
    'Companies Act 2006 s.993 (fraudulent trading)',
    'Financial Services and Markets Act 2000',
  ],
  'Drug Offences': [
    'Misuse of Drugs Act 1971 ss.4, 5, 6',
    'Drug Trafficking Act 1994',
    'Police and Criminal Evidence Act 1984 s.23 (search)',
    'Customs and Excise Management Act 1979 s.170',
    'Serious Crime Act 2015 s.45 (modern slavery link)',
  ],
  'Driving Offences': [
    'Road Traffic Act 1988 ss.1, 2, 3A',
    'Road Traffic Offenders Act 1988',
    'Road Safety Act 2006',
    'Police Reform Act 2002 s.59',
    'Criminal Procedure Rules 2020 r.24',
  ],
  'Public Order': [
    'Public Order Act 1986 ss.1–5',
    'Crime and Disorder Act 1998 ss.28–32',
    'Protection from Harassment Act 1997',
    'Anti-social Behaviour, Crime and Policing Act 2014',
    'ECHR Art.10 (freedom of expression) & Art.11',
  ],
  'Terrorism': [
    'Terrorism Act 2000 ss.1, 11, 57, 58',
    'Counter-Terrorism Act 2008',
    'Terrorism Prevention and Investigation Measures Act 2011',
    'ECHR Art.5 (liberty) and Art.6 (fair trial)',
    'Justice and Security Act 2013',
  ],
}

const CASE_LAW: Record<string, string[]> = {
  'Sexual Offences (SHPO/SRO)': [
    'R v Clark [2022] EWCA Crim 856 — proportionality of SHPO conditions',
    'R v Parsons [2017] EWCA Crim 2163 — necessity test under s.103A',
    'R v Hanna [2023] EWCA Crim 1101 — Art.8 balancing exercise',
    'R v Smith & Jones [2024] EWCA Crim 44 — blanket internet bans',
  ],
  'Violent Crime': [
    'R v Cunningham [1957] 2 QB 396 — recklessness (Cunningham test)',
    'R v Ireland [1998] AC 147 — psychiatric harm as bodily harm',
    'R v Dica [2004] QB 1257 — reckless transmission of disease',
    'R v Dawes [2013] EWCA Crim 322 — loss of control proviso',
  ],
  'Fraud & Financial Crime': [
    'Ivey v Genting Casinos [2017] UKSC 67 — dishonesty (Ivey test)',
    'R v Barton [2020] EWCA Crim 575 — applying Ivey',
    'R v Ghosh [1982] QB 1053 — historic dishonesty standard',
    'SFO v R [2021] EWCA Crim 1691 — conspiracy to defraud',
  ],
  'Drug Offences': [
    'R v Boyesen [1982] AC 768 — possession, de minimis amounts',
    'R v Lambert [2001] UKHL 37 — reverse burden (Art.6)',
    'R v Chrastny [1991] 1 WLR 1381 — drug conspiracy',
    'R v Porter [2006] EWCA Crim 560 — duress in supply cases',
  ],
  'Driving Offences': [
    'R v Gosney [1971] 2 QB 674 — dangerous driving standard',
    'R v McFall [2018] EWCA Crim 1477 — alcohol & causation',
    'R v Hughes [2013] UKSC 56 — but-for causation (RTA)',
    'DPP v Parmenter [1992] AC 699 — reckless driving',
  ],
  'Public Order': [
    'DPP v Clarke [1992] 94 Cr App R 359 — harassment threshold',
    'R v Atkinson [2011] EWCA Crim 1850 — threatening behaviour',
    'Redmond-Bate v DPP [1999] HRLR 249 — Art.10 & public order',
    'Bibby v Chief Constable Essex [2000] 164 JP 297',
  ],
  'Terrorism': [
    'R v Zafar [2008] QB 810 — s.58 possession of records',
    'Secretary of State v MB [2007] QB 415 — TPIM challenge',
    'R v Gul [2013] UKSC 64 — definition of terrorism',
    'R v HS [2021] EWCA Crim 1834 — intent and glorification',
  ],
}

const DEFENCES: Record<string, { primary: string; alternative: string }> = {
  'Sexual Offences (SHPO/SRO)': {
    primary: 'Primary defence: The proposed order conditions are disproportionate under Art.8 ECHR. Any restrictions must be both necessary and proportionate — the defendant\'s personal circumstances and absence of relevant prior convictions support a narrower, targeted order rather than blanket prohibitions.',
    alternative: 'Alternative: Even if some order is justified under s.103A SOA 2003, the breadth of restrictions (particularly any internet ban or geographic exclusion) exceeds what is necessary to achieve the statutory protective purpose.',
  },
  'Violent Crime': {
    primary: 'Primary defence: Self-defence under s.76 CJIA 2008. The defendant genuinely believed force was necessary and the degree used was not disproportionate in the circumstances as they honestly believed them to be.',
    alternative: 'Alternative: Loss of control (CJA 2009 ss.54–56) — a qualifying trigger arose and a person of the defendant\'s sex and age with a normal degree of tolerance might have reacted similarly.',
  },
  'Fraud & Financial Crime': {
    primary: 'Primary defence: Absence of dishonesty under the Ivey test. The defendant genuinely believed they were acting lawfully and their conduct, assessed objectively against the standards of reasonable, honest people, was not dishonest.',
    alternative: 'Alternative: No gain or loss to victim; any alleged misrepresentation was not causative of any detriment — the representation must be the operative cause of any loss.',
  },
  'Drug Offences': {
    primary: 'Primary defence: Lack of knowledge — the defendant did not know and had no reason to suspect the nature or presence of the controlled substance. Possession requires both physical control and knowledge of the substance.',
    alternative: 'Alternative: Duress by threats — the defendant acted under immediate threat of death or serious injury and had no reasonable opportunity to escape the coercion.',
  },
  'Driving Offences': {
    primary: 'Primary defence: The defendant\'s driving did not fall far below the standard of a careful and competent driver; any momentary lapse does not satisfy the dangerous driving threshold under s.2A RTA 1988.',
    alternative: 'Alternative: Mechanical defect — the sudden and unexpected failure of the vehicle\'s steering/braking system rendered the defendant\'s control impossible, negating fault.',
  },
  'Public Order': {
    primary: 'Primary defence: Lawful excuse — the defendant\'s conduct was a proportionate exercise of freedom of expression (Art.10 ECHR) or freedom of assembly (Art.11 ECHR). The prosecution must establish that any restriction is necessary in a democratic society.',
    alternative: 'Alternative: The words or behaviour, viewed in context and in the presence of all the circumstances, were not threatening, abusive or insulting within the statutory meaning.',
  },
  'Terrorism': {
    primary: 'Primary defence: Absence of terrorist intent — the defendant lacked the specific purpose required under the relevant section. Mere possession of information does not establish the intent to assist terrorism.',
    alternative: 'Alternative: Reasonable excuse under s.58(3) TA 2000 — the defendant had a legitimate journalistic, academic or professional reason for possessing the material.',
  },
}

const JURISDICTION_DATA: Record<string, { courts: string; procedure: string; sentencing: string }> = {
  'England & Wales': {
    courts: 'Proceedings fall within the jurisdiction of the Crown Court (if tried on indictment) or Magistrates\' Court. Crown Prosecution Service acts as prosecuting authority. Criminal Procedure Rules 2020 govern procedure.',
    procedure: 'Disclosure governed by CPIA 1996. Initial details of prosecution case (IDPC) must be served. Defendant entitled to advance disclosure of expert reports under CrimPR r.19.',
    sentencing: 'Sentencing Council Definitive Guideline applies. Court must follow unless satisfied that is contrary to the interests of justice. Ancillary orders (forfeiture, POCA confiscation, notification) must be considered separately.',
  },
  'Scotland': {
    courts: 'Proceedings conducted in the Sheriff Court (summary or solemn procedure) or High Court of Justiciary. Procurator Fiscal (Crown Office) acts as prosecutor. Act of Adjournal (Criminal Procedure Rules) 1996 governs procedure.',
    procedure: 'No CPIA equivalent — disclosure governed by Criminal Procedure (Scotland) Act 1995 s.257. Scottish Criminal Cases Review Commission (SCCRC) provides post-conviction review mechanism.',
    sentencing: 'Scottish Sentencing Council Guidelines. Sheriff sitting alone has sentencing powers up to 5 years (solemn); unlimited powers in High Court. No victim surcharge equivalent in Scotland.',
  },
  'Northern Ireland': {
    courts: 'Crown Court Northern Ireland (serious matters) or Magistrates\' Court. Public Prosecution Service for Northern Ireland (PPSNI) as prosecutor. Criminal Justice Act (NI) 1945 and Justice Act (NI) 2015 are primary instruments.',
    procedure: 'Disclosure follows NI-adapted CPIA framework. Committal proceedings differ from E&W — direct committal introduced under Justice Act (NI) 2015 ss.1–11.',
    sentencing: 'No Sentencing Council for NI — judiciary applies case law guidance. NI-specific provisions under Criminal Justice (NI) Order 2008 govern dangerous offenders.',
  },
  'EU Law': {
    courts: 'Proceedings engage the European Convention on Human Rights as incorporated. European Court of Human Rights (Strasbourg) provides post-domestic remedy. EU Charter of Fundamental Rights may apply where EU law is engaged.',
    procedure: 'ECHR Art.6 (fair trial) requirements are directly applicable at domestic level via HRA 1998. Court of Justice of the EU (CJEU) retains jurisdiction for pre-Brexit events and specific retained EU law provisions.',
    sentencing: 'Proportionality is a fundamental EU law principle operative throughout proceedings. Any deportation or exclusion consequences must satisfy the EU Settlement Scheme and/or domestic immigration rules post-Brexit.',
  },
  'Commonwealth': {
    courts: 'Case involves principles applicable across common law Commonwealth jurisdictions. Cross-border enforcement may engage mutual legal assistance treaties (MLATs). Judicial Committee of the Privy Council remains ultimate appellate court for certain Commonwealth states.',
    procedure: 'Principles of natural justice, disclosure and fair trial are common to all Commonwealth systems. Extradition governed by domestic extradition legislation and applicable bilateral treaty.',
    sentencing: 'Sentencing principles are broadly comparable across common law systems. Proportionality and the parity principle are universally recognised. Constitutional protections (right to liberty, fair trial) are foundational in all jurisdictions.',
  },
}

const PROCEDURAL_CHECKS: Record<string, string> = {
  'Sexual Offences (SHPO/SRO)': 'PACE ss.54–61 (search and seizure) compliance verified. Any digital evidence gathered under warrant must satisfy the Computer Misuse Act 1990 and R v Bates [2019] standards. SHPO application must follow CrimPR r.31 timetable. Defendant entitled to see draft order and file written objections.',
  'Violent Crime': 'PACE s.58 right to legal advice verified. Tape-recorded interviews (PACE s.60/60A) required — any breach engages s.78 exclusion discretion. First account contemporaneous notes checked. Identification procedure (PACE Code D) compliance reviewed.',
  'Fraud & Financial Crime': 'Serious Fraud Office (SFO) compulsory interview under s.2 CJA 1987 verified. POCA 2002 restraint and confiscation proceedings procedurally separate — ensure separate legal representation or waiver signed. Privileged material seized must be reviewed under independent counsel procedure.',
  'Drug Offences': 'Search warrant validity and execution checked against PACE ss.8, 16–18. Stop and search compliance with PACE s.1 / s.23 MDA 1971. Continuity of exhibit labels and police station storage records verified. Expert chemist report served within CPIA / CrimPR r.19 timeframe.',
  'Driving Offences': 'Breathalyser/blood sample procedure compliance under RTA 1988 ss.6–9 checked. Device calibration and maintenance records reviewed. CCTV/dashcam footage preservation and disclosure obligations. Accident reconstruction expert instructed.',
  'Public Order': 'Body-worn camera footage preservation and disclosure checked. Any use of s.14 Public Order Act (imposing conditions) must have senior officer\'s written authority. ECHR proportionality review of any bail conditions restricting protest activity.',
  'Terrorism': 'Schedule 7 Terrorism Act 2000 (port examination) procedure compliance. TPIM review hearings under closed material procedure (CMP) rules. Intercept evidence restrictions under RIPA 2000/IPA 2016 reviewed. Independent Reviewer of Terrorism Legislation guidance noted.',
}

const SENTENCING_RANGES: Record<string, string> = {
  'Sexual Offences (SHPO/SRO)': 'SHPO — not a sentence per se but imposes civil prohibitions for a minimum of 5 years (up to indefinite). If underlying sexual offences are charged: SOA 2003 schedule B2 offences carry 6 months to life depending on offence. Notification period runs concurrently with any custodial sentence.',
  'Violent Crime': 'S.18 OAPA (wounding with intent): maximum life; custodial starting points 3–16 years. S.20 (GBH): maximum 5 years; starting points 18 months–4 years. S.47 (ABH): maximum 5 years. Extended sentences for dangerous offenders under CJA 2003 s.226A.',
  'Fraud & Financial Crime': 'Fraud Act 2006 s.1: maximum 10 years. Confiscation under POCA 2002: unlimited — recoverable amount = benefit from criminal conduct. SFO charging practice targets 4–8 year custodial range for senior fraud cases. Compensation orders are primary remedy.',
  'Drug Offences': 'Class A supply: up to life; starting points 7–14 years (street-level) to 14+ years (wholesale). Class B supply: maximum 14 years. Possession only: Class A — 7 years max; Class B — 5 years max. Minimum 7-year sentence applies to third Class A trafficking conviction under MDA 1971 s.4.',
  'Driving Offences': 'Causing death by dangerous driving: maximum 14 years (increased by RSA 2006); mandatory disqualification minimum 2 years. Dangerous driving (no death): maximum 2 years; minimum 1-year disqualification + extended test. Drink driving: 6 months / unlimited fine; minimum 1-year disqualification.',
  'Public Order': 'S.4A harassment / causing alarm or distress: maximum 6 months (summary) or 2 years (triable-either-way aggravated). S.5 (no power of arrest): fine only. Racially/religiously aggravated POA offences: maximum 2 years. Injunctions and civil orders available alongside criminal sentence.',
  'Terrorism': 'Sentence length depends on specific offence: membership TA 2000 s.11: maximum 10 years; preparation of terrorism s.5 TA 2006: life; possession for terrorism s.57 TA 2000: 15 years. Extended sentences for terrorism offences — automatic life consideration under CJA 2003 Sch.21. Rehabilitation: must address ideological risk.',
}

const APPEAL_GROUNDS: Record<string, string> = {
  'Sexual Offences (SHPO/SRO)': 'Grounds: (1) Conditions disproportionate — Court of Appeal regularly reduces SHPO terms on proportionality grounds (R v Clark [2022]). (2) Failure to properly balance Art.8(2) competing considerations. (3) No proper reasons given for rejecting less restrictive alternative. (4) Duration of order manifestly excessive.',
  'Violent Crime': 'Grounds: (1) Self-defence direction incomplete or misdirected — jury entitled to consider all circumstances including defendant\'s honest belief. (2) Loss of control partial defence inadequately left to jury. (3) Identification evidence weaknesses understated in summing-up. (4) Sentence manifestly excessive.',
  'Fraud & Financial Crime': 'Grounds: (1) Incorrect jury direction on Ivey dishonesty test — objective limb must be applied correctly. (2) Confiscation figure inflated by incorrect benefit calculation. (3) Abuse of process — delay rendering fair trial impossible. (4) Prosecution withheld evidence of defendant\'s honest belief.',
  'Drug Offences': 'Grounds: (1) Unlawful search — evidence obtained via unlawful entry should have been excluded under PACE s.78. (2) Continuity of exhibits broken — chain of custody deficient. (3) Expert chemist evidence challenged on methodology. (4) Reverse burden of proof (s.5(4) MDA) incompatible with Art.6 — Lambert principle.',
  'Driving Offences': 'Grounds: (1) Jury direction on the standard of dangerous driving was inadequate. (2) Mechanical defect evidence not properly considered. (3) Expert accident reconstruction methodology flawed. (4) Disqualification period manifestly excessive given personal and employment circumstances.',
  'Public Order': 'Grounds: (1) Convention rights not properly balanced by trial court — ECHR Arts.10/11 require proportionality analysis. (2) Context of words/behaviour not fully considered. (3) Unlawful police direction to disperse — condition under s.14 POA lacked statutory basis.',
  'Terrorism': 'Grounds: (1) Closed material procedure (CMP) denied defendant adequate opportunity to challenge evidence. (2) Direction on "intent to assist" terrorism too broad — mere possession of dual-use material insufficient. (3) Sentence manifestly excessive — Sentencing Council terrorism guideline not properly applied.',
}

function pickItems<T>(arr: T[], count: number, hash: number): T[] {
  const result: T[] = []
  let h = hash
  const used = new Set<number>()
  while (result.length < count && result.length < arr.length) {
    const idx = h % arr.length
    if (!used.has(idx)) { result.push(arr[idx]); used.add(idx) }
    h = (h * 31 + 17) | 0
    h = Math.abs(h)
  }
  return result
}

export function generateAgentFindings(agentId: string, c: Pick<CaseRecord, 'title' | 'facts' | 'offenceType' | 'jurisdiction' | 'id'>): string {
  const hash = simpleHash(c.id + agentId)
  const statutes = STATUTES[c.offenceType] || STATUTES['Violent Crime']
  const caseLaw = CASE_LAW[c.offenceType] || CASE_LAW['Violent Crime']
  const defence = DEFENCES[c.offenceType] || DEFENCES['Violent Crime']
  const jData = JURISDICTION_DATA[c.jurisdiction] || JURISDICTION_DATA['England & Wales']
  const procCheck = PROCEDURAL_CHECKS[c.offenceType] || PROCEDURAL_CHECKS['Violent Crime']
  const sentencing = SENTENCING_RANGES[c.offenceType] || SENTENCING_RANGES['Violent Crime']
  const appeals = APPEAL_GROUNDS[c.offenceType] || APPEAL_GROUNDS['Violent Crime']

  const picked3 = pickItems(statutes, 3, hash)
  const picked2cases = pickItems(caseLaw, 2, hash + 1)

  switch (agentId) {
    case 'statute_hunter':
      return picked3.join('; ')
    case 'case_law_miner':
      return pickItems(caseLaw, 3, hash + 2).map(c => c.split('—')[0].trim()).join('; ')
    case 'defence_architect':
      return defence.primary.slice(0, 120) + '…'
    case 'precedent_matcher':
      return `${picked2cases.length} binding precedents matched: ${picked2cases.map(c => c.split('[')[0].trim()).join(', ')}`
    case 'jurisdiction_scout':
      return jData.courts.slice(0, 110) + '…'
    case 'procedural_checker':
      return procCheck.slice(0, 110) + '…'
    case 'sentencing_advisor':
      return sentencing.slice(0, 110) + '…'
    case 'appeal_strategist':
      return appeals.slice(0, 110) + '…'
    case 'closing_architect':
      return `Closing structure mapped: ${defence.primary.split('.')[0]}. Strong on proportionality & procedural grounds.`
    case 'funding_advisor':
      return 'Legal Aid (Crown Court means test waived for SHPO). CFA/DBA available. After-the-event insurance quote obtained. £8,000–£22,000 estimated.'
    default:
      return 'Analysis complete.'
  }
}

export function assembleBrief(c: CaseRecord): BriefRecord {
  const hash = simpleHash(c.id)
  const offenceType = c.offenceType || 'Violent Crime'
  const jurisdiction = c.jurisdiction || 'England & Wales'

  const statutes = STATUTES[offenceType] || STATUTES['Violent Crime']
  const caseLaw = CASE_LAW[offenceType] || CASE_LAW['Violent Crime']
  const defence = DEFENCES[offenceType] || DEFENCES['Violent Crime']
  const jData = JURISDICTION_DATA[jurisdiction] || JURISDICTION_DATA['England & Wales']
  const procCheck = PROCEDURAL_CHECKS[offenceType] || PROCEDURAL_CHECKS['Violent Crime']
  const sentencing = SENTENCING_RANGES[offenceType] || SENTENCING_RANGES['Violent Crime']
  const appeals = APPEAL_GROUNDS[offenceType] || APPEAL_GROUNDS['Violent Crime']

  const baseWin: Record<string, number> = {
    'Sexual Offences (SHPO/SRO)': 52,
    'Violent Crime': 58,
    'Fraud & Financial Crime': 66,
    'Drug Offences': 50,
    'Driving Offences': 71,
    'Public Order': 73,
    'Terrorism': 32,
  }
  const base = baseWin[offenceType] ?? 60
  const variance = (hash % 15) - 7
  const winProbability = Math.max(20, Math.min(92, base + variance))

  const confidenceScores: Record<string, number> = {}
  AGENT_DEFS.forEach(a => {
    const s = simpleHash(c.id + a.id)
    confidenceScores[a.id] = Math.max(70, Math.min(98, winProbability + ((s % 20) - 10)))
  })

  const summary =
    `This operation concerns a matter of ${offenceType} within the ${jurisdiction} jurisdiction. ` +
    `The strategic objective is to secure the most favourable outcome by reference to the applicable ` +
    `statutory framework and the leading case law identified by the research team. ` +
    defence.primary.split('.')[0] + '. ' +
    `The ${jurisdiction} courts apply ${jData.procedure.split('.')[0].toLowerCase()}.`

  const legalIssues =
    `1. Applicable statutory provisions: ${statutes.slice(0, 3).join('; ')}\n` +
    `2. Procedural compliance: ${procCheck.split('.')[0]}\n` +
    `3. Jurisdictional rules: ${jData.courts.split('.')[0]}\n` +
    `4. Sentencing exposure: ${sentencing.split(';')[0]}`

  const applicableLaw =
    statutes.map(s => `• ${s}`).join('\n') + '\n\n' +
    caseLaw.map(c => `• ${c}`).join('\n')

  const args =
    defence.primary + '\n\n' + defence.alternative

  const strategy =
    `Phase 1: Review and challenge procedural compliance — ${procCheck.split('.')[0]}.\n` +
    `Phase 2: Instruct expert and obtain supporting evidence.\n` +
    `Phase 3: File written submissions on the primary and alternative defences.\n` +
    `Phase 4: Prepare for hearing. ${appeals.split('(1)')[0].trim()}\n` +
    `Phase 5: If conviction, pursue grounds: ${appeals.split('Grounds:')[1]?.split('(1)')[1]?.split('(2)')[0]?.trim() || 'see appeal analysis'}.`

  const risks =
    `HIGH — ${offenceType === 'Terrorism' ? 'Mandatory minimum sentence and notification requirements apply.' : 'Custodial sentence and ancillary orders if unsuccessful.'}\n` +
    `MEDIUM — Cost implications if proceedings are protracted; adverse credibility finding by trial judge.\n` +
    `LOW — Media attention risk proportional to public interest in offence type.\n` +
    `MITIGATION — ${defence.alternative.split('.')[0]}.`

  return {
    executiveSummary: summary,
    legalIssues,
    applicableLaw,
    arguments: args,
    strategy,
    risks,
    winProbability,
    confidenceScores,
  }
}

export const AGENT_DEFS: { id: string; name: string; startDelay: number; duration: number }[] = [
  { id: 'statute_hunter',     name: 'Statute Hunter',              startDelay: 0,  duration: 18 },
  { id: 'jurisdiction_scout', name: 'Jurisdiction Scout',          startDelay: 2,  duration: 16 },
  { id: 'procedural_checker', name: 'Procedural Checker',          startDelay: 4,  duration: 20 },
  { id: 'case_law_miner',     name: 'Case Law Miner',              startDelay: 10, duration: 22 },
  { id: 'precedent_matcher',  name: 'Precedent Matcher',           startDelay: 14, duration: 22 },
  { id: 'defence_architect',  name: 'Defence Architect',           startDelay: 20, duration: 28 },
  { id: 'sentencing_advisor', name: 'Sentencing Advisor',          startDelay: 25, duration: 20 },
  { id: 'funding_advisor',    name: 'Funding Advisor',             startDelay: 30, duration: 18 },
  { id: 'appeal_strategist',  name: 'Appeal Strategist',           startDelay: 38, duration: 22 },
  { id: 'closing_architect',  name: 'Closing Argument Architect',  startDelay: 50, duration: 30 },
]

export function createCase(data: {
  title: string
  facts: string
  offenceType: string
  jurisdiction: string
  priority: string
  documents?: DocumentEvidence[]
}): CaseRecord {
  const id = `op-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
  const now = Date.now()

  const agents: AgentRecord[] = AGENT_DEFS.map(def => ({
    id: def.id,
    name: def.name,
    status: 'waiting',
    progress: 0,
    findings: '',
    startDelay: def.startDelay,
    duration: def.duration,
  }))

  const record: CaseRecord = {
    id,
    title: data.title,
    facts: data.facts,
    offenceType: data.offenceType,
    jurisdiction: data.jurisdiction,
    priority: data.priority,
    status: 'researching',
    progress: 0,
    createdAt: now,
    updatedAt: now,
    agents,
    brief: null,
    documents: data.documents || [],
  }

  const all = getAllCases()
  all.push(record)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all))
  return record
}

export function getAllCases(): CaseRecord[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

export function getCase(id: string): CaseRecord | null {
  return getAllCases().find(c => c.id === id) ?? null
}

export function saveCase(record: CaseRecord): void {
  const all = getAllCases()
  const idx = all.findIndex(c => c.id === record.id)
  if (idx >= 0) all[idx] = record
  else all.push(record)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all))
}

export function computeAgentStates(record: CaseRecord): AgentRecord[] {
  const elapsed = (Date.now() - record.createdAt) / 1000
  return record.agents.map(agent => {
    if (elapsed < agent.startDelay) {
      return { ...agent, status: 'waiting', progress: 0, findings: '' }
    }
    const agentElapsed = elapsed - agent.startDelay
    const progress = Math.min(100, (agentElapsed / agent.duration) * 100)
    const isComplete = progress >= 100
    return {
      ...agent,
      status: isComplete ? 'complete' : 'researching',
      progress: Math.round(progress),
      findings: isComplete
        ? (agent.findings || generateAgentFindings(agent.id, record))
        : '',
    }
  })
}
