import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

const FOREST = '#354B40'
const FOREST_DARK = '#24332B'
const SAGE = '#A8B5A0'
const CHARCOAL = '#292D2A'
const STONE = '#D8D2C7'

/**
 * Dash Echo Smart Glasses, built procedurally from three.js primitives.
 *
 * Built in code rather than loaded as a GLB so the site has no external model
 * to download and nothing to break at runtime. It is a faithful schematic of
 * the described hardware — frame, lenses, temple electronics housings, camera
 * module, microphone ports and open-ear speaker grilles — not a scan of the
 * real device. The site says so wherever the model is presented.
 */
export default function GlassesModel({
  pointer,
  scroll,
  reduced = false,
  /** How far pointer input swings the model, in radians. */
  amplitude = { yaw: 0.42, pitch: 0.26 },
  /** Resting tilt, used by the close-crop presentation. */
  basePitch = 0,
  /** Ambient motion when nothing is driving the model.
   *  'bob'   — floats and rolls gently (the hero)
   *  'drift' — slow yaw sweep that stops the moment a pointer takes over
   *  'none'  — perfectly still */
  idle = 'bob',
}) {
  const root = useRef()
  const spin = useRef()

  const materials = useMemo(() => {
    const frame = new THREE.MeshStandardMaterial({
      color: FOREST,
      roughness: 0.34,
      metalness: 0.42,
    })
    const frameDark = new THREE.MeshStandardMaterial({
      color: FOREST_DARK,
      roughness: 0.28,
      metalness: 0.5,
    })
    const lens = new THREE.MeshPhysicalMaterial({
      color: '#7E9076',
      roughness: 0.07,
      metalness: 0,
      transparent: true,
      opacity: 0.52,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      side: THREE.DoubleSide,
    })
    const dark = new THREE.MeshStandardMaterial({
      color: CHARCOAL,
      roughness: 0.22,
      metalness: 0.55,
    })
    const accent = new THREE.MeshStandardMaterial({
      color: SAGE,
      roughness: 0.4,
      metalness: 0.2,
      emissive: new THREE.Color(SAGE),
      emissiveIntensity: 0.18,
    })
    const trim = new THREE.MeshStandardMaterial({
      color: STONE,
      roughness: 0.45,
      metalness: 0.3,
    })
    return { frame, frameDark, lens, dark, accent, trim }
  }, [])

  useFrame((state, delta) => {
    if (!root.current || !spin.current) return

    const t = state.clock.elapsedTime
    const px = pointer?.current?.x ?? 0
    const py = pointer?.current?.y ?? 0
    // `active` lets the drift mode hand control over the moment a pointer
    // enters, and take it back when the pointer leaves.
    const active = pointer?.current?.active ?? true
    const progress = scroll?.current ?? 0

    const drift = idle === 'drift' && !active && !reduced ? Math.sin(t * 0.32) * 0.16 : 0
    const driven = idle === 'drift' && !active ? 0 : px * amplitude.yaw

    // Pointer parallax, eased so it never feels twitchy.
    const targetY = driven + drift + progress * 1.15
    const targetX = basePitch - py * amplitude.pitch + progress * 0.22
    const damp = reduced ? 1 : 1 - Math.pow(0.0015, delta)

    spin.current.rotation.y = THREE.MathUtils.lerp(spin.current.rotation.y, targetY, damp)
    spin.current.rotation.x = THREE.MathUtils.lerp(spin.current.rotation.x, targetX, damp)

    // Quiet idle float, switched off under reduced motion.
    const bob = idle === 'bob' && !reduced
    root.current.position.y = bob ? Math.sin(t * 0.7) * 0.045 : 0
    root.current.rotation.z = bob ? Math.sin(t * 0.5) * 0.016 : 0
    root.current.position.z = -progress * 0.9
  })

  const temple = (side) => {
    const x = 1.1 * side
    return (
      <group key={side}>
        {/* electronics housing at the hinge */}
        <RoundedBox args={[0.2, 0.19, 0.78]} radius={0.075} smoothness={4} position={[x, 0.04, -0.4]}>
          <primitive object={materials.frameDark} attach="material" />
        </RoundedBox>

        {/* open-ear speaker grille */}
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[x + 0.102 * side, 0.04, -0.18 - i * 0.14]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[0.1, 0.055]} />
            <primitive object={materials.accent} attach="material" />
          </mesh>
        ))}

        {/* arm */}
        <RoundedBox
          args={[0.11, 0.12, 1.2]}
          radius={0.05}
          smoothness={4}
          position={[x - 0.02 * side, 0.03, -1.36]}
          rotation={[0, -0.05 * side, 0]}
        >
          <primitive object={materials.frame} attach="material" />
        </RoundedBox>

        {/* ear tip, bent down */}
        <RoundedBox
          args={[0.1, 0.11, 0.42]}
          radius={0.045}
          smoothness={4}
          position={[x - 0.07 * side, -0.1, -2.05]}
          rotation={[0.42, -0.08 * side, 0]}
        >
          <primitive object={materials.frameDark} attach="material" />
        </RoundedBox>
      </group>
    )
  }

  const lensAssembly = (side) => {
    const x = 0.55 * side
    return (
      <group key={side} position={[x, 0, 0]}>
        {/* rim */}
        <mesh scale={[1, 0.6, 0.38]}>
          <torusGeometry args={[0.46, 0.05, 16, 64]} />
          <primitive object={materials.frame} attach="material" />
        </mesh>
        {/* inner trim line */}
        <mesh scale={[1, 0.6, 0.28]}>
          <torusGeometry args={[0.425, 0.011, 10, 48]} />
          <primitive object={materials.accent} attach="material" />
        </mesh>
        {/* lens */}
        <mesh scale={[1, 0.6, 1]} position={[0, 0, 0.012]}>
          <circleGeometry args={[0.448, 56]} />
          <primitive object={materials.lens} attach="material" />
        </mesh>
      </group>
    )
  }

  return (
    <group ref={root} scale={0.98}>
      <group ref={spin} rotation={[0, 0.28, 0]}>
        {[-1, 1].map(lensAssembly)}
        {[-1, 1].map(temple)}

        {/* bridge */}
        <mesh position={[0, 0.13, 0]} rotation={[0, 0, Math.PI]} scale={[1, 0.58, 1]}>
          <torusGeometry args={[0.14, 0.038, 12, 32, Math.PI]} />
          <primitive object={materials.frame} attach="material" />
        </mesh>
        <RoundedBox args={[0.3, 0.055, 0.08]} radius={0.025} smoothness={3} position={[0, 0.03, 0]}>
          <primitive object={materials.frame} attach="material" />
        </RoundedBox>

        {/* camera module on the outer left rim */}
        <group position={[-0.98, 0.24, 0.03]} rotation={[0, 0, -0.22]}>
          <RoundedBox args={[0.34, 0.17, 0.14]} radius={0.06} smoothness={4}>
            <primitive object={materials.frameDark} attach="material" />
          </RoundedBox>
          <mesh position={[-0.07, 0, 0.08]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.052, 0.052, 0.035, 24]} />
            <primitive object={materials.dark} attach="material" />
          </mesh>
          <mesh position={[-0.07, 0, 0.1]}>
            <sphereGeometry args={[0.038, 20, 20]} />
            <primitive object={materials.lens} attach="material" />
          </mesh>
          <mesh position={[0.08, 0, 0.078]}>
            <sphereGeometry args={[0.022, 16, 16]} />
            <primitive object={materials.accent} attach="material" />
          </mesh>
        </group>

        {/* microphone ports along the lower rims */}
        {[-0.72, -0.4, 0.4, 0.72].map((x) => (
          <mesh key={x} position={[x, -0.29, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.018, 0.018, 0.02, 12]} />
            <primitive object={materials.dark} attach="material" />
          </mesh>
        ))}

        {/* nose pads */}
        {[-0.2, 0.2].map((x) => (
          <mesh key={x} position={[x, -0.1, 0.05]} rotation={[0.3, 0, x < 0 ? 0.3 : -0.3]}>
            <capsuleGeometry args={[0.022, 0.12, 4, 8]} />
            <primitive object={materials.trim} attach="material" />
          </mesh>
        ))}
      </group>
    </group>
  )
}
