import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { motion } from 'framer-motion';

export default function Globe({ onCountrySelect }) {
  return (
    <motion.div
      style={{ width: '60%', height: '100vh', background: '#0d1117' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <Canvas camera={{ position: [0, 0, 4] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 2, 2]} />
        <Sphere args={[1, 64, 64]}>
          <MeshDistortMaterial
            color="#58a6ff"
            attach="material"
            distort={0.3}
            speed={2}
          />
        </Sphere>
        <OrbitControls enableZoom={false} />
      </Canvas>
      <div style={{ padding: '10px', color: 'white', textAlign: 'center' }}>
        <button onClick={() => onCountrySelect('India')}>India</button>
        <button onClick={() => onCountrySelect('USA')}>USA</button>
        <button onClick={() => onCountrySelect('Japan')}>Japan</button>
      </div>
    </motion.div>
  );
}
