"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { LANDMARKS, mapProgress, type Vec3 } from "@/lib/city";
import { useLocale } from "@/context/LocaleContext";

/**
 * A miniature city laid out like a paper map. Scrolling flies the camera from
 * a top-down "z11" overview into each district, one per page section.
 * Tiny robots stroll the streets; click one and it hops and waves.
 */

const C = {
  paper: "#efe8d8",
  paperDark: "#e4dac4",
  block: "#e9e0cc",
  road: "#fbf6ea",
  roadEdge: "#d9cbb0",
  water: "#8fbccc",
  waterDeep: "#6fa3b6",
  park: "#b5cf94",
  parkDark: "#86ab62",
  ink: "#2b2620",
  accent: "#d65f3a",
  walls: ["#f3ecdf", "#e8dcc5", "#f0e2cf", "#dfe5e2", "#efe6d2"],
  roofs: ["#c7684a", "#d9a441", "#5f8f88", "#b9b2a3", "#8e6f5a"],
};

const BLOCK = 6;
const ROAD = 1.4;
const STEP = BLOCK + ROAD;
const N = 4; // blocks from centre each way
const HALF = N * STEP;

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** River x position for a given z (a lazy bend on the east side). */
const riverX = (z: number) => 20 + Math.sin(z / 9) * 3.2;
const RIVER_W = 4.2;

function inRiver(x: number, z: number, pad = 0) {
  return Math.abs(x - riverX(z)) < RIVER_W / 2 + pad;
}

function nearLandmark(x: number, z: number, r = 3.6) {
  return LANDMARKS.some((l) => l.id !== "hero" && Math.hypot(l.at[0] - x, l.at[2] - z) < r);
}

const PARKS: { x: number; z: number; w: number; d: number }[] = [
  { x: -8.5, z: -3.5, w: 5, d: 5 },
  { x: 6.2, z: 7.5, w: 5.4, d: 4.6 },
  { x: -23, z: -20, w: 6, d: 6 },
];

function inPark(x: number, z: number) {
  return PARKS.some((p) => Math.abs(p.x - x) < p.w / 2 + 0.4 && Math.abs(p.z - z) < p.d / 2 + 0.4);
}

/* ---------- ground, roads, water ---------- */

function Ground() {
  const river = useMemo(() => {
    const left: THREE.Vector2[] = [];
    const right: THREE.Vector2[] = [];
    for (let z = -60; z <= 60; z += 2) {
      left.push(new THREE.Vector2(riverX(z) - RIVER_W / 2, z));
      right.push(new THREE.Vector2(riverX(z) + RIVER_W / 2, z));
    }
    const shape = new THREE.Shape([...left, ...right.reverse()]);
    return new THREE.ShapeGeometry(shape);
  }, []);

  const roads = useMemo(() => {
    const out: { pos: Vec3; size: [number, number] }[] = [];
    for (let i = -N; i <= N; i++) {
      const c = i * STEP - ROAD / 2 + ROAD / 2;
      out.push({ pos: [c, 0.01, 0], size: [ROAD, HALF * 2 + 8] });
      out.push({ pos: [0, 0.012, c], size: [HALF * 2 + 8, ROAD] });
    }
    return out;
  }, []);

  return (
    <group>
      {/* Paper sheet */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[260, 260]} />
        <meshStandardMaterial color={C.paper} roughness={1} />
      </mesh>
      {/* Graticule, like a printed map grid */}
      <gridHelper args={[260, 26, "#d8ccb3", "#e2d8c3"]} position={[0, -0.01, 0]} />
      {/* City base */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[HALF * 2 + 8, HALF * 2 + 8]} />
        <meshStandardMaterial color={C.block} roughness={1} />
      </mesh>
      {roads.map((r, i) => (
        <group key={i}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={r.pos} receiveShadow>
            <planeGeometry args={[r.size[0] + 0.25, r.size[1] + 0.25]} />
            <meshStandardMaterial color={C.roadEdge} roughness={1} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[r.pos[0], r.pos[1] + 0.004, r.pos[2]]} receiveShadow>
            <planeGeometry args={r.size} />
            <meshStandardMaterial color={C.road} roughness={1} />
          </mesh>
        </group>
      ))}
      {/* River */}
      <mesh geometry={river} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <meshStandardMaterial color={C.water} roughness={0.35} metalness={0.05} side={THREE.DoubleSide} />
      </mesh>
      {/* Parks */}
      {PARKS.map((p, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[p.x, 0.025, p.z]} receiveShadow>
          <planeGeometry args={[p.w, p.d]} />
          <meshStandardMaterial color={C.park} roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- generic buildings and trees ---------- */

function Buildings() {
  const items = useMemo(() => {
    const rand = mulberry32(1987);
    const out: { pos: Vec3; size: Vec3; wall: string; roof: string; peaked: boolean }[] = [];
    for (let bx = -N; bx < N; bx++) {
      for (let bz = -N; bz < N; bz++) {
        const x0 = bx * STEP + ROAD / 2;
        const z0 = bz * STEP + ROAD / 2;
        // 2x2 lots per block
        for (const [lx, lz] of [
          [0.25, 0.25],
          [0.75, 0.25],
          [0.25, 0.75],
          [0.75, 0.75],
        ]) {
          const x = x0 + lx * BLOCK;
          const z = z0 + lz * BLOCK;
          if (inRiver(x, z, 1.8) || nearLandmark(x, z) || inPark(x, z)) continue;
          if (rand() < 0.12) continue;
          // Low-rise around each district so the landmark stays in view;
          // a small downtown away from the districts gets the tall ones.
          const nearest = Math.min(...LANDMARKS.slice(1).map((l) => Math.hypot(l.at[0] - x, l.at[2] - z)));
          const downtown = 1 - Math.min(1, Math.hypot(x - 8, z - 1) / 12);
          const lowCap = nearest < 9 ? 1.5 : 99;
          const h = Math.min(lowCap, 0.8 + rand() * 1.4 + downtown * (2 + rand() * 4));
          const w = 1.6 + rand() * 0.9;
          const d = 1.6 + rand() * 0.9;
          out.push({
            pos: [x, h / 2, z],
            size: [w, h, d],
            wall: C.walls[Math.floor(rand() * C.walls.length)],
            roof: C.roofs[Math.floor(rand() * C.roofs.length)],
            peaked: h < 1.8 && rand() < 0.6,
          });
        }
      }
    }
    return out;
  }, []);

  const trees = useMemo(() => {
    const rand = mulberry32(42);
    const out: Vec3[] = [];
    for (const p of PARKS) {
      for (let i = 0; i < 9; i++) {
        out.push([p.x + (rand() - 0.5) * (p.w - 1), 0, p.z + (rand() - 0.5) * (p.d - 1)]);
      }
    }
    // street trees along the river bank
    for (let z = -30; z <= 30; z += 3.2) out.push([riverX(z) - RIVER_W / 2 - 0.9, 0, z]);
    return out;
  }, []);

  return (
    <group>
      {items.map((b, i) => (
        <group key={i} position={b.pos}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={b.size} />
            <meshStandardMaterial color={b.wall} roughness={0.9} />
          </mesh>
          {b.peaked ? (
            <mesh position={[0, b.size[1] / 2 + 0.35, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
              <coneGeometry args={[Math.max(b.size[0], b.size[2]) * 0.74, 0.7, 4]} />
              <meshStandardMaterial color={b.roof} roughness={0.8} />
            </mesh>
          ) : (
            <mesh position={[0, b.size[1] / 2 + 0.06, 0]} castShadow>
              <boxGeometry args={[b.size[0] + 0.08, 0.12, b.size[2] + 0.08]} />
              <meshStandardMaterial color={b.roof} roughness={0.8} />
            </mesh>
          )}
        </group>
      ))}
      {trees.map((t, i) => (
        <group key={`t${i}`} position={t}>
          <mesh position={[0, 0.25, 0]}>
            <cylinderGeometry args={[0.07, 0.09, 0.5, 6]} />
            <meshStandardMaterial color="#8a6a4c" />
          </mesh>
          <mesh position={[0, 0.75, 0]} castShadow>
            <sphereGeometry args={[0.42, 10, 8]} />
            <meshStandardMaterial color={i % 3 ? C.parkDark : "#9cbd73"} roughness={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ---------- landmarks (one per section) ---------- */

function Mat({ c, r = 0.85 }: { c: string; r?: number }) {
  return <meshStandardMaterial color={c} roughness={r} />;
}

function LandmarkModel({ id }: { id: string }) {
  switch (id) {
    case "about": // small house with a café awning
      return (
        <group>
          <mesh position={[0, 0.9, 0]} castShadow><boxGeometry args={[2.6, 1.8, 2.2]} /><Mat c="#f6efe2" /></mesh>
          <mesh position={[0, 2.25, 0]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[2.1, 1.1, 4]} /><Mat c={C.accent} /></mesh>
          <mesh position={[0.7, 2.4, 0.3]} castShadow><boxGeometry args={[0.35, 0.9, 0.35]} /><Mat c="#a99f8f" /></mesh>
          <mesh position={[0, 0.95, 1.25]} rotation={[0.5, 0, 0]}><boxGeometry args={[2.2, 0.06, 0.7]} /><Mat c="#e7b44a" /></mesh>
          <mesh position={[-0.6, 0.6, 1.11]}><boxGeometry args={[0.5, 0.9, 0.04]} /><Mat c="#6b5845" /></mesh>
          <mesh position={[0.5, 0.9, 1.11]}><boxGeometry args={[0.7, 0.5, 0.04]} /><Mat c="#a9cdd8" r={0.3} /></mesh>
        </group>
      );
    case "skills": // workshop with saw-tooth roof
      return (
        <group>
          <mesh position={[0, 0.8, 0]} castShadow><boxGeometry args={[3.6, 1.6, 2.6]} /><Mat c="#e6dccb" /></mesh>
          {[-1.2, 0, 1.2].map((x) => (
            <mesh key={x} position={[x, 1.85, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.55, 0.55, 2.6, 3]} />
              <Mat c="#5f8f88" />
            </mesh>
          ))}
          <mesh position={[1.4, 2.2, -0.9]} castShadow><cylinderGeometry args={[0.18, 0.22, 2.2, 10]} /><Mat c="#b55a3c" /></mesh>
        </group>
      );
    case "case-studies": // lab with survey tower and dish
      return (
        <group>
          <mesh position={[0, 0.7, 0]} castShadow><boxGeometry args={[2.8, 1.4, 2.4]} /><Mat c="#eef0ec" /></mesh>
          <mesh position={[0.9, 2.6, 0]} castShadow><cylinderGeometry args={[0.12, 0.3, 3.8, 4]} /><Mat c="#8c8479" /></mesh>
          <mesh position={[0.9, 4.4, 0.15]} rotation={[-0.7, 0, 0]} castShadow><sphereGeometry args={[0.6, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2.4]} /><meshStandardMaterial color="#f7f3ea" side={THREE.DoubleSide} /></mesh>
          <mesh position={[-0.6, 1.5, 0]}><boxGeometry args={[1, 0.2, 1]} /><Mat c={C.accent} /></mesh>
        </group>
      );
    case "projects": // office tower
      return (
        <group>
          <mesh position={[0, 3, 0]} castShadow><boxGeometry args={[2.4, 6, 2.4]} /><Mat c="#dfe5e2" /></mesh>
          {Array.from({ length: 9 }, (_, i) => (
            <mesh key={i} position={[0, 0.7 + i * 0.6, 1.21]}><boxGeometry args={[2, 0.22, 0.02]} /><Mat c="#7fa7b4" r={0.3} /></mesh>
          ))}
          <mesh position={[0, 6.15, 0]}><boxGeometry args={[2.5, 0.3, 2.5]} /><Mat c={C.ink} /></mesh>
        </group>
      );
    case "experience": // train station with a short track
      return (
        <group>
          <mesh position={[0, 0.6, 0]} castShadow><boxGeometry args={[3.2, 1.2, 1.6]} /><Mat c="#f1e6d0" /></mesh>
          <mesh position={[0, 1.35, 0]} castShadow><boxGeometry args={[3.6, 0.2, 2]} /><Mat c="#8e6f5a" /></mesh>
          <mesh position={[0, 1.8, 0.81]}><cylinderGeometry args={[0.32, 0.32, 0.05, 20]} /><Mat c="#fbf6ea" /></mesh>
          {[-0.45, 0.45].map((dz) => (
            <mesh key={dz} position={[0, 0.04, 1.7 + dz * 0.4]}><boxGeometry args={[9, 0.05, 0.08]} /><Mat c="#6b5f52" /></mesh>
          ))}
          <mesh position={[-1.8, 0.3, 1.7]} castShadow><boxGeometry args={[1.6, 0.55, 0.6]} /><Mat c={C.accent} /></mesh>
        </group>
      );
    case "credentials": // campus hall with columns
      return (
        <group>
          <mesh position={[0, 0.15, 0]}><boxGeometry args={[3.6, 0.3, 2.6]} /><Mat c="#e2d6c0" /></mesh>
          {[-1.3, -0.45, 0.45, 1.3].map((x) => (
            <mesh key={x} position={[x, 0.95, 1]} castShadow><cylinderGeometry args={[0.14, 0.14, 1.3, 10]} /><Mat c="#fbf6ea" /></mesh>
          ))}
          <mesh position={[0, 0.95, -0.2]} castShadow><boxGeometry args={[3.2, 1.3, 1.8]} /><Mat c="#f1e9da" /></mesh>
          <mesh position={[0, 1.85, 0.3]} rotation={[0, 0, 0]} castShadow><cylinderGeometry args={[0.01, 1.9, 0.6, 4, 1, false, Math.PI / 4]} /><Mat c="#5f8f88" /></mesh>
        </group>
      );
    case "contact": // post office with mailbox
      return (
        <group>
          <mesh position={[0, 0.8, 0]} castShadow><boxGeometry args={[2.6, 1.6, 2]} /><Mat c="#f6efe2" /></mesh>
          <mesh position={[0, 1.7, 0]} castShadow><boxGeometry args={[2.8, 0.2, 2.2]} /><Mat c="#d9a441" /></mesh>
          <mesh position={[1.7, 0.5, 1.2]} castShadow><boxGeometry args={[0.4, 1, 0.4]} /><Mat c={C.accent} /></mesh>
          <mesh position={[1.7, 1.05, 1.2]}><cylinderGeometry args={[0.2, 0.2, 0.4, 12, 1, false, 0, Math.PI]} /><Mat c={C.accent} /></mesh>
        </group>
      );
    default:
      return null;
  }
}

function Landmarks({ active }: { active: number }) {
  const { t } = useLocale();
  return (
    <group>
      {LANDMARKS.slice(1).map((l, i) => {
        const isActive = Math.round(active) === i + 1;
        return (
          <group key={l.id} position={l.at}>
            {/* plot */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
              <circleGeometry args={[3.1, 40]} />
              <meshStandardMaterial color={isActive ? "#f6ead2" : C.paperDark} roughness={1} />
            </mesh>
            <LandmarkModel id={l.id} />
            <Html position={[0, 7.2, 0]} center zIndexRange={[10, 0]}>
              <div
                className={`pointer-events-none select-none whitespace-nowrap border px-2 py-0.5 text-[13px] font-semibold tracking-wide transition-colors ${
                  isActive ? "border-ink bg-ink text-paper" : "border-ink/30 bg-paper/90 text-ink"
                }`}
              >
                <span className="mr-1.5 tabular-nums opacity-60">{String(i + 1).padStart(2, "0")}</span>
                {t(l.labelKey)}
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

/* ---------- walking robots ---------- */

type Route = THREE.CurvePath<THREE.Vector3>;

function loopRoute(points: [number, number][]): Route {
  const path = new THREE.CurvePath<THREE.Vector3>();
  for (let i = 0; i < points.length; i++) {
    const a = points[i];
    const b = points[(i + 1) % points.length];
    path.add(new THREE.LineCurve3(new THREE.Vector3(a[0], 0, a[1]), new THREE.Vector3(b[0], 0, b[1])));
  }
  return path;
}

/** Street corner coordinate for grid line i (offset to one side of the road). */
const S = (i: number, side = 0.35) => i * STEP + side;

const ROUTES: { pts: [number, number][]; speed: number; color: string; offset: number }[] = [
  { pts: [[S(-2), S(-2)], [S(0), S(-2)], [S(0), S(0)], [S(-2), S(0)]], speed: 0.9, color: "#d65f3a", offset: 0 },
  { pts: [[S(-3, -0.35), S(1)], [S(-1, -0.35), S(1)], [S(-1, -0.35), S(3)], [S(-3, -0.35), S(3)]], speed: 0.8, color: "#d9a441", offset: 0.3 },
  { pts: [[S(0), S(-3)], [S(2), S(-3)], [S(2), S(-1)], [S(0), S(-1)]], speed: 1, color: "#5f8f88", offset: 0.55 },
  { pts: [[S(-4), S(-1, -0.35)], [S(1), S(-1, -0.35)], [S(1), S(2, -0.35)], [S(-4), S(2, -0.35)]], speed: 1.1, color: "#8e6f5a", offset: 0.15 },
  { pts: [[S(0, -0.35), S(1)], [S(2, -0.35), S(1)], [S(2, -0.35), S(3)], [S(0, -0.35), S(3)]], speed: 0.85, color: "#c7684a", offset: 0.7 },
  { pts: [[S(-3), S(-4)], [S(-1), S(-4)], [S(-1), S(-2, -0.35)], [S(-3), S(-2, -0.35)]], speed: 0.95, color: "#5f8f88", offset: 0.4 },
];

function Robot({ route, speed, color, offset, calm }: { route: Route; speed: number; color: string; offset: number; calm: boolean }) {
  const root = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const legL = useRef<THREE.Mesh>(null);
  const legR = useRef<THREE.Mesh>(null);
  const arm = useRef<THREE.Mesh>(null);
  const hopUntil = useRef(0);
  const clock = useRef(0);
  const length = useMemo(() => route.getLength(), [route]);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const ahead = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock: c }, dt) => {
    clock.current = c.elapsedTime;
    const t = c.elapsedTime;
    const hopping = t < hopUntil.current;
    const move = calm || hopping ? 0 : speed;
    const u = ((offset + (t * move) / length) % 1 + 1) % 1;
    route.getPointAt(u, tmp);
    route.getPointAt((u + 0.002) % 1, ahead);
    if (root.current) {
      root.current.position.x = tmp.x;
      root.current.position.z = tmp.z;
      const heading = Math.atan2(ahead.x - tmp.x, ahead.z - tmp.z);
      let diff = heading - root.current.rotation.y;
      diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      root.current.rotation.y += diff * Math.min(1, dt * 10);
    }
    const step = calm ? 0 : Math.sin(t * 9 * speed);
    if (body.current) {
      const hopY = hopping ? Math.sin(((hopUntil.current - t) / 0.9) * Math.PI) * 0.6 : 0;
      body.current.position.y = Math.abs(step) * 0.04 + hopY;
    }
    if (legL.current) legL.current.rotation.x = move ? step * 0.5 : 0;
    if (legR.current) legR.current.rotation.x = move ? -step * 0.5 : 0;
    if (arm.current) arm.current.rotation.z = hopping ? -2.4 + Math.sin(t * 16) * 0.3 : -0.1;
  });

  const onClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    hopUntil.current = clock.current + 0.9;
  };

  return (
    <group ref={root} scale={0.85}>
      <group ref={body} onClick={onClick}>
        {/* legs */}
        <mesh ref={legL} position={[-0.13, 0.22, 0]}>
          <boxGeometry args={[0.12, 0.36, 0.12]} />
          <Mat c="#3e3830" />
        </mesh>
        <mesh ref={legR} position={[0.13, 0.22, 0]}>
          <boxGeometry args={[0.12, 0.36, 0.12]} />
          <Mat c="#3e3830" />
        </mesh>
        {/* body */}
        <mesh position={[0, 0.62, 0]} castShadow>
          <boxGeometry args={[0.5, 0.48, 0.36]} />
          <Mat c={color} r={0.6} />
        </mesh>
        {/* waving arm */}
        <mesh ref={arm} position={[0.3, 0.75, 0]}>
          <boxGeometry args={[0.09, 0.34, 0.09]} />
          <Mat c="#f6efe2" />
        </mesh>
        {/* head */}
        <mesh position={[0, 1.08, 0]} castShadow>
          <boxGeometry args={[0.6, 0.44, 0.48]} />
          <Mat c="#fbf6ea" r={0.5} />
        </mesh>
        <mesh position={[0, 1.07, 0.245]}>
          <boxGeometry args={[0.46, 0.28, 0.02]} />
          <Mat c="#2b2620" r={0.3} />
        </mesh>
        {[-0.1, 0.1].map((x) => (
          <mesh key={x} position={[x, 1.09, 0.26]}>
            <boxGeometry args={[0.06, 0.1, 0.01]} />
            <meshStandardMaterial color="#b8f0cf" emissive="#b8f0cf" emissiveIntensity={0.8} />
          </mesh>
        ))}
        <mesh position={[0, 1.42, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.24, 6]} />
          <Mat c="#3e3830" />
        </mesh>
        <mesh position={[0, 1.56, 0]}>
          <sphereGeometry args={[0.06, 10, 8]} />
          <meshStandardMaterial color={C.accent} emissive={C.accent} emissiveIntensity={0.4} />
        </mesh>
      </group>
    </group>
  );
}

const BOT_COLORS = ["#d65f3a", "#d9a441", "#5f8f88", "#8e6f5a", "#c7684a", "#6f9a4f", "#5f9db5"];

/** One stroller per district, walking the four streets around its block. */
function districtRoutes() {
  return LANDMARKS.slice(1).map((l, i) => {
    const bx = Math.floor(l.at[0] / STEP);
    const bz = Math.floor(l.at[2] / STEP);
    const pts: [number, number][] = [
      [S(bx), S(bz)],
      [S(bx + 1, -0.35), S(bz)],
      [S(bx + 1, -0.35), S(bz + 1, -0.35)],
      [S(bx), S(bz + 1, -0.35)],
    ];
    return { pts, speed: 0.75 + (i % 3) * 0.12, color: BOT_COLORS[i % BOT_COLORS.length], offset: (i * 0.37) % 1 };
  });
}

function Robots({ calm }: { calm: boolean }) {
  const routes = useMemo(
    () => [...ROUTES, ...districtRoutes()].map((r) => ({ ...r, route: loopRoute(r.pts) })),
    []
  );
  return (
    <group position={[0, 0.02, 0]}>
      {routes.map((r, i) => (
        <Robot key={i} route={r.route} speed={r.speed} color={r.color} offset={r.offset} calm={calm} />
      ))}
    </group>
  );
}

/* ---------- camera rig ---------- */

const easeInOut = (x: number) => x * x * (3 - 2 * x);

function CameraRig({ calm, onActive }: { calm: boolean; onActive: (n: number) => void }) {
  const size = useThree((st) => st.size);
  const posRef = useRef(new THREE.Vector3());
  const targetRef = useRef(new THREE.Vector3());
  const curTarget = useRef(new THREE.Vector3(0, 0, 0));
  const lastActive = useRef(-1);
  const stops = useMemo(
    () =>
      LANDMARKS.map((l) => ({
        pos: new THREE.Vector3(l.at[0] + l.cam[0], l.cam[1], l.at[2] + l.cam[2]),
        target: new THREE.Vector3(l.at[0], l.id === "hero" ? 0 : 1.2, l.at[2]),
      })),
    []
  );

  const lastSize = useRef("");

  useFrame((state, dt) => {
    // Desktop: push the subject to the right so the text column stays clear.
    const key = `${size.width}x${size.height}`;
    if (key !== lastSize.current) {
      lastSize.current = key;
      const cam = state.camera as THREE.PerspectiveCamera;
      if (size.width >= 1024) cam.setViewOffset(size.width, size.height, -size.width * 0.18, 0, size.width, size.height);
      // Phones: lift the subject into the strip above the reading panel.
      else cam.setViewOffset(size.width, size.height, 0, size.height * 0.3, size.width, size.height);
      cam.updateProjectionMatrix();
    }
    const p = Math.min(mapProgress.get(), stops.length - 1);
    const i = Math.floor(p);
    const frac = p - i;
    const pos = posRef.current;
    const target = targetRef.current;
    // Hold on a district while its section is read, then fly to the next.
    const k = i === 0 ? easeInOut(frac) : easeInOut(Math.max(0, (frac - 0.55) / 0.45));
    const a = stops[i];
    const b = stops[Math.min(i + 1, stops.length - 1)];
    pos.lerpVectors(a.pos, b.pos, k);
    target.lerpVectors(a.target, b.target, k);
    // Arc upwards mid-flight so the hop reads as "zoom out, pan, zoom in".
    if (i > 0) pos.y += Math.sin(k * Math.PI) * 9;

    const damp = calm ? 1 : 1 - Math.exp(-dt * 3.2);
    state.camera.position.lerp(pos, damp);
    curTarget.current.lerp(target, damp);
    state.camera.lookAt(curTarget.current);

    const active = Math.round(p);
    if (active !== lastActive.current) {
      lastActive.current = active;
      onActive(active);
    }
  });
  return null;
}

export default function CityScene() {
  const [calm, setCalm] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setCalm(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  return (
    <Canvas
      shadows
      dpr={[1, 1.6]}
      camera={{ position: [0, 135, 28], fov: 30, near: 0.5, far: 500 }}
      gl={{ antialias: true }}
      onCreated={({ scene }) => {
        scene.background = new THREE.Color(C.paper);
        scene.fog = new THREE.Fog(C.paper, 150, 320);
      }}
    >
      <ambientLight intensity={0.75} />
      <hemisphereLight args={["#fff8ec", "#d9cbb0", 0.5]} />
      <directionalLight
        position={[30, 50, 20]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-45}
        shadow-camera-right={45}
        shadow-camera-top={45}
        shadow-camera-bottom={-45}
        shadow-bias={-0.0005}
      />
      <Ground />
      <Buildings />
      <Landmarks active={active} />
      <Robots calm={calm} />
      <CameraRig calm={calm} onActive={setActive} />
    </Canvas>
  );
}
