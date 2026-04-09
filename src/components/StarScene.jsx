import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function StarScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 7);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const starGeometry = new THREE.BufferGeometry();
    const starCount = 700;
    const positions = new Float32Array(starCount * 3);
    for (let index = 0; index < starCount * 3; index += 3) {
      positions[index] = (Math.random() - 0.5) * 22;
      positions[index + 1] = (Math.random() - 0.5) * 22;
      positions[index + 2] = (Math.random() - 0.5) * 18;
    }
    starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const stars = new THREE.Points(
      starGeometry,
      new THREE.PointsMaterial({ color: 0x8bbcff, size: 0.035, transparent: true, opacity: 0.9 }),
    );
    scene.add(stars);

    const coreGeometry = new THREE.TorusKnotGeometry(1.15, 0.35, 180, 24);
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0x9b8cff,
      emissive: 0x1b2cff,
      emissiveIntensity: 0.9,
      metalness: 0.75,
      roughness: 0.2,
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    group.add(core);

    const ringGeometry = new THREE.TorusGeometry(1.9, 0.06, 16, 100);
    const ringMaterial = new THREE.MeshStandardMaterial({
      color: 0x59d7ff,
      emissive: 0x59d7ff,
      emissiveIntensity: 1.2,
      metalness: 0.95,
      roughness: 0.12,
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = Math.PI / 2.8;
    group.add(ring);

    const photoGroup = new THREE.Group();
    photoGroup.position.set(2.7, -0.3, -2.2);
    scene.add(photoGroup);

    const photoFrameGeometry = new THREE.BoxGeometry(2.1, 2.8, 0.12);
    const photoFrameMaterial = new THREE.MeshStandardMaterial({
      color: 0x112047,
      emissive: 0x3f7aff,
      emissiveIntensity: 0.32,
      metalness: 0.8,
      roughness: 0.24,
    });
    const photoFrame = new THREE.Mesh(photoFrameGeometry, photoFrameMaterial);
    photoGroup.add(photoFrame);

    const glowGeometry = new THREE.PlaneGeometry(2.75, 3.45);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0x7db5ff,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const glowPanel = new THREE.Mesh(glowGeometry, glowMaterial);
    glowPanel.position.z = -0.09;
    photoGroup.add(glowPanel);

    let portraitMesh = null;
    const loader = new THREE.TextureLoader();
    loader.load(
      '/profile.png',
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

        const portraitGeometry = new THREE.PlaneGeometry(1.86, 2.55, 26, 34);
        const portraitMaterial = new THREE.MeshStandardMaterial({
          map: texture,
          metalness: 0.15,
          roughness: 0.55,
          transparent: true,
          side: THREE.DoubleSide,
        });

        portraitMesh = new THREE.Mesh(portraitGeometry, portraitMaterial);
        portraitMesh.position.z = 0.072;
        photoGroup.add(portraitMesh);
      },
      undefined,
      () => {
        // Ignore texture load failures so the rest of the scene still renders.
      },
    );

    const ambient = new THREE.AmbientLight(0x6f7cff, 2.8);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(2, 4, 5);
    scene.add(keyLight);

    const accentLight = new THREE.PointLight(0x46d4ff, 4, 20);
    accentLight.position.set(-3, -1, 4);
    scene.add(accentLight);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (event) => {
      const bounds = mount.getBoundingClientRect();
      pointerX = (event.clientX - bounds.left) / bounds.width - 0.5;
      pointerY = (event.clientY - bounds.top) / bounds.height - 0.5;
    };

    const onResize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const animate = () => {
      core.rotation.x += 0.004;
      core.rotation.y += 0.006;
      ring.rotation.z += 0.003;
      photoGroup.rotation.y += 0.0026;
      photoGroup.rotation.x = Math.sin(performance.now() * 0.00055) * 0.12;
      photoGroup.position.y = -0.25 + Math.sin(performance.now() * 0.00075) * 0.22;
      if (portraitMesh) {
        portraitMesh.rotation.y = Math.sin(performance.now() * 0.0008) * 0.08;
      }
      group.position.x = THREE.MathUtils.lerp(group.position.x, pointerX * 0.8, 0.06);
      group.position.y = THREE.MathUtils.lerp(group.position.y, -pointerY * 0.5, 0.06);
      stars.rotation.y += 0.0007;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };

    let frame = requestAnimationFrame(animate);
    mount.addEventListener('pointermove', onPointerMove);
    window.addEventListener('resize', onResize);
    onResize();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
      mount.removeEventListener('pointermove', onPointerMove);
      renderer.dispose();
      coreGeometry.dispose();
      coreMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      photoFrameGeometry.dispose();
      photoFrameMaterial.dispose();
      glowGeometry.dispose();
      glowMaterial.dispose();
      if (portraitMesh) {
        portraitMesh.geometry.dispose();
        if (portraitMesh.material.map) {
          portraitMesh.material.map.dispose();
        }
        portraitMesh.material.dispose();
      }
      starGeometry.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="star-scene" aria-hidden="true" />;
}
