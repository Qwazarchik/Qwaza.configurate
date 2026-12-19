import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const CPUS = [
  { id: 'cpu-1', name: 'Ryzen 5 5600', price: 11500 },
  { id: 'cpu-2', name: 'Core i5-12400F', price: 12800 },
  { id: 'cpu-3', name: 'Ryzen 7 7800X3D', price: 36000 }
];

const GPUS = [
  { id: 'gpu-1', name: 'GTX 1660 Super', price: 16500, color: 0x3b82f6 },
  { id: 'gpu-2', name: 'RTX 4060', price: 31000, color: 0x22c55e },
  { id: 'gpu-3', name: 'RX 7800 XT', price: 49000, color: 0xef4444 },
  { id: 'gpu-4', name: 'RTX 4070 Super', price: 58000, color: 0xf5b041 }
];

let selectedCpu = CPUS[0];
let selectedGpu = GPUS[1];

// --- 3D СЦЕНА ---
const container = document.getElementById('scene-3d');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x11151d);

const camera = new THREE.PerspectiveCamera(
  45,
  container.clientWidth / container.clientHeight,
  0.1,
  100
);
const DEFAULT_CAM_POS = new THREE.Vector3(3.6, 2.5, 4.2);
camera.position.copy(DEFAULT_CAM_POS);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 1.0, 0);

// Свет
const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
dirLight.position.set(4, 7, 5);
scene.add(dirLight);

// Стол
const desk = new THREE.Mesh(
  new THREE.BoxGeometry(6.5, 0.16, 3.2),
  new THREE.MeshStandardMaterial({ color: 0x232733, roughness: 0.7 })
);
desk.position.set(0, -0.08, 0);
scene.add(desk);

// Группа ПК
const pcGroup = new THREE.Group();
pcGroup.position.set(-0.6, 0, 0.2);
scene.add(pcGroup);

const caseMat = new THREE.MeshStandardMaterial({
  color: 0x1b1f29,
  metalness: 0.4,
  roughness: 0.5
});

// Задняя стенка, верх, низ, перед корпуса
const backPanel = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.1, 1.4), caseMat);
backPanel.position.set(-0.55, 1.05, 0);
pcGroup.add(backPanel);

const bottomPanel = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.08, 1.4), caseMat);
bottomPanel.position.set(0, 0.04, 0);
pcGroup.add(bottomPanel);

const topPanel = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.08, 1.4), caseMat);
topPanel.position.set(0, 2.06, 0);
pcGroup.add(topPanel);

const frontPanel = new THREE.Mesh(new THREE.BoxGeometry(1.18, 2.0, 0.08), caseMat);
frontPanel.position.set(0, 1.05, 0.66);
pcGroup.add(frontPanel);

// Материнская плата
const mobo = new THREE.Mesh(
  new THREE.BoxGeometry(0.05, 1.35, 1.05),
  new THREE.MeshStandardMaterial({ color: 0x2b303c, roughness: 0.6 })
);
mobo.position.set(-0.46, 1.15, -0.05);
pcGroup.add(mobo);

// Кулер процессора
const cooler = new THREE.Mesh(
  new THREE.CylinderGeometry(0.28, 0.28, 0.26, 24),
  new THREE.MeshStandardMaterial({ color: 0x9aa3b2, metalness: 0.6, roughness: 0.3 })
);
cooler.rotation.z = Math.PI / 2;
cooler.position.set(-0.3, 1.35, -0.05);
pcGroup.add(cooler);

// Видеокарта + полоса подсветки
const gpuBody = new THREE.Mesh(
  new THREE.BoxGeometry(0.95, 0.2, 0.42),
  new THREE.MeshStandardMaterial({ color: 0x262b38, metalness: 0.5, roughness: 0.4 })
);
gpuBody.position.set(0.02, 0.92, -0.05);
pcGroup.add(gpuBody);

const accentMat = new THREE.MeshStandardMaterial({
  color: selectedGpu.color,
  emissive: selectedGpu.color,
  emissiveIntensity: 0.5
});
const gpuStrip = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.04, 0.04), accentMat);
gpuStrip.position.set(0.02, 1.0, 0.16);
pcGroup.add(gpuStrip);

// Монитор на столе
const monitorScreen = new THREE.Mesh(
  new THREE.BoxGeometry(1.9, 1.05, 0.06),
  new THREE.MeshStandardMaterial({ color: 0x161922, roughness: 0.3 })
);
monitorScreen.position.set(1.35, 1.05, -0.75);
monitorScreen.rotation.y = -0.35;
scene.add(monitorScreen);

const monitorStand = new THREE.Mesh(
  new THREE.BoxGeometry(0.14, 0.5, 0.14),
  caseMat
);
monitorStand.position.set(1.35, 0.25, -0.75);
scene.add(monitorStand);

document.getElementById('reset-camera').addEventListener('click', () => {
  camera.position.copy(DEFAULT_CAM_POS);
  controls.target.set(0, 1.0, 0);
  controls.update();
});

window.addEventListener('resize', () => {
  if (!container.clientWidth || !container.clientHeight) return;
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
});

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();

// --- ИНТЕРФЕЙС И КАТАЛОГ ---
function formatRub(val) {
  return `${val.toLocaleString('ru-RU')} ₽`;
}

function updateSummary() {
  document.getElementById('selected-cpu').textContent = selectedCpu.name;
  document.getElementById('selected-gpu').textContent = selectedGpu.name;
  document.getElementById('total-price').textContent = formatRub(
    selectedCpu.price + selectedGpu.price
  );
  accentMat.color.setHex(selectedGpu.color);
  accentMat.emissive.setHex(selectedGpu.color);
}

function renderList(items, containerId, currentItem, onSelect) {
  const el = document.getElementById(containerId);
  el.innerHTML = '';
  items.forEach((item) => {
    const card = document.createElement('div');
    card.className = `card ${item.id === currentItem.id ? 'active' : ''}`;
    card.innerHTML = `
      <div>
        <div><strong>${item.name}</strong></div>
        <small>${formatRub(item.price)}</small>
      </div>
      <button type="button">Выбрать</button>
    `;
    card.querySelector('button').addEventListener('click', () => onSelect(item));
    el.appendChild(card);
  });
}

function rerender() {
  renderList(CPUS, 'cpu-list', selectedCpu, (item) => {
    selectedCpu = item;
    rerender();
  });
  renderList(GPUS, 'gpu-list', selectedGpu, (item) => {
    selectedGpu = item;
    rerender();
  });
  updateSummary();
}

rerender();
