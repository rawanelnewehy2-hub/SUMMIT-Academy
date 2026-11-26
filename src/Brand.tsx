import { Link } from './router'
import { useT } from './lib'
import logo from './assets/summit-logo.png'

// Official SUMMIT logo, unaltered, beside the academy name. Reuse everywhere (header, footer).
export function Brand({ foot = false }: { foot?: boolean }) {
  const t = useT()
  return (
    <Link to="/" className={foot ? 'fbrand' : 'brand'} aria-label={t('brand')}>
      <span className="bchip"><img src={logo} width={720} height={602} alt={foot ? 'SUMMIT logo' : ''} /></span>
      <span className="bname">{t('brand')}</span>
    </Link>
  )
}
