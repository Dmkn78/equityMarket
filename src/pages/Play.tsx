import { useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { MODE_BY_ID } from '../games/registry'
import { useProgress } from '../store/progress'

export function Play() {
  const { modeId = '' } = useParams()
  const selected = useProgress((s) => s.chapters)
  const [run, setRun] = useState(0)
  const mode = MODE_BY_ID[modeId]
  if (!mode) return <Navigate to="/" replace />

  const relevant = mode.chapters.filter((c) => selected.includes(c))
  const chapters = relevant.length > 0 ? relevant : mode.chapters
  const Game = mode.component

  return (
    <Game
      key={run}
      chapters={chapters}
      restart={() => {
        window.scrollTo({ top: 0 })
        setRun((r) => r + 1)
      }}
    />
  )
}
