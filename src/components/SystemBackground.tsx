import { useEffect, useRef } from 'react';

export const SystemBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (window.matchMedia('(max-width: 900px)').matches) {
      return;
    }

    let disposed = false;

    const setupScene = async () => {
      const THREE = await import('three');

      if (disposed || !containerRef.current) return;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.z = 10;

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      const particleCount = 420;
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);

      for (let index = 0; index < particleCount; index += 1) {
        positions[index * 3] = (Math.random() - 0.5) * 40;
        positions[index * 3 + 1] = (Math.random() - 0.5) * 24;
        positions[index * 3 + 2] = (Math.random() - 0.5) * 28;
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const material = new THREE.PointsMaterial({
        color: 0x8fd7ff,
        size: 0.016,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      });

      const particles = new THREE.Points(geometry, material);
      scene.add(particles);

      const ringGeometry = new THREE.RingGeometry(3.2, 3.28, 40);
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0x4aa7ff,
        transparent: true,
        opacity: 0.05,
        side: THREE.DoubleSide,
      });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.position.z = -5;
      scene.add(ring);

      const onResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      let frame = 0;
      let rafId = 0;
      const animate = () => {
        if (disposed) return;

        frame += 0.0012;
        particles.rotation.y = frame * 0.8;
        particles.rotation.x = frame * 0.35;
        ring.rotation.z = frame * 0.3;
        renderer.render(scene, camera);
        rafId = window.requestAnimationFrame(animate);
      };

      window.addEventListener('resize', onResize);
      animate();

      return () => {
        disposed = true;
        window.removeEventListener('resize', onResize);
        window.cancelAnimationFrame(rafId);
        geometry.dispose();
        material.dispose();
        ringGeometry.dispose();
        ringMaterial.dispose();
        renderer.dispose();

        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
      };
    };

    let cleanup: (() => void) | undefined;
    void setupScene().then((teardown) => {
      cleanup = teardown;
    });

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return <div ref={containerRef} className="pointer-events-none fixed inset-0 z-0 opacity-70" />;
};