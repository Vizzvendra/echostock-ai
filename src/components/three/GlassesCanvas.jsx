import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr, ContactShadows, PresentationControls } from '@react-three/drei'
import GlassesModel from './GlassesModel.jsx'

/**
 * Three distinct 3D presentations share this stage. They are deliberately
 * not interchangeable — each has its own camera, lighting and interaction,
 * so the page never shows the same trick twice:
 *
 *   hero   — wide neutral studio, the product floating on a plinth with a
 *            contact shadow. Drifts on its own, reacts softly to the pointer.
 *   spin   — a close, telephoto crop lit like an editorial product shot:
 *            warm key from the left, sage rim from behind. The pointer scrubs
 *            a turntable along one axis. No shadow, no plinth, no free orbit.
 *   orbit  — the technical viewer: full product, neutral studio, grab and
 *            throw it in any direction, spring back, reset button.
 */

const CAMERAS = {
  hero: { position: [0, 0.05, 4.4], fov: 34 },
  spin: { position: [0.12, 0.02, 4.15], fov: 29 },
  orbit: { position: [0, 0.05, 4.4], fov: 34 },
}

/** Neutral three-point studio with a grounded contact shadow. */
function StudioLighting() {
  return (
    <>
      <ambientLight intensity={0.9} color="#FAF9F6" />
      <directionalLight position={[4.5, 5.5, 4]} intensity={1.65} color="#FFFFFF" />
      <directionalLight position={[-5, 2.5, -2.5]} intensity={0.55} color="#A8B5A0" />
      <directionalLight position={[0, -3, 3]} intensity={0.3} color="#EAE5DA" />
      <ContactShadows
        position={[0, -1.02, 0]}
        opacity={0.3}
        scale={9}
        blur={2.8}
        far={2.4}
        resolution={512}
        color="#292D2A"
      />
    </>
  )
}

/**
 * Editorial lighting: a low warm key, a sage rim from behind, and no ground
 * shadow at all, so the product reads as a flat cropped photograph rather
 * than an object sitting on a surface.
 */
function EditorialLighting() {
  return (
    <>
      <ambientLight intensity={0.62} color="#F5F3EE" />
      <directionalLight position={[-4.2, 1.6, 3.2]} intensity={1.9} color="#FFFDF8" />
      <directionalLight position={[3.4, 2.4, -3.6]} intensity={1.25} color="#A8B5A0" />
      <directionalLight position={[0.5, -2.6, 1.4]} intensity={0.42} color="#D8D2C7" />
    </>
  )
}

export default function GlassesCanvas({
  mode = 'hero',
  pointer,
  scroll,
  reduced = false,
  className,
  resetKey = 0,
}) {
  const host = useRef(null)
  const [live, setLive] = useState(true)

  // Rendering is paused whenever the canvas is off screen, so three canvases
  // on one page never cost more than the one the visitor is looking at.
  useEffect(() => {
    const el = host.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting), {
      rootMargin: '120px',
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const isOrbit = mode === 'orbit'
  const isSpin = mode === 'spin'

  return (
    <div ref={host} className={className}>
      <Canvas
        frameloop={live ? 'always' : 'never'}
        dpr={[1, 1.75]}
        camera={CAMERAS[mode] ?? CAMERAS.hero}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ touchAction: isOrbit ? 'none' : 'auto' }}
      >
        <Suspense fallback={null}>
          {isSpin ? <EditorialLighting /> : <StudioLighting />}

          {isOrbit ? (
            <PresentationControls
              key={resetKey}
              global
              cursor
              snap
              speed={1.1}
              zoom={1}
              rotation={[0, 0.25, 0]}
              polar={[-Math.PI / 7, Math.PI / 7]}
              azimuth={[-Math.PI / 2.1, Math.PI / 2.1]}
              config={{ mass: 1.1, tension: 190, friction: 26 }}
            >
              <GlassesModel reduced={reduced} idle="none" />
            </PresentationControls>
          ) : isSpin ? (
            <group rotation={[0, 0, -0.06]} scale={1.04}>
              <GlassesModel
                pointer={pointer}
                reduced={reduced}
                idle="drift"
                basePitch={-0.1}
                amplitude={{ yaw: 1.15, pitch: 0.05 }}
              />
            </group>
          ) : (
            <GlassesModel pointer={pointer} scroll={scroll} reduced={reduced} idle="bob" />
          )}

          <AdaptiveDpr pixelated={false} />
        </Suspense>
      </Canvas>
    </div>
  )
}
