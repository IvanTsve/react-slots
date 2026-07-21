import { Application } from '@pixi/react'
import { useRef } from 'react'

function App() {
  const gameContainer = useRef<HTMLDivElement>(null)

  return (
    <main ref={gameContainer} className="game-container">
      <Application
        resizeTo={gameContainer}
        backgroundColor="#111827"
        antialias
        autoDensity
        resolution={window.devicePixelRatio}
      />
    </main>
  )
}

export default App
