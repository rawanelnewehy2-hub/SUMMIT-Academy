import { createRoot } from 'react-dom/client'
import { HashRouter } from './router'
import App from './App'
import { LangProvider } from './lib'
import './styles.css'
createRoot(document.getElementById('root')!).render(<LangProvider><HashRouter><App /></HashRouter></LangProvider>)
