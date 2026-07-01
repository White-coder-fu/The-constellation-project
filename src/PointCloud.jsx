import { useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export default function PointCloud({
  messages,
  setHoveredMessage
}) {
  const pointsRef = useRef();

  const { mouse, camera } = useThree();

  const raycaster = useMemo(
    () => new THREE.Raycaster(),
    []
  );

  /*
   * Important for point raycasting.
   * Increase if stars are hard to hover.
   * 
   */
  raycaster.params.Points.threshold = 1;

  const canvas = document.createElement("canvas");
canvas.width = 64;
canvas.height = 64;

const ctx = canvas.getContext("2d");

const gradient =
  ctx.createRadialGradient(
    32,32,0,
    32,32,32
  );
gradient.addColorStop(0, "rgba(255,255,255,1)");
gradient.addColorStop(0.4, "rgba(255,255,255,0.7)");
gradient.addColorStop(1, "rgba(255,255,255,0)");
ctx.fillStyle = gradient;
ctx.fillRect(0,0,64,64);

const texture =
  new THREE.CanvasTexture(canvas);

  const positions = useMemo(() => {
    const array = new Float32Array(
      messages.length * 3
    );

    messages.forEach((msg, i) => {
      array[i * 3] = msg.position[0];
      array[i * 3 + 1] = msg.position[1];
      array[i * 3 + 2] = msg.position[2];
    });

    return array;
  }, [messages]);

  useFrame(() => {
    if (!pointsRef.current) return;

    raycaster.setFromCamera(
      mouse,
      camera
    );

    const intersects =
      raycaster.intersectObject(
        pointsRef.current
      );
      

    if (intersects.length > 0) {
      const index = intersects[0].index;
      

      setHoveredMessage(
        messages[index]
      );
      console.log("hovered",messages[index])
    } else {
      setHoveredMessage(null);
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={messages.length}
          itemSize={3}
        />
      </bufferGeometry>

      <pointsMaterial
    map={texture}
    transparent
    alphaTest={0.01}
    depthWrite={false}
    size={0.8}
    color="white"
    sizeAttenuation
/>
    </points>
  );
}