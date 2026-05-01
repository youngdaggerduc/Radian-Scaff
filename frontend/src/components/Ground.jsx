import { usePlane } from '@react-three/cannon'

export default function Ground() {
  const [ref] = usePlane(() => ({
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, 0, 0],
    type: 'Static',
    linearDamping: 0,
    angularDamping: 0,
  }))

  return (
    <mesh ref={ref} receiveShadow>
      <planeGeometry args={[40, 1]} />
      <meshStandardMaterial color="#4ade80" />
    </mesh>
  )
}
