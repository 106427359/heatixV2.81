/*
  HEATIX S63 3D Viewer — V2.9
  ------------------------------------------------------------
  正确模型路径：assets/models/s63.glb

  你需要做的唯一事情：
  1. 把 GLB 文件放入：heatix-home-v2.9/assets/models/
  2. 文件名必须是：s63.glb
  3. 用本地服务器打开 index.html，不要双击 file:// 打开。

  为什么 V2.8 没加载：
  V2.8 使用 unpkg 动态导入 three examples，部分浏览器会因为 three 的 bare import 解析失败。
  V2.9 改成 esm.sh bundled 导入，并用 import.meta.url 自动定位 assets/models/s63.glb，路径更稳定。
*/

const viewer = document.getElementById('s63Viewer');
const fallback = document.getElementById('s63Fallback');

if (viewer) {
  initS63Viewer().catch((error) => {
    console.error('[HEATIX] S63 GLB 模型加载失败：', error);
    viewer.classList.add('model-error');
    const loader = viewer.querySelector('.model-loader p');
    if (loader) loader.textContent = 'GLB not loaded · check assets/models/s63.glb';
  });
}

async function initS63Viewer() {
  if (window.location.protocol === 'file:') {
    throw new Error('当前是 file:// 打开方式。请使用本地服务器，例如 python -m http.server 8000。');
  }

  const THREE = await import('https://esm.sh/three@0.160.0');
  const { GLTFLoader } = await import('https://esm.sh/three@0.160.0/examples/jsm/loaders/GLTFLoader.js');
  const { OrbitControls } = await import('https://esm.sh/three@0.160.0/examples/jsm/controls/OrbitControls.js');
  const { RoomEnvironment } = await import('https://esm.sh/three@0.160.0/examples/jsm/environments/RoomEnvironment.js');

  // ✅ GLB模型固定路径：请把文件放到 assets/models/s63.glb
  // 这一行不用改；它会以当前 s63-viewer.js 的位置自动找到 ../models/s63.glb。
  const MODEL_PATH = new URL('../models/s63.glb', import.meta.url).href;

  const scene = new THREE.Scene();
  scene.background = null;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 5000);
  camera.position.set(3.2, 2.15, 5.2);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(viewer.clientWidth || 900, viewer.clientHeight || 560);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  viewer.appendChild(renderer.domElement);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;

  const keyLight = new THREE.DirectionalLight(0xffffff, 3.8);
  keyLight.position.set(5, 6, 5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xffffff, 1.3);
  fillLight.position.set(-5, 3, -4);
  scene.add(fillLight);
  scene.add(new THREE.AmbientLight(0xffffff, 1.45));

  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(3.45, 96),
    new THREE.ShadowMaterial({ opacity: 0.18 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.05;
  floor.receiveShadow = true;
  scene.add(floor);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.minDistance = 2.7;
  controls.maxDistance = 8.5;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.65;
  controls.target.set(0, 0, 0);

  viewer.addEventListener('mouseenter', () => { controls.autoRotate = false; });
  viewer.addEventListener('mouseleave', () => { controls.autoRotate = true; });
  viewer.addEventListener('touchstart', () => { controls.autoRotate = false; }, { passive: true });

  const loader = new GLTFLoader();
  const loadingText = viewer.querySelector('.model-loader p');

  console.info('[HEATIX] Loading S63 GLB from:', MODEL_PATH);

  const gltf = await loader.loadAsync(MODEL_PATH, (event) => {
    if (event.lengthComputable && loadingText) {
      const percent = Math.round((event.loaded / event.total) * 100);
      loadingText.textContent = `Loading S63 3D Model ${percent}%`;
    }
  });

  const model = gltf.scene;
  model.traverse((object) => {
    if (object.isMesh) {
      object.castShadow = true;
      object.receiveShadow = true;
      if (object.material) object.material.envMapIntensity = 1.15;
    }
  });

  // 自动居中和缩放模型，适配不同导出的 GLB 尺寸。
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  model.position.sub(center);

  const maxAxis = Math.max(size.x, size.y, size.z) || 1;
  model.scale.multiplyScalar(3.1 / maxAxis);
  model.rotation.y = -Math.PI / 5;
  scene.add(model);

  if (fallback) fallback.classList.add('is-hidden');
  viewer.classList.add('model-ready');

  const resize = () => {
    const width = viewer.clientWidth || 900;
    const height = viewer.clientHeight || 560;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  };

  window.addEventListener('resize', resize);
  resize();

  const render = () => {
    controls.update();
    renderer.render(scene, camera);
    requestAnimationFrame(render);
  };

  render();
}
