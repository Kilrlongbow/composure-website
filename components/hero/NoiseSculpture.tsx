"use client";

// The Composure mark as a solid, extruded object. The form holds still while
// noise contours flow across its surface — staying yourself in the noise.
// Drag to turn it; engaging stirs the noise.

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

// Ashima Arts 3D simplex noise (MIT)
const SIMPLEX = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const vertexShader = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
varying vec3 vPos;
void main() {
  vPos = position;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vView = -mv.xyz;
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * mv;
}`;

const fragmentShader = /* glsl */ `
uniform float uTime;
uniform float uStir;
uniform vec3 uBase;
uniform vec3 uLine;
varying vec3 vNormal;
varying vec3 vView;
varying vec3 vPos;
${SIMPLEX}
void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(vView);
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.2);
  float light = 0.55 + 0.45 * max(dot(N, normalize(vec3(0.4, 0.7, 0.6))), 0.0);

  // Contour lines of a drifting noise field, like ink moving across stone.
  vec3 q = vPos * (0.9 + uStir * 0.25);
  float n = snoise(q + vec3(uTime * 0.07, uTime * 0.05, uTime * 0.11));
  n += 0.4 * snoise(q * 2.3 - uTime * 0.12);
  float f = n * (6.0 + uStir * 3.0);
  float d = abs(fract(f) - 0.5);
  float line = 1.0 - smoothstep(0.0, fwidth(f) * 1.3, d);

  vec3 col = uBase * light;
  col = mix(col, uLine, line * (0.55 + fresnel * 0.4));
  col = mix(col, uLine, fresnel * 0.25);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;

const SIZE = 2.5;
const DEPTH = 0.32;

/** Triangle in mark coordinates (0–1, y down) → centred three.js shape. */
function triangle(points: [number, number][]) {
  const shape = new THREE.Shape();
  points.forEach(([x, y], i) => {
    const px = (x - 0.5) * SIZE;
    const py = (0.5 - y) * SIZE;
    if (i === 0) shape.moveTo(px, py);
    else shape.lineTo(px, py);
  });
  shape.closePath();
  return shape;
}

const extrude = { depth: DEPTH, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.035, bevelSegments: 4 };

function useMarkMaterial(base: string, line: string) {
  return useMemo(
    () => ({
      uTime: { value: 6 },
      uStir: { value: 0 },
      uBase: { value: new THREE.Color(base) },
      uLine: { value: new THREE.Color(line) },
    }),
    [base, line],
  );
}

function MarkObject({ still, interactive }: { still: boolean; interactive: boolean }) {
  const engaged = useRef(false);
  const group = useRef<THREE.Group>(null);
  const big = useRef<THREE.ShaderMaterial>(null);
  const small = useRef<THREE.ShaderMaterial>(null);
  const invalidate = useThree((s) => s.invalidate);

  const shapes = useMemo(
    () => ({
      big: triangle([
        [0, 0],
        [1, 0],
        [0, 1],
      ]),
      small: triangle([
        [0.53, 0.53],
        [1, 0.53],
        [0.53, 1],
      ]),
    }),
    [],
  );
  const bigUniforms = useMarkMaterial("#1d1d1d", "#f1eee7");
  const smallUniforms = useMarkMaterial("#b42c26", "#f1b9a8");

  useFrame((_, delta) => {
    if (still) return;
    for (const m of [big.current, small.current]) {
      if (!m) continue;
      m.uniforms.uTime.value += delta * (1 + m.uniforms.uStir.value * 2);
      const target = engaged.current ? 1 : 0;
      m.uniforms.uStir.value += (target - m.uniforms.uStir.value) * Math.min(1, delta * 2.5);
    }
    if (group.current) {
      const t = big.current?.uniforms.uTime.value ?? 0;
      group.current.rotation.y = Math.sin(t * 0.18) * 0.45;
      group.current.rotation.x = Math.sin(t * 0.13) * 0.12;
    }
  });

  return (
    <>
      <group ref={group}>
        <group position={[0, 0, -DEPTH / 2]}>
          <mesh>
            <extrudeGeometry args={[shapes.big, extrude]} />
            <shaderMaterial
              ref={big}
              vertexShader={vertexShader}
              fragmentShader={fragmentShader}
              uniforms={bigUniforms}
            />
          </mesh>
          {/* The smaller triangle sits slightly forward, following the first */}
          <mesh position={[0, 0, 0.12]}>
            <extrudeGeometry args={[shapes.small, extrude]} />
            <shaderMaterial
              ref={small}
              vertexShader={vertexShader}
              fragmentShader={fragmentShader}
              uniforms={smallUniforms}
            />
          </mesh>
        </group>
      </group>
      {interactive && (
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          rotateSpeed={0.55}
          onStart={() => {
            engaged.current = true;
            invalidate();
          }}
          onEnd={() => {
            engaged.current = false;
          }}
        />
      )}
    </>
  );
}

export default function NoiseSculpture({
  still = false,
  interactive = true,
}: {
  still?: boolean;
  interactive?: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.2], fov: 40 }}
      frameloop={still ? "demand" : "always"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-label="The Composure mark as a 3D object — drag to turn it"
      role="img"
      className={interactive ? "cursor-grab active:cursor-grabbing" : undefined}
      style={interactive ? undefined : { pointerEvents: "none" }}
    >
      <MarkObject still={still} interactive={interactive} />
    </Canvas>
  );
}
