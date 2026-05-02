"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = `
  attribute float aScale;
  attribute float aRandomness;
  uniform float uTime;
  uniform float uMouse;
  varying float vAlpha;
  varying float vRandomness;

  void main() {
    vec3 pos = position;
    
    // Floating animation
    pos.y += sin(uTime * 0.5 + pos.x * 2.0 + aRandomness * 6.28) * 0.3;
    pos.x += cos(uTime * 0.3 + pos.z * 1.5 + aRandomness * 3.14) * 0.2;
    pos.z += sin(uTime * 0.4 + pos.y * 1.0 + aRandomness * 4.71) * 0.15;
    
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aScale * (200.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
    
    vAlpha = aScale * 0.5;
    vRandomness = aRandomness;
  }
`;

const fragmentShader = `
  uniform float uTime;
  varying float vAlpha;
  varying float vRandomness;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    
    float alpha = smoothstep(0.5, 0.0, dist) * vAlpha;
    
    // Color palette: violet to cyan
    vec3 color1 = vec3(0.565, 0.494, 0.976); // violet
    vec3 color2 = vec3(0.341, 0.831, 0.914); // cyan
    vec3 color3 = vec3(0.976, 0.451, 0.718); // pink
    
    float t = sin(uTime * 0.3 + vRandomness * 6.28) * 0.5 + 0.5;
    vec3 color = mix(mix(color1, color2, t), color3, sin(vRandomness * 3.14) * 0.3 + 0.15);
    
    // Glow pulse
    alpha *= 0.6 + 0.4 * sin(uTime + vRandomness * 10.0);
    
    gl_FragColor = vec4(color, alpha);
  }
`;

export default function ParticleField({ count = 2000 }: { count?: number }) {
  const meshRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const { positions, scales, randomness } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const randomness = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Spread particles in a large sphere
      const radius = 8 + Math.random() * 12;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);

      scales[i] = Math.random() * 0.8 + 0.2;
      randomness[i] = Math.random();
    }

    return { positions, scales, randomness };
  }, [count]);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-aScale"
          args={[scales, 1]}
        />
        <bufferAttribute
          attach="attributes-aRandomness"
          args={[randomness, 1]}
        />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={{
          uTime: { value: 0 },
          uMouse: { value: 0 },
        }}
      />
    </points>
  );
}
