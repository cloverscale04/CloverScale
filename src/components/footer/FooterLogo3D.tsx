"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { LOGO_3D_SHAPES, LOGO_COLOR_GRID } from "@/data/logo3dPaths";

const CLOVER_BRIGHT_GREEN = new THREE.Color("#28b008");
const CLOVER_FOREST_GREEN = new THREE.Color("#063818");

function decodeColorMask(): Uint8Array {
  const { width, height, startBit, rle } = LOGO_COLOR_GRID;
  const mask = new Uint8Array(width * height);
  let bit: number = startBit;
  let idx = 0;
  for (const run of rle) {
    mask.fill(bit, idx, idx + run);
    idx += run;
    bit = bit === 1 ? 0 : 1;
  }
  return mask;
}

function Logo3DMesh({ hovered }: { hovered: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
  }, []);

  const geometry = useMemo(() => {
    const shapes: THREE.Shape[] = LOGO_3D_SHAPES.map(({ outer, holes }) => {
      const shape = new THREE.Shape();
      outer.forEach(([x, y], idx) => {
        if (idx === 0) shape.moveTo(x, y);
        else shape.lineTo(x, y);
      });
      shape.closePath();

      holes.forEach((holePts) => {
        const hole = new THREE.Path();
        holePts.forEach(([x, y], idx) => {
          if (idx === 0) hole.moveTo(x, y);
          else hole.lineTo(x, y);
        });
        hole.closePath();
        shape.holes.push(hole);
      });

      return shape;
    });

    const geo = new THREE.ExtrudeGeometry(shapes, {
      depth: 0.3,
      bevelEnabled: true,
      bevelThickness: 0.032,
      bevelSize: 0.022,
      bevelSegments: 3,
      curveSegments: 6,
    });

    // Map each vertex (x, y) to its corresponding color in logo.png before centering
    const mask = decodeColorMask();
    const pos = geo.getAttribute("position");
    if (pos) {
      const colors = new Float32Array(pos.count * 3);
      const { width: gw, height: gh } = LOGO_COLOR_GRID;
      const normWidth = 5.6;
      const normHeight = 5.6 * (416 / 624);

      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i);
        const vy = pos.getY(i);
        const u = vx / normWidth + 0.5;
        const v = 0.5 - vy / normHeight;
        const gx = Math.min(gw - 1, Math.max(0, Math.round(u * (gw - 1))));
        const gy = Math.min(gh - 1, Math.max(0, Math.round(v * (gh - 1))));
        const c =
          mask[gy * gw + gx] === 1 ? CLOVER_BRIGHT_GREEN : CLOVER_FOREST_GREEN;
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }

      geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    }
    geo.center();
    geo.computeVertexNormals();
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group || reducedMotionRef.current) return;

    const speed = hovered ? 1.15 : 0.55;
    group.rotation.y += delta * speed;
    group.rotation.x = Math.sin(state.clock.elapsedTime * 0.7) * 0.14;
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color="#ffffff"
          vertexColors
          metalness={0.18}
          roughness={0.34}
          envMapIntensity={0.8}
        />
      </mesh>
    </group>
  );
}

/**
 * True 3D extruded & beveled CloverScale logo in the footer,
 * inspired by 3DLogoLab.png with cut-to-cut silhouette and transparent background.
 */
export function FooterLogo3D() {
  const [mounted, setMounted] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <Link
      href="/"
      aria-label="CloverScale Home"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative block h-32 w-56 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:rounded-2xl sm:h-36 sm:w-64"
    >
      {/* Subtle ambient emerald glow behind the 3D mesh */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-full opacity-45 blur-2xl transition-opacity duration-300 group-hover:opacity-80"
        style={{
          background:
            "radial-gradient(circle, rgba(52, 211, 153, 0.24) 0%, transparent 70%)",
        }}
      />

      {mounted && (
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 5.4], fov: 38 }}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: "high-performance",
          }}
          className="h-full w-full"
        >
          <ambientLight intensity={0.45} />
          <directionalLight
            position={[4, 5, 6]}
            intensity={2.2}
            color="#ffffff"
          />
          <directionalLight
            position={[-5, -2, 4]}
            intensity={1.1}
            color="#6ee7b7"
          />
          <directionalLight
            position={[0, 4, -6]}
            intensity={1.4}
            color="#d1fae5"
          />

          <Environment resolution={128}>
            <Lightformer
              form="rect"
              intensity={2.5}
              color="#ffffff"
              position={[0, 4, 4]}
              scale={[8, 3, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.8}
              color="#a7f3d0"
              position={[-5, 0, 2]}
              scale={[4, 6, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.6}
              color="#ffffff"
              position={[5, -2, -3]}
              scale={[5, 4, 1]}
              target={[0, 0, 0]}
            />
          </Environment>

          <Logo3DMesh hovered={hovered} />
        </Canvas>
      )}
    </Link>
  );
}
