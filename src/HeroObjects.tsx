import { useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group } from 'three'

const pageLines = [-.11, -.04, .03, .1, .17]

function OpenBook() {
  return <group position={[0,-1.03,.12]} rotation={[.52,0,-.055]}>
    {[-1,1].map(side=><group key={side} position={[side*.34,0,0]} rotation={[0,0,side*.13]}>
      <mesh position={[0,-.045,0]}><boxGeometry args={[.71,.045,.51]}/><meshStandardMaterial color="#355846" metalness={.22} roughness={.62}/></mesh>
      <mesh><boxGeometry args={[.66,.075,.47]}/><meshStandardMaterial color="#d9cba2" roughness={.85}/></mesh>
      {pageLines.map(line=><mesh key={line} position={[0,.039,line]}><boxGeometry args={[.47,.002,.007]}/><meshBasicMaterial color="#887951"/></mesh>)}
    </group>)}
    <mesh position={[0,-.052,0]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.027,.027,.51,12]}/><meshStandardMaterial color="#b7924d" metalness={.5} roughness={.58}/></mesh>
  </group>
}

export default function HeroObjects({active}: {active:boolean}) {
  const solid = useRef<Group>(null)
  const phase = useRef(0)
  const compact=useThree(state=>state.size.width < 480)

  useFrame((_,delta)=>{
    if (!active || !solid.current) return
    phase.current += Math.min(delta,.05)
    solid.current.rotation.y = phase.current*.19
    solid.current.position.y = -.51 + Math.sin(phase.current*.75)*.055
  })

  return <>
    <ambientLight intensity={1.35} color="#c1dbc9"/>
    <directionalLight position={[-2,3,4]} intensity={2.15} color="#f5d695"/>
    <OpenBook/>
    {!compact && <>
      <group ref={solid} position={[-1.31,-.51,.12]} rotation={[.48,0,.3]}>
        <mesh><tetrahedronGeometry args={[.24]}/><meshBasicMaterial color="#e1bf77" wireframe transparent opacity={.75}/></mesh>
      </group>
      <group position={[1.23,-.65,-.21]} rotation={[-.48,-.3,-.13]}>
        {[-.2,-.1,0,.1,.2].map(offset=><group key={offset}>
          <mesh position={[offset,0,0]}><boxGeometry args={[.003,.4,.003]}/><meshBasicMaterial color="#91b8a0" transparent opacity={.5}/></mesh>
          <mesh position={[0,offset,0]}><boxGeometry args={[.4,.003,.003]}/><meshBasicMaterial color="#91b8a0" transparent opacity={.5}/></mesh>
        </group>)}
        <mesh position={[0,0,.015]}><ringGeometry args={[.105,.112,30]}/><meshBasicMaterial color="#e1bf77"/></mesh>
      </group>
    </>}
  </>
}
