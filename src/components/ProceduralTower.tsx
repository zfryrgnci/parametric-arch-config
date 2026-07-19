import { useMemo, useRef, useLayoutEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface TowerProps {
  floors: number;
  twist: number;
  baseRadius: number;
  topRadius: number;
  floorHeight: number;
  rotationSpeed: number;
}

const ProceduralTower: React.FC<TowerProps> = ({
  floors,
  twist,
  baseRadius,
  topRadius,
  floorHeight,
  rotationSpeed
}) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Update instance matrices when parameters change
  useLayoutEffect(() => {
    if (!meshRef.current) return;

    for (let i = 0; i < floors; i++) {
      const t = i / (floors - 1 || 1); // 0 to 1
      
      // Calculate scale (tapering from base to top)
      const currentRadius = THREE.MathUtils.lerp(baseRadius, topRadius, t);
      
      // Calculate rotation (twisting)
      const currentTwist = t * twist * Math.PI * 2;
      
      // Calculate position
      const yPos = i * floorHeight;

      dummy.position.set(0, yPos, 0);
      dummy.rotation.set(0, currentTwist, 0);
      dummy.scale.set(currentRadius, floorHeight * 0.8, currentRadius);
      dummy.updateMatrix();

      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    
    meshRef.current.instanceMatrix.needsUpdate = true;
    
    // Recenter geometry to rotate around center of mass
    const totalHeight = floors * floorHeight;
    meshRef.current.position.y = -totalHeight / 2;

  }, [floors, twist, baseRadius, topRadius, floorHeight, dummy]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += rotationSpeed * delta;
    }
  });

  return (
    <group ref={groupRef}>
      <instancedMesh ref={meshRef} args={[undefined, undefined, 200]} count={floors} castShadow receiveShadow>
        {/* We use a simple box, or a hexagon (Cylinder with 6 segments) */}
        <cylinderGeometry args={[1, 1, 1, 6]} />
        <meshStandardMaterial 
          color="#1e1e24" 
          roughness={0.2} 
          metalness={0.8}
          envMapIntensity={2}
        />
      </instancedMesh>
      
      {/* Decorative inner core */}
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[baseRadius * 0.2, topRadius * 0.2, floors * floorHeight, 12]} />
        <meshStandardMaterial color="#ff3366" emissive="#ff3366" emissiveIntensity={2} toneMapped={false} />
      </mesh>
    </group>
  );
};

export default ProceduralTower;
