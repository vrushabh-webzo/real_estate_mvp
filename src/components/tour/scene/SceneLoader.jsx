import { Html, useProgress } from '@react-three/drei';

export default function SceneLoader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div role="status" style={{ whiteSpace: 'nowrap' }}>
        Loading 3D tour… {Math.round(progress)}%
        <progress value={progress} max={100} style={{ display: 'block', width: '100%' }} />
      </div>
    </Html>
  );
}
