import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { useCompoundBody } from '@react-three/cannon'
import ModuleRenderer from './ModuleRenderer'
import { toCannonShapes } from '../modules/toCannonShapes'

const AMPLITUDE = 4.5
const SPEED = 1.8

export default function SwingingPiece({ y, module, variant, onDrop }) {
  const timeRef = useRef(0)
  const xRef = useRef(0)
  const { hueShift, rotationZ } = variant

  const [ref, api] = useCompoundBody(() => ({
    type: 'Kinematic',
    position: [0, y, 0],
    rotation: [0, 0, rotationZ],
    shapes: toCannonShapes(module.shapes),
    linearFactor: [1, 1, 0],
    angularFactor: [0, 0, 1],
  }))

  useFrame((_, delta) => {
    timeRef.current += delta
    const x = Math.sin(timeRef.current * SPEED) * AMPLITUDE
    xRef.current = x
    api.position.set(x, y, 0)
  })

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === 'Space') {
        e.preventDefault()
        onDrop(xRef.current)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onDrop])

  return (
    <group ref={ref}>
      <ModuleRenderer module={module} hueShift={hueShift} />
    </group>
  )
}
