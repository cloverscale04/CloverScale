"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useTexture } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { LOGO_3D_SHAPES } from "@/data/logo3dPaths";

function Logo3DMesh({ hovered }: { hovered: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const angleRef = useRef(0);
  const reducedMotionRef = useRef(false);

  const texture = useTexture("/images/brand/logo-transparent.png", (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
  });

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
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.016,
      bevelSize: 0.011,
      bevelSegments: 3,
      curveSegments: 8,
    });

    geo.computeVertexNormals();

    // Map exact (u, v) coordinates from logo-transparent.png onto front, back, and sides
    const pos = geo.getAttribute("position");
    if (pos) {
      const uvs = new Float32Array(pos.count * 2);
      const normWidth = 5.6;
      const normHeight = 5.6 * (416 / 624);

      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i);
        const vy = pos.getY(i);
        const u = vx / normWidth + 0.5;
        const v = 0.5 + vy / normHeight;

        uvs[i * 2] = Math.min(1, Math.max(0, u));
        uvs[i * 2 + 1] = Math.min(1, Math.max(0, v));
      }

      geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
    }

    geo.center();
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    const mesh = meshRef.current;
    if (!group || !mesh || reducedMotionRef.current) return;

    const speed = hovered ? 0.9 : 0.42;
    angleRef.current += delta * speed;

    // Keep the un-mirrored front face oriented toward the viewer during the back half of 360° rotation
    const isBackHalf = Math.cos(angleRef.current) < 0;
    mesh.rotation.y = isBackHalf ? Math.PI : 0;

    group.rotation.y = angleRef.current;
    group.rotation.x = Math.sin(state.clock.elapsedTime * 0.65) * 0.08;
  });

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef} geometry={geometry}>
        <meshStandardMaterial
          map={texture}
          color="#ffffff"
          metalness={0.05}
          roughness={0.68}
          envMapIntensity={0.2}
        />
      </mesh>
    </group>
  );
}

/**
 * True 3D extruded CloverScale logo in the footer,
 * UV-mapped with logo-transparent.png to preserve exact brand colors and mascot details.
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
      className="group relative block h-24 w-44 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:rounded-2xl sm:h-28 sm:w-48"
    >
      {/* Subtle soft backdrop glow so dark-green CLOVERSCALE lettering remains legible on the dark footer */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-full opacity-35 blur-2xl transition-opacity duration-300 group-hover:opacity-55"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 255, 255, 0.22) 0%, rgba(52, 211, 153, 0.14) 55%, transparent 75%)",
        }}
      />

      {mounted && (
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 6.2], fov: 35 }}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: "high-performance",
          }}
          className="h-full w-full"
        >
          <ambientLight intensity={1.8} />
          <directionalLight
            position={[2, 4, 6]}
            intensity={1.15}
            color="#ffffff"
          />
          <directionalLight
            position={[-2, -2, -5]}
            intensity={0.95}
            color="#ffffff"
          />

          <Suspense fallback={null}>
            <Logo3DMesh hovered={hovered} />
          </Suspense>
        </Canvas>
      )}
    </Link>
  );
}
