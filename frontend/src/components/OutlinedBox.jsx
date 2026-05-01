import { useMemo } from 'react'
import { BoxGeometry, EdgesGeometry, Color } from 'three'

export default function OutlinedBox({
  args,
  color,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  hueShift = 0,
}) {
  const edges = useMemo(
    () => new EdgesGeometry(new BoxGeometry(args[0], args[1], args[2])),
    [args[0], args[1], args[2]] // eslint-disable-line react-hooks/exhaustive-deps
  )

  const finalColor = useMemo(() => {
    if (!hueShift) return color
    const c = new Color(color)
    c.offsetHSL(hueShift, 0, 0)
    return c
  }, [color, hueShift])

  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={args} />
        <meshStandardMaterial color={finalColor} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#1a1a2e" />
      </lineSegments>
    </group>
  )
}
