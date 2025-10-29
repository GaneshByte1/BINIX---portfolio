'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { PlaceholderScene } from '@/scenes/PlaceholderScene';

function ExperienceCanvas() {
  return (
    <div className="hero-canvas">
      <Suspense
        fallback={
          <div className="canvas-fallback">Loading interactive scene…</div>
        }
      >
        <Canvas
          camera={{ position: [3.5, 2.2, 3.5], fov: 50 }}
          gl={{ antialias: true }}
          dpr={[1, 1.75]}
        >
          <PlaceholderScene />
        </Canvas>
      </Suspense>
    </div>
  );
}

export { ExperienceCanvas };
export default ExperienceCanvas;
