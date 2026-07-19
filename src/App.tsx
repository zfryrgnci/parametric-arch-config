import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, PerspectiveCamera } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing';
import { useControls, Leva } from 'leva';
import ProceduralTower from './components/ProceduralTower';
import './App.css';

const Scene = () => {
  const { 
    floors, 
    twist, 
    baseRadius, 
    topRadius, 
    floorHeight, 
    rotationSpeed,
    bloomIntensity
  } = useControls('Architecture Settings', {
    floors: { value: 60, min: 10, max: 200, step: 1 },
    twist: { value: 1.5, min: -5, max: 5, step: 0.1 },
    baseRadius: { value: 5, min: 1, max: 20, step: 0.5 },
    topRadius: { value: 2, min: 0.1, max: 20, step: 0.5 },
    floorHeight: { value: 0.5, min: 0.1, max: 2, step: 0.1 },
    rotationSpeed: { value: 0.2, min: 0, max: 2, step: 0.05 },
    bloomIntensity: { value: 1.5, min: 0, max: 5, step: 0.1 }
  });

  return (
    <>
      {/* Lighting & Environment */}
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 20, 10]} intensity={1.5} castShadow />
      <Environment preset="city" background blur={0.8} />

      {/* Procedural Mesh */}
      <ProceduralTower 
        floors={floors}
        twist={twist}
        baseRadius={baseRadius}
        topRadius={topRadius}
        floorHeight={floorHeight}
        rotationSpeed={rotationSpeed}
      />

      {/* Ground Shadows */}
      <ContactShadows resolution={1024} scale={50} blur={2} opacity={0.5} far={10} color="#000000" />

      {/* Post Processing for Cinematic Feel */}
      <EffectComposer>
        <Bloom luminanceThreshold={0.2} mipmapBlur intensity={bloomIntensity} />
        <Noise opacity={0.02} />
        <Vignette eskil={false} offset={0.1} darkness={1.1} />
      </EffectComposer>
    </>
  );
};

function App() {
  return (
    <>
      <div className="ui-container">
        <div className="header">
          <h1>Parametric Architect</h1>
          <p>Real-time procedural mesh generation via WebGL.</p>
        </div>
      </div>
      
      {/* Leva UI Panel Overlay */}
      <Leva theme={{
        colors: {
          elevation1: 'rgba(20, 20, 20, 0.8)',
          elevation2: 'rgba(40, 40, 40, 0.8)',
          accent1: '#ff3366',
          accent2: '#ff3366',
          accent3: '#ff3366',
        },
        borderWidths: { folder: '1px', root: '1px' }
      }} />

      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[20, 10, 20]} fov={45} />
        <OrbitControls 
          enablePan={false} 
          minPolarAngle={Math.PI / 4} 
          maxPolarAngle={Math.PI / 2 + 0.1} 
          minDistance={10} 
          maxDistance={50} 
        />
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </>
  );
}

export default App;
