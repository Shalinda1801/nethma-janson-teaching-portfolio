import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { Box3, Group, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import teacherModel from './assets/cartoon-teacher-saree.glb?url'

function Teacher({animated, onReady}: {animated: boolean; onReady: () => void}) {
  const {scene} = useLoader(GLTFLoader, teacherModel)
  const pivot = useRef<Group>(null)
  const elapsed = useRef(0)
  const ready = useRef(false)
  const {center, scale} = useMemo(() => {
    const box = new Box3().setFromObject(scene)
    const size = box.getSize(new Vector3())
    return {center:box.getCenter(new Vector3()).negate(), scale:2.12 / Math.max(size.y, size.x, size.z, .01)}
  }, [scene])

  useFrame((_, delta) => {
    if (!ready.current) {
      ready.current = true
      onReady()
    }
    if (!pivot.current) return
    if (animated) elapsed.current += Math.min(delta, .05)
    pivot.current.rotation.y = animated ? .14 + Math.sin(elapsed.current * .85) * .24 : .14
    pivot.current.position.y = animated ? Math.sin(elapsed.current * 1.4) * .035 : 0
  })

  return <group ref={pivot} rotation={[0,.14,0]}>
    <group scale={scale} dispose={null}>
      <primitive object={scene} position={center}/>
    </group>
  </group>
}

export default function ContactTeacherScene({animated, onReady}: {animated: boolean; onReady: () => void}) {
  return <Canvas camera={{position:[0,0,4.5],fov:36}} dpr={[1,1.5]} frameloop={animated ? 'always' : 'demand'}>
    <ambientLight intensity={1.45}/>
    <directionalLight position={[2,3,4]} color="#ffe4a6" intensity={2.2}/>
    <directionalLight position={[-3,1,-2]} color="#cdebd9" intensity={1.2}/>
    <Teacher animated={animated} onReady={onReady}/>
  </Canvas>
}
