import { useEffect } from 'react'
import { HashRouter, MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { CelebrationToast } from './components/CelebrationToast'
import { setSoundEnabled } from './lib/sound'
import { Home } from './pages/Home'
import { Play } from './pages/Play'
import { useProgress } from './store/progress'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])
  return null
}

// Hash routing works on any static host, from a sub-folder or straight from disk.
// Inside an embedding frame the host owns the URL, so navigation stays in memory.
const Router = window.self === window.top ? HashRouter : MemoryRouter

export default function App() {
  const sound = useProgress((s) => s.sound)
  useEffect(() => {
    setSoundEnabled(sound)
  }, [sound])

  return (
    <Router>
      <ScrollToTop />
      <CelebrationToast />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/play/:modeId" element={<Play />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </Router>
  )
}
