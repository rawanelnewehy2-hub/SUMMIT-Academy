import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { T, X } from './data'

const A: Record<string, string[]> = { ...T, ...X }
type Ctx = { i: 0 | 1; set: (l: 'en' | 'ar') => void }
const C = createContext<Ctx>(null!)
export const useL = () => useContext(C)
export const useT = () => { const { i } = useL(); return (k: string) => (A[k] ?? [k, k])[i] }

export function LangProvider({ children }: { children: ReactNode }) {
  const [l, setL] = useState<'en' | 'ar'>(() => { try { return (localStorage.getItem('lang') as 'en' | 'ar') || 'en' } catch { return 'en' } })
  useEffect(() => {
    document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr'
    try { localStorage.setItem('lang', l) } catch {}
  }, [l])
  return <C.Provider value={{ i: l === 'en' ? 0 : 1, set: setL }}>{children}</C.Provider>
}

// BACKEND HOOK: set VITE_FORM_ENDPOINT (e.g. a Google Apps Script web app writing to Sheets).
// Without it the form runs in honest DEMO mode and nothing is sent.
export async function submitForm(kind: string, data: Record<string, unknown>) {
  const url = import.meta.env.VITE_FORM_ENDPOINT as string | undefined
  if (!url) return { demo: true }
  const clean = Object.fromEntries(Object.entries(data).filter(([, v]) => typeof v === 'string'))
  const r = await fetch(url, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ kind, ...clean }) })
  if (r.type !== 'opaque' && !r.ok) throw new Error('submit failed')
  return { demo: false }
}

export type Field = { n: string; l: string[]; t?: string; o?: string[]; req?: boolean; full?: boolean }

export function Form({ kind, fields }: { kind: string; fields: Field[] }) {
  const { i } = useL(); const t = useT()
  const [err, setErr] = useState<Record<string, string>>({})
  const [res, setRes] = useState<string>('')
  const hasFile = fields.some(f => f.t === 'file')
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const fm = e.currentTarget; const d = new FormData(fm); const E: Record<string, string> = {}
    fields.forEach(f => {
      if (f.t === 'file') return
      const v = String(d.get(f.n) || '').trim()
      if (f.req && !v) E[f.n] = t('req')
      else if (f.t === 'email' && v && !/^\S+@\S+\.\S+$/.test(v)) E[f.n] = t('badm')
      else if (f.t === 'tel' && v && v.replace(/\D/g, '').length < 8) E[f.n] = t('badp')
    })
    setErr(E); if (Object.keys(E).length) return
    try { const r = await submitForm(kind, Object.fromEntries(d)); setRes(r.demo ? t('okm') : t('ok2')); fm.reset() }
    catch { setRes('Error — please try again / حدث خطأ، حاول مجددًا') }
  }
  return (
    <form onSubmit={onSubmit} noValidate>
      {fields.map(f => (
        <label key={f.n} className={f.full ? 'full' : ''}>
          {f.l[i]} {f.req && <em>*</em>}
          {f.o ? <select name={f.n} className={err[f.n] ? 'bad' : ''}><option value=""></option>{f.o.map(o => <option key={o}>{o}</option>)}</select>
            : f.t === 'area' ? <textarea name={f.n} rows={3} />
            : <input name={f.n} type={f.t || 'text'} multiple={f.t === 'file'} className={err[f.n] ? 'bad' : ''} />}
          <span className="err">{err[f.n]}</span>
        </label>
      ))}
      {hasFile && <p className="full err">{t('upl')}</p>}
      <div className="full"><button className="btn" type="submit">{t('send')}</button></div>
      {res && <div className="full" id="ok" style={{ display: 'block' }} role="status">{res}</div>}
    </form>
  )
}
