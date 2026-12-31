import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import { useReducedMotion } from 'motion/react';

function Sculpture({ reduceMotion }) {
  const group = useRef(null);
  const sculpture = useRef(null);

  useFrame((state, delta) => {
    if (reduceMotion) return;

    if (sculpture.current) {
      sculpture.current.rotation.y += delta * 0.2;
      sculpture.current.rotation.z += delta * 0.08;
    }

    if (group.current) {
      group.current.rotation.x +=
        (state.pointer.y * 0.35 -
          group.current.rotation.x) * 0.035;

      group.current.rotation.y +=
        (state.pointer.x * 0.35 -
          group.current.rotation.y) * 0.035;
    }
  });

  return (
    <group ref={group}>
      <Float
        speed={reduceMotion ? 0 : 1.5}
        rotationIntensity={reduceMotion ? 0 : 0.3}
        floatIntensity={reduceMotion ? 0 : 0.6}
      >
        <mesh ref={sculpture}>
          <torusKnotGeometry
            args={[1.45, 0.43, 160, 24, 2, 3]}
          />

          <meshPhysicalMaterial
            color="#D5FA38"
            metalness={0.65}
            roughness={0.24}
            clearcoat={1}
            clearcoatRoughness={0.15}
          />
        </mesh>

        <mesh rotation={[Math.PI / 2.5, 0, 0.4]}>
          <torusGeometry args={[2.65, 0.012, 8, 100]} />

          <meshBasicMaterial
            color="#D5FA38"
            transparent
            opacity={0.35}
          />
        </mesh>

        <mesh rotation={[0.5, Math.PI / 2, 0]}>
          <torusGeometry args={[2.9, 0.009, 8, 100]} />

          <meshBasicMaterial
            color="#858B80"
            transparent
            opacity={0.4}
          />
        </mesh>
      </Float>

      {!reduceMotion && (
        <Sparkles
          count={55}
          scale={7}
          size={2}
          speed={0.25}
          opacity={0.5}
          color="#D5FA38"
        />
      )}
    </group>
  );
}

function HeroScene() {
  const reduceMotion = useReducedMotion();

  return (
    <Canvas
      camera={{
        position: [0, 0, 8],
        fov: 45,
      }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
      }}
      frameloop={reduceMotion ? 'demand' : 'always'}
    >
      <ambientLight intensity={1.2} />

      <directionalLight
        position={[4, 5, 5]}
        intensity={3}
        color="#F4F5EF"
      />

      <pointLight
        position={[-4, 1, 3]}
        intensity={25}
        color="#D5FA38"
      />

      <pointLight
        position={[2, -4, -2]}
        intensity={15}
        color="#A4B86B"
      />

      <Sculpture reduceMotion={reduceMotion} />
    </Canvas>
  );
}

export default HeroScene;