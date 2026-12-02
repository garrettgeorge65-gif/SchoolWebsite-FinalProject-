import { createRoot } from 'react-dom/client'
import './styles/main.css'
import Layout from './components/Layout.jsx'

export default function mount(Page) {
  const el = document.getElementById('root')
  createRoot(el).render(<Layout page={el.dataset.page}><Page /></Layout>)
}
