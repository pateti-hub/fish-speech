import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface WaveformVisualizerProps {
  frequencyData?: Uint8Array;
  isPlaying?: boolean;
  color?: string;
}

export const WaveformVisualizer: React.FC<WaveformVisualizerProps> = ({
  frequencyData,
  isPlaying = false,
  color = '#0084ff',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const lineRef = useRef<THREE.Line | null>(null);
  const animationIdRef = useRef<number>();

  useEffect(() => {
    if (!containerRef.current) return;

    // Setup Three.js scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f172a);
    sceneRef.current = scene;

    const camera = new THREE.OrthographicCamera(
      -1,
      1,
      1,
      -1,
      0.1,
      1000
    );
    camera.position.z = 1;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Create waveform line
    const points: THREE.Vector3[] = [];
    const numPoints = 256;

    for (let i = 0; i < numPoints; i++) {
      const x = (i / numPoints) * 2 - 1;
      points.push(new THREE.Vector3(x, 0, 0));
    }

    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
      color: new THREE.Color(color),
      linewidth: 2,
      transparent: true,
      opacity: 0.8,
    });

    const line = new THREE.Line(geometry, material);
    scene.add(line);
    lineRef.current = line;

    // Add glow effect
    const glowGeometry = new THREE.BufferGeometry().setFromPoints(points);
    const glowMaterial = new THREE.LineBasicMaterial({
      color: new THREE.Color(color),
      linewidth: 4,
      transparent: true,
      opacity: 0.3,
      fog: false,
    });

    const glowLine = new THREE.Line(glowGeometry, glowMaterial);
    scene.add(glowLine);

    // Animation loop
    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate);

      if (frequencyData && isPlaying) {
        const positions = geometry.attributes.position.array as Float32Array;

        for (let i = 0; i < numPoints; i++) {
          const value = (frequencyData[i] || 0) / 256;
          const x = (i / numPoints) * 2 - 1;
          positions[i * 3] = x;
          positions[i * 3 + 1] = (value - 0.5) * 0.5;
          positions[i * 3 + 2] = 0;
        }

        geometry.attributes.position.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle window resize
    const handleResize = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, [frequencyData, isPlaying, color]);

  return <div ref={containerRef} style={{ width: '100%', height: '100%', minHeight: '200px' }} />;
};

export default WaveformVisualizer;
