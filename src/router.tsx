import { createContext, useContext, useEffect, useState, Children, ReactNode } from 'react'
// Tiny hash router (no dependency): works on GitHub Pages and when opening the file directly.
const getPath = () => location.hash.replace(/^#/, '') || '/'
const Ctx = createContext('/')
export function HashRouter({ children }: { children: ReactNode }) {
  const [p, setP] = useState(getPath())
  useEffect(() => { const f = () => setP(getPath()); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  return <Ctx.Provider value={p}>{children}</Ctx.Provider>
}
export const useLocation = () => ({ pathname: useContext(Ctx) })
export const Route = (_: { path: string; element: ReactNode }) => null
export function Routes({ children }: { children: ReactNode }) {
  const p = useContext(Ctx); const arr = Children.toArray(children) as any[]
  const m = arr.find(c => c.props.path === p) || arr.find(c => c.props.path === '*')
  return m ? m.props.element : null
}
export const Link = ({ to, children, ...r }: any) => <a href={'#' + to} {...r}>{children}</a>
export const NavLink = ({ to, end, className, children, ...r }: any) => {
  const p = useLocation().pathname; const on = end ? p === to : p.startsWith(to)
  return <a href={'#' + to} className={typeof className === 'function' ? className({ isActive: on }) : className} {...r}>{children}</a>
}
