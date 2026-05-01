import { useState, useCallback } from 'react'
import Background from './Background'
import Ground from './Ground'
import SwingingPiece from './SwingingPiece'
import DroppedPiece from './DroppedPiece'
import { MODULES } from '../modules/definitions'
import { createBag, drawFromBag, rollVariant } from '../modules/random'

const SWING_Y_BASE = 8

function spawnY(pieceCount) {
  return SWING_Y_BASE + pieceCount * 1.0
}

function makeInitialState() {
  const bag = createBag(MODULES.length)
  return {
    pieces: [],
    bag: bag.slice(1),
    current: { idx: bag[0], variant: rollVariant() },
  }
}

export default function Scene() {
  const [state, setState] = useState(makeInitialState)

  const handleDrop = useCallback((x) => {
    setState(prev => {
      const droppedModule = MODULES[prev.current.idx]
      const droppedVariant = prev.current.variant
      const { idx: nextIdx, rest } = drawFromBag(prev.bag, MODULES.length, prev.current.idx)
      return {
        pieces: [
          ...prev.pieces,
          {
            id: prev.pieces.length,
            position: [x, spawnY(prev.pieces.length), 0],
            module: droppedModule,
            variant: droppedVariant,
          },
        ],
        bag: rest,
        current: { idx: nextIdx, variant: rollVariant() },
      }
    })
  }, [])

  const { pieces, current } = state
  const currentModule = MODULES[current.idx]

  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 10, 5]} intensity={1.2} castShadow />
      <Background />
      <Ground />

      <SwingingPiece
        key={pieces.length}
        y={spawnY(pieces.length)}
        module={currentModule}
        variant={current.variant}
        onDrop={handleDrop}
      />

      {pieces.map(p => (
        <DroppedPiece
          key={p.id}
          position={p.position}
          module={p.module}
          variant={p.variant}
        />
      ))}
    </>
  )
}
