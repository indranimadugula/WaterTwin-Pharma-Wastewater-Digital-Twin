import React, { useState, Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  OrbitControls, 
  Center, 
  ContactShadows, 
  useGLTF, 
  useProgress, 
  Html 
} from '@react-three/drei';
import * as THREE from 'three';
import { 
  Box, 
  RotateCcw, 
  Eye, 
  Sparkles, 
  CheckCircle,
  AlertTriangle,
  Info,
  Activity,
  Play,
  Pause,
  Droplets,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

// Preload the GLB wastewater treatment plant asset for rapid rendering
useGLTF.preload('/models/pharma_wastewater.glb');

/**
 * Stage specifications for the pharmaceutical wastewater treatment train.
 * Positions are tuned with staggered elevations and ample horizontal clearance:
 * - Equalization: slightly higher (Y: 1.45)
 * - Neutralization: medium height (Y: 0.75)
 * - Aeration: slightly higher (Y: 1.40)
 * - Filtration: medium height (Y: 0.75)
 * - Treated Water: slightly higher (Y: 1.45)
 */
export const TREATMENT_STAGES = [
  {
    id: 'equalization',
    name: 'Equalization Tank (EQ-01)',
    shortName: 'Equalization',
    stepNumber: 1,
    pos: [-1.73, -0.05, 0.72],
    tankTopPos: [-1.73, 0.40, 0.72],
    labelPos: [-1.90, 1.45, 0.95], // Higher tier
    tier: 'high',
    surfaceRadius: 0.42,
    tankHeight: 0.70,
    waterLevel: 74,
    simulatedLevelMeters: '4.44 m / 6.00 m',
    color: '#64748b',
    colorName: 'Blue-Grey',
    purpose: 'Dampens hydraulic surges and homogenizes pH, temperature, and high-strength COD spikes from pharmaceutical batch synthesis reactors.',
    status: 'ACTIVE • HOMOGENIZING',
    flowStatus: 'Continuous Inflow: 48.2 m³/h • Transfer Pump P-101 Online',
    keyParam: 'Buffer Capacity: 840 m³'
  },
  {
    id: 'neutralization',
    name: 'Neutralization Tank (NT-02)',
    shortName: 'Neutralization',
    stepNumber: 2,
    pos: [-0.63, 0.00, 0.58],
    tankTopPos: [-0.63, 0.42, 0.58],
    labelPos: [-0.65, 0.75, 0.85], // Medium tier
    tier: 'medium',
    surfaceRadius: 0.45,
    tankHeight: 0.72,
    waterLevel: 68,
    simulatedLevelMeters: '3.40 m / 5.00 m',
    color: '#2563eb',
    colorName: 'Medium Blue',
    purpose: 'Neutralizes acidic/alkaline active drug substance washings to neutral pH (6.8–7.5) via automatic caustic/acid dosing with high-speed mechanical agitation.',
    status: 'ACTIVE • pH 7.22 REGULATED',
    flowStatus: 'Gravity Cascade • Mechanical Mixer Agitator Active (120 RPM)',
    keyParam: 'Caustic/Acid Dosing: Steady'
  },
  {
    id: 'aeration',
    name: 'Aeration Tank (AT-03 Bio-Reactor)',
    shortName: 'Aeration',
    stepNumber: 3,
    pos: [0.69, -0.22, 0.25],
    tankTopPos: [0.69, 0.12, 0.25],
    labelPos: [0.65, 1.40, 0.65], // Higher tier
    tier: 'high',
    surfaceRadius: 0.65,
    tankHeight: 0.50,
    waterLevel: 84,
    simulatedLevelMeters: '4.20 m / 5.00 m',
    color: '#0284c7',
    colorName: 'Blue / Cyan',
    purpose: 'Biological oxidation reactor. Uses fine-bubble diffused aeration and activated sludge biomass to metabolize dissolved aromatic COD, BOD, and organic intermediates.',
    status: 'ACTIVE • MICROBIAL DIGESTION',
    flowStatus: 'Fine Bubble Diffusers Active • DO: 3.2 mg/L • MLSS: 3,420 mg/L',
    keyParam: 'Air Blower Output: 92%'
  },
  {
    id: 'filtration',
    name: 'Filtration Unit (FU-04)',
    shortName: 'Filtration',
    stepNumber: 4,
    pos: [1.86, -0.25, 0.42],
    tankTopPos: [1.86, 0.15, 0.42],
    labelPos: [1.80, 0.75, 0.75], // Medium tier
    tier: 'medium',
    surfaceRadius: 0.46,
    tankHeight: 0.50,
    waterLevel: 62,
    simulatedLevelMeters: 'Bed Depth: 1.85 m',
    color: '#06b6d4',
    colorName: 'Lighter Cyan',
    purpose: 'Dual-media sand and granular activated carbon filtration columns that intercept residual floc, suspended solids, and trace organic color before final discharge.',
    status: 'ACTIVE • PRESSURE 1.8 BAR',
    flowStatus: 'Flow Velocity: 11.2 m/h • Differential Pressure: 0.21 bar (Clean)',
    keyParam: 'Backwash Cycle: 4.8h remaining'
  },
  {
    id: 'treated_water',
    name: 'Treated Water Tank (TW-05)',
    shortName: 'Treated Water',
    stepNumber: 5,
    pos: [2.71, -0.06, 0.75],
    tankTopPos: [2.71, 0.40, 0.75],
    labelPos: [2.80, 1.45, 0.95], // Higher tier
    tier: 'high',
    surfaceRadius: 0.40,
    tankHeight: 0.68,
    waterLevel: 91,
    simulatedLevelMeters: '5.46 m / 6.00 m',
    color: '#38bdf8',
    colorName: 'Clean Bright Cyan',
    purpose: 'Holds fully polished and neutralized pharmaceutical effluent meeting regulatory standards for safe environmental discharge or utility water recycling.',
    status: 'STANDBY DISCHARGE • PURIFIED',
    flowStatus: 'Discharge Pump P-501 Online • Effluent Turbidity: < 1.4 NTU',
    keyParam: 'Effluent Quality: Optimal'
  }
];

// Sequential 3D flow spline path connecting Inlet to Outlet
const FLOW_SPLINE_POINTS = [
  new THREE.Vector3(-2.85, 0.12, 0.72), // 0. Wastewater Inlet
  new THREE.Vector3(-1.73, 0.08, 0.72), // 1. Equalization Tank
  new THREE.Vector3(-0.63, 0.08, 0.58), // 2. Neutralization Tank
  new THREE.Vector3(0.69, -0.02, 0.25), // 3. Aeration Tank
  new THREE.Vector3(1.86, -0.02, 0.42), // 4. Filtration Unit
  new THREE.Vector3(2.71, 0.08, 0.75), // 5. Treated Water Tank
  new THREE.Vector3(3.30, 0.12, 0.75)  // 6. Clean Water Outlet
];

/**
 * Error boundary component to catch GLB loading or WebGL rendering errors
 * without crashing the dashboard.
 */
class ModelErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('DigitalTwinViewer 3D Model Error:', error, errorInfo);
  }

  handleRetry = () => {
    try {
      useGLTF.clear('/models/pharma_wastewater.glb');
    } catch (e) {
      // ignore
    }
    this.setState({ hasError: false, error: null });
    if (this.props.onRetry) {
      this.props.onRetry();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="h-full w-full flex flex-col items-center justify-center p-6 bg-[#050811] text-center select-none">
          <div className="max-w-md w-full p-6 rounded-2xl bg-slate-900/95 border border-rose-500/40 shadow-2xl backdrop-blur-md">
            <div className="w-12 h-12 rounded-xl bg-rose-950/80 border border-rose-600/50 flex items-center justify-center mx-auto mb-3.5 text-rose-400">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-white mb-1.5">
              3D GLB Model Load Error
            </h4>
            <p className="text-xs text-rose-300 font-mono mb-3 bg-rose-950/40 py-1.5 px-3 rounded border border-rose-900/50 break-all">
              {this.state.error?.message || 'Failed to load /models/pharma_wastewater.glb'}
            </p>
            <p className="text-xs text-slate-400 mb-5 leading-relaxed">
              Expected file: <code className="text-cyan-300 bg-slate-800 px-1.5 py-0.5 rounded font-mono">frontend/public/models/pharma_wastewater.glb</code>
              <br />
              Please verify that the file exists and is a valid glTF 2.0 binary asset.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={this.handleRetry}
                className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold transition-all flex items-center gap-1.5 shadow-lg shadow-cyan-900/30"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retry Loading</span>
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

/**
 * 3D Viewport Loading Spinner using Drei's Html component inside Canvas
 */
function ViewportLoader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center justify-center p-5 rounded-2xl bg-slate-900/90 border border-cyan-500/40 shadow-2xl backdrop-blur-md min-w-[220px] pointer-events-none text-center select-none">
        <div className="relative mb-3 flex items-center justify-center">
          <div className="w-10 h-10 border-2 border-cyan-500/20 border-t-cyan-400 rounded-full animate-spin" />
          <Box className="w-4 h-4 text-cyan-400 absolute" />
        </div>
        <p className="text-xs font-semibold text-white tracking-wide">
          Loading 3D Digital Twin
        </p>
        <p className="text-[11px] text-cyan-400 font-mono mt-1">
          {progress ? `${Math.round(progress)}%` : 'Reading GLB asset...'}
        </p>
        <div className="w-36 h-1 bg-slate-800 rounded-full mt-2.5 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-300"
            style={{ width: `${Math.max(12, progress || 0)}%` }}
          />
        </div>
      </div>
    </Html>
  );
}

/**
 * Wastewater Treatment Plant GLB 3D Model
 * Automatically loads /models/pharma_wastewater.glb, computes vertex normals,
 * scales dynamically to fill the viewport, centers with Drei <Center>,
 * and applies a clean industrial metallic grey appearance if materials are unassigned.
 */
function WastewaterGLBPlant({ glbPath = '/models/pharma_wastewater.glb' }) {
  const { scene } = useGLTF(glbPath);

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);

    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);

    const targetDimension = 6.5;
    const scaleFactor = maxDim > 0 ? targetDimension / maxDim : 1;
    clone.scale.set(scaleFactor, scaleFactor, scaleFactor);

    const industrialMetallicMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#94a3b8'), // Slate-400 industrial metallic grey
      metalness: 0.65,
      roughness: 0.35,
      side: THREE.DoubleSide,
    });

    clone.traverse((child) => {
      if (child.isMesh) {
        if (!child.geometry.attributes.normal) {
          child.geometry.computeVertexNormals();
        }

        const mat = child.material;
        const hasCustomMaterial = mat && (
          mat.map ||
          mat.normalMap ||
          mat.roughnessMap ||
          (mat.name && mat.name !== '' && mat.name !== 'default') ||
          (mat.color && (mat.color.r !== 1 || mat.color.g !== 1 || mat.color.b !== 1))
        );

        if (!hasCustomMaterial) {
          child.material = industrialMetallicMaterial;
        }

        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    return clone;
  }, [scene]);

  return (
    <Center>
      <primitive object={clonedScene} />
    </Center>
  );
}

/**
 * Water Flow Visualization:
 * Animated glowing flow conduit and moving particles traveling sequentially:
 * Inlet -> Equalization -> Neutralization -> Aeration -> Filtration -> Treated Water -> Outlet
 */
function WaterFlowStream({ isFlowing, speed = 0.16, particleCount = 42 }) {
  const pointsRef = useRef();
  const timeRef = useRef(0);

  const { curve, tubeGeometry, geometry, stops } = useMemo(() => {
    const spline = new THREE.CatmullRomCurve3(FLOW_SPLINE_POINTS);
    const tubeGeom = new THREE.TubeGeometry(spline, 72, 0.022, 8, false);

    const geom = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const progressionStops = [
      { t: 0.00, color: new THREE.Color('#334155') }, // Inlet: darker blue-grey
      { t: 0.18, color: new THREE.Color('#64748b') }, // Equalization: blue-grey
      { t: 0.36, color: new THREE.Color('#2563eb') }, // Neutralization: medium blue
      { t: 0.56, color: new THREE.Color('#0284c7') }, // Aeration: blue/cyan
      { t: 0.76, color: new THREE.Color('#06b6d4') }, // Filtration: lighter cyan
      { t: 0.92, color: new THREE.Color('#38bdf8') }, // Treated: clean bright blue/cyan
      { t: 1.00, color: new THREE.Color('#67e8f9') }  // Outlet: bright pure aqua
    ];

    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    return { 
      curve: spline, 
      tubeGeometry: tubeGeom, 
      geometry: geom, 
      stops: progressionStops 
    };
  }, [particleCount]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    if (isFlowing) {
      timeRef.current = (timeRef.current + delta * speed) % 1.0;
    }

    const posAttr = pointsRef.current.geometry.attributes.position;
    const colAttr = pointsRef.current.geometry.attributes.color;
    const tempColor = new THREE.Color();

    for (let i = 0; i < particleCount; i++) {
      const t = (timeRef.current + i / particleCount) % 1.0;
      const pt = curve.getPoint(t);
      posAttr.setXYZ(i, pt.x, pt.y, pt.z);

      if (t < 0.18) {
        tempColor.copy(stops[0].color).lerp(stops[1].color, t / 0.18);
      } else if (t < 0.36) {
        tempColor.copy(stops[1].color).lerp(stops[2].color, (t - 0.18) / 0.18);
      } else if (t < 0.56) {
        tempColor.copy(stops[2].color).lerp(stops[3].color, (t - 0.36) / 0.20);
      } else if (t < 0.76) {
        tempColor.copy(stops[3].color).lerp(stops[4].color, (t - 0.56) / 0.20);
      } else if (t < 0.92) {
        tempColor.copy(stops[4].color).lerp(stops[5].color, (t - 0.76) / 0.16);
      } else {
        tempColor.copy(stops[5].color).lerp(stops[6].color, (t - 0.92) / 0.08);
      }
      colAttr.setXYZ(i, tempColor.r, tempColor.g, tempColor.b);
    }

    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
  });

  return (
    <group>
      <mesh geometry={tubeGeometry}>
        <meshBasicMaterial 
          color="#38bdf8" 
          transparent 
          opacity={0.30} 
          wireframe={false} 
        />
      </mesh>

      <points ref={pointsRef} geometry={geometry}>
        <pointsMaterial
          size={0.11}
          vertexColors
          transparent
          opacity={0.95}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      <mesh position={[-2.85, 0.12, 0.72]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshStandardMaterial color="#475569" emissive="#334155" emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[3.30, 0.12, 0.75]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshStandardMaterial color="#67e8f9" emissive="#22d3ee" emissiveIntensity={0.8} />
      </mesh>
    </group>
  );
}

/**
 * Animated Tank Water Level surface indicator
 */
function TankWaterLevelSurface({ position, radius, height, color, waterLevel = 75, isRunning = true, phase = 0 }) {
  const surfaceRef = useRef();
  const yOffset = -height / 2 + (height * (waterLevel / 100));

  useFrame((state) => {
    if (surfaceRef.current && isRunning) {
      surfaceRef.current.position.y = yOffset + Math.sin(state.clock.elapsedTime * 2.2 + phase) * 0.012;
    }
  });

  return (
    <group position={position}>
      <mesh ref={surfaceRef} position={[0, yOffset, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[radius, 32]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.75}
          roughness={0.15}
          metalness={0.15}
          emissive={color}
          emissiveIntensity={0.25}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh position={[0, -height / 2 + (height * (waterLevel / 100)) / 2, 0]}>
        <cylinderGeometry args={[radius * 0.98, radius * 0.98, height * (waterLevel / 100), 24]} />
        <meshPhysicalMaterial
          color={color}
          transparent
          opacity={0.32}
          roughness={0.2}
          metalness={0.1}
          transmission={0.4}
        />
      </mesh>
    </group>
  );
}

/**
 * Aeration Tank Bubbles Effect
 */
function AerationBubbles({ isActive, bubbleCount = 45 }) {
  const pointsRef = useRef();

  const bubblesData = useMemo(() => {
    const data = [];
    for (let i = 0; i < bubbleCount; i++) {
      data.push({
        x: 0.69 + (Math.random() - 0.5) * 0.75,
        y: -0.45 + Math.random() * 0.45,
        z: 0.25 + (Math.random() - 0.5) * 0.65,
        speed: 0.20 + Math.random() * 0.25,
        wobbleSpeed: 2.5 + Math.random() * 3,
        seed: Math.random() * 10
      });
    }
    const geom = new THREE.BufferGeometry();
    const pos = new Float32Array(bubbleCount * 3);
    geom.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return { data, geom };
  }, [bubbleCount]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const posAttr = pointsRef.current.geometry.attributes.position;
    const time = state.clock.elapsedTime;

    bubblesData.data.forEach((b, i) => {
      if (isActive) {
        b.y += b.speed * delta;
        if (b.y > 0.04) {
          b.y = -0.45;
          b.x = 0.69 + (Math.random() - 0.5) * 0.75;
          b.z = 0.25 + (Math.random() - 0.5) * 0.65;
        }
      }
      const wobbleX = b.x + Math.sin(time * b.wobbleSpeed + b.seed) * 0.015;
      const wobbleZ = b.z + Math.cos(time * b.wobbleSpeed + b.seed) * 0.015;
      posAttr.setXYZ(i, wobbleX, b.y, wobbleZ);
    });
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={bubblesData.geom}>
      <pointsMaterial
        size={0.075}
        color="#a5f3fc"
        transparent
        opacity={0.85}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/**
 * Neutralization Mixer / Agitator Indicator
 */
function NeutralizationMixer({ isActive, position = [-0.63, 0.12, 0.58] }) {
  const mixerRef = useRef();

  useFrame((state, delta) => {
    if (mixerRef.current && isActive) {
      mixerRef.current.rotation.y += delta * 3.2;
    }
  });

  return (
    <group position={position}>
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.10, 16]} />
        <meshStandardMaterial color="#0284c7" metalness={0.8} roughness={0.2} />
      </mesh>

      <group ref={mixerRef}>
        <mesh position={[0, -0.05, 0]}>
          <cylinderGeometry args={[0.014, 0.014, 0.32, 12]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.15} />
        </mesh>
        <mesh position={[0, -0.19, 0]}>
          <boxGeometry args={[0.32, 0.018, 0.035]} />
          <meshStandardMaterial color="#38bdf8" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.19, 0]} rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[0.32, 0.018, 0.035]} />
          <meshStandardMaterial color="#38bdf8" metalness={0.7} roughness={0.3} />
        </mesh>
      </group>

      <mesh position={[0, -0.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.20, 0.24, 32]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

/**
 * Thin leader line connecting a floating label to its corresponding tank/unit
 */
function StageLeaderLine({ start, end, color }) {
  const lineGeom = useMemo(() => {
    const pts = [
      new THREE.Vector3(...start),
      new THREE.Vector3(...end)
    ];
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [start, end]);

  return (
    <group>
      {/* Anchor Dot on the tank/unit surface */}
      <mesh position={start}>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshBasicMaterial color={color} />
      </mesh>

      {/* Thin connector line */}
      <line geometry={lineGeom}>
        <lineBasicMaterial color={color} transparent opacity={0.40} depthWrite={false} />
      </line>

      {/* Pin dot under floating label */}
      <mesh position={end}>
        <sphereGeometry args={[0.012, 8, 8]} />
        <meshBasicMaterial color={color} transparent opacity={0.70} />
      </mesh>
    </group>
  );
}

/**
 * Interactive, responsive 3D Stage Label:
 * - Reduced footprint by ~32%
 * - Staggered elevation (High vs Medium) to eliminate horizontal overlap
 * - Thin connector leader line linking down to unit
 * - Dynamically responsive to camera distance (gently smaller when close, stable when far)
 * - Angle/occlusion fade when viewed from the extreme side or rear
 */
function StageLabel({ stage, isSelected, onClick }) {
  const [dynStyle, setDynStyle] = useState({ scale: 1, opacity: 1 });
  const labelPosVec = useMemo(() => new THREE.Vector3(...stage.labelPos), [stage.labelPos]);

  useFrame(({ camera }) => {
    const dist = camera.position.distanceTo(labelPosVec);
    // Dynamic scale: gently scales between 0.75 (close zoom) and 1.05 (far zoom)
    const clampedScale = Math.min(1.05, Math.max(0.75, 0.75 + (dist - 3.0) * 0.05));

    // Viewing angle detection in XZ plane:
    // angleCos = 1 directly front, 0 side, < 0 rear
    const camPos = camera.position;
    const planarDist = Math.sqrt(camPos.x * camPos.x + camPos.z * camPos.z);
    const angleCos = planarDist > 0.01 ? camPos.z / planarDist : 1;

    // Fade smoothly when camera orbits to steep side or rear angles where labels might bunch up
    let targetOpacity = 1.0;
    if (angleCos < 0.20) {
      targetOpacity = Math.max(0.18, angleCos * 1.5 + 0.18);
    } else {
      targetOpacity = dist > 24 ? 0.5 : 1.0;
    }

    if (Math.abs(dynStyle.scale - clampedScale) > 0.03 || Math.abs(dynStyle.opacity - targetOpacity) > 0.1) {
      setDynStyle({ scale: clampedScale, opacity: targetOpacity });
    }
  });

  return (
    <group>
      {/* 3D Leader Line from tank surface to label */}
      <StageLeaderLine
        start={stage.tankTopPos}
        end={[stage.labelPos[0], stage.labelPos[1] - 0.05, stage.labelPos[2]]}
        color={stage.color}
      />

      {/* Compact Billboarded HTML Label */}
      <Html
        position={stage.labelPos}
        center
        zIndexRange={[35, 0]}
      >
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClick(stage);
          }}
          style={{
            transform: `scale(${dynStyle.scale})`,
            opacity: dynStyle.opacity,
            transformOrigin: 'center center',
            transition: 'transform 0.12s ease-out, opacity 0.2s ease-out'
          }}
          className={`group px-1.5 py-0.5 rounded border text-[8.5px] font-mono font-medium flex items-center gap-1 shadow-sm backdrop-blur-md transition-colors cursor-pointer select-none whitespace-nowrap ${
            isSelected
              ? 'bg-cyan-500 text-slate-950 border-white ring-1 ring-cyan-300 shadow-cyan-500/50 font-bold scale-105'
              : 'bg-slate-900/90 text-slate-200 border-slate-700/80 hover:border-cyan-400 hover:text-white'
          }`}
          title={`Click to inspect ${stage.name}`}
        >
          <span
            className="w-1.5 h-1.5 rounded-full shadow-sm flex-shrink-0"
            style={{
              backgroundColor: stage.color,
              boxShadow: `0 0 6px ${stage.color}`
            }}
          />
          <span>{stage.shortName}</span>
        </button>
      </Html>
    </group>
  );
}

/**
 * Terminal Inlet / Outlet Annotation
 */
function TerminalAnnotation({ pos, anchorPos, labelTop, labelBottom, isOutlet = false, color = '#64748b' }) {
  const [dynStyle, setDynStyle] = useState({ scale: 1, opacity: 1 });
  const posVec = useMemo(() => new THREE.Vector3(...pos), [pos]);

  useFrame(({ camera }) => {
    const dist = camera.position.distanceTo(posVec);
    const clampedScale = Math.min(1.05, Math.max(0.75, 0.75 + (dist - 3.0) * 0.05));
    const camPos = camera.position;
    const planarDist = Math.sqrt(camPos.x * camPos.x + camPos.z * camPos.z);
    const angleCos = planarDist > 0.01 ? camPos.z / planarDist : 1;

    let targetOpacity = 1.0;
    if (angleCos < 0.20) {
      targetOpacity = Math.max(0.18, angleCos * 1.5 + 0.18);
    } else {
      targetOpacity = dist > 24 ? 0.5 : 0.95;
    }

    if (Math.abs(dynStyle.scale - clampedScale) > 0.03 || Math.abs(dynStyle.opacity - targetOpacity) > 0.1) {
      setDynStyle({ scale: clampedScale, opacity: targetOpacity });
    }
  });

  return (
    <group>
      {anchorPos && (
        <StageLeaderLine
          start={anchorPos}
          end={[pos[0], pos[1] - 0.05, pos[2]]}
          color={color}
        />
      )}

      <Html position={pos} center zIndexRange={[30, 0]}>
        <div
          style={{
            transform: `scale(${dynStyle.scale})`,
            opacity: dynStyle.opacity,
            transformOrigin: 'center center',
            transition: 'transform 0.12s ease-out, opacity 0.2s ease-out'
          }}
          className={`px-1.5 py-0.5 rounded border text-[8px] font-mono tracking-tight whitespace-nowrap pointer-events-none select-none text-center shadow-sm ${
            isOutlet
              ? 'bg-cyan-950/90 border-cyan-800/80 text-cyan-300 font-semibold'
              : 'bg-slate-950/90 border-slate-700/80 text-slate-300 font-medium'
          }`}
        >
          <span className="block leading-none text-[7.5px] opacity-75">{labelTop}</span>
          <span className="block leading-tight font-semibold mt-0.5">{labelBottom}</span>
        </div>
      </Html>
    </group>
  );
}

/**
 * Main DigitalTwinViewer Component
 */
export default function DigitalTwinViewer({ currentCOD = 729.77 }) {
  const [viewMode, setViewMode] = useState('3d'); // '3d' | 'info'
  const [isProcessRunning, setIsProcessRunning] = useState(true);
  const [waterFlowActive, setWaterFlowActive] = useState(true);
  const [autoRotate, setAutoRotate] = useState(false);
  const [selectedStage, setSelectedStage] = useState(null);
  const [remountKey, setRemountKey] = useState(0);
  const controlsRef = useRef();

  const handleResetCamera = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

  const handleResetSimulation = () => {
    setIsProcessRunning(true);
    setWaterFlowActive(true);
    setSelectedStage(null);
    handleResetCamera();
  };

  const handleRetryModel = () => {
    setRemountKey((k) => k + 1);
  };

  return (
    <section className="glass-panel rounded-2xl overflow-hidden border border-twin-border relative">
      {/* Top SCADA Control Bar */}
      <div className="px-5 py-3.5 bg-slate-900/90 border-b border-twin-border/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-2.5">
          <div className="p-1.5 rounded-lg bg-cyan-950/80 border border-cyan-800 text-cyan-400">
            <Box className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-sm font-bold text-white">
                Digital Twin 3D Viewport
              </h3>
              {/* Treatment Process Status Badge */}
              {isProcessRunning ? (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/90 text-emerald-300 border border-emerald-800/80 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Treatment Process: RUNNING
                </span>
              ) : (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950/90 text-amber-300 border border-amber-800/80 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Treatment Process: PAUSED
                </span>
              )}
            </div>
            <p className="text-[11px] text-twin-textMuted">
              Interactive 3D digital twin • Click stage labels for live diagnostics & progression telemetry
            </p>
          </div>
        </div>

        {/* Viewport Action Controls */}
        <div className="flex items-center flex-wrap gap-2 text-xs">
          {/* Start / Pause Treatment Process Control */}
          <button
            onClick={() => setIsProcessRunning(!isProcessRunning)}
            className={`px-3 py-1.5 rounded-lg border font-medium flex items-center gap-1.5 transition-all shadow-sm ${
              isProcessRunning
                ? 'bg-amber-950/80 border-amber-700 text-amber-300 hover:bg-amber-900/80'
                : 'bg-emerald-950/80 border-emerald-700 text-emerald-300 hover:bg-emerald-900/80'
            }`}
            title={isProcessRunning ? 'Pause Treatment Process' : 'Start Treatment Process'}
          >
            {isProcessRunning ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pause Treatment</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Start Treatment</span>
              </>
            )}
          </button>

          {/* Water Flow ON / OFF Toggle */}
          <button
            onClick={() => setWaterFlowActive(!waterFlowActive)}
            className={`px-3 py-1.5 rounded-lg border font-medium flex items-center gap-1.5 transition-all ${
              waterFlowActive && isProcessRunning
                ? 'bg-cyan-950/80 border-cyan-700 text-cyan-300'
                : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-white'
            }`}
            title={waterFlowActive ? 'Pause Water Flow Animation' : 'Enable Water Flow Animation'}
          >
            <Activity className={`w-3.5 h-3.5 ${waterFlowActive && isProcessRunning ? 'text-cyan-400 animate-pulse' : ''}`} />
            <span>Water Flow: {waterFlowActive ? 'ON' : 'OFF'}</span>
          </button>

          {/* Reset Simulation Control */}
          <button
            onClick={handleResetSimulation}
            className="px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-300 flex items-center gap-1.5 transition-all"
            title="Reset Simulation Parameters & Camera View"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Simulation</span>
          </button>

          {/* Orbit Controls Turntable Toggle */}
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`px-2.5 py-1.5 rounded-lg border font-medium flex items-center gap-1 transition-all ${
              autoRotate 
                ? 'bg-cyan-950/80 border-cyan-700 text-cyan-300' 
                : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-white'
            }`}
            title={autoRotate ? 'Pause Orbit Turntable' : 'Enable Orbit Turntable'}
          >
            <RotateCcw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} style={{ animationDuration: '8s' }} />
            <span>{autoRotate ? 'Orbiting' : 'Orbit Off'}</span>
          </button>

          {/* Reset View Button */}
          <button
            onClick={handleResetCamera}
            className="px-2.5 py-1.5 rounded-lg border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-300 flex items-center gap-1 transition-all"
            title="Reset Camera Angle to Default"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Reset View</span>
          </button>

          {/* Model Info Button */}
          <button
            onClick={() => setViewMode(viewMode === '3d' ? 'info' : '3d')}
            className={`px-2.5 py-1.5 rounded-lg border font-medium flex items-center gap-1 transition-all ${
              viewMode === 'info'
                ? 'bg-cyan-950/80 border-cyan-700 text-cyan-300'
                : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:text-white'
            }`}
            title="View 3D Model Specifications"
          >
            <Info className="w-3.5 h-3.5 text-cyan-400" />
            <span>Specs</span>
          </button>
        </div>
      </div>

      {/* Main Viewport Area */}
      <div className="relative h-[420px] sm:h-[480px] w-full bg-[#050811] overflow-hidden">
        {viewMode === '3d' ? (
          <ModelErrorBoundary 
            key={remountKey} 
            onRetry={handleRetryModel}
          >
            {/* Real Three.js Canvas */}
            <Canvas
              camera={{ position: [0, 4.2, 9.0], fov: 45 }}
              className="cursor-grab active:cursor-grabbing"
            >
              <color attach="background" args={['#050811']} />
              <fog attach="fog" args={['#050811', 14, 35]} />

              {/* Comprehensive lighting for clean industrial metallic grey model */}
              <ambientLight intensity={0.85} color="#f8fafc" />
              <hemisphereLight args={['#bae6fd', '#0f172a', 0.75]} />
              <directionalLight position={[12, 16, 10]} intensity={1.5} color="#ffffff" castShadow />
              <directionalLight position={[-12, 10, -8]} intensity={1.1} color="#38bdf8" />
              <directionalLight position={[8, -4, -6]} intensity={0.4} color="#94a3b8" />
              <directionalLight position={[0, -6, 12]} intensity={0.35} color="#cbd5e1" />
              <pointLight position={[0, 8, 0]} intensity={0.8} color="#ffffff" distance={25} />

              <Suspense fallback={<ViewportLoader />}>
                {/* 1. Underlying GLB Model */}
                <WastewaterGLBPlant glbPath="/models/pharma_wastewater.glb" />

                {/* 2. Water Flow Animation along sequential conduit */}
                <WaterFlowStream 
                  isFlowing={isProcessRunning && waterFlowActive} 
                />

                {/* 3. Tank Water Level Surfaces */}
                {TREATMENT_STAGES.filter(s => s.id !== 'filtration').map((stage, idx) => (
                  <TankWaterLevelSurface
                    key={`water-${stage.id}`}
                    position={stage.pos}
                    radius={stage.surfaceRadius}
                    height={stage.tankHeight}
                    color={stage.color}
                    waterLevel={stage.waterLevel}
                    isRunning={isProcessRunning}
                    phase={idx * 1.2}
                  />
                ))}

                {/* 4. Aeration Tank Bubbles Effect */}
                <AerationBubbles isActive={isProcessRunning} />

                {/* 5. Neutralization Tank Mechanical Mixer */}
                <NeutralizationMixer isActive={isProcessRunning} />

                {/* 6. Clean, Staggered, Responsive 3D Stage Labels with Leader Lines */}
                {TREATMENT_STAGES.map((stage) => (
                  <StageLabel
                    key={`stage-label-${stage.id}`}
                    stage={stage}
                    isSelected={selectedStage?.id === stage.id}
                    onClick={setSelectedStage}
                  />
                ))}

                {/* 7. Wastewater Inlet & Clean Water Outlet Annotations */}
                <TerminalAnnotation
                  pos={[-3.35, 0.40, 1.0]}
                  anchorPos={[-2.85, 0.12, 0.72]}
                  labelTop="Wastewater"
                  labelBottom="Inlet →"
                  isOutlet={false}
                  color="#475569"
                />

                <TerminalAnnotation
                  pos={[3.60, 0.40, 1.0]}
                  anchorPos={[3.30, 0.12, 0.75]}
                  labelTop="→ Clean Water"
                  labelBottom="Outlet"
                  isOutlet={true}
                  color="#22d3ee"
                />
              </Suspense>

              {/* Base Engineering Grid & Ground Shadow */}
              <gridHelper args={[16, 16, '#0284c7', '#1e293b']} position={[0, -0.9, 0]} />
              <ContactShadows position={[0, -0.89, 0]} opacity={0.6} scale={16} blur={2.4} far={4} color="#000000" />

              {/* Orbit Controls for interactive rotation and zooming */}
              <OrbitControls
                ref={controlsRef}
                enableDamping={true}
                dampingFactor={0.05}
                autoRotate={autoRotate}
                autoRotateSpeed={0.8}
                maxPolarAngle={Math.PI / 2 - 0.05}
                minDistance={3}
                maxDistance={25}
                target={[0, 0, 0]}
                makeDefault
              />
            </Canvas>

            {/* Interactive Stage Inspection Drawer */}
            {selectedStage && (
              <div className="absolute top-4 left-4 right-4 sm:right-auto sm:w-[380px] z-40 bg-slate-900/95 border border-cyan-500/50 shadow-2xl rounded-2xl backdrop-blur-xl p-5 text-left animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center space-x-2.5">
                    <span 
                      className="w-3.5 h-3.5 rounded-full ring-2 ring-white/20 shadow-sm"
                      style={{ backgroundColor: selectedStage.color }}
                    />
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 block">
                        Stage {selectedStage.stepNumber} of 5 • Digital Twin
                      </span>
                      <h4 className="text-sm font-bold text-white leading-tight">
                        {selectedStage.name}
                      </h4>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedStage(null)}
                    className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                    title="Close Inspector"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="py-3 space-y-3 text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-mono text-slate-400 block mb-0.5">Purpose & Function</span>
                    <p className="text-slate-200 leading-relaxed text-[11px]">
                      {selectedStage.purpose}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800">
                      <span className="text-[10px] uppercase font-mono text-slate-400 block">Status</span>
                      <span className="text-[11px] font-semibold text-emerald-300 flex items-center gap-1 mt-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        {selectedStage.status}
                      </span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800">
                      <span className="text-[10px] uppercase font-mono text-slate-400 block">Flow Status</span>
                      <span className="text-[11px] font-mono text-cyan-300 mt-0.5 block truncate" title={selectedStage.flowStatus}>
                        {selectedStage.flowStatus}
                      </span>
                    </div>
                  </div>

                  {/* Simulated Water Level Gauge */}
                  <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] uppercase font-mono text-slate-400 flex items-center gap-1">
                        <Droplets className="w-3 h-3 text-cyan-400" />
                        Tank Water Level
                        <span className="text-[9px] text-amber-400 font-mono bg-amber-950/60 px-1 rounded border border-amber-800/40">
                          Demo / Simulated
                        </span>
                      </span>
                      <span className="text-xs font-mono font-bold text-cyan-300">
                        {selectedStage.waterLevel}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700/60">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ 
                          width: `${selectedStage.waterLevel}%`,
                          backgroundColor: selectedStage.color 
                        }}
                      />
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono mt-1 block">
                      Volume / Depth: {selectedStage.simulatedLevelMeters}
                    </span>
                  </div>

                  {/* Water Quality Progression Indicator */}
                  <div className="p-2 rounded-lg bg-slate-950/50 border border-slate-800/60 flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Progression Visual Color:</span>
                    <span className="font-mono font-semibold flex items-center gap-1.5" style={{ color: selectedStage.color }}>
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: selectedStage.color }} />
                      {selectedStage.colorName}
                    </span>
                  </div>

                  <div className="text-[10px] text-slate-400 italic bg-slate-950/40 p-2 rounded border border-slate-800/40">
                    Note: Stage water levels and progression colors are simulated digital twin indicators, distinct from live ML COD predictions.
                  </div>
                </div>

                {/* Stage Sequence Navigators */}
                <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs font-medium">
                  <button
                    onClick={() => {
                      const prevIdx = (selectedStage.stepNumber - 2 + TREATMENT_STAGES.length) % TREATMENT_STAGES.length;
                      setSelectedStage(TREATMENT_STAGES[prevIdx]);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors flex items-center gap-1 text-[11px]"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Prev Stage
                  </button>

                  <span className="text-[10px] font-mono text-slate-400">
                    {selectedStage.stepNumber} of 5
                  </span>

                  <button
                    onClick={() => {
                      const nextIdx = selectedStage.stepNumber % TREATMENT_STAGES.length;
                      setSelectedStage(TREATMENT_STAGES[nextIdx]);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-cyan-700 hover:bg-cyan-600 text-white transition-colors flex items-center gap-1 text-[11px]"
                  >
                    Next Stage
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* In-canvas SCADA Overlays */}
            <div className="absolute bottom-3 left-4 pointer-events-none flex flex-col gap-2">
              <div className="px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800/90 backdrop-blur-md text-[11px] font-mono text-slate-300 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>Drag to Rotate | Scroll to Zoom | Right Click to Pan</span>
              </div>
            </div>

            {/* Real-time Est. Effluent COD Overlay */}
            <div className="absolute top-3 right-4 pointer-events-none flex flex-col items-end gap-1.5">
              <div className="px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800/90 backdrop-blur-md text-right">
                <span className="text-[10px] text-twin-textMuted uppercase font-mono block">Real-time Est. Effluent COD</span>
                <span className="text-sm font-bold font-mono text-cyan-300">
                  {currentCOD} <span className="text-xs font-normal text-slate-400">mg/L</span>
                </span>
              </div>

              {/* Water Quality Progression Legend Bar */}
              <div className="px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800/90 backdrop-blur-md text-right pointer-events-auto">
                <span className="text-[9px] text-slate-400 uppercase font-mono block mb-1">
                  Treatment Progression Train
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#334155]" title="Inflow: Darker Blue-Grey" />
                  <span className="text-[9px] text-slate-500">→</span>
                  <span className="w-2 h-2 rounded-full bg-[#64748b]" title="Equalization: Blue-Grey" />
                  <span className="text-[9px] text-slate-500">→</span>
                  <span className="w-2 h-2 rounded-full bg-[#2563eb]" title="Neutralization: Medium Blue" />
                  <span className="text-[9px] text-slate-500">→</span>
                  <span className="w-2 h-2 rounded-full bg-[#0284c7]" title="Aeration: Blue/Cyan" />
                  <span className="text-[9px] text-slate-500">→</span>
                  <span className="w-2 h-2 rounded-full bg-[#06b6d4]" title="Filtration: Lighter Cyan" />
                  <span className="text-[9px] text-slate-500">→</span>
                  <span className="w-2 h-2 rounded-full bg-[#38bdf8]" title="Treated Water: Bright Cyan" />
                </div>
              </div>
            </div>
          </ModelErrorBoundary>
        ) : (
          /* 3D GLB Model Information Panel */
          <div className="h-full w-full p-6 sm:p-8 flex flex-col justify-center items-center overflow-y-auto bg-slate-950/95">
            <div className="max-w-2xl w-full p-6 rounded-xl bg-slate-900 border border-cyan-900/60 shadow-2xl">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-cyan-950 border border-cyan-700/60 flex items-center justify-center text-cyan-400">
                  <Box className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">
                    Wastewater Treatment Plant 3D Digital Twin
                  </h4>
                  <p className="text-xs text-cyan-300 font-mono">
                    Model: <code className="bg-slate-800 px-1.5 py-0.5 rounded text-cyan-300">/models/pharma_wastewater.glb</code>
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                The interactive 3D viewport renders the pharmaceutical wastewater treatment plant model loaded dynamically with React Three Fiber and Drei's <code className="text-cyan-400">useGLTF</code> hook. Lightweight visual overlays illustrate water flow dynamics, tank liquid levels, biological aeration bubbling, and mechanical neutralization agitation.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono text-slate-300 mb-4">
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 flex flex-col">
                  <span className="text-slate-400 text-[11px]">Asset Source</span>
                  <span className="text-white font-semibold mt-1">/models/pharma_wastewater.glb</span>
                  <span className="text-[10px] text-emerald-400 mt-1">glTF 2.0 Binary Format</span>
                </div>
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 flex flex-col">
                  <span className="text-slate-400 text-[11px]">Surface Shading</span>
                  <span className="text-white font-semibold mt-1">Industrial Metallic Grey</span>
                  <span className="text-[10px] text-cyan-400 mt-1">Metalness: 0.65 | Roughness: 0.35</span>
                </div>
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 flex flex-col">
                  <span className="text-slate-400 text-[11px]">Water Flow Dynamics</span>
                  <span className="text-white font-semibold mt-1">Sequential Stream</span>
                  <span className="text-[10px] text-cyan-400 mt-1">Inlet → EQ → NT → AT → FU → TW → Outlet</span>
                </div>
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 flex flex-col">
                  <span className="text-slate-400 text-[11px]">Progression Colors</span>
                  <span className="text-white font-semibold mt-1">Qualitative Simulation</span>
                  <span className="text-[10px] text-cyan-400 mt-1">Dark Blue-Grey → Bright Clean Cyan</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between pt-4 border-t border-slate-800">
                <span className="text-[11px] text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5" />
                  3D GLB Model Successfully Loaded & Active
                </span>
                <button
                  onClick={() => setViewMode('3d')}
                  className="px-4 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow-lg shadow-cyan-900/30 transition-all"
                >
                  Return to 3D Viewport
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
