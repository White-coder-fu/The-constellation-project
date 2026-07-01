import { Canvas } from "@react-three/fiber";
import { Html, OrbitControls, Stars } from "@react-three/drei";

import React, { useState } from "react";
import { PointerLockControls } from "@react-three/drei";
import PointCloud from "./PointCloud";



export default function ConstellationCanvas({autor}) {


const [messages, setMessages] = useState([]);

useEffect(() => {
  fetch("/stats.json")
    .then(res => res.json())
    .then(data => {
      const filtered = data.filter((_, index) => index % 5 === 0);

      const processed = filtered.map(msg => ({
        ...msg,

        timestamp: new Date(Number(msg.timestamp)).toLocaleString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }),

        position: [
          (Math.random() -0.5) * 750,
          (Math.random()-0.5 ) * 750,
          (Math.random() -0.5) * 750,
        ],
      }));

      setMessages(processed);

       
    });

 
}, []);


  
  const [hoveredMessage,setHoveredMessage] = useState(null)
  const showStory=true
   
  const controlsRef = useRef();


  
  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      
      <Canvas camera={{ position: [0, 0, 8]}}>
        <CameraController controlsRef={controlsRef}/>
        <color attach="background" args={["#020617"]} />

        <ambientLight intensity={0.5} />

        <Stars
          radius={400}
          depth={50}
          count={10000}
          factor={4}
          fade
        />


       
        
        <PointCloud
          messages={messages}
          setHoveredMessage={
            setHoveredMessage
          }
        />

        <OrbitControls
        ref={controlsRef}
       
         
          enablePan={true}
          minDistance={4}
          maxDistance={15}
          
          enableRotate
          
         enableDamping={true}
         dampingFactor={0.05}
        />
       
      </Canvas>
    
      
     {hoveredMessage && (
        <div className="tooltip">
          <p className="text-gray-300"><span>{hoveredMessage.timestamp}</span> </p>
          <p><span>{hoveredMessage.author} : </span>{hoveredMessage.message}</p>
        </div>
      )}
 
      {/* {showStory && (
        <div>hellooo</div>
      )} */}
    </div>
  );
}

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { div } from "three/tsl";

function CameraController({controlsRef}) {
  const { camera } = useThree();


  const keys = useRef({});
  

  useEffect(() => {
    const down = (e) => {
      keys.current[e.key.toLowerCase()] = true;
    };

    const up = (e) => {
      keys.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);

    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  useFrame((_, delta) => {
    const speed = 30;

    if (keys.current["w"]){
      
    controlsRef.current.target.y += speed*delta;
    }
    

    if (keys.current["s"])
      
    controlsRef.current.target.y -= speed*delta;

    if (keys.current["a"])
      
    controlsRef.current.target.x -= speed*delta;

    if (keys.current["d"])
      
controlsRef.current.target.x += speed*delta;
    if (keys.current["arrowup"])
      
    controlsRef.current.target.z -= speed*delta;

    if (keys.current["arrowdown"])
      
    controlsRef.current.target.z += speed*delta;
  });

  

  return null;
}