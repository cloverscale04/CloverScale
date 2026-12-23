"use client";

import { type ReactNode, Suspense } from "react";
import { Canvas, type CanvasProps } from "@react-three/fiber";
import { Preload } from "@react-three/drei";
import { cn } from "@/lib/utils";

interface ThreeCanvasProps extends Omit<CanvasProps, "children"> {
  children: ReactNode;
  className?: string;
}

/**
 * Client-side React Three Fiber canvas wrapper with sensible defaults and Drei preloading.
 */
export function ThreeCanvas({
  children,
  className,
  dpr = [1, 2],
  camera = { position: [0, 0, 5], fov: 45 },
  gl = { antialias: true, alpha: true, powerPreference: "high-performance" },
  ...props
}: ThreeCanvasProps) {
  return (
    <div className={cn("relative h-full w-full", className)}>
      <Canvas dpr={dpr} camera={camera} gl={gl} {...props}>
        <Suspense fallback={null}>
          {children}
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
