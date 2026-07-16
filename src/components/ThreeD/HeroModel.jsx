import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Environment, ContactShadows } from '@react-three/drei';

const HeroModel = () => {
  const meshRef = useRef();

  useFrame((state, delta) => {
    meshRef.current.rotation.y += delta * 0.15;
    meshRef.current.rotation.x += delta * 0.05;
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#D4AF37" />
      
      <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
        <mesh ref={meshRef}>
          <octahedronGeometry args={[2, 0]} />
          <meshPhysicalMaterial
            color="#D4AF37"
            metalness={0.9}
            roughness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.1}
            envMapIntensity={1}
          />
        </mesh>
      </Float>

      {/* Decorative smaller elements */}
      <Float speed={1.5} rotationIntensity={2} floatIntensity={3}>
        <mesh position={[3, 2, -2]}>
          <icosahedronGeometry args={[0.5, 0]} />
          <meshPhysicalMaterial
            color="#1A1C23"
            metalness={0.8}
            roughness={0.2}
            transmission={0.9}
            thickness={1}
          />
        </mesh>
      </Float>

      <Environment preset="city" />
      <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={20} blur={2} far={4} />
    </>
  );
};

export default HeroModel;
