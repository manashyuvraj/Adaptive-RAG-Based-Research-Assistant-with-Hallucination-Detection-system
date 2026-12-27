import { useEffect, useState } from 'react'
import AuthPage from './components/AuthPage'
import HomePage from './components/HomePage'
import WorkspacePage from './components/WorkspacePage'
import './HomePage.css'

function getPage() {
  const hash = window.location.hash.slice(1)
  return ['login', 'register', 'workspace'].includes(hash) ? hash : 'home'
}

function App() {
  const [page, setPage] = useState(getPage)

  useEffect(() => {
    function handleNavigation() {
      setPage(getPage())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', handleNavigation)
    return () => window.removeEventListener('hashchange', handleNavigation)
  }, [])

  if (page === 'workspace') return <WorkspacePage />

  return page === 'home' ? <HomePage /> : <AuthPage key={page} page={page} />
}

export default App

