import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const CATALOG = {
  cpu: [
    { id: 'xeon-2680v4', name: 'Intel Xeon E5-2680 v4', price: 2400, socket: 'LGA2011-3', ram: 'DDR4', tdp: 120 },
    { id: 'r5-5600', name: 'AMD Ryzen 5 5600', price: 11500, socket: 'AM4', ram: 'DDR4', tdp: 65 },
    { id: 'i5-12400f', name: 'Intel Core i5-12400F', price: 12800, socket: 'LGA1700', ram: 'DDR4', tdp: 65 },
    { id: 'r7-7800x3d', name: 'AMD Ryzen 7 7800X3D', price: 36000, socket: 'AM5', ram: 'DDR5', tdp: 120 },
    { id: 'r9-9900x', name: 'AMD Ryzen 9 9900X', price: 47000, socket: 'AM5', ram: 'DDR5', tdp: 120 }
  ],
  gpu: [
    { id: 'gt-730', name: 'GeForce GT 730 2GB', price: 3500, tdp: 49, lengthScale: 0.62, color: 0x64748b },
    { id: 'gtx-1660s', name: 'GTX 1660 Super', price: 16500, tdp: 125, lengthScale: 0.85, color: 0x3b82f6 },
    { id: 'rtx-4060', name: 'RTX 4060 8GB', price: 31000, tdp: 115, lengthScale: 0.9, color: 0x22c55e },
    { id: 'rx-7800xt', name: 'Radeon RX 7800 XT', price: 49000, tdp: 263, lengthScale: 1.05, color: 0xef4444 },
    { id: 'rtx-5070', name: 'RTX 5070 12GB', price: 68000, tdp: 250, lengthScale: 1.1, color: 0xf5b041 }
  ],
  mobo: [
    { id: 'x99-huanan', name: 'X99 LGA2011-3 DDR4', price: 6200, socket: 'LGA2011-3', ram: 'DDR4', form: 'ATX' },
    { id: 'b550-matx', name: 'B550M AM4 DDR4', price: 9800, socket: 'AM4', ram: 'DDR4', form: 'mATX' },
    { id: 'b760-ddr4', name: 'B760 LGA1700 DDR4', price: 13500, socket: 'LGA1700', ram: 'DDR4', form: 'ATX' },
    { id: 'b650-ddr5', name: 'B650 AM5 DDR5', price: 18500, socket: 'AM5', ram: 'DDR5', form: 'ATX' }
  ],
  ram: [
    { id: 'ddr4-16', name: '16 ГБ DDR4 3200 МГц', price: 3400, ram: 'DDR4', sticks: 2 },
    { id: 'ddr4-32', name: '32 ГБ DDR4 3200 МГц', price: 6500, ram: 'DDR4', sticks: 2 },
    { id: 'ddr5-32', name: '32 ГБ DDR5 6000 МГц', price: 11200, ram: 'DDR5', sticks: 2 }
  ],
  psu: [
    { id: 'psu-500w', name: 'БП 500W 80+ White', price: 3600, watts: 500 },
    { id: 'psu-650w', name: 'БП 650W 80+ Bronze', price: 5900, watts: 650 },
    { id: 'psu-850w', name: 'БП 850W 80+ Gold', price: 10800, watts: 850 }
  ],
  case: [
    { id: 'case-matx', name: 'Компактный корпус mATX', price: 4200, supports: ['mATX'], color: 0x1b1f29 },
    { id: 'case-atx-black', name: 'Mid-Tower ATX Чёрный', price: 6400, supports: ['mATX', 'ATX'], color: 0x181b22 },
    { id: 'case-atx-gold', name: 'Mid-Tower ATX Чёрно-золотой', price: 7900, supports: ['mATX', 'ATX'], color: 0x262118 }
  ]
};

const CATEGORIES = [
  { key: 'cpu', label: 'CPU' },
  { key: 'gpu', label: 'GPU' },
  { key: 'mobo', label: 'Плата' },
  { key: 'ram', label: 'ОЗУ' },
  { key: 'psu', label: 'БП' },
  { key: 'case', label: 'Корпус' }
];

let activeCategory = 'cpu';

const selected = {
  cpu: CATALOG.cpu[1],
  gpu: CATALOG.gpu[2],
  mobo: CATALOG.mobo[1],
  ram: CATALOG.ram[0],
  psu: CATALOG.psu[1],
  case: CATALOG.case[1]
};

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

scene.add(new THREE.AmbientLight(0xffffff, 0.75));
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
  color: selected.case.color,
  metalness: 0.4,
  roughness: 0.5
});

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

// Планки ОЗУ
const ramStick1 = new THREE.Mesh(
  new THREE.BoxGeometry(0.08, 0.45, 0.04),
  new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.4 })
);
ramStick1.position.set(-0.38, 1.42, -0.35);
pcGroup.add(ramStick1);

const ramStick2 = new THREE.Mesh(
  new THREE.BoxGeometry(0.08, 0.45, 0.04),
  new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.4 })
);
ramStick2.position.set(-0.38, 1.42, -0.25);
pcGroup.add(ramStick2);

// Видеокарта + полоса подсветки
const gpuGroup = new THREE.Group();
gpuGroup.position.set(0.02, 0.92, -0.05);
pcGroup.add(gpuGroup);

const gpuBody = new THREE.Mesh(
  new THREE.BoxGeometry(0.95, 0.2, 0.42),
  new THREE.MeshStandardMaterial({ color: 0x262b38, metalness: 0.5, roughness: 0.4 })
);
gpuGroup.add(gpuBody);

const accentMat = new THREE.MeshStandardMaterial({
  color: selected.gpu.color,
  emissive: selected.gpu.color,
  emissiveIntensity: 0.5
});
const gpuStrip = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.04, 0.04), accentMat);
gpuStrip.position.set(0, 0.08, 0.21);
gpuGroup.add(gpuStrip);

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

// --- СОВМЕСТИМОСТЬ И КАТАЛОГ ---
function formatRub(val) {
  return `${val.toLocaleString('ru-RU')} ₽`;
}

function getPartMeta(catKey, item) {
  if (catKey === 'cpu') return `${item.socket} · ${item.ram} · ${item.tdp}W`;
  if (catKey === 'gpu') return `TDP ${item.tdp}W`;
  if (catKey === 'mobo') return `${item.socket} · ${item.ram} · ${item.form}`;
  if (catKey === 'ram') return item.ram;
  if (catKey === 'psu') return `${item.watts}W`;
  if (catKey === 'case') return `Форм-фактор: ${item.supports.join(' / ')}`;
  return '';
}

function checkCompatibility() {
  const issues = [];
  if (selected.cpu.socket !== selected.mobo.socket) {
    issues.push(`Сокет ${selected.cpu.socket} (CPU) не совпадает с ${selected.mobo.socket} (плата)`);
  }
  if (selected.mobo.ram !== selected.ram.ram) {
    issues.push(`Память ${selected.ram.ram} не подходит к плате под ${selected.mobo.ram}`);
  }
  if (!selected.case.supports.includes(selected.mobo.form)) {
    issues.push(`Плата ${selected.mobo.form} не влезет в корпус`);
  }
  const approxLoad = selected.cpu.tdp + selected.gpu.tdp + 80;
  if (approxLoad > selected.psu.watts) {
    issues.push(`БП ${selected.psu.watts}W может не хватить (оценка нагрузки ~${approxLoad}W)`);
  }
  return issues;
}

function renderTabs() {
  const tabsEl = document.getElementById('category-tabs');
  tabsEl.innerHTML = '';
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `tab-btn ${cat.key === activeCategory ? 'active' : ''}`;
    btn.textContent = cat.label;
    btn.addEventListener('click', () => {
      activeCategory = cat.key;
      renderAll();
    });
    tabsEl.appendChild(btn);
  });
}

function renderPartList() {
  const listEl = document.getElementById('part-list');
  listEl.innerHTML = '';
  const items = CATALOG[activeCategory];
  const current = selected[activeCategory];

  items.forEach((item) => {
    const card = document.createElement('div');
    card.className = `card ${item.id === current.id ? 'active' : ''}`;
    card.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <small>${getPartMeta(activeCategory, item)} · ${formatRub(item.price)}</small>
      </div>
      <button type="button">Выбрать</button>
    `;
    card.querySelector('button').addEventListener('click', () => {
      selected[activeCategory] = item;
      renderAll();
    });
    listEl.appendChild(card);
  });
}

function renderSummaryAnd3D() {
  const issues = checkCompatibility();
  const compatEl = document.getElementById('compat-status');
  if (issues.length === 0) {
    compatEl.className = 'compat-box compat-ok';
    compatEl.textContent = 'Совместимость в норме: сокет, память, корпус и БП подходят.';
  } else {
    compatEl.className = 'compat-box compat-warn';
    compatEl.textContent = `Внимание: ${issues.join(' · ')}.`;
  }

  document.getElementById('build-specs').innerHTML = `
    <div>CPU: <strong>${selected.cpu.name}</strong></div>
    <div>GPU: <strong>${selected.gpu.name}</strong></div>
    <div>Плата: <strong>${selected.mobo.name}</strong></div>
    <div>ОЗУ: <strong>${selected.ram.name}</strong> · БП: <strong>${selected.psu.name}</strong></div>
    <div>Корпус: <strong>${selected.case.name}</strong></div>
  `;

  const total = Object.values(selected).reduce((sum, part) => sum + part.price, 0);
  document.getElementById('total-price').textContent = formatRub(total);

  accentMat.color.setHex(selected.gpu.color);
  accentMat.emissive.setHex(selected.gpu.color);
  gpuGroup.scale.x = selected.gpu.lengthScale || 1;
  caseMat.color.setHex(selected.case.color);

  const ramColor = selected.ram.ram === 'DDR5' ? 0xf5b041 : 0x38bdf8;
  ramStick1.material.color.setHex(ramColor);
  ramStick2.material.color.setHex(ramColor);
}

function renderAll() {
  renderTabs();
  renderPartList();
  renderSummaryAnd3D();
}

renderAll();
