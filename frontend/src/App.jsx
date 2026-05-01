import { Canvas } from '@react-three/fiber'
import { Physics } from '@react-three/cannon'
import { OrthographicCamera } from '@react-three/drei'
import Scene from './components/Scene'
import './App.css'

export default function App() {
  return (
    <div id="game-root">
      <Canvas orthographic gl={{ alpha: true }}>
        <OrthographicCamera
          makeDefault
          position={[0, 5, 20]}
          zoom={60}
          near={0.1}
          far={100}
        />
        <Physics
          gravity={[0, -16, 0]}
          iterations={12}
          defaultContactMaterial={{
            friction: 0.85,
            restitution: 0.18,
            contactEquationStiffness: 1e7,
            contactEquationRelaxation: 3,
          }}
        >
          <Scene />
        </Physics>
      </Canvas>
    </div>
  )
}
