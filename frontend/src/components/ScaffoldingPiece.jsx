import { useMemo } from 'react'
import { useBox } from '@react-three/cannon'

const COLORS = ['#f97316', '#facc15', '#a78bfa', '#38bdf8', '#fb7185']

function pickColor(position) {
  const idx = Math.abs(Math.round(position[0] * 7 + position[1] * 13)) % COLORS.length
  return COLORS[idx]
}

export default function ScaffoldingPiece({ position, size = [3, 0.4, 0.4] }) {
  const color = useMemo(() => pickColor(position), [position])

  const [ref] = useBox(() => ({
    mass: 1,
    position,
    args: size,
    linearDamping: 0.1,
    angularDamping: 0.9,
    linearFactor: [1, 1, 0],
    angularFactor: [0, 0, 1],
  }))

  return (
    <mesh ref={ref} castShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}
