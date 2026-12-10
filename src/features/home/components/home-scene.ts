import * as THREE from 'three';

export function createHomeScene(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setClearColor(0x101e1c, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 80);
  camera.position.set(7.5, 6, 10);
  camera.lookAt(0, 1.4, 0);
  scene.add(new THREE.HemisphereLight(0xfff4df, 0x395c51, 3));
  const key = new THREE.DirectionalLight(0xffe5ba, 4);
  key.position.set(3, 7, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x9bbfab, 3);
  rim.position.set(-5, 3, -3);
  scene.add(rim);
  const house = new THREE.Group();
  scene.add(house);
  const materials = {
    stone: new THREE.MeshStandardMaterial({ color: 0xe5ddc9, roughness: 0.8 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x243f37, roughness: 0.65 }),
    wood: new THREE.MeshStandardMaterial({ color: 0xa26b43, roughness: 0.75 }),
    glass: new THREE.MeshStandardMaterial({ color: 0x6a9b96, metalness: 0.65, roughness: 0.16 }),
    green: new THREE.MeshStandardMaterial({ color: 0x71865d, roughness: 1 }),
    light: new THREE.MeshStandardMaterial({
      color: 0xe5bd78,
      emissive: 0xe5bd78,
      emissiveIntensity: 0.3,
    }),
  };
  const parts: { mesh: THREE.Mesh; y: number; lift: number }[] = [];
  const geometries: THREE.BufferGeometry[] = [];
  function box(
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    material: THREE.Material,
    lift = 0,
  ) {
    const geometry = new THREE.BoxGeometry(w, h, d);
    geometries.push(geometry);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    house.add(mesh);
    parts.push({ mesh, y, lift });
    return mesh;
  }
  // An original architectural study, deliberately open at the front to show the rooms.
  box(6.4, 0.18, 5.1, 0, -0.25, 0, materials.dark);
  box(5.8, 0.12, 4.5, 0, -0.1, 0, materials.stone);
  box(4.6, 0.15, 3.5, 0, 0.05, -0.2, materials.wood);
  box(4.6, 1.8, 0.16, 0, 1, -1.9, materials.stone, 0.4);
  box(0.16, 1.8, 3.5, -2.3, 1, -0.2, materials.stone, 0.5);
  box(0.16, 1.8, 3.5, 2.3, 1, -0.2, materials.stone, 0.5);
  box(0.12, 1.7, 1.9, 0.3, 0.95, -0.9, materials.stone, 0.7);
  box(2.1, 1.2, 0.1, -1.05, 1.05, -1.79, materials.glass, 0.3);
  for (let i = 0; i < 5; i++) box(0.07, 1.3, 0.12, -2 + i * 0.46, 1.05, -1.7, materials.wood, 0.4);
  box(4.95, 0.22, 3.85, 0, 2.05, -0.2, materials.dark, 2.4);
  box(3.1, 0.08, 2.5, -0.5, 2.2, -0.4, materials.stone, 2.5);
  // Furnishing arrives in the final chapter.
  box(1.6, 0.32, 0.75, -1.1, 0.38, -0.6, materials.stone, 3.4);
  box(1.6, 0.5, 0.18, -1.1, 0.65, -0.95, materials.stone, 3.5);
  box(0.18, 0.4, 0.75, -1.85, 0.6, -0.6, materials.stone, 3.5);
  box(0.18, 0.4, 0.75, -0.35, 0.6, -0.6, materials.stone, 3.5);
  box(1.15, 0.1, 0.65, -1.1, 0.42, 0.55, materials.wood, 3.1);
  box(0.12, 0.3, 0.12, -1.1, 0.23, 0.55, materials.dark, 3.1);
  box(1.15, 0.26, 1.6, 1.25, 0.32, -0.55, materials.stone, 3.4);
  box(1.05, 0.12, 0.45, 1.25, 0.52, -1.05, materials.light, 3.5);
  box(4.6, 0.06, 0.8, 0, 0.02, 2.0, materials.stone);
  for (const x of [-2.7, 2.7]) {
    box(0.55, 0.4, 0.55, x, 0.06, 1.65, materials.wood, 1.6);
    const geometry = new THREE.IcosahedronGeometry(0.43, 1);
    geometries.push(geometry);
    const crown = new THREE.Mesh(geometry, materials.green);
    crown.position.set(x, 0.72, 1.65);
    house.add(crown);
    parts.push({ mesh: crown, y: 0.72, lift: 1.8 });
  }
  function render(progress: number) {
    house.rotation.y = -0.4 + progress * 1.05;
    for (const { mesh, y, lift } of parts) {
      const assembly = THREE.MathUtils.smoothstep(
        progress,
        lift > 3 ? 0.45 : 0,
        lift > 3 ? 0.95 : 0.65,
      );
      mesh.position.y = y + lift * (1 - assembly);
    }
    renderer.render(scene, camera);
  }
  return {
    render,
    resize(width: number, height: number) {
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      const distance = Math.max(1.15, 1.05 / camera.aspect);
      camera.position.set(7.5 * distance, 6 * distance, 10 * distance);
      camera.lookAt(0, 1.4, 0);
      camera.updateProjectionMatrix();
    },
    dispose() {
      geometries.forEach((geometry) => geometry.dispose());
      Object.values(materials).forEach((material) => material.dispose());
      renderer.dispose();
    },
  };
}
