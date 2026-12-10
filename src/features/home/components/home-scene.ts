import * as THREE from 'three';

/**
 * An original, illustrative two-storey architectural study (not a real listing).
 * Progress 0 → 1 tells the Inspect → Move → Live story:
 *   0.00–0.40  exploded structure settles into place (inspect)
 *   0.30–0.70  upper volume, roof and landscape arrive (move)
 *   0.62–1.00  furnishings settle and the interior warms up (live)
 * The scene owns camera and transforms; callers only supply normalized progress.
 */

type Phase = 'structure' | 'upper' | 'furnish';

type Part = {
  object: THREE.Object3D;
  home: THREE.Vector3;
  offset: THREE.Vector3;
  phase: Phase;
  delay: number;
};

const PHASES: Record<Phase, [number, number]> = {
  structure: [0.04, 0.4],
  upper: [0.3, 0.7],
  furnish: [0.62, 0.95],
};

const CAMERA_KEYS = [
  { at: 0, position: new THREE.Vector3(13, 12.5, 17), target: new THREE.Vector3(0, 2.2, 0) },
  { at: 0.5, position: new THREE.Vector3(-12, 6, 15), target: new THREE.Vector3(0, 1.8, 0) },
  { at: 1, position: new THREE.Vector3(10, 3.6, 13.5), target: new THREE.Vector3(0, 1.9, 0) },
];

function clampProgress(value: number): number {
  return Number.isFinite(value) ? THREE.MathUtils.clamp(value, 0, 1) : 0;
}

function easeInOut(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export type HomeScene = {
  render: (progress: number) => void;
  resize: (width: number, height: number) => void;
  dispose: () => void;
};

export function createHomeScene(canvas: HTMLCanvasElement): HomeScene {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const geometries: THREE.BufferGeometry[] = [];
  const materialList: THREE.Material[] = [];

  try {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;

    const scene = new THREE.Scene();
    const fog = new THREE.Fog(0x10201c, 18, 34);
    scene.fog = fog;
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80);
    let framing = 1;
    let verticalShift = 0;

    const hemi = new THREE.HemisphereLight(0xfff1dc, 0x23352f, 1.6);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xffdcae, 3.2);
    sun.position.set(6, 10, 6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -8;
    sun.shadow.camera.right = 8;
    sun.shadow.camera.top = 8;
    sun.shadow.camera.bottom = -8;
    sun.shadow.bias = -0.0008;
    scene.add(sun);
    const rim = new THREE.DirectionalLight(0x9cc3b2, 1.4);
    rim.position.set(-7, 4, -5);
    scene.add(rim);

    function material(params: THREE.MeshStandardMaterialParameters) {
      const created = new THREE.MeshStandardMaterial(params);
      materialList.push(created);
      return created;
    }
    const mat = {
      plinth: material({ color: 0x2a3a34, roughness: 0.9 }),
      stone: material({ color: 0xe8e0cf, roughness: 0.85 }),
      stoneWarm: material({ color: 0xd8cbb2, roughness: 0.9 }),
      slab: material({ color: 0x1f302a, roughness: 0.7 }),
      timber: material({ color: 0x9a6a43, roughness: 0.7 }),
      glass: material({
        color: 0x5f8c86,
        metalness: 0.4,
        roughness: 0.12,
        transparent: true,
        opacity: 0.55,
      }),
      water: material({ color: 0x4f8a86, metalness: 0.2, roughness: 0.08 }),
      leaf: material({ color: 0x5f7a52, roughness: 1, flatShading: true }),
      fabric: material({ color: 0xcdbfa6, roughness: 1 }),
      brass: material({ color: 0xc9a46a, metalness: 0.6, roughness: 0.35 }),
      glow: material({ color: 0xf1cf93, emissive: 0xf1b766, emissiveIntensity: 0 }),
      ground: material({ color: 0x17271f, roughness: 1 }),
    };

    const ground = new THREE.Mesh(new THREE.CircleGeometry(14, 64), mat.ground);
    geometries.push(ground.geometry);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.36;
    ground.receiveShadow = true;
    scene.add(ground);

    const house = new THREE.Group();
    scene.add(house);
    const parts: Part[] = [];

    function add(
      geometry: THREE.BufferGeometry,
      surface: THREE.Material,
      position: [number, number, number],
      phase: Phase,
      offset: [number, number, number] = [0, 0, 0],
      delay = 0,
    ) {
      geometries.push(geometry);
      const mesh = new THREE.Mesh(geometry, surface);
      mesh.castShadow = surface !== mat.glass && surface !== mat.water;
      mesh.receiveShadow = true;
      mesh.position.set(...position);
      house.add(mesh);
      parts.push({
        object: mesh,
        home: new THREE.Vector3(...position),
        offset: new THREE.Vector3(...offset),
        phase,
        delay,
      });
      return mesh;
    }
    const box = (
      size: [number, number, number],
      surface: THREE.Material,
      position: [number, number, number],
      phase: Phase,
      offset?: [number, number, number],
      delay?: number,
    ) => add(new THREE.BoxGeometry(...size), surface, position, phase, offset, delay);

    // Plinth, terrace and pool.
    box([8.4, 0.3, 6.2], mat.plinth, [0, -0.2, 0.2], 'structure');
    box([7.8, 0.12, 5.6], mat.stoneWarm, [0, -0.02, 0.2], 'structure', [0, -0.4, 0], 0.02);
    box([2.6, 0.06, 1.3], mat.water, [2.3, 0.05, 2.15], 'upper', [0, -0.6, 0], 0.1);
    box([3.6, 0.1, 0.9], mat.timber, [-1.9, 0.06, 2.3], 'upper', [-1.2, 0, 1], 0.15);

    // Ground floor: stone walls, glass front, timber screen.
    box([5.2, 0.14, 3.4], mat.timber, [-0.4, 0.13, -0.4], 'structure', [0, -0.8, 0], 0.04);
    box([5.2, 2.1, 0.18], mat.stone, [-0.4, 1.25, -2.1], 'structure', [0, 1.6, -2.4], 0.08);
    box([0.18, 2.1, 3.4], mat.stone, [-3.0, 1.25, -0.4], 'structure', [-2.6, 1.2, 0], 0.12);
    box([0.18, 2.1, 3.4], mat.stone, [2.2, 1.25, -0.4], 'structure', [2.6, 1.4, 0], 0.16);
    box([4.9, 1.9, 0.06], mat.glass, [-0.4, 1.15, 1.25], 'structure', [0, 0.6, 3], 0.22);
    for (let i = 0; i < 4; i++) {
      box(
        [0.06, 1.9, 0.08],
        mat.slab,
        [-2.6 + i * 1.45, 1.15, 1.28],
        'structure',
        [0, 0.6, 3],
        0.22,
      );
    }
    box([5.6, 0.2, 3.9], mat.slab, [-0.4, 2.4, -0.3], 'structure', [0, 3.2, 0], 0.28);

    // Feature fin wall that anchors the composition.
    box([0.35, 3.8, 2.4], mat.stoneWarm, [3.4, 1.7, -0.6], 'structure', [3.5, 1.8, 0], 0.18);

    // Upper floor: cantilevered timber-clad volume and roof.
    box([4.2, 1.7, 3.2], mat.stone, [0.6, 3.35, -0.6], 'upper', [0, 3.5, 0], 0);
    for (let i = 0; i < 14; i++) {
      box(
        [0.08, 1.6, 0.1],
        mat.timber,
        [-1.35 + i * 0.3, 3.35, 1.05],
        'upper',
        [0, 3.5, 1.6],
        0.05,
      );
    }
    box([2.6, 1.1, 0.06], mat.glass, [-0.1, 3.4, 1.0], 'upper', [0, 3.5, 1.6], 0.04);
    box([4.9, 0.18, 3.8], mat.slab, [0.55, 4.3, -0.45], 'upper', [0, 4.5, 0], 0.14);
    box([0.08, 2.3, 0.08], mat.brass, [-1.5, 1.2, 1.8], 'upper', [0, 3, 0], 0.18);

    // Furnishings: the "live" chapter.
    box([1.9, 0.32, 0.8], mat.fabric, [-1.6, 0.38, -1.2], 'furnish', [0, 3, 0], 0);
    box([1.9, 0.45, 0.2], mat.fabric, [-1.6, 0.66, -1.55], 'furnish', [0, 3.2, 0], 0.03);
    box([1.1, 0.06, 0.6], mat.timber, [-1.6, 0.42, -0.2], 'furnish', [0, 3.6, 0], 0.08);
    box([1.4, 0.82, 0.7], mat.timber, [1.1, 0.62, -1.45], 'furnish', [0, 3.4, 0], 0.12);
    box([1.6, 0.06, 0.9], mat.timber, [1.0, 0.82, 0.1], 'furnish', [0, 3.8, 0], 0.16);
    box([0.9, 0.04, 0.5], mat.glow, [1.0, 2.2, 0.1], 'furnish', [0, 2, 0], 0.2);
    box([2.4, 0.03, 1.6], mat.stoneWarm, [-1.6, 0.22, -0.6], 'furnish', [0, 2.4, 0], 0.05);
    box([1.6, 0.4, 2.0], mat.fabric, [1.3, 2.75, -1.0], 'furnish', [0, 3, 0], 0.22);
    const lampShade = add(
      new THREE.CylinderGeometry(0.16, 0.22, 0.28, 24),
      mat.glow,
      [-2.6, 1.15, -1.6],
      'furnish',
      [0, 2.6, 0],
      0.25,
    );
    lampShade.castShadow = false;

    // Landscape.
    const trees: [number, number, number][] = [
      [-3.6, 0, 2.2],
      [3.6, 0, 2.6],
      [-3.4, 0, -2.4],
    ];
    trees.forEach(([x, , z], index) => {
      add(
        new THREE.CylinderGeometry(0.06, 0.09, 1.1, 8),
        mat.timber,
        [x, 0.55, z],
        'upper',
        [0, -1.4, 0],
        0.2 + index * 0.05,
      );
      add(
        new THREE.IcosahedronGeometry(0.62 - index * 0.08, 1),
        mat.leaf,
        [x, 1.45 - index * 0.1, z],
        'upper',
        [0, -2.2, 0],
        0.22 + index * 0.05,
      );
    });

    const position = new THREE.Vector3();
    const target = new THREE.Vector3();

    function placeCamera(progress: number) {
      const next = CAMERA_KEYS.findIndex((key) => key.at >= progress);
      const toIndex = Math.max(1, next === -1 ? CAMERA_KEYS.length - 1 : next);
      const from = CAMERA_KEYS[toIndex - 1];
      const to = CAMERA_KEYS[toIndex];
      if (!from || !to) return;
      const t = easeInOut((progress - from.at) / (to.at - from.at));
      position.lerpVectors(from.position, to.position, t).multiplyScalar(framing);
      target.lerpVectors(from.target, to.target, t);
      target.y += verticalShift;
      camera.position.copy(position);
      camera.lookAt(target);
    }

    function render(rawProgress: number) {
      const progress = clampProgress(rawProgress);
      for (const part of parts) {
        const [start, end] = PHASES[part.phase];
        const span = end - start;
        const local = THREE.MathUtils.smoothstep(progress, start + part.delay * span, end);
        const remaining = 1 - local;
        part.object.position.copy(part.home).addScaledVector(part.offset, remaining);
        part.object.rotation.y = remaining * 0.35;
      }
      const glow = THREE.MathUtils.smoothstep(progress, 0.7, 1);
      mat.glow.emissiveIntensity = glow * 1.6;
      sun.intensity = 3.2 - glow * 0.9;
      sun.color.setHSL(0.09, 0.8, 0.8 - glow * 0.08);
      house.rotation.y = -0.18 + progress * 0.22;
      placeCamera(progress);
      renderer.render(scene, camera);
    }

    return {
      render,
      resize(width, height) {
        if (width <= 0 || height <= 0) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        // Tall/narrow frames need a wider camera distance so the whole study stays in view.
        framing = Math.max(1, 1.1 / Math.min(camera.aspect, 1.1));
        fog.near = 18 * framing;
        fog.far = 34 * framing;
        verticalShift = camera.aspect < 1 ? 0.4 : 0;
        camera.updateProjectionMatrix();
      },
      dispose() {
        geometries.forEach((geometry) => geometry.dispose());
        materialList.forEach((surface) => surface.dispose());
        renderer.dispose();
      },
    };
  } catch (error) {
    geometries.forEach((geometry) => geometry.dispose());
    materialList.forEach((surface) => surface.dispose());
    renderer.dispose();
    throw error;
  }
}
