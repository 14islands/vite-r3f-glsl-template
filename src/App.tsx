import "./App.css";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import fragmentShader from "./shaders/noise.glsl";

function ShaderPlane(props) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  useFrame(({ clock }) => {
    if (materialRef.current) {
      (materialRef.current.uniforms.uTime as THREE.IUniform<number>).value =
        clock.getElapsedTime();
    }
  });
  return (
    <mesh {...props}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={{ uTime: { value: 0 } }}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={fragmentShader}
      />
    </mesh>
  );
}

function App() {
  return (
    <Canvas>
      <ShaderPlane position={[0, 0, 0]} scale={5} />
    </Canvas>
  );
}

export default App;
