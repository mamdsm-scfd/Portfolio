import { usePrefs } from '../lib/prefs.jsx'
import { BrandIcon, Glyph } from '../lib/icons.jsx'

/* Covers for the n8n projects, drawn from the nodes in the real workflow files:
   what comes in, what processes it, what comes out. Illustrations, so no figures. */
export const FLOWS = {
  'ai-accountant': {
    from: 'telegram',
    inputs: [{ en: 'Voice', ar: 'صوت' }, { en: 'Text', ar: 'نص' }, { en: 'Invoice', ar: 'فاتورة' }],
    core: 'googlegemini',
    out: 'sheet',
    caption: { en: 'Google Sheets', ar: 'Google Sheets' },
  },
  'price-compare': {
    from: 'googlesheets',
    inputs: [{ en: 'Supplier 1', ar: 'مورد 1' }, { en: 'Supplier 2', ar: 'مورد 2' }, { en: 'Supplier 3', ar: 'مورد 3' }, { en: 'Supplier 4', ar: 'مورد 4' }],
    core: 'n8n',
    out: 'prices',
    caption: { en: 'Best offer', ar: 'أفضل عرض' },
  },
  kpi: {
    from: 'googlesheets',
    inputs: [{ en: 'KPI records', ar: 'السجلات' }, { en: 'KPI targets', ar: 'المؤشرات' }],
    core: 'n8n',
    out: 'reports',
    caption: { en: 'Dashboard', ar: 'لوحة تفاعلية' },
  },
}

/** Curves joining n evenly spaced rows to one middle point. */
function Wires({ n }) {
  return (
    <svg className="wf__wires" viewBox="0 0 24 100" preserveAspectRatio="none">
      {Array.from({ length: n }, (_, i) => {
        const y = ((i + 0.5) / n) * 100
        return <path key={i} d={`M0 ${y}C14 ${y} 10 50 24 50`} vectorEffect="non-scaling-stroke" />
      })}
    </svg>
  )
}

function Output({ kind, caption }) {
  const { t } = usePrefs()
  if (kind === 'reports') {
    return [{ en: 'Employee', ar: 'الموظف' }, { en: 'Manager', ar: 'المدير' }].map((l) => (
      <span key={l.en} className="wf__report"><BrandIcon id="telegram" size={14} />{t(l)}</span>
    )).concat(<span key="d" className="wf__report is-key"><Glyph name="chart" size={16} />{t(caption)}</span>)
  }
  return (
    <span className="wf__panel">
      <b>{t(caption)}</b>
      {kind === 'sheet'
        ? [70, 48, 62, 40].map((w, i) => <span key={i} className="wf__row"><i style={{ width: `${w}%` }} /><i /></span>)
        : [34, 52, 68, 86].map((w, i) => <i key={i} className={`wf__bar${i ? '' : ' is-key'}`} style={{ width: `${w}%` }} />)}
    </span>
  )
}

export default function FlowArt({ id }) {
  const { t } = usePrefs()
  const f = FLOWS[id]
  return (
    <div className="wf" aria-hidden="true">
      <div className="wf__in">
        {f.inputs.map((l) => <span key={l.en} className="wf__node"><BrandIcon id={f.from} size={14} />{t(l)}</span>)}
      </div>
      <Wires n={f.inputs.length} />
      <span className="wf__core"><BrandIcon id={f.core} size={28} /></span>
      <Wires n={1} />
      <div className="wf__out"><Output kind={f.out} caption={f.caption} /></div>
    </div>
  )
}
