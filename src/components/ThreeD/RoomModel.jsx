import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Environment, ContactShadows, PresentationControls, MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Bed component
const Bed = ({ position = [0, 0, 0] }) => (
  <group position={position}>
    {/* Base frame */}
    <mesh position={[0, 0.2, 0]} castShadow>
      <boxGeometry args={[2.2, 0.4, 3.2]} />
      <meshStandardMaterial color="#3B2314" roughness={0.6} metalness={0.1} />
    </mesh>
    {/* Mattress */}
    <mesh position={[0, 0.52, 0.1]} castShadow>
      <boxGeometry args={[2.0, 0.25, 2.8]} />
      <meshStandardMaterial color="#F5F0E8" roughness={0.9} />
    </mesh>
    {/* Pillow 1 */}
    <mesh position={[-0.5, 0.7, -1.1]} castShadow>
      <boxGeometry args={[0.7, 0.15, 0.5]} />
      <meshStandardMaterial color="#FFFFFF" roughness={1} />
    </mesh>
    {/* Pillow 2 */}
    <mesh position={[0.5, 0.7, -1.1]} castShadow>
      <boxGeometry args={[0.7, 0.15, 0.5]} />
      <meshStandardMaterial color="#FFFFFF" roughness={1} />
    </mesh>
    {/* Blanket */}
    <mesh position={[0, 0.67, 0.6]} castShadow>
      <boxGeometry args={[2.0, 0.1, 1.8]} />
      <meshStandardMaterial color="#D4AF37" roughness={0.8} metalness={0.1} />
    </mesh>
    {/* Headboard */}
    <mesh position={[0, 0.9, -1.55]} castShadow>
      <boxGeometry args={[2.2, 1.2, 0.1]} />
      <meshStandardMaterial color="#4A2E1A" roughness={0.5} metalness={0.2} />
    </mesh>
  </group>
);

// Chandelier
const Chandelier = ({ position = [0, 2.8, 0] }) => {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.1;
  });
  return (
    <group position={position} ref={ref}>
      {/* Chain */}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.6, 8]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Body */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.15, 0.3, 12]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Arms */}
      {[0, 60, 120, 180, 240, 300].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <group key={i} rotation={[0, rad, 0]}>
            <mesh position={[0.35, -0.1, 0]} rotation={[0, 0, Math.PI * 0.08]}>
              <cylinderGeometry args={[0.01, 0.01, 0.8, 6]} />
              <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} />
            </mesh>
            {/* Crystal drop */}
            <mesh position={[0.6, -0.35, 0]}>
              <octahedronGeometry args={[0.06, 0]} />
              <meshPhysicalMaterial
                color="#FFFFFF"
                transmission={0.9}
                thickness={0.3}
                roughness={0}
                metalness={0}
                ior={2.4}
              />
            </mesh>
            {/* Point light from bulb */}
            <pointLight position={[0.55, -0.25, 0]} intensity={0.3} color="#FFF5CC" distance={3} />
          </group>
        );
      })}
    </group>
  );
};

// Window with curtains
const Window = ({ position, rotation }) => (
  <group position={position} rotation={rotation}>
    {/* Frame */}
    <mesh>
      <boxGeometry args={[1.6, 2.0, 0.08]} />
      <meshStandardMaterial color="#4A2E1A" roughness={0.5} />
    </mesh>
    {/* Glass */}
    <mesh position={[0, 0, 0.05]}>
      <boxGeometry args={[1.4, 1.8, 0.02]} />
      <meshPhysicalMaterial
        color="#87CEEB"
        transmission={0.8}
        roughness={0}
        metalness={0.1}
        opacity={0.4}
        transparent
      />
    </mesh>
    {/* Left curtain */}
    <mesh position={[-0.75, 0, 0.1]}>
      <boxGeometry args={[0.3, 2.2, 0.05]} />
      <meshStandardMaterial color="#8B0000" roughness={0.9} />
    </mesh>
    {/* Right curtain */}
    <mesh position={[0.75, 0, 0.1]}>
      <boxGeometry args={[0.3, 2.2, 0.05]} />
      <meshStandardMaterial color="#8B0000" roughness={0.9} />
    </mesh>
    {/* Curtain rod */}
    <mesh position={[0, 1.15, 0.15]}>
      <cylinderGeometry args={[0.02, 0.02, 2.2, 8]} rotation={[0, 0, Math.PI / 2]} />
      <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} />
    </mesh>
  </group>
);

// Nightstand
const Nightstand = ({ position }) => (
  <group position={position}>
    <mesh castShadow>
      <boxGeometry args={[0.5, 0.6, 0.5]} />
      <meshStandardMaterial color="#3B2314" roughness={0.6} />
    </mesh>
    {/* Lamp */}
    <mesh position={[0, 0.45, 0]} castShadow>
      <cylinderGeometry args={[0.02, 0.02, 0.3, 8]} />
      <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} />
    </mesh>
    <mesh position={[0, 0.65, 0]} castShadow>
      <coneGeometry args={[0.15, 0.25, 12, 1, true]} />
      <meshStandardMaterial color="#FFF5CC" side={THREE.DoubleSide} roughness={0.8} />
    </mesh>
    <pointLight position={[0, 0.6, 0]} intensity={0.6} color="#FFE4B5" distance={2} />
  </group>
);

// Armchair
const Armchair = ({ position, rotation = [0, 0, 0] }) => (
  <group position={position} rotation={rotation}>
    {/* Seat */}
    <mesh position={[0, 0.3, 0]} castShadow>
      <boxGeometry args={[0.8, 0.15, 0.8]} />
      <meshStandardMaterial color="#6B3A2A" roughness={0.8} />
    </mesh>
    {/* Back */}
    <mesh position={[0, 0.65, -0.35]} castShadow>
      <boxGeometry args={[0.8, 0.7, 0.12]} />
      <meshStandardMaterial color="#6B3A2A" roughness={0.8} />
    </mesh>
    {/* Arms */}
    <mesh position={[-0.38, 0.45, 0]} castShadow>
      <boxGeometry args={[0.08, 0.3, 0.8]} />
      <meshStandardMaterial color="#3B2314" roughness={0.6} />
    </mesh>
    <mesh position={[0.38, 0.45, 0]} castShadow>
      <boxGeometry args={[0.08, 0.3, 0.8]} />
      <meshStandardMaterial color="#3B2314" roughness={0.6} />
    </mesh>
    {/* Legs */}
    {[[-0.3, 0, -0.3], [0.3, 0, -0.3], [-0.3, 0, 0.3], [0.3, 0, 0.3]].map((pos, i) => (
      <mesh key={i} position={[pos[0], 0.1, pos[2]]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.2, 8]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.8} roughness={0.2} />
      </mesh>
    ))}
  </group>
);

// Room walls, floor, ceiling
const Room = () => (
  <group>
    {/* Floor */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
      <planeGeometry args={[8, 8]} />
      <MeshReflectorMaterial
        color="#2A1F1A"
        roughness={0.3}
        metalness={0.1}
        mirror={0.3}
        blur={[300, 100]}
        mixBlur={0.8}
        mixStrength={1.5}
      />
    </mesh>
    {/* Back wall */}
    <mesh position={[0, 1.75, -4]} receiveShadow>
      <planeGeometry args={[8, 3.5]} />
      <meshStandardMaterial color="#2C1F1A" roughness={0.9} />
    </mesh>
    {/* Left wall */}
    <mesh position={[-4, 1.75, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
      <planeGeometry args={[8, 3.5]} />
      <meshStandardMaterial color="#261C18" roughness={0.9} />
    </mesh>
    {/* Right wall */}
    <mesh position={[4, 1.75, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
      <planeGeometry args={[8, 3.5]} />
      <meshStandardMaterial color="#261C18" roughness={0.9} />
    </mesh>
    {/* Ceiling */}
    <mesh position={[0, 3.5, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[8, 8]} />
      <meshStandardMaterial color="#1A1410" roughness={0.9} />
    </mesh>

    {/* Wainscoting / dado rail on back wall */}
    <mesh position={[0, 0.6, -3.95]}>
      <boxGeometry args={[8, 0.08, 0.04]} />
      <meshStandardMaterial color="#D4AF37" metalness={0.7} roughness={0.3} />
    </mesh>
  </group>
);

const RoomModel = ({ suiteType = 0 }) => {
  const colors = [
    { accent: '#D4AF37', wall: '#2C1F1A' },
    { accent: '#4A90D9', wall: '#1A2030' },
    { accent: '#C0C0C0', wall: '#1A1A2A' },
  ];
  const c = colors[suiteType % colors.length];

  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 8, 5]} intensity={1} castShadow shadow-mapSize={[2048, 2048]} />
      <pointLight position={[0, 3, 0]} intensity={0.5} color="#FFF5CC" />

      <PresentationControls
        global
        rotation={[0.1, -0.3, 0]}
        polar={[-0.3, 0.3]}
        azimuth={[-0.8, 0.8]}
        config={{ mass: 2, tension: 400 }}
        snap={{ mass: 4, tension: 400 }}
      >
        <group>
          <Room />
          <Bed position={[0, 0, -1.5]} />
          <Chandelier position={[0, 3.4, -1]} />
          <Window position={[-3.95, 1.6, -1]} rotation={[0, Math.PI / 2, 0]} />
          <Window position={[3.95, 1.6, -1]} rotation={[0, -Math.PI / 2, 0]} />
          <Nightstand position={[-1.4, 0.3, -2.9]} />
          <Nightstand position={[1.4, 0.3, -2.9]} />
          <Armchair position={[-2.5, 0, 1.5]} rotation={[0, Math.PI * 0.3, 0]} />
          <Armchair position={[2.5, 0, 1.5]} rotation={[0, -Math.PI * 0.3, 0]} />
        </group>
      </PresentationControls>

      <ContactShadows position={[0, -0.01, 0]} opacity={0.5} scale={10} blur={2} far={4} />
      <Environment preset="apartment" />
    </>
  );
};

export default RoomModel;
