


import { createRoot } from 'react-dom/client'
import { Canvas } from '@react-three/fiber'

function Three() {
  return (
    <div id="canvas-container" className='h-screen'>
      <Canvas >
        <pointLight position={[10,10,10]}/>
        
     <mesh position={[1,-2,0]}>
        <sphereGeometry />
        <meshStandardMaterial color={"hotpink"}/>
     </mesh>

      </Canvas>
    </div>
  )
}



export default Three