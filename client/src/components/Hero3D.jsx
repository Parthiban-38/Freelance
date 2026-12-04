import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { MathUtils } from "three";
import "./Hero3D.css";

// One orbiting shape per service. The ids match the ids in config.js
const SHAPES = {
  web: { color: "#ffc247", offset: 0 },
  backend: { color: "#29d391", offset: (Math.PI * 2) / 3 },
  marketing: { color: "#ff5d8f", offset: (Math.PI * 4) / 3 },
};
const ORBIT_RADIUS = 2.7;

function Shape({ id }) {
  if (id === "web") return <icosahedronGeometry args={[0.6, 0]} />;
  if (id === "backend") return <boxGeometry args={[0.85, 0.85, 0.85]} />;
  return <torusGeometry args={[0.5, 0.2, 24, 64]} />;
}

function Orbiter({ id, active, onSelect, calm }) {
  const ref = useRef();
  const [hover, setHover] = useState(false);
  const { color, offset } = SHAPES[id];

  useEffect(() => () => { document.body.style.cursor = ""; }, []);

  useFrame((state, delta) => {
    const m = ref.current;
    const t = state.clock.elapsedTime * (calm ? 0.08 : 0.32) + offset;
    m.position.set(Math.cos(t) * ORBIT_RADIUS, Math.sin(t * 1.7) * 0.5, Math.sin(t) * ORBIT_RADIUS);
    m.rotation.x += delta * (calm ? 0.1 : 0.6);
    m.rotation.y += delta * (calm ? 0.1 : 0.8);
    const target = active ? 1.35 : hover ? 1.18 : 1;
    m.scale.setScalar(MathUtils.damp(m.scale.x, target, 6, delta));
  });

  return (
    <mesh
      ref={ref}
      onClick={(e) => { e.stopPropagation(); onSelect(id); }}
      onPointerOver={(e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { setHover(false); document.body.style.cursor = ""; }}
    >
      <Shape id={id} />
      <meshPhysicalMaterial
        color={color}
        roughness={0.2}
        metalness={0.35}
        clearcoat={1}
        emissive={color}
        emissiveIntensity={active ? 0.7 : 0.15}
      />
    </mesh>
  );
}

function Core({ calm }) {
  return (
    <Float speed={calm ? 0.4 : 1.6} rotationIntensity={calm ? 0.1 : 0.7} floatIntensity={calm ? 0.2 : 1.1}>
      <mesh>
        <torusKnotGeometry args={[1, 0.34, 256, 48]} />
        <MeshDistortMaterial
          color="#2a45f0"
          distort={0.28}
          speed={calm ? 0.4 : 2}
          roughness={0.12}
          metalness={0.95}
          envMapIntensity={1.4}
        />
      </mesh>
    </Float>
  );
}

// Moves the whole scene slightly toward the pointer
function Rig({ children }) {
  const group = useRef();
  useFrame((state, delta) => {
    const { x, y } = state.pointer;
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, x * 0.5, 3, delta);
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, -y * 0.25, 3, delta);
  });
  return <group ref={group}>{children}</group>;
}

// Pulls the camera back on narrow screens so nothing is cropped
function FitCamera() {
  const { camera, size } = useThree();
  useEffect(() => {
    const aspect = size.width / size.height;
    camera.position.z = aspect < 1 ? 8.4 / (aspect * 0.95) : 8.4;
  }, [camera, size]);
  return null;
}

function Scene({ activeId, onSelect, calm }) {
  return (
    <>
      <FitCamera />
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} />
      <pointLight position={[-5, -2, 3]} intensity={80} color="#7c3aed" />

      {/* Local lighting studio, so no HDR file is downloaded */}
      <Environment resolution={256}>
        <Lightformer intensity={2.2} position={[0, 5, -5]} scale={[12, 10, 1]} color="#7b93ff" />
        <Lightformer intensity={3} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[10, 2, 1]} color="#ffc247" />
        <Lightformer intensity={2} position={[5, -1, 3]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} color="#ff5d8f" />
      </Environment>

      <Rig>
        <Core calm={calm} />
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[ORBIT_RADIUS, 0.012, 16, 180]} />
          <meshBasicMaterial color="#8fa2ff" transparent opacity={0.35} />
        </mesh>
        {Object.keys(SHAPES).map((id) => (
          <Orbiter key={id} id={id} active={id === activeId} onSelect={onSelect} calm={calm} />
        ))}
      </Rig>

      <Sparkles count={90} scale={[10, 6, 6]} size={2.5} speed={calm ? 0.05 : 0.35} opacity={0.8} color="#cfd8ff" />
    </>
  );
}

class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error) { console.warn("3D scene unavailable:", error); }
  render() { return this.state.failed ? null : this.props.children; }
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function Hero3D({ activeId, onSelect }) {
  const [supported] = useState(hasWebGL);
  const calm = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);

  if (!supported) return null;

  return (
    <div className="hero3d-stage" aria-hidden="true">
      <Boundary>
        <Canvas camera={{ position: [0, 0, 8.4], fov: 42 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
          <Suspense fallback={null}>
            <Scene activeId={activeId} onSelect={onSelect} calm={calm} />
          </Suspense>
        </Canvas>
      </Boundary>
    </div>
  );
}
