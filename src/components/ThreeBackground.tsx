import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Augment global JSX namespace
declare global {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      ambientLight: any;
    }
  }
}

// Augment React's JSX namespace (required for React 18+)
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      ambientLight: any;
    }
  }
}

function Particles(props: any) {
  const ref = useRef<THREE.Points>(null);
  // Generate random points
  const sphere = useMemo(() => {
    const temp = new Float32Array(500 * 3);
    for(let i=0; i<500; i++) {
        const x = (Math.random() - 0.5) * 10;
        const y = (Math.random() - 0.5) * 10;
        const z = (Math.random() - 0.5) * 2; // shallow depth
        temp[i*3] = x;
        temp[i*3+1] = y;
        temp[i*3+2] = z;
    }
    return temp;
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
        ref.current.rotation.x -= delta / 10;
        ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#0ea5e9"
          size={0.05}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

const ThreeBackground = ({ active }: { active: boolean }) => {
  if (!active) return null;
  
  return (
    <div className="absolute inset-0 -z-10 opacity-30 pointer-events-none overflow-hidden">
        <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
            <ambientLight intensity={0.5} />
            <Particles />
        </Canvas>
    </div>
  );
};

export default React.memo(ThreeBackground);