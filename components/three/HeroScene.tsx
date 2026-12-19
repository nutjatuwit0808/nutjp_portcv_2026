"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { ContactShadows, Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

/**
 * Cute 3D hero scene: a small clay-style robot ("Nut-bot") on a floating
 * island, surrounded by pastel shapes.
 *
 * Interactions
 * - The head and eyes follow the pointer.
 * - The robot turns a little as the page scrolls.
 * - Click / tap the robot: it waves, smiles with ^ ^ eyes and pops hearts.
 * - Animation pauses when the hero is off screen, and is calmer when the
 *   visitor prefers reduced motion.
 */

const COLORS = {
  shell: "#ffffff",
  shellShade: "#efeaff",
  screen: "#272250",
  glow: "#8fe3c4",
  peach: "#ffb995",
  pink: "#ffb3d1",
  butter: "#ffe08a",
  sky: "#a8d4ff",
  mint: "#8fe3c4",
  accent: "#6d5efc",
  island: "#d9f3e7",
  islandSide: "#bfe8d5",
};

function useHeartGeometry() {
  return useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0.25);
    s.bezierCurveTo(0, 0.28, -0.05, 0.4, -0.2, 0.4);
    s.bezierCurveTo(-0.42, 0.4, -0.42, 0.15, -0.42, 0.15);
    s.bezierCurveTo(-0.42, 0.02, -0.3, -0.13, 0, -0.3);
    s.bezierCurveTo(0.3, -0.13, 0.42, 0.02, 0.42, 0.15);
    s.bezierCurveTo(0.42, 0.15, 0.42, 0.4, 0.2, 0.4);
    s.bezierCurveTo(0.08, 0.4, 0, 0.28, 0, 0.25);
    const g = new THREE.ExtrudeGeometry(s, {
      depth: 0.12,
      bevelEnabled: true,
      bevelSize: 0.04,
      bevelThickness: 0.04,
      bevelSegments: 3,
    });
    g.center();
    return g;
  }, []);
}

type Heart = { id: number; x: number; born: number };

function Hearts({ hearts }: { hearts: Heart[] }) {
  const geometry = useHeartGeometry();
  const refs = useRef<Map<number, THREE.Mesh>>(new Map());

  useFrame(({ clock }) => {
    const now = clock.elapsedTime;
    refs.current.forEach((mesh, id) => {
      const h = hearts.find((x) => x.id === id);
      if (!h) return;
      const t = now - h.born;
      mesh.position.set(h.x + Math.sin(t * 4 + id) * 0.08, 1.9 + t * 1.3, 0.6);
      const s = Math.min(1, t * 4) * Math.max(0, 1 - t / 1.4) * 0.45;
      mesh.scale.setScalar(Math.max(s, 0.0001));
      mesh.rotation.y = Math.sin(t * 3) * 0.4;
    });
  });

  return (
    <>
      {hearts.map((h) => (
        <mesh
          key={h.id}
          geometry={geometry}
          ref={(m) => {
            if (m) refs.current.set(h.id, m);
            else refs.current.delete(h.id);
          }}
          rotation={[0, 0, Math.PI]}
        >
          <meshStandardMaterial color={COLORS.pink} roughness={0.35} />
        </mesh>
      ))}
    </>
  );
}

function NutBot({
  calm,
  scrollRef,
}: {
  calm: boolean;
  scrollRef: React.RefObject<number>;
}) {
  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);
  const leftArm = useRef<THREE.Group>(null);
  const rightArm = useRef<THREE.Group>(null);
  const antenna = useRef<THREE.Mesh>(null);
  const [happy, setHappy] = useState(false);
  const happyRef = useRef(false);
  const happyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [hovered, setHovered] = useState(false);
  const clockRef = useRef(0);
  const nextBlink = useRef(2);

  useEffect(() => {
    return () => {
      if (happyTimer.current) clearTimeout(happyTimer.current);
    };
  }, []);

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered]);

  useFrame(({ clock, pointer }, delta) => {
    const t = clock.elapsedTime;
    clockRef.current = t;
    const scroll = scrollRef.current ?? 0;
    const happy = happyRef.current;

    if (root.current) {
      const bounce = hovered && !calm ? Math.abs(Math.sin(t * 8)) * 0.08 : 0;
      root.current.position.y = THREE.MathUtils.lerp(
        root.current.position.y,
        bounce - scroll * 0.6,
        0.15
      );
      const targetY = -0.35 + scroll * 1.6 + (calm ? 0 : Math.sin(t * 0.6) * 0.08);
      root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, targetY, 0.08);
    }

    if (head.current) {
      head.current.rotation.y = THREE.MathUtils.lerp(head.current.rotation.y, pointer.x * 0.55, 0.1);
      head.current.rotation.x = THREE.MathUtils.lerp(head.current.rotation.x, -pointer.y * 0.3, 0.1);
      head.current.rotation.z = THREE.MathUtils.lerp(
        head.current.rotation.z,
        happy ? Math.sin(t * 10) * 0.08 : 0,
        0.2
      );
    }

    if (eyes.current) {
      eyes.current.position.x = THREE.MathUtils.lerp(eyes.current.position.x, pointer.x * 0.08, 0.15);
      eyes.current.position.y = THREE.MathUtils.lerp(eyes.current.position.y, pointer.y * 0.05, 0.15);
      // Blink every few seconds.
      if (t > nextBlink.current) {
        nextBlink.current = t + 2.5 + Math.random() * 2.5;
      }
      const blinking = nextBlink.current - t > 2.35 && !happy;
      const sy = blinking ? 0.1 : 1;
      eyes.current.scale.y = THREE.MathUtils.lerp(eyes.current.scale.y, sy, 0.5);
    }

    if (rightArm.current) {
      const wave = happy ? 2.4 + Math.sin(t * 14) * 0.35 : 0.15 + (calm ? 0 : Math.sin(t * 1.5) * 0.06);
      rightArm.current.rotation.z = THREE.MathUtils.lerp(rightArm.current.rotation.z, wave, 0.2);
    }
    if (leftArm.current) {
      leftArm.current.rotation.z = THREE.MathUtils.lerp(
        leftArm.current.rotation.z,
        -0.15 + (calm ? 0 : Math.sin(t * 1.5 + 1) * 0.06),
        0.2
      );
    }
    if (antenna.current) {
      antenna.current.position.y = 0.95 + (calm ? 0 : Math.sin(t * 3) * 0.04);
      const mat = antenna.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = happy ? 1.6 : 0.6 + Math.sin(t * 2) * 0.2;
    }

    // Drop old hearts.
    if (hearts.length && hearts.every((h) => t - h.born > 1.5)) {
      setHearts([]);
    }
    void delta;
  });

  const onPoke = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const t = clockRef.current;
    happyRef.current = true;
    setHappy(true);
    if (happyTimer.current) clearTimeout(happyTimer.current);
    happyTimer.current = setTimeout(() => {
      happyRef.current = false;
      setHappy(false);
    }, 1600);
    setHearts((prev) => [
      ...prev,
      ...[-0.5, 0, 0.5].map((x, i) => ({ id: Math.round(t * 1000) + i, x, born: t + i * 0.12 })),
    ]);
  };


  return (
    <group ref={root} position={[0, 0, 0]}>
      <group
        onClick={onPoke}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        {/* Body */}
        <RoundedBox args={[1.35, 1.1, 1.05]} radius={0.32} smoothness={6} position={[0, -0.55, 0]}>
          <meshStandardMaterial color={COLORS.shell} roughness={0.55} />
        </RoundedBox>
        {/* Belly badge */}
        <RoundedBox args={[0.62, 0.42, 0.08]} radius={0.12} position={[0, -0.5, 0.53]}>
          <meshStandardMaterial color={COLORS.accent} roughness={0.4} />
        </RoundedBox>
        <mesh position={[0, -0.5, 0.58]}>
          <torusGeometry args={[0.09, 0.03, 8, 24]} />
          <meshStandardMaterial color={COLORS.butter} emissive={COLORS.butter} emissiveIntensity={0.4} />
        </mesh>

        {/* Arms (pivot at the shoulder) */}
        <group ref={leftArm} position={[-0.72, -0.25, 0]}>
          <mesh position={[0, -0.28, 0]}>
            <capsuleGeometry args={[0.13, 0.36, 8, 16]} />
            <meshStandardMaterial color={COLORS.shellShade} roughness={0.5} />
          </mesh>
        </group>
        <group ref={rightArm} position={[0.72, -0.25, 0]}>
          <mesh position={[0, -0.28, 0]}>
            <capsuleGeometry args={[0.13, 0.36, 8, 16]} />
            <meshStandardMaterial color={COLORS.shellShade} roughness={0.5} />
          </mesh>
        </group>

        {/* Head */}
        <group ref={head} position={[0, 0.55, 0]}>
          <RoundedBox args={[1.75, 1.3, 1.25]} radius={0.42} smoothness={6}>
            <meshStandardMaterial color={COLORS.shell} roughness={0.5} />
          </RoundedBox>
          {/* Ear pods */}
          {[-0.92, 0.92].map((x) => (
            <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.2, 0.2, 0.14, 24]} />
              <meshStandardMaterial color={COLORS.peach} roughness={0.45} />
            </mesh>
          ))}
          {/* Face screen */}
          <RoundedBox args={[1.38, 0.88, 0.08]} radius={0.22} position={[0, -0.02, 0.6]}>
            <meshStandardMaterial color={COLORS.screen} roughness={0.25} metalness={0.1} />
          </RoundedBox>
          {/* Eyes */}
          <group ref={eyes} position={[0, 0, 0]}>
            {[-0.3, 0.3].map((x) =>
              happy ? (
                <mesh key={x} position={[x, 0.06, 0.66]}>
                  <torusGeometry args={[0.1, 0.035, 8, 24, Math.PI]} />
                  <meshStandardMaterial color={COLORS.glow} emissive={COLORS.glow} emissiveIntensity={0.9} />
                </mesh>
              ) : (
                <mesh key={x} position={[x, 0.06, 0.66]}>
                  <capsuleGeometry args={[0.075, 0.14, 8, 16]} />
                  <meshStandardMaterial color={COLORS.glow} emissive={COLORS.glow} emissiveIntensity={0.9} />
                </mesh>
              )
            )}
            {/* Smile */}
            <mesh position={[0, -0.2, 0.66]} rotation={[0, 0, Math.PI]}>
              <torusGeometry args={[0.11, 0.028, 8, 24, Math.PI]} />
              <meshStandardMaterial color={COLORS.glow} emissive={COLORS.glow} emissiveIntensity={0.9} />
            </mesh>
          </group>
          {/* Cheeks */}
          {[-0.52, 0.52].map((x) => (
            <mesh key={x} position={[x, -0.16, 0.65]} scale={[1, 0.6, 0.3]}>
              <sphereGeometry args={[0.09, 16, 16]} />
              <meshStandardMaterial color={COLORS.pink} roughness={0.6} />
            </mesh>
          ))}
          {/* Antenna */}
          <mesh position={[0, 0.78, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 0.3, 12]} />
            <meshStandardMaterial color={COLORS.shellShade} />
          </mesh>
          <mesh ref={antenna} position={[0, 0.95, 0]}>
            <sphereGeometry args={[0.11, 24, 24]} />
            <meshStandardMaterial color={COLORS.butter} emissive={COLORS.butter} emissiveIntensity={0.6} />
          </mesh>
        </group>
      </group>

      <Hearts hearts={hearts} />
    </group>
  );
}

function Island() {
  return (
    <group position={[0, -1.35, 0]}>
      <mesh>
        <cylinderGeometry args={[1.7, 1.25, 0.45, 48]} />
        <meshStandardMaterial color={COLORS.islandSide} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.24, 0]}>
        <cylinderGeometry args={[1.72, 1.72, 0.06, 48]} />
        <meshStandardMaterial color={COLORS.island} roughness={0.7} />
      </mesh>
      {/* Tiny laptop next to the robot */}
      <group position={[1.05, 0.33, 0.45]} rotation={[0, -0.6, 0]}>
        <RoundedBox args={[0.55, 0.04, 0.38]} radius={0.02}>
          <meshStandardMaterial color="#d9d4ee" />
        </RoundedBox>
        <group position={[0, 0.02, -0.18]} rotation={[-0.35, 0, 0]}>
          <RoundedBox args={[0.55, 0.36, 0.03]} radius={0.02} position={[0, 0.18, 0]}>
            <meshStandardMaterial color="#d9d4ee" />
          </RoundedBox>
          <mesh position={[0, 0.18, 0.017]}>
            <planeGeometry args={[0.47, 0.28]} />
            <meshStandardMaterial color={COLORS.screen} emissive={COLORS.accent} emissiveIntensity={0.25} />
          </mesh>
        </group>
      </group>
      {/* Coffee cup */}
      <group position={[-1.1, 0.4, 0.35]}>
        <mesh>
          <cylinderGeometry args={[0.13, 0.11, 0.26, 24]} />
          <meshStandardMaterial color={COLORS.peach} roughness={0.5} />
        </mesh>
        <mesh position={[0.15, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.06, 0.02, 8, 16]} />
          <meshStandardMaterial color={COLORS.peach} roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
}

function FloatingShapes({ calm }: { calm: boolean }) {
  const speed = calm ? 0 : 1.4;
  // Pull the shapes inward on narrow canvases so none is cut off at the edge.
  const viewportWidth = useThree((s) => s.viewport.width);
  const k = Math.min(1, Math.max(0.55, (viewportWidth / 2 - 0.55) / 2.7));
  return (
    <>
      <Float speed={speed} rotationIntensity={1.2} floatIntensity={1.4} position={[-2.6 * k, 1.3, -0.8]}>
        <mesh>
          <torusGeometry args={[0.32, 0.13, 16, 40]} />
          <meshStandardMaterial color={COLORS.peach} roughness={0.4} />
        </mesh>
      </Float>
      <Float speed={speed} rotationIntensity={1.5} floatIntensity={1.2} position={[2.7 * k, 1.5, -1]}>
        <mesh>
          <icosahedronGeometry args={[0.34, 0]} />
          <meshStandardMaterial color={COLORS.sky} roughness={0.35} flatShading />
        </mesh>
      </Float>
      <Float speed={speed} rotationIntensity={0.8} floatIntensity={1.6} position={[2.3 * k, -0.6, 0.4]}>
        <RoundedBox args={[0.42, 0.42, 0.42]} radius={0.1}>
          <meshStandardMaterial color={COLORS.mint} roughness={0.45} />
        </RoundedBox>
      </Float>
      <Float speed={speed} rotationIntensity={0.6} floatIntensity={1.8} position={[-2.3 * k, -0.4, 0.3]}>
        <mesh>
          <sphereGeometry args={[0.24, 32, 32]} />
          <meshStandardMaterial color={COLORS.pink} roughness={0.35} />
        </mesh>
      </Float>
      <Float speed={speed} rotationIntensity={1} floatIntensity={1} position={[0.2, 2.6, -1.6]}>
        <mesh>
          <octahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial color={COLORS.butter} roughness={0.4} flatShading />
        </mesh>
      </Float>
    </>
  );
}

export default function HeroScene() {
  const wrapper = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(0);
  const [visible, setVisible] = useState(true);
  const [calm, setCalm] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setCalm(mq.matches);
    const onChange = () => setCalm(mq.matches);
    mq.addEventListener("change", onChange);

    const onScroll = () => {
      scrollRef.current = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0,
    });
    if (wrapper.current) io.observe(wrapper.current);

    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <div ref={wrapper} className="h-full w-full" aria-hidden="true">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.6, 7], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.85} />
        <hemisphereLight args={["#ffffff", "#e6defc", 0.6]} />
        <directionalLight position={[3, 5, 4]} intensity={1.4} />
        <directionalLight position={[-4, 2, -2]} intensity={0.4} color="#ffd9c7" />
        <group position={[0, 0.15, 0]}>
          <NutBot calm={calm} scrollRef={scrollRef} />
          <Island />
          <FloatingShapes calm={calm} />
        </group>
        <ContactShadows position={[0, -1.62, 0]} opacity={0.25} scale={5} blur={2.4} far={2} />
      </Canvas>
    </div>
  );
}
