"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import ParticleField from "./ParticleField";
import {
  FloatingIcosahedron,
  FloatingTorus,
  FloatingOctahedron,
} from "./FloatingGeometry";

export default function Scene3D() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={0.5} color="#818cf8" />
          <pointLight
            position={[-10, -10, -10]}
            intensity={0.3}
            color="#f472b6"
          />

          <ParticleField count={1500} />

          <FloatingIcosahedron
            position={[-6, 3, -5]}
            color="#818cf8"
            speed={0.8}
            scale={1.5}
          />
          <FloatingTorus
            position={[7, -2, -4]}
            color="#f472b6"
            speed={0.6}
            scale={1.2}
          />
          <FloatingOctahedron
            position={[-4, -4, -6]}
            color="#34d399"
            speed={0.9}
            scale={1}
          />
          <FloatingIcosahedron
            position={[5, 4, -7]}
            color="#38bdf8"
            speed={0.5}
            scale={0.8}
          />
          <FloatingTorus
            position={[0, -5, -8]}
            color="#fbbf24"
            speed={0.7}
            scale={0.9}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
