import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const STORAGE_KEY = 'qwaza_configurate_v2';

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
  cooler: [
    { id: 'air-basic', name: 'Башенный кулер 90mm (до 110W)', price: 1400, type: 'air', maxTdp: 110, size: 0.85, color: 0x94a3b8 },
    { id: 'air-tower', name: 'Башенный кулер 120mm (до 165W)', price: 2900, type: 'air', maxTdp: 165, size: 1.05, color: 0x38bdf8 },
    { id: 'aio-240', name: 'СЖО 240mm AIO (до 240W)', price: 7800, type: 'aio', maxTdp: 240, size: 1.0, color: 0xf5b041 }
  ],
  mobo: [
    { id: 'x99-huanan', name: 'X99 LGA2011-3 DDR4', price: 6200, socket: 'LGA2011-3', ram: 'DDR4', form: 'ATX' },
    { id: 'b550-matx', name: 'B550M AM4 DDR4', price: 9800, socket: 'AM4', ram: 'DDR4', form: 'mATX' },
    { id: 'b760-ddr4', name: 'B760 LGA1700 DDR4', price: 13500, socket: 'LGA1700', ram: 'DDR4', form: 'ATX' },
    { id: 'b650-atx', name: 'B650 AM5 DDR5', price: 18500, socket: 'AM5', ram: 'DDR5', form: 'ATX' }
  ],
  ram: [
    { id: 'ddr4-16', name: '16 ГБ DDR4 3200 МГц', price: 3400, ram: 'DDR4' },
    { id: 'ddr4-32', name: '32 ГБ DDR4 3200 МГц', price: 6500, ram: 'DDR4' },
    { id: 'ddr5-32', name: '32 ГБ DDR5 6000 МГц', price: 11200, ram: 'DDR5' }
  ],
  storage: [
    { id: 'hdd-1tb', name: 'HDD 1 ТБ', price: 3200, kind: 'hdd', color: 0x64748b },
    { id: 'nvme-1tb', name: 'SSD M.2 NVMe 1 ТБ', price: 6400, kind: 'nvme', color: 0x22c55e },
    { id: 'nvme-2tb', name: 'SSD M.2 NVMe 2 ТБ', price: 11900, kind: 'nvme', color: 0xf5b041 }
  ],
  psu: [
    { id: 'psu-500w', name: 'БП 500W', price: 3600, watts: 500 },
    { id: 'psu-650w', name: 'БП 650W', price: 5900, watts: 650 },
    { id: 'psu-850w', name: 'БП 850W', price: 10800, watts: 850 }
  ],
  case: [
    { id: 'case-matx', name: 'Компактный mATX', price: 4200, supports: ['mATX'], color: 0x1b1f29 },
    { id: 'case-atx-black', name: 'Mid-Tower ATX Чёрный', price: 6400, supports: ['mATX', 'ATX'], color: 0x181b22 },
    { id: 'case-atx-gold', name: 'Mid-Tower ATX Чёрно-золотой', price: 7900, supports: ['mATX', 'ATX'], color: 0x262118 }
  ],
  monitor: [
    { id: 'mon-24-144', name: '24" FHD 144Hz', price: 12900, size: 1.0, glow: 0x1d4ed8 },
    { id: 'mon-27-165', name: '27" 2K 165Hz', price: 22500, size: 1.15, glow: 0xf5b041 }
  ],
  keyboard: [
    { id: 'kb-office', name: 'Мембранная 100%', price: 1500, width: 1.35, color: 0x1f2430, led: 0x475569 },
    { id: 'kb-75-he', name: 'Магнитная 75% (HE)', price: 5400, width: 1.05, color: 0x14171f, led: 0xf5b041 },
    { id: 'ajazz-ak820-max-he', name: 'Ajazz AK820 Max HE (Custom)', price: 6200, width: 1.04, color: 0x151310, led: 0xfbbf24 },
    { id: 'kb-pro-gold', name: 'Кастом Чёрно-золотая', price: 8600, width: 1.06, color: 0x161412, led: 0xfbbf24 }
  ],
  mouse: [
    { id: 'mouse-wired', name: 'Офисная проводная', price: 800, color: 0x334155, led: 0x64748b },
    { id: 'mouse-light', name: 'Игровая ультралёгкая', price: 4200, color: 0x14171f, led: 0xf5b041 },
    { id: 'vgn-dragonfly-3-pro-max', name: 'VGN Dragonfly 3 Pro Max', price: 7400, color: 0x14171f, led: 0xf5b041 },
    { id: 'mouse-ultra-gold', name: 'Беспроводная Gold', price: 11500, color: 0x1a1712, led: 0xfbbf24 }
  ],
  pad: [
    { id: 'pad-black', name: 'Чёрный коврик', price: 900, color: 0x151821, width: 2.35 },
    { id: 'ardor-asian-tiger', name: 'ARDOR GAMING Asian Tiger', price: 1700, color: 0x2c2114, width: 2.55 },
    { id: 'pad-gold', name: 'Чёрно-золотой коврик', price: 1500, color: 0x2b2416, width: 2.5 }
  ]
};

const CATEGORIES = [
  { key: 'cpu', label: 'CPU' },
  { key: 'gpu', label: 'GPU' },
  { key: 'cooler', label: 'Охлад' },
  { key: 'mobo', label: 'Плата' },
  { key: 'ram', label: 'ОЗУ' },
  { key: 'storage', label: 'Диски' },
  { key: 'psu', label: 'БП' },
  { key: 'case', label: 'Корпус' },
  { key: 'monitor', label: 'Монитор' },
  { key: 'keyboard', label: 'Клава' },
  { key: 'mouse', label: 'Мышь' },
  { key: 'pad', label: 'Коврик' }
];

const byId = (cat, id) => CATALOG[cat].find((x) => x.id === id) || CATALOG[cat][0];

const QWAZA_PRESET = {
  cpu: byId('cpu', 'r7-7800x3d'),
  gpu: byId('gpu', 'rtx-5070'),
  cooler: byId('cooler', 'aio-240'),
  mobo: byId('mobo', 'b650-atx'),
  ram: byId('ram', 'ddr5-32'),
  storage: byId('storage', 'nvme-2tb'),
  psu: byId('psu', 'psu-850w'),
  case: byId('case', 'case-atx-gold'),
  monitor: byId('monitor', 'mon-27-165'),
  keyboard: byId('keyboard', 'ajazz-ak820-max-he'),
  mouse: byId('mouse', 'vgn-dragonfly-3-pro-max'),
  pad: byId('pad', 'ardor-asian-tiger')
};

let activeCategory = 'keyboard';
const selected = { ...QWAZA_PRESET };

try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
  if (saved) {
    Object.keys(selected).forEach((k) => {
      const found = CATALOG[k]?.find((item) => item.id === saved[k]);
      if (found) selected[k] = found;
    });
  }
} catch {}

// Кнопка быстрого возврата к твоему кастомному пресету
const compatBox = document.getElementById('compat-status');
const presetBar = document.createElement('div');
presetBar.style.display = 'flex';
presetBar.style.flexWrap = 'wrap';
presetBar.style.gap = '6px';
presetBar.innerHTML = `<button id="apply-qwaza-preset" type="button" class="tab-btn active">Пресет: Qwaza Setup</button>`;
compatBox?.insertAdjacentElement('afterend', presetBar);

document.getElementById('apply-qwaza-preset')?.addEventListener('click', () => {
  Object.assign(selected, { ...QWAZA_PRESET });
  renderAll();
});

const container = document.getElementById('scene-3d');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x11151d);

const width = container.clientWidth || 600;
const height = container.clientHeight || 360;

const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
const DEFAULT_CAM_POS = new THREE.Vector3(3.6, 2.7, 4.6);
camera.position.copy(DEFAULT_CAM_POS);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(width, height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0.3, 0.9, 0);

scene.add(new THREE.AmbientLight(0xffffff, 0.8));
const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
dirLight.position.set(4, 7, 5);
scene.add(dirLight);

const desk = new THREE.Mesh(
  new THREE.BoxGeometry(6.8, 0.16, 3.4),
  new THREE.MeshStandardMaterial({ color: 0x232733, roughness: 0.7 })
);
desk.position.set(0.2, -0.08, 0);
scene.add(desk);

const padMat = new THREE.MeshStandardMaterial({ color: selected.pad.color, roughness: 0.88 });
const padMesh = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.02, 1.1), padMat);
padMesh.position.set(1.2, 0.01, 0.55);
scene.add(padMesh);

const pcGroup = new THREE.Group();
pcGroup.position.set(-1.35, 0, 0.1);
scene.add(pcGroup);

const caseMat = new THREE.MeshStandardMaterial({ color: selected.case.color, metalness: 0.4, roughness: 0.5 });
const backPanel = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.1, 1.4), caseMat);
backPanel.position.set(-0.55, 1.05, 0);
pcGroup.add(backPanel);

const bottomPanel = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.08, 1.4), caseMat);
bottomPanel.position.set(0, 0.04, 0);
pcGroup.add(bottomPanel);

const topPanel = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.08, 1.4), caseMat);
topPanel.position.set(0, 2.06, 0);
pcGroup.add(topPanel);

const coolerMat = new THREE.MeshStandardMaterial({ color: selected.cooler.color, metalness: 0.6, roughness: 0.3 });
const coolerMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.28, 24), coolerMat);
coolerMesh.rotation.z = Math.PI / 2;
coolerMesh.position.set(-0.3, 1.35, -0.05);
pcGroup.add(coolerMesh);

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

const monitorFrame = new THREE.Mesh(
  new THREE.BoxGeometry(2.0, 1.12, 0.06),
  new THREE.MeshStandardMaterial({ color: 0x161922, roughness: 0.3 })
);
monitorFrame.position.set(1.2, 1.08, -0.65);
scene.add(monitorFrame);

const kbMat = new THREE.MeshStandardMaterial({ color: selected.keyboard.color, roughness: 0.5 });
const kbMesh = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.07, 0.4), kbMat);
kbMesh.position.set(0.85, 0.06, 0.58);
scene.add(kbMesh);

const mouseMat = new THREE.MeshStandardMaterial({ color: selected.mouse.color, roughness: 0.4 });
const mouseMesh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.09, 0.36), mouseMat);
mouseMesh.position.set(2.0, 0.05, 0.62);
scene.add(mouseMesh);

document.getElementById('reset-camera')?.addEventListener('click', () => {
  camera.position.copy(DEFAULT_CAM_POS);
  controls.target.set(0.3, 0.9, 0);
  controls.update();
});

window.addEventListener('resize', () => {
  const w = container.clientWidth;
  const h = container.clientHeight;
  if (!w || !h) return;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
});

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();

function formatRub(val) {
  return `${val.toLocaleString('ru-RU')} ₽`;
}

function checkCompatibility() {
  const issues = [];
  if (selected.cpu.socket !== selected.mobo.socket) {
    issues.push(`Сокет ${selected.cpu.socket} не подходит к ${selected.mobo.socket}`);
  }
  if (selected.mobo.ram !== selected.ram.ram) {
    issues.push(`Память ${selected.ram.ram} не подходит к ${selected.mobo.ram}`);
  }
  if (!selected.case.supports.includes(selected.mobo.form)) {
    issues.push(`Плата ${selected.mobo.form} не влезает в корпус`);
  }
  if (selected.cooler.maxTdp < selected.cpu.tdp) {
    issues.push(`Охлад слабее TDP процессора (${selected.cpu.tdp}W)`);
  }
  const load = selected.cpu.tdp + selected.gpu.tdp + 80;
  if (load > selected.psu.watts) {
    issues.push(`БП ${selected.psu.watts}W мало для ~${load}W`);
  }
  return issues;
}

function renderTabs() {
  const tabsEl = document.getElementById('category-tabs');
  if (!tabsEl) return;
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
  if (!listEl) return;
  listEl.innerHTML = '';
  const items = CATALOG[activeCategory] || [];
  const current = selected[activeCategory];

  items.forEach((item) => {
    const card = document.createElement('div');
    card.className = `card ${item.id === current?.id ? 'active' : ''}`;
    card.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <small>${formatRub(item.price)}</small>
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
  if (compatEl) {
    compatEl.className = `compat-box ${issues.length === 0 ? 'compat-ok' : 'compat-warn'}`;
    compatEl.textContent =
      issues.length === 0 ? 'Совместимость в норме.' : `Внимание: ${issues.join(' · ')}`;
  }

  const specsEl = document.getElementById('build-specs');
  if (specsEl) {
    specsEl.innerHTML = `
      <div>CPU: <strong>${selected.cpu.name}</strong> · GPU: <strong>${selected.gpu.name}</strong></div>
      <div>Плата: <strong>${selected.mobo.name}</strong> · ОЗУ: <strong>${selected.ram.name}</strong></div>
      <div>Охлад: <strong>${selected.cooler.name}</strong> · Диски: <strong>${selected.storage.name}</strong></div>
      <div>БП: <strong>${selected.psu.name}</strong> · Корпус: <strong>${selected.case.name}</strong></div>
      <div>Монитор: <strong>${selected.monitor.name}</strong> · Коврик: <strong>${selected.pad.name}</strong></div>
      <div>Клава: <strong>${selected.keyboard.name}</strong> · Мышь: <strong>${selected.mouse.name}</strong></div>
    `;
  }

  const total = Object.values(selected).reduce((sum, part) => sum + (part?.price || 0), 0);
  const totalEl = document.getElementById('total-price');
  if (totalEl) totalEl.textContent = formatRub(total);

  caseMat.color.setHex(selected.case.color);
  coolerMat.color.setHex(selected.cooler.color);
  accentMat.color.setHex(selected.gpu.color);
  accentMat.emissive.setHex(selected.gpu.color);
  gpuGroup.scale.x = selected.gpu.lengthScale || 1;
  monitorFrame.scale.set(selected.monitor.size || 1, selected.monitor.size || 1, 1);
  kbMesh.scale.x = selected.keyboard.width || 1;
  kbMat.color.setHex(selected.keyboard.color);
  mouseMat.color.setHex(selected.mouse.color);
  padMat.color.setHex(selected.pad.color);
  padMesh.scale.x = (selected.pad.width || 2.5) / 2.5;

  try {
    const compact = {};
    Object.keys(selected).forEach((k) => {
      compact[k] = selected[k].id;
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
  } catch {}
}

function renderAll() {
  renderTabs();
  renderPartList();
  renderSummaryAnd3D();
}

renderAll();
