import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { OrthographicCamera } from '@react-three/drei'
import { AdditiveBlending, BufferAttribute, Group, SRGBColorSpace, TextureLoader } from 'three'

const particlePositions = new Float32Array(Array.from({length: 28},(_,index)=>{
  const angle = index * 2.39996
  const radius = 1.16 + ((index*37)%41)/100
  return [Math.cos(angle)*radius, Math.sin(angle)*radius*.71, Math.sin(index*1.43)*.45]
}).flat())
const sceneSettings = {
  hero: { width: 3.15, height: 2.22, atmosphere: .62, orbitWidth: 1.41, orbitTilt: .34, surface: '#dae9ce' },
  philosophy: { width: 3.60, height: 2.56, atmosphere: .29, orbitWidth: 1.37, orbitTilt: .43, surface: '#c5d6bb' },
}

const particleAttribute = new BufferAttribute(particlePositions,3)

function Earth({map, active, small, onReady}: { map: string; active: boolean; small: boolean; onReady:(value:boolean)=>void }) {
  const settings = small ? sceneSettings.philosophy : sceneSettings.hero
  const sphere = useRef<Group>(null)
  const tilt = useRef<Group>(null)
  const orbitMarker = useRef<Group>(null)
  const orbitPhase = useRef(.65)
  const texture = useLoader(TextureLoader,map)
  const gl = useThree(state=>state.gl)
  useEffect(()=>{
    const lost=()=>onReady(false)
    const restored=()=>onReady(true)
    gl.domElement.addEventListener('webglcontextlost',lost)
    gl.domElement.addEventListener('webglcontextrestored',restored)
    onReady(true)
    return ()=>{
      gl.domElement.removeEventListener('webglcontextlost',lost)
      gl.domElement.removeEventListener('webglcontextrestored',restored)
      onReady(false)
    }
  },[gl,onReady])

  useFrame(({pointer}, delta) => {
    if (!active) return
    const step = Math.min(delta, .05)
    if (sphere.current) sphere.current.rotation.y += step * Math.PI / 28
    if (orbitMarker.current) {
      orbitPhase.current = (orbitPhase.current + step * .43) % (2 * Math.PI)
      orbitMarker.current.position.set(Math.cos(orbitPhase.current), Math.sin(orbitPhase.current), 0)
    }
    if (tilt.current && !small) {
      tilt.current.rotation.x += (pointer.y * -.12 - tilt.current.rotation.x) * .035
      tilt.current.rotation.y += (pointer.x * .13 - tilt.current.rotation.y) * .035
    }
  })
  return <group ref={tilt} >
    {!small && <points><bufferGeometry><primitive object={particleAttribute} attach="attributes-position"/></bufferGeometry><pointsMaterial size={.012} color="#e4c488" transparent opacity={.34} depthWrite={false}/></points>}
    <group ref={sphere} rotation={[0, -.64, -.13]}>
      <mesh>
        <sphereGeometry args={[1,48,32]} />
        <meshBasicMaterial color={settings.surface} map={texture} map-colorSpace={SRGBColorSpace} />
      </mesh>
      <mesh scale={1.008}>
        <sphereGeometry args={[1,48,32]} />
        <shaderMaterial transparent depthWrite={false} blending={AdditiveBlending}
          vertexShader={`varying vec3 n; varying vec3 v; void main(){vec4 p=modelViewMatrix*vec4(position,1.); n=normalize(normalMatrix*normal); v=normalize(-p.xyz); gl_Position=projectionMatrix*p;}`}
          fragmentShader={`varying vec3 n; varying vec3 v; void main(){float rim=pow(1.-max(dot(normalize(n),normalize(v)),0.),3.); gl_FragColor=vec4(.26,.70,.56,rim*${settings.atmosphere});}`} />
      </mesh>
    </group>
    <group rotation={[1.15,0,settings.orbitTilt,"ZXY"]} scale={[settings.orbitWidth,1,1]}>
      <mesh><torusGeometry args={[1,.0055,8,100]} /><meshBasicMaterial color="#e7c785" /></mesh>
      <mesh><torusGeometry args={[1,.019,8,100]} /><meshBasicMaterial color="#f5b94e" transparent opacity={.12} blending={AdditiveBlending} depthWrite={false} /></mesh>
      <group ref={orbitMarker} position={[Math.cos(.65), Math.sin(.65), 0]} scale={[.67, 1, 1]}>
        <mesh><sphereGeometry args={[.015, 10, 8]} /><meshBasicMaterial color="#fff1ae" /></mesh>
        <mesh><sphereGeometry args={[.028, 10, 8]} /><meshBasicMaterial color="#ffc16c" transparent opacity={.23} blending={AdditiveBlending} depthWrite={false} /></mesh>
      </group>
    </group>
  </group>
}

function GlobeCamera({small}: {small: boolean}) {
  const settings = small ? sceneSettings.philosophy : sceneSettings.hero
  const {width,height}=useThree(state=>state.size)
  const units=Math.min(width/settings.width,height/settings.height) || 1
  return <OrthographicCamera makeDefault manual position={[0,0,5]} left={-width/(2*units)} right={width/(2*units)} top={height/(2*units)} bottom={-height/(2*units)}/>
}

export default function EarthScene({map, active, small, onReady}: {map:string; active:boolean; small:boolean; onReady:(value:boolean)=>void}) {
  return <Canvas dpr={[1,small ? 1.15 : 1.6]} frameloop={active ? 'always' : 'demand'} fallback={null}>
    <GlobeCamera small={small}/>
    <Earth map={map} active={active} small={small} onReady={onReady}/>
  </Canvas>
}


