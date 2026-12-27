import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const STORAGE_KEY = 'qwaza_configurate_v11';
const SCREEN_STORAGE_KEY = `${STORAGE_KEY}_screen`;

const CURRENCIES = {
  RUB: { symbol: '₽', rate: 1, locale: 'ru-RU' },
  KZT: { symbol: '₸', rate: 5.2, locale: 'ru-RU' },
  USD: { symbol: '$', rate: 0.011, locale: 'en-US' }
};

const SHOPS = {
  kaspi: { label: 'Kaspi', url: (q) => `https://kaspi.kz/shop/search/?text=${q}`, color: '#f5b041' },
  amazon: { label: 'Amazon', url: (q) => `https://www.amazon.com/s?k=${q}`, color: '#38bdf8' },
  dns: { label: 'DNS', url: (q) => `https://www.dns-shop.ru/search/?q=${q}`, color: '#94a3b8' },
  google: { label: 'Весь мир', url: (q) => `https://www.google.com/search?tbm=shop&q=${q}`, color: '#22c55e' }
};

const CASE_LIGHTS = [
  { id: 'cl-gold', name: 'Свет ПК: Золото', color: 0xf5b041, intensity: 1.4 },
  { id: 'cl-cyan', name: 'Свет ПК: Циан', color: 0x06b6d4, intensity: 1.4 },
  { id: 'cl-purple', name: 'Свет ПК: Фиолет', color: 0xa855f7, intensity: 1.4 },
  { id: 'cl-white', name: 'Свет ПК: Белый', color: 0xf8fafc, intensity: 1.3 },
  { id: 'cl-off', name: 'Свет ПК: Выкл', color: 0x000000, intensity: 0 }
];

const WALLPAPERS = [
  { id: 'wp-qwaza', name: 'Обои: Qwaza HUD', style: 'qwaza' },
  { id: 'wp-gold', name: 'Обои: Gold Wave', style: 'gold' },
  { id: 'wp-neon', name: 'Обои: Cyber Grid', style: 'neon' },
  { id: 'wp-dark', name: 'Обои: Minimal Dark', style: 'dark' }
];

const CATALOG = {
  cpu: [
    // LGA775
    { id: 'p4-631', name: 'Intel Pentium 4 631', price: 350, socket: 'LGA775', ram: 'DDR3', tdp: 65, tier: 1 },
    { id: 'c2d-e8400', name: 'Intel Core 2 Duo E8400', price: 600, socket: 'LGA775', ram: 'DDR3', tdp: 65, tier: 1 },
    { id: 'c2q-q6600', name: 'Intel Core 2 Quad Q6600', price: 900, socket: 'LGA775', ram: 'DDR3', tdp: 105, tier: 1 },
    { id: 'c2q-q9550', name: 'Intel Core 2 Quad Q9550', price: 1400, socket: 'LGA775', ram: 'DDR3', tdp: 95, tier: 1 },
    { id: 'xeon-e5450', name: 'Intel Xeon E5450 (mod 775)', price: 1100, socket: 'LGA775', ram: 'DDR3', tdp: 80, tier: 1 },
    // AM3 / AM3+
    { id: 'phenom-ii-x4-965', name: 'AMD Phenom II X4 965 BE', price: 950, socket: 'AM3+', ram: 'DDR3', tdp: 125, tier: 1 },
    { id: 'fx-6300', name: 'AMD FX-6300', price: 1200, socket: 'AM3+', ram: 'DDR3', tdp: 95, tier: 1 },
    { id: 'fx-8320', name: 'AMD FX-8320', price: 1800, socket: 'AM3+', ram: 'DDR3', tdp: 125, tier: 1 },
    { id: 'fx-8350', name: 'AMD FX-8350', price: 2400, socket: 'AM3+', ram: 'DDR3', tdp: 125, tier: 1 },
    { id: 'fx-9590', name: 'AMD FX-9590', price: 4500, socket: 'AM3+', ram: 'DDR3', tdp: 220, tier: 2 },
    // LGA1155 / LGA1150
    { id: 'i3-2120', name: 'Intel Core i3-2120', price: 850, socket: 'LGA1155', ram: 'DDR3', tdp: 65, tier: 1 },
    { id: 'i5-2500k', name: 'Intel Core i5-2500K', price: 1800, socket: 'LGA1155', ram: 'DDR3', tdp: 95, tier: 1 },
    { id: 'i7-2600k', name: 'Intel Core i7-2600K', price: 2900, socket: 'LGA1155', ram: 'DDR3', tdp: 95, tier: 2 },
    { id: 'i7-3770k', name: 'Intel Core i7-3770K', price: 3600, socket: 'LGA1155', ram: 'DDR3', tdp: 77, tier: 2 },
    { id: 'i5-4690k', name: 'Intel Core i5-4690K', price: 2600, socket: 'LGA1150', ram: 'DDR3', tdp: 88, tier: 2 },
    { id: 'i7-4770k', name: 'Intel Core i7-4770K', price: 4200, socket: 'LGA1150', ram: 'DDR3', tdp: 84, tier: 2 },
    { id: 'i7-4790k', name: 'Intel Core i7-4790K', price: 5400, socket: 'LGA1150', ram: 'DDR3', tdp: 88, tier: 2 },
    // LGA2011-3
    { id: 'xeon-2620v3', name: 'Intel Xeon E5-2620 v3', price: 1200, socket: 'LGA2011-3', ram: 'DDR4', tdp: 85, tier: 1 },
    { id: 'xeon-2640v3', name: 'Intel Xeon E5-2640 v3', price: 1600, socket: 'LGA2011-3', ram: 'DDR4', tdp: 90, tier: 2 },
    { id: 'xeon-2670v3', name: 'Intel Xeon E5-2670 v3', price: 2100, socket: 'LGA2011-3', ram: 'DDR4', tdp: 120, tier: 2 },
    { id: 'xeon-2680v4', name: 'Intel Xeon E5-2680 v4', price: 2400, socket: 'LGA2011-3', ram: 'DDR4', tdp: 120, tier: 2 },
    { id: 'xeon-2696v4', name: 'Intel Xeon E5-2696 v4', price: 6900, socket: 'LGA2011-3', ram: 'DDR4', tdp: 150, tier: 3 },
    // LGA1151 / LGA1151v2
    { id: 'i5-6600k', name: 'Intel Core i5-6600K', price: 4500, socket: 'LGA1151', ram: 'DDR4', tdp: 91, tier: 2 },
    { id: 'i7-6700k', name: 'Intel Core i7-6700K', price: 6200, socket: 'LGA1151', ram: 'DDR4', tdp: 91, tier: 2 },
    { id: 'i7-7700k', name: 'Intel Core i7-7700K', price: 7800, socket: 'LGA1151', ram: 'DDR4', tdp: 91, tier: 2 },
    { id: 'i5-8400', name: 'Intel Core i5-8400', price: 5400, socket: 'LGA1151v2', ram: 'DDR4', tdp: 65, tier: 2 },
    { id: 'i5-9400f', name: 'Intel Core i5-9400F', price: 5900, socket: 'LGA1151v2', ram: 'DDR4', tdp: 65, tier: 2 },
    { id: 'i7-8700k', name: 'Intel Core i7-8700K', price: 9800, socket: 'LGA1151v2', ram: 'DDR4', tdp: 95, tier: 3 },
    { id: 'i9-9900k', name: 'Intel Core i9-9900K', price: 15500, socket: 'LGA1151v2', ram: 'DDR4', tdp: 95, tier: 3 },
    // AM4
    { id: 'r3-1200', name: 'AMD Ryzen 3 1200', price: 2100, socket: 'AM4', ram: 'DDR4', tdp: 65, tier: 1 },
    { id: 'r5-1600', name: 'AMD Ryzen 5 1600', price: 3200, socket: 'AM4', ram: 'DDR4', tdp: 65, tier: 2 },
    { id: 'r5-2600', name: 'AMD Ryzen 5 2600', price: 4200, socket: 'AM4', ram: 'DDR4', tdp: 65, tier: 2 },
    { id: 'r7-2700x', name: 'AMD Ryzen 7 2700X', price: 6900, socket: 'AM4', ram: 'DDR4', tdp: 105, tier: 2 },
    { id: 'r5-3600', name: 'AMD Ryzen 5 3600', price: 6800, socket: 'AM4', ram: 'DDR4', tdp: 65, tier: 2 },
    { id: 'r7-3700x', name: 'AMD Ryzen 7 3700X', price: 9900, socket: 'AM4', ram: 'DDR4', tdp: 65, tier: 3 },
    { id: 'r5-5500', name: 'AMD Ryzen 5 5500', price: 7900, socket: 'AM4', ram: 'DDR4', tdp: 65, tier: 2 },
    { id: 'r5-5600', name: 'AMD Ryzen 5 5600', price: 11500, socket: 'AM4', ram: 'DDR4', tdp: 65, tier: 3 },
    { id: 'r5-5600x', name: 'AMD Ryzen 5 5600X', price: 13200, socket: 'AM4', ram: 'DDR4', tdp: 65, tier: 3 },
    { id: 'r7-5700x', name: 'AMD Ryzen 7 5700X', price: 15900, socket: 'AM4', ram: 'DDR4', tdp: 65, tier: 3 },
    { id: 'r7-5700x3d', name: 'AMD Ryzen 7 5700X3D', price: 22500, socket: 'AM4', ram: 'DDR4', tdp: 105, tier: 4 },
    { id: 'r7-5800x3d', name: 'AMD Ryzen 7 5800X3D', price: 26800, socket: 'AM4', ram: 'DDR4', tdp: 105, tier: 4 },
    { id: 'r9-5900x', name: 'AMD Ryzen 9 5900X', price: 24500, socket: 'AM4', ram: 'DDR4', tdp: 105, tier: 4 },
    { id: 'r9-5950x', name: 'AMD Ryzen 9 5950X', price: 32500, socket: 'AM4', ram: 'DDR4', tdp: 105, tier: 4 },
    // LGA1200
    { id: 'i3-10100f', name: 'Intel Core i3-10100F', price: 5200, socket: 'LGA1200', ram: 'DDR4', tdp: 65, tier: 2 },
    { id: 'i5-10400f', name: 'Intel Core i5-10400F', price: 7900, socket: 'LGA1200', ram: 'DDR4', tdp: 65, tier: 2 },
    { id: 'i5-11400f', name: 'Intel Core i5-11400F', price: 9200, socket: 'LGA1200', ram: 'DDR4', tdp: 65, tier: 3 },
    { id: 'i7-10700k', name: 'Intel Core i7-10700K', price: 16500, socket: 'LGA1200', ram: 'DDR4', tdp: 125, tier: 3 },
    { id: 'i9-10900k', name: 'Intel Core i9-10900K', price: 23900, socket: 'LGA1200', ram: 'DDR4', tdp: 125, tier: 4 },
    { id: 'i9-11900k', name: 'Intel Core i9-11900K', price: 25900, socket: 'LGA1200', ram: 'DDR4', tdp: 125, tier: 4 },
    // LGA1700
    { id: 'i3-12100f', name: 'Intel Core i3-12100F', price: 7800, socket: 'LGA1700', ram: 'DDR4', tdp: 58, tier: 2 },
    { id: 'i5-12400f', name: 'Intel Core i5-12400F', price: 12800, socket: 'LGA1700', ram: 'DDR4', tdp: 65, tier: 3 },
    { id: 'i5-12600kf', name: 'Intel Core i5-12600KF', price: 17500, socket: 'LGA1700', ram: 'DDR4', tdp: 125, tier: 4 },
    { id: 'i5-13400f', name: 'Intel Core i5-13400F', price: 17900, socket: 'LGA1700', ram: 'DDR4', tdp: 65, tier: 3 },
    { id: 'i5-13600kf', name: 'Intel Core i5-13600KF', price: 24500, socket: 'LGA1700', ram: 'DDR4', tdp: 125, tier: 4 },
    { id: 'i5-14400f', name: 'Intel Core i5-14400F', price: 19800, socket: 'LGA1700', ram: 'DDR4', tdp: 65, tier: 3 },
    { id: 'i5-14600kf', name: 'Intel Core i5-14600KF', price: 27500, socket: 'LGA1700', ram: 'DDR4', tdp: 125, tier: 4 },
    { id: 'i7-12700kf', name: 'Intel Core i7-12700KF', price: 25900, socket: 'LGA1700', ram: 'DDR4', tdp: 125, tier: 4 },
    { id: 'i7-13700kf', name: 'Intel Core i7-13700KF', price: 33900, socket: 'LGA1700', ram: 'DDR4', tdp: 125, tier: 5 },
    { id: 'i7-14700kf', name: 'Intel Core i7-14700KF', price: 38900, socket: 'LGA1700', ram: 'DDR4', tdp: 125, tier: 5 },
    { id: 'i9-12900kf', name: 'Intel Core i9-12900KF', price: 35900, socket: 'LGA1700', ram: 'DDR4', tdp: 125, tier: 5 },
    { id: 'i9-13900kf', name: 'Intel Core i9-13900KF', price: 46500, socket: 'LGA1700', ram: 'DDR4', tdp: 125, tier: 5 },
    { id: 'i9-14900kf', name: 'Intel Core i9-14900KF', price: 54500, socket: 'LGA1700', ram: 'DDR4', tdp: 125, tier: 5 },
    // LGA1851
    { id: 'ultra-5-245kf', name: 'Intel Core Ultra 5 245KF', price: 31500, socket: 'LGA1851', ram: 'DDR5', tdp: 125, tier: 4 },
    { id: 'ultra-7-265kf', name: 'Intel Core Ultra 7 265KF', price: 42900, socket: 'LGA1851', ram: 'DDR5', tdp: 125, tier: 5 },
    { id: 'ultra-9-285k', name: 'Intel Core Ultra 9 285K', price: 62500, socket: 'LGA1851', ram: 'DDR5', tdp: 125, tier: 5 },
    // AM5
    { id: 'r5-7500f', name: 'AMD Ryzen 5 7500F', price: 16800, socket: 'AM5', ram: 'DDR5', tdp: 65, tier: 3 },
    { id: 'r5-7600', name: 'AMD Ryzen 5 7600', price: 19500, socket: 'AM5', ram: 'DDR5', tdp: 65, tier: 4 },
    { id: 'r5-7600x', name: 'AMD Ryzen 5 7600X', price: 21500, socket: 'AM5', ram: 'DDR5', tdp: 105, tier: 4 },
    { id: 'r5-8400f', name: 'AMD Ryzen 5 8400F', price: 14900, socket: 'AM5', ram: 'DDR5', tdp: 65, tier: 3 },
    { id: 'r5-9600x', name: 'AMD Ryzen 5 9600X', price: 24900, socket: 'AM5', ram: 'DDR5', tdp: 65, tier: 4 },
    { id: 'r7-7700', name: 'AMD Ryzen 7 7700', price: 25900, socket: 'AM5', ram: 'DDR5', tdp: 65, tier: 4 },
    { id: 'r7-7700x', name: 'AMD Ryzen 7 7700X', price: 28900, socket: 'AM5', ram: 'DDR5', tdp: 105, tier: 4 },
    { id: 'r7-7800x3d', name: 'AMD Ryzen 7 7800X3D', price: 36000, socket: 'AM5', ram: 'DDR5', tdp: 120, tier: 5 },
    { id: 'r7-9700x', name: 'AMD Ryzen 7 9700X', price: 34500, socket: 'AM5', ram: 'DDR5', tdp: 65, tier: 5 },
    { id: 'r7-9800x3d', name: 'AMD Ryzen 7 9800X3D', price: 49500, socket: 'AM5', ram: 'DDR5', tdp: 120, tier: 5 },
    { id: 'r9-7900x', name: 'AMD Ryzen 9 7900X', price: 37500, socket: 'AM5', ram: 'DDR5', tdp: 170, tier: 5 },
    { id: 'r9-7950x3d', name: 'AMD Ryzen 9 7950X3D', price: 59000, socket: 'AM5', ram: 'DDR5', tdp: 120, tier: 5 },
    { id: 'r9-9900x', name: 'AMD Ryzen 9 9900X', price: 47000, socket: 'AM5', ram: 'DDR5', tdp: 120, tier: 5 },
    { id: 'r9-9950x', name: 'AMD Ryzen 9 9950X', price: 66500, socket: 'AM5', ram: 'DDR5', tdp: 170, tier: 5 },
    { id: 'r9-9950x3d', name: 'AMD Ryzen 9 9950X3D', price: 78500, socket: 'AM5', ram: 'DDR5', tdp: 170, tier: 5 }
  ],
  gpu: [
    // Классика и бюджет
    { id: 'gt-210', name: 'GeForce GT 210 1GB', price: 900, tdp: 30, lengthScale: 0.55, color: 0x475569, tier: 1 },
    { id: 'gt-710', name: 'GeForce GT 710 2GB', price: 2200, tdp: 19, lengthScale: 0.58, color: 0x64748b, tier: 1 },
    { id: 'gt-730', name: 'GeForce GT 730 2GB', price: 3500, tdp: 49, lengthScale: 0.62, color: 0x64748b, tier: 1 },
    { id: 'gt-1030', name: 'GeForce GT 1030 2GB', price: 5200, tdp: 30, lengthScale: 0.64, color: 0x94a3b8, tier: 1 },
    { id: 'gtx-560ti', name: 'GeForce GTX 560 Ti 1GB', price: 2500, tdp: 170, lengthScale: 0.72, color: 0x475569, tier: 1 },
    { id: 'gtx-660', name: 'GeForce GTX 660 2GB', price: 3200, tdp: 140, lengthScale: 0.74, color: 0x0ea5e9, tier: 1 },
    { id: 'gtx-750ti', name: 'GeForce GTX 750 Ti 2GB', price: 4200, tdp: 60, lengthScale: 0.68, color: 0x38bdf8, tier: 1 },
    { id: 'gtx-960', name: 'GeForce GTX 960 4GB', price: 5800, tdp: 120, lengthScale: 0.78, color: 0x0284c7, tier: 2 },
    { id: 'gtx-970', name: 'GeForce GTX 970 4GB', price: 6900, tdp: 145, lengthScale: 0.84, color: 0x2563eb, tier: 2 },
    { id: 'gtx-980ti', name: 'GeForce GTX 980 Ti 6GB', price: 9500, tdp: 250, lengthScale: 0.9, color: 0x3b82f6, tier: 2 },
    // GTX 1000 / 1600
    { id: 'gtx-1050ti', name: 'GTX 1050 Ti 4GB', price: 7900, tdp: 75, lengthScale: 0.72, color: 0x0ea5e9, tier: 2 },
    { id: 'gtx-1060-6', name: 'GTX 1060 6GB', price: 9200, tdp: 120, lengthScale: 0.8, color: 0x22c55e, tier: 2 },
    { id: 'gtx-1070', name: 'GTX 1070 8GB', price: 11800, tdp: 150, lengthScale: 0.88, color: 0x16a34a, tier: 2 },
    { id: 'gtx-1070ti', name: 'GTX 1070 Ti 8GB', price: 13200, tdp: 180, lengthScale: 0.89, color: 0x16a34a, tier: 3 },
    { id: 'gtx-1080', name: 'GTX 1080 8GB', price: 14500, tdp: 180, lengthScale: 0.9, color: 0x15803d, tier: 3 },
    { id: 'gtx-1080ti', name: 'GTX 1080 Ti 11GB', price: 18900, tdp: 250, lengthScale: 0.96, color: 0x10b981, tier: 3 },
    { id: 'gtx-1650', name: 'GTX 1650 4GB', price: 11200, tdp: 75, lengthScale: 0.74, color: 0x38bdf8, tier: 2 },
    { id: 'gtx-1660s', name: 'GTX 1660 Super 6GB', price: 16500, tdp: 125, lengthScale: 0.85, color: 0x3b82f6, tier: 3 },
    { id: 'gtx-1660ti', name: 'GTX 1660 Ti 6GB', price: 17200, tdp: 120, lengthScale: 0.85, color: 0x3b82f6, tier: 3 },
    // AMD RX & Intel Arc
    { id: 'rx-470', name: 'Radeon RX 470 4GB', price: 5400, tdp: 120, lengthScale: 0.78, color: 0xe11d48, tier: 2 },
    { id: 'rx-570', name: 'Radeon RX 570 8GB', price: 6900, tdp: 150, lengthScale: 0.8, color: 0xe11d48, tier: 2 },
    { id: 'rx-580', name: 'Radeon RX 580 8GB', price: 8500, tdp: 185, lengthScale: 0.82, color: 0xe11d48, tier: 2 },
    { id: 'rx-5700xt', name: 'Radeon RX 5700 XT 8GB', price: 17900, tdp: 225, lengthScale: 0.9, color: 0xf43f5e, tier: 3 },
    { id: 'rx-6600', name: 'Radeon RX 6600 8GB', price: 21900, tdp: 132, lengthScale: 0.85, color: 0xef4444, tier: 3 },
    { id: 'rx-6600xt', name: 'Radeon RX 6600 XT 8GB', price: 24500, tdp: 160, lengthScale: 0.88, color: 0xef4444, tier: 3 },
    { id: 'rx-6700xt', name: 'Radeon RX 6700 XT 12GB', price: 29500, tdp: 230, lengthScale: 0.94, color: 0xf97316, tier: 4 },
    { id: 'rx-6750xt', name: 'Radeon RX 6750 XT 12GB', price: 33500, tdp: 250, lengthScale: 0.96, color: 0xf97316, tier: 4 },
    { id: 'rx-6800', name: 'Radeon RX 6800 16GB', price: 37500, tdp: 250, lengthScale: 1.0, color: 0xdc2626, tier: 4 },
    { id: 'rx-6800xt', name: 'Radeon RX 6800 XT 16GB', price: 42000, tdp: 300, lengthScale: 1.04, color: 0xdc2626, tier: 4 },
    { id: 'rx-6950xt', name: 'Radeon RX 6950 XT 16GB', price: 54000, tdp: 335, lengthScale: 1.12, color: 0xb91c1c, tier: 4 },
    { id: 'rx-7600', name: 'Radeon RX 7600 8GB', price: 27900, tdp: 165, lengthScale: 0.88, color: 0xf97316, tier: 3 },
    { id: 'rx-7600xt', name: 'Radeon RX 7600 XT 16GB', price: 34500, tdp: 190, lengthScale: 0.92, color: 0xf97316, tier: 3 },
    { id: 'rx-7700xt', name: 'Radeon RX 7700 XT 12GB', price: 41000, tdp: 245, lengthScale: 0.98, color: 0xf97316, tier: 4 },
    { id: 'rx-7800xt', name: 'Radeon RX 7800 XT 16GB', price: 49000, tdp: 263, lengthScale: 1.05, color: 0xef4444, tier: 4 },
    { id: 'rx-7900gre', name: 'Radeon RX 7900 GRE 16GB', price: 61000, tdp: 260, lengthScale: 1.08, color: 0xdc2626, tier: 5 },
    { id: 'rx-7900xtx', name: 'Radeon RX 7900 XTX 24GB', price: 98000, tdp: 355, lengthScale: 1.18, color: 0xb91c1c, tier: 5 },
    { id: 'rx-9070', name: 'Radeon RX 9070 16GB', price: 63000, tdp: 220, lengthScale: 1.06, color: 0xef4444, tier: 4 },
    { id: 'rx-9070xt', name: 'Radeon RX 9070 XT 16GB', price: 74000, tdp: 304, lengthScale: 1.12, color: 0xef4444, tier: 5 },
    { id: 'arc-a750', name: 'Intel Arc A750 8GB', price: 21500, tdp: 225, lengthScale: 0.88, color: 0x0ea5e9, tier: 3 },
    { id: 'arc-a770', name: 'Intel Arc A770 16GB', price: 29500, tdp: 225, lengthScale: 0.92, color: 0x0284c7, tier: 3 },
    { id: 'arc-b580', name: 'Intel Arc B580 12GB', price: 28900, tdp: 190, lengthScale: 0.92, color: 0x38bdf8, tier: 3 },
    // NVIDIA RTX 2000 / 3000 / 4000 / 5000
    { id: 'rtx-2060', name: 'RTX 2060 6GB', price: 16900, tdp: 160, lengthScale: 0.84, color: 0x14b8a6, tier: 3 },
    { id: 'rtx-2060s', name: 'RTX 2060 Super 8GB', price: 19900, tdp: 175, lengthScale: 0.86, color: 0x14b8a6, tier: 3 },
    { id: 'rtx-2070s', name: 'RTX 2070 Super 8GB', price: 24500, tdp: 215, lengthScale: 0.92, color: 0x0d9488, tier: 3 },
    { id: 'rtx-2080s', name: 'RTX 2080 Super 8GB', price: 27900, tdp: 250, lengthScale: 0.96, color: 0x0f766e, tier: 3 },
    { id: 'rtx-2080ti', name: 'RTX 2080 Ti 11GB', price: 32900, tdp: 250, lengthScale: 1.0, color: 0x0f766e, tier: 4 },
    { id: 'rtx-3050', name: 'RTX 3050 8GB', price: 21500, tdp: 130, lengthScale: 0.82, color: 0x4ade80, tier: 2 },
    { id: 'rtx-3060-12', name: 'RTX 3060 12GB', price: 26500, tdp: 170, lengthScale: 0.92, color: 0x10b981, tier: 3 },
    { id: 'rtx-3060ti', name: 'RTX 3060 Ti 8GB', price: 29900, tdp: 200, lengthScale: 0.94, color: 0x22c55e, tier: 3 },
    { id: 'rtx-3070', name: 'RTX 3070 8GB', price: 34500, tdp: 220, lengthScale: 0.95, color: 0x16a34a, tier: 4 },
    { id: 'rtx-3070ti', name: 'RTX 3070 Ti 8GB', price: 38500, tdp: 290, lengthScale: 0.98, color: 0x16a34a, tier: 4 },
    { id: 'rtx-3080', name: 'RTX 3080 10GB', price: 44500, tdp: 320, lengthScale: 1.06, color: 0x15803d, tier: 4 },
    { id: 'rtx-3080ti', name: 'RTX 3080 Ti 12GB', price: 54500, tdp: 350, lengthScale: 1.1, color: 0x15803d, tier: 4 },
    { id: 'rtx-3090', name: 'RTX 3090 24GB', price: 69000, tdp: 350, lengthScale: 1.18, color: 0x14532d, tier: 5 },
    { id: 'rtx-3090ti', name: 'RTX 3090 Ti 24GB', price: 79000, tdp: 450, lengthScale: 1.22, color: 0x14532d, tier: 5 },
    { id: 'rtx-4060', name: 'RTX 4060 8GB', price: 31000, tdp: 115, lengthScale: 0.9, color: 0x22c55e, tier: 3 },
    { id: 'rtx-4060ti', name: 'RTX 4060 Ti 8GB', price: 41900, tdp: 160, lengthScale: 0.92, color: 0x4ade80, tier: 4 },
    { id: 'rtx-4070', name: 'RTX 4070 12GB', price: 52500, tdp: 200, lengthScale: 1.0, color: 0xc084fc, tier: 4 },
    { id: 'rtx-4070s', name: 'RTX 4070 Super 12GB', price: 58000, tdp: 220, lengthScale: 1.02, color: 0xa855f7, tier: 5 },
    { id: 'rtx-4070tis', name: 'RTX 4070 Ti Super 16GB', price: 82500, tdp: 285, lengthScale: 1.12, color: 0xe879f9, tier: 5 },
    { id: 'rtx-4080s', name: 'RTX 4080 Super 16GB', price: 112000, tdp: 320, lengthScale: 1.2, color: 0x9333ea, tier: 5 },
    { id: 'rtx-4090', name: 'RTX 4090 24GB', price: 185000, tdp: 450, lengthScale: 1.26, color: 0xffffff, tier: 5 },
    { id: 'rtx-5060', name: 'RTX 5060 8GB', price: 38500, tdp: 145, lengthScale: 0.93, color: 0x38bdf8, tier: 4 },
    { id: 'rtx-5060ti', name: 'RTX 5060 Ti 16GB', price: 49500, tdp: 180, lengthScale: 0.98, color: 0x38bdf8, tier: 4 },
    { id: 'rtx-5070', name: 'RTX 5070 12GB', price: 68000, tdp: 250, lengthScale: 1.1, color: 0xf5b041, tier: 5 },
    { id: 'rtx-5070ti', name: 'RTX 5070 Ti 16GB', price: 92000, tdp: 300, lengthScale: 1.15, color: 0xfbbf24, tier: 5 },
    { id: 'rtx-5080', name: 'RTX 5080 16GB', price: 132000, tdp: 360, lengthScale: 1.22, color: 0xfde047, tier: 5 },
    { id: 'rtx-5090', name: 'RTX 5090 32GB', price: 245000, tdp: 575, lengthScale: 1.3, color: 0xf5b041, tier: 5 }
  ],
  cooler: [
    { id: 'stock-intel-amd', name: 'Боксовый кулер (до 65W)', price: 400, type: 'air', maxTdp: 65, size: 0.72, color: 0x64748b },
    { id: 'air-basic', name: 'Башенный кулер 90mm (до 110W)', price: 1400, type: 'air', maxTdp: 110, size: 0.85, color: 0x94a3b8 },
    { id: 'air-slim-120', name: 'Кулер 120mm Black (до 140W)', price: 2200, type: 'air', maxTdp: 140, size: 0.96, color: 0x64748b },
    { id: 'air-tower', name: 'Башенный кулер 120mm (до 165W)', price: 2900, type: 'air', maxTdp: 165, size: 1.05, color: 0x38bdf8 },
    { id: 'air-gold-180', name: 'Башенный кулер Gold 120mm (до 180W)', price: 3700, type: 'air', maxTdp: 180, size: 1.12, color: 0xf5b041 },
    { id: 'air-dual', name: 'Двухбашенный кулер (до 220W)', price: 4900, type: 'air', maxTdp: 220, size: 1.25, color: 0xf5b041 },
    { id: 'air-pro-260', name: 'Двухбашенный Pro 140mm (до 260W)', price: 6900, type: 'air', maxTdp: 260, size: 1.32, color: 0xe2e8f0 },
    { id: 'aio-120', name: 'СЖО 120mm AIO (до 160W)', price: 4900, type: 'aio', maxTdp: 160, size: 0.85, color: 0x38bdf8 },
    { id: 'aio-240', name: 'СЖО 240mm AIO (до 240W)', price: 7800, type: 'aio', maxTdp: 240, size: 1.0, color: 0x22c55e },
    { id: 'aio-280', name: 'СЖО 280mm AIO (до 270W)', price: 9600, type: 'aio', maxTdp: 270, size: 1.12, color: 0xf5b041 },
    { id: 'aio-360', name: 'СЖО 360mm AIO (до 300W)', price: 11400, type: 'aio', maxTdp: 300, size: 1.25, color: 0xa855f7 },
    { id: 'aio-360-gold', name: 'СЖО 360mm Gold Edition (до 320W)', price: 13800, type: 'aio', maxTdp: 320, size: 1.3, color: 0xfbbf24 },
    { id: 'aio-420-pro', name: 'СЖО 420mm Extreme (до 380W)', price: 17900, type: 'aio', maxTdp: 380, size: 1.35, color: 0xef4444 }
  ],
  mobo: [
    { id: 'g41-775', name: 'G41 LGA775 DDR3', price: 2200, socket: 'LGA775', ram: 'DDR3', form: 'mATX' },
    { id: '970-am3', name: '970 Gaming AM3+ DDR3', price: 3200, socket: 'AM3+', ram: 'DDR3', form: 'ATX' },
    { id: 'h61-1155', name: 'H61 LGA1155 DDR3', price: 2900, socket: 'LGA1155', ram: 'DDR3', form: 'mATX' },
    { id: 'z77-1155', name: 'Z77 Gaming LGA1155 DDR3', price: 5400, socket: 'LGA1155', ram: 'DDR3', form: 'ATX' },
    { id: 'b85-1150', name: 'B85 LGA1150 DDR3', price: 3800, socket: 'LGA1150', ram: 'DDR3', form: 'mATX' },
    { id: 'z97-1150', name: 'Z97 Gaming LGA1150 DDR3', price: 6900, socket: 'LGA1150', ram: 'DDR3', form: 'ATX' },
    { id: 'x99-huanan', name: 'X99 LGA2011-3 DDR4', price: 6200, socket: 'LGA2011-3', ram: 'DDR4', form: 'ATX' },
    { id: 'z170-1151', name: 'Z170 LGA1151 DDR4', price: 6900, socket: 'LGA1151', ram: 'DDR4', form: 'ATX' },
    { id: 'z390-1151v2', name: 'Z390 Gaming LGA1151v2 DDR4', price: 11200, socket: 'LGA1151v2', ram: 'DDR4', form: 'ATX' },
    { id: 'a520m-k', name: 'A520M AM4 DDR4', price: 6400, socket: 'AM4', ram: 'DDR4', form: 'mATX' },
    { id: 'b450m-am4', name: 'B450M AM4 DDR4', price: 7200, socket: 'AM4', ram: 'DDR4', form: 'mATX' },
    { id: 'b550-matx', name: 'B550M AM4 DDR4', price: 9800, socket: 'AM4', ram: 'DDR4', form: 'mATX' },
    { id: 'b550-atx', name: 'B550 Gaming ATX DDR4', price: 12400, socket: 'AM4', ram: 'DDR4', form: 'ATX' },
    { id: 'x570-atx', name: 'X570 Pro AM4 DDR4', price: 16800, socket: 'AM4', ram: 'DDR4', form: 'ATX' },
    { id: 'h410m-1200', name: 'H410M LGA1200 DDR4', price: 6200, socket: 'LGA1200', ram: 'DDR4', form: 'mATX' },
    { id: 'z490-1200', name: 'Z490 Gaming LGA1200 DDR4', price: 12900, socket: 'LGA1200', ram: 'DDR4', form: 'ATX' },
    { id: 'h610m-ddr4', name: 'H610M LGA1700 DDR4', price: 7400, socket: 'LGA1700', ram: 'DDR4', form: 'mATX' },
    { id: 'b760m-ddr4', name: 'B760M LGA1700 DDR4', price: 11500, socket: 'LGA1700', ram: 'DDR4', form: 'mATX' },
    { id: 'b760-ddr4', name: 'B760 LGA1700 DDR4', price: 13500, socket: 'LGA1700', ram: 'DDR4', form: 'ATX' },
    { id: 'z790-ddr4', name: 'Z790 Gaming LGA1700 DDR4', price: 21900, socket: 'LGA1700', ram: 'DDR4', form: 'ATX' },
    { id: 'b860-1851', name: 'B860 LGA1851 DDR5', price: 18900, socket: 'LGA1851', ram: 'DDR5', form: 'ATX' },
    { id: 'z890-1851', name: 'Z890 Gaming LGA1851 DDR5', price: 28900, socket: 'LGA1851', ram: 'DDR5', form: 'ATX' },
    { id: 'b650m-ddr5', name: 'B650M AM5 DDR5', price: 15200, socket: 'AM5', ram: 'DDR5', form: 'mATX' },
    { id: 'b650-atx', name: 'B650 AM5 DDR5', price: 18500, socket: 'AM5', ram: 'DDR5', form: 'ATX' },
    { id: 'b850-atx', name: 'B850 Gaming AM5 DDR5', price: 22400, socket: 'AM5', ram: 'DDR5', form: 'ATX' },
    { id: 'x670-ddr5', name: 'X670E AM5 DDR5', price: 27000, socket: 'AM5', ram: 'DDR5', form: 'ATX' },
    { id: 'x870e-ddr5', name: 'X870E Creator AM5 DDR5', price: 34500, socket: 'AM5', ram: 'DDR5', form: 'ATX' }
  ],
  ram: [
    { id: 'ddr3-4', name: '4 ГБ DDR3 1333 МГц', price: 600, ram: 'DDR3', gb: 4, sticks: 1 },
    { id: 'ddr3-8', name: '8 ГБ DDR3 1600 МГц', price: 1100, ram: 'DDR3', gb: 8, sticks: 2 },
    { id: 'ddr3-16', name: '16 ГБ DDR3 1600 МГц', price: 2200, ram: 'DDR3', gb: 16, sticks: 2 },
    { id: 'ddr4-8', name: '8 ГБ DDR4 2666 МГц', price: 1800, ram: 'DDR4', gb: 8, sticks: 1 },
    { id: 'ddr4-16', name: '16 ГБ DDR4 3200 МГц', price: 3400, ram: 'DDR4', gb: 16, sticks: 2 },
    { id: 'ddr4-16-3600', name: '16 ГБ DDR4 3600 МГц', price: 4100, ram: 'DDR4', gb: 16, sticks: 2 },
    { id: 'ddr4-32', name: '32 ГБ DDR4 3200 МГц', price: 6500, ram: 'DDR4', gb: 32, sticks: 2 },
    { id: 'ddr4-32-3600', name: '32 ГБ DDR4 3600 МГц', price: 7600, ram: 'DDR4', gb: 32, sticks: 2 },
    { id: 'ddr4-64', name: '64 ГБ DDR4 3600 МГц', price: 12900, ram: 'DDR4', gb: 64, sticks: 2 },
    { id: 'ddr5-16', name: '16 ГБ DDR5 5200 МГц', price: 5800, ram: 'DDR5', gb: 16, sticks: 1 },
    { id: 'ddr5-32-5600', name: '32 ГБ DDR5 5600 МГц', price: 9800, ram: 'DDR5', gb: 32, sticks: 2 },
    { id: 'ddr5-32', name: '32 ГБ DDR5 6000 МГц', price: 11200, ram: 'DDR5', gb: 32, sticks: 2 },
    { id: 'ddr5-32-6400', name: '32 ГБ DDR5 6400 МГц CL32', price: 12800, ram: 'DDR5', gb: 32, sticks: 2 },
    { id: 'ddr5-64', name: '64 ГБ DDR5 6000 МГц', price: 21500, ram: 'DDR5', gb: 64, sticks: 2 },
    { id: 'ddr5-96', name: '96 ГБ DDR5 6000 МГц', price: 31500, ram: 'DDR5', gb: 96, sticks: 2 },
    { id: 'ddr5-128', name: '128 ГБ DDR5 5600 МГц', price: 42900, ram: 'DDR5', gb: 128, sticks: 4 }
  ],
  storage: [
    { id: 'hdd-500', name: 'HDD 500 ГБ 7200 об/мин', price: 1400, kind: 'hdd', color: 0x64748b },
    { id: 'hdd-1tb', name: 'HDD 1 ТБ 7200 об/мин', price: 3200, kind: 'hdd', color: 0x64748b },
    { id: 'hdd-2tb', name: 'HDD 2 ТБ 7200 об/мин', price: 5100, kind: 'hdd', color: 0x475569 },
    { id: 'hdd-4tb', name: 'HDD 4 ТБ Архив', price: 8400, kind: 'hdd', color: 0x334155 },
    { id: 'ssd-sata-240', name: 'SSD SATA 240 ГБ', price: 2100, kind: 'ssd', color: 0x38bdf8 },
    { id: 'ssd-sata-512', name: 'SSD SATA 512 ГБ', price: 3500, kind: 'ssd', color: 0x38bdf8 },
    { id: 'ssd-sata-1tb', name: 'SSD SATA 1 ТБ', price: 5600, kind: 'ssd', color: 0x0ea5e9 },
    { id: 'ssd-sata-2tb', name: 'SSD SATA 2 ТБ', price: 10200, kind: 'ssd', color: 0x0284c7 },
    { id: 'nvme-512', name: 'SSD M.2 NVMe 512 ГБ', price: 3900, kind: 'nvme', color: 0x4ade80 },
    { id: 'nvme-1tb', name: 'SSD M.2 NVMe 1 ТБ', price: 6400, kind: 'nvme', color: 0x22c55e },
    { id: 'nvme-1tb-gen4', name: 'SSD M.2 NVMe 1 ТБ PCIe 4.0', price: 7900, kind: 'nvme', color: 0x16a34a },
    { id: 'nvme-2tb', name: 'SSD M.2 NVMe 2 ТБ', price: 11900, kind: 'nvme', color: 0xf5b041 },
    { id: 'nvme-2tb-gen5', name: 'SSD M.2 NVMe 2 ТБ PCIe 5.0', price: 21500, kind: 'nvme', color: 0xfbbf24 },
    { id: 'nvme-4tb', name: 'SSD M.2 NVMe 4 ТБ', price: 22900, kind: 'nvme', color: 0xfbbf24 },
    { id: 'nvme-2tb-hdd-2tb', name: 'NVMe 2 ТБ + HDD 2 ТБ', price: 16200, kind: 'combo', color: 0xa855f7 }
  ],
  psu: [
    { id: 'psu-350w', name: 'БП 350W Office', price: 1600, watts: 350 },
    { id: 'psu-450w', name: 'БП 450W 80+ Standard', price: 2700, watts: 450 },
    { id: 'psu-500w', name: 'БП 500W 80+ White', price: 3600, watts: 500 },
    { id: 'psu-550w', name: 'БП 550W 80+ Bronze', price: 4600, watts: 550 },
    { id: 'psu-650w', name: 'БП 650W 80+ Bronze', price: 5900, watts: 650 },
    { id: 'psu-750w', name: 'БП 750W 80+ Gold', price: 8600, watts: 750 },
    { id: 'psu-850w', name: 'БП 850W 80+ Gold', price: 10800, watts: 850 },
    { id: 'psu-1000w', name: 'БП 1000W 80+ Platinum', price: 15900, watts: 1000 },
    { id: 'psu-1200w', name: 'БП 1200W 80+ Platinum', price: 21900, watts: 1200 },
    { id: 'psu-1600w', name: 'БП 1600W Titanium ATX 3.1', price: 34900, watts: 1600 }
  ],
  case: [
    { id: 'case-matx', name: 'Компактный корпус mATX', price: 4200, supports: ['mATX'], color: 0x1b1f29, accent: 0x38bdf8 },
    { id: 'case-matx-white', name: 'Компактный mATX Белый', price: 4800, supports: ['mATX'], color: 0xdbe2ea, accent: 0x06b6d4 },
    { id: 'case-matx-gold', name: 'Компактный mATX Black & Gold', price: 5900, supports: ['mATX'], color: 0x262118, accent: 0xf5b041 },
    { id: 'case-atx-black', name: 'Mid-Tower ATX Чёрный', price: 6400, supports: ['mATX', 'ATX'], color: 0x181b22, accent: 0x64748b },
    { id: 'case-atx-white', name: 'Mid-Tower ATX Белый', price: 7200, supports: ['mATX', 'ATX'], color: 0xe2e8f0, accent: 0x38bdf8 },
    { id: 'case-atx-gold', name: 'Mid-Tower ATX Чёрно-золотой', price: 7900, supports: ['mATX', 'ATX'], color: 0x262118, accent: 0xfbbf24 },
    { id: 'case-fish-tank', name: 'Аквариум ATX (панорамное стекло)', price: 9400, supports: ['mATX', 'ATX'], color: 0x14171f, accent: 0xa855f7 },
    { id: 'case-fish-tank-gold', name: 'Аквариум Gold Edition', price: 11200, supports: ['mATX', 'ATX'], color: 0x241d12, accent: 0xfbbf24 },
    { id: 'case-full-rgb', name: 'Full-Tower ATX Mesh', price: 9800, supports: ['mATX', 'ATX'], color: 0x111827, accent: 0x22c55e },
    { id: 'case-retro-beige', name: 'Ретро ATX Серый (Классика 2000-х)', price: 2900, supports: ['mATX', 'ATX'], color: 0xcbd5e1, accent: 0x64748b }
  ],
  desk: [
    { id: 'desk-graphite', name: 'Столешница Графит', price: 0, color: 0x232733 },
    { id: 'desk-walnut', name: 'Столешница Тёмный орех', price: 2500, color: 0x3b281c },
    { id: 'desk-light', name: 'Столешница Светлый дуб', price: 2500, color: 0x8b7355 },
    { id: 'desk-obsidian', name: 'Столешница Чёрный обсидиан', price: 3200, color: 0x14171f },
    { id: 'desk-gold-trim', name: 'Столешница Black & Gold', price: 3900, color: 0x1a1611 }
  ],
  chair: [
    { id: 'chair-none', name: 'Без кресла в кадре', price: 0, visible: false, color: 0x1e2430, accent: 0x64748b },
    { id: 'chair-pro-black', name: 'Кресло Pro Black', price: 14500, visible: true, color: 0x181c26, accent: 0x38bdf8 },
    { id: 'chair-qwaza-gold', name: 'Кресло Black & Gold', price: 18900, visible: true, color: 0x1a1611, accent: 0xf5b041 },
    { id: 'chair-crimson', name: 'Кресло Crimson Esports', price: 16500, visible: true, color: 0x241519, accent: 0xef4444 },
    { id: 'chair-arctic', name: 'Кресло Arctic White', price: 17200, visible: true, color: 0xe2e8f0, accent: 0x06b6d4 }
  ],
  decor: [
    { id: 'decor-none', name: 'Без декора на столе', price: 0, visible: false, color: 0x38bdf8 },
    { id: 'decor-gold-totem', name: 'Золотая фигурка / Тотем', price: 1900, visible: true, color: 0xfbbf24 },
    { id: 'decor-neon-cube', name: 'Неоновый куб Циан', price: 1600, visible: true, color: 0x06b6d4 },
    { id: 'decor-violet-prism', name: 'Призма Киберпанк', price: 1800, visible: true, color: 0xa855f7 }
  ],
  monitor: [
    { id: 'mon-19-60', name: '19" 1280×1024 60Hz (Классика)', price: 2800, size: 0.78, glow: 0x64748b },
    { id: 'mon-22-75', name: '22" FHD 75Hz VA', price: 7600, size: 0.92, glow: 0x475569 },
    { id: 'mon-24-144', name: '24" FHD 144Hz IPS', price: 12900, size: 1.0, glow: 0x1d4ed8 },
    { id: 'mon-24-180', name: '24.5" FHD 180Hz IPS', price: 15400, size: 1.03, glow: 0x06b6d4 },
    { id: 'mon-25-240', name: '25" FHD 240Hz Fast IPS', price: 21500, size: 1.05, glow: 0x38bdf8 },
    { id: 'mon-25-360', name: '24.5" FHD 360Hz TN/IPS Esports', price: 34900, size: 1.05, glow: 0x22c55e },
    { id: 'mon-27-165', name: '27" 2K 165Hz IPS', price: 22500, size: 1.15, glow: 0xf5b041 },
    { id: 'mon-27-240', name: '27" OLED 240Hz', price: 59000, size: 1.2, glow: 0xa855f7 },
    { id: 'mon-27-360', name: '27" QD-OLED 360Hz', price: 79000, size: 1.22, glow: 0x38bdf8 },
    { id: 'mon-32-4k-144', name: '32" 4K 144Hz Mini-LED', price: 68000, size: 1.28, glow: 0xfbbf24 }
  ],
  keyboard: [
    { id: 'kb-office', name: 'Мембранная 100% Чёрная', price: 1500, width: 1.35, color: 0x1f2430, led: 0x475569 },
    { id: 'kb-tkl-red', name: 'Механика TKL Red Switch', price: 3800, width: 1.15, color: 0x181c26, led: 0xef4444 },
    { id: 'kb-75-he', name: 'Магнитная 75% (HE)', price: 5400, width: 1.05, color: 0x14171f, led: 0xf5b041 },
    { id: 'ajazz-ak820-max-he', name: 'Ajazz AK820 Max HE (Custom)', price: 6200, width: 1.04, color: 0x151310, led: 0xfbbf24 },
    { id: 'kb-wooting-60he', name: 'Wooting 60HE+', price: 18500, width: 0.9, color: 0x14171f, led: 0xf5b041 },
    { id: 'kb-60-white', name: 'Кастом 60% Белая', price: 6900, width: 0.9, color: 0xe2e8f0, led: 0x38bdf8 },
    { id: 'kb-rapid-trigger-cyan', name: 'Rapid Trigger 65% Cyan', price: 7800, width: 0.96, color: 0x111827, led: 0x06b6d4 },
    { id: 'kb-pro-gold', name: 'Кастом 75% Чёрно-золотая', price: 8600, width: 1.06, color: 0x161412, led: 0xfbbf24 }
  ],
  mouse: [
    { id: 'mouse-wired', name: 'Офисная проводная', price: 800, color: 0x334155, led: 0x64748b },
    { id: 'mouse-budget-rgb', name: 'Игровая проводная RGB', price: 1900, color: 0x1e293b, led: 0x38bdf8 },
    { id: 'mouse-light', name: 'Игровая ультралёгкая', price: 4200, color: 0x14171f, led: 0xf5b041 },
    { id: 'vgn-dragonfly-3-pro-max', name: 'VGN Dragonfly 3 Pro Max', price: 7400, color: 0x14171f, led: 0xf5b041 },
    { id: 'logi-gpx-2', name: 'Logitech G Pro X Superlight 2', price: 13900, color: 0x181b22, led: 0xffffff },
    { id: 'razer-vv3-pro', name: 'Razer Viper V3 Pro', price: 15500, color: 0x14171f, led: 0x22c55e },
    { id: 'mouse-white', name: 'Беспроводная Pro Белая', price: 8900, color: 0xf1f5f9, led: 0x22c55e },
    { id: 'mouse-pro-red', name: 'Беспроводная 4K Crimson', price: 9600, color: 0x1f1418, led: 0xef4444 },
    { id: 'mouse-ultra-gold', name: 'Беспроводная 8K Gold Edition', price: 11500, color: 0x1a1712, led: 0xfbbf24 }
  ],
  headset: [
    { id: 'hs-none', name: 'Без наушников на столе', price: 0, visible: false, color: 0x1f2430, accent: 0x475569 },
    { id: 'hs-black-gold', name: 'Гарнитура Black & Gold', price: 3200, visible: true, color: 0x14171f, accent: 0xf5b041 },
    { id: 'hs-white', name: 'Беспроводные Белые Pro', price: 5900, visible: true, color: 0xe2e8f0, accent: 0x38bdf8 },
    { id: 'hs-red', name: 'Киберспортивные Чёрно-красные', price: 4500, visible: true, color: 0x181b22, accent: 0xef4444 },
    { id: 'hs-studio-gold', name: 'Студийные + Gold Accent', price: 7400, visible: true, color: 0x1a1712, accent: 0xfbbf24 }
  ],
  mic: [
    { id: 'mic-none', name: 'Без микрофона', price: 0, visible: false, color: 0x1f2430, led: 0x475569 },
    { id: 'mic-arm-black', name: 'Микрофон на пантографе (Чёрный)', price: 4200, visible: true, color: 0x14171f, led: 0x22c55e },
    { id: 'mic-arm-gold', name: 'Студийный + пантограф (Gold)', price: 6800, visible: true, color: 0x1c1914, led: 0xf5b041 },
    { id: 'mic-arm-white', name: 'USB-микрофон + пантограф (Белый)', price: 5500, visible: true, color: 0xe2e8f0, led: 0x38bdf8 },
    { id: 'mic-broadcast-neon', name: 'Broadcast XLR + Циан-кольцо', price: 8200, visible: true, color: 0x111827, led: 0x06b6d4 }
  ],
  speaker: [
    { id: 'spk-none', name: 'Без колонок', price: 0, visible: false, color: 0x1f2430, led: 0x475569 },
    { id: 'spk-compact-black', name: 'Компактные стерео Чёрные', price: 2400, visible: true, color: 0x181c26, led: 0x38bdf8 },
    { id: 'spk-gold-ring', name: 'Мониторы Black & Gold', price: 4900, visible: true, color: 0x1a1611, led: 0xf5b041 },
    { id: 'spk-white', name: 'Стереопара Белая', price: 4200, visible: true, color: 0xe2e8f0, led: 0x22c55e }
  ],
  controller: [
    { id: 'pad-ctrl-none', name: 'Без геймпада на столе', price: 0, visible: false, color: 0x1f2430, accent: 0x475569 },
    { id: 'pad-ctrl-black', name: 'Геймпад Black Edition', price: 3900, visible: true, color: 0x161922, accent: 0x38bdf8 },
    { id: 'pad-ctrl-gold', name: 'Геймпад Black & Gold', price: 4900, visible: true, color: 0x1b1712, accent: 0xf5b041 },
    { id: 'pad-ctrl-white', name: 'Геймпад Arctic White', price: 4600, visible: true, color: 0xe2e8f0, accent: 0xa855f7 }
  ],
  pad: [
    { id: 'pad-black-stitched', name: 'Чёрный коврик (прошитый, под мышь)', price: 1100, color: 0x171a21, width: 1.85 },
    { id: 'pad-black', name: 'Чёрный игровой (средний)', price: 900, color: 0x151821, width: 2.35 },
    { id: 'ardor-asian-tiger', name: 'ARDOR GAMING Asian Tiger', price: 1700, color: 0x2c2114, width: 2.55 },
    { id: 'pad-gold', name: 'Чёрно-золотой принт', price: 1500, color: 0x2b2416, width: 2.5 },
    { id: 'pad-white', name: 'Светлый минимализм', price: 1300, color: 0x94a3b8, width: 2.4 },
    { id: 'pad-red', name: 'Агрессивный красный', price: 1200, color: 0x3f151d, width: 2.45 },
    { id: 'pad-cyber-cyan', name: 'Кибер-сетка Циан', price: 1600, color: 0x112530, width: 2.5 }
  ],
  led: [
    { id: 'led-off', name: 'Без подсветки стола', price: 0, color: 0x000000, intensity: 0 },
    { id: 'led-gold', name: 'Тёплое золото', price: 700, color: 0xf5b041, intensity: 1.2 },
    { id: 'led-cyan', name: 'Неоновый голубой', price: 700, color: 0x06b6d4, intensity: 1.2 },
    { id: 'led-purple', name: 'Киберпанк фиолетовый', price: 800, color: 0xa855f7, intensity: 1.2 },
    { id: 'led-red', name: 'Красный', price: 700, color: 0xef4444, intensity: 1.2 }
  ],
  lightbar: [
    { id: 'lb-off', name: 'Light Bar выключен', price: 0, color: 0x000000, intensity: 0 },
    { id: 'lb-warm-gold', name: 'Light Bar Тёплое золото (3000K)', price: 2400, color: 0xfbbf24, intensity: 1.4 },
    { id: 'lb-cool-white', name: 'Light Bar Холодный свет (5500K)', price: 2400, color: 0xe0f2fe, intensity: 1.3 }
  ]
};

const add = (cat, keys, rows) =>
  CATALOG[cat].push(...rows.map((r) => Object.fromEntries(keys.split(' ').map((k, i) => [k, r[i]]))));

add('cpu', 'id name price socket ram tdp tier', [
  ['i7-4790', 'Intel Core i7-4790', 3900, 'LGA1150', 'DDR3', 84, 2],
  ['r5-5600g', 'AMD Ryzen 5 5600G', 10500, 'AM4', 'DDR4', 65, 2],
  ['r7-5800x', 'AMD Ryzen 7 5800X', 17500, 'AM4', 'DDR4', 105, 3],
  ['i3-13100f', 'Intel Core i3-13100F', 9500, 'LGA1700', 'DDR4', 58, 2],
  ['r5-7400f', 'AMD Ryzen 5 7400F', 13500, 'AM5', 'DDR5', 65, 3],
  ['r5-7600x3d', 'AMD Ryzen 5 7600X3D', 27000, 'AM5', 'DDR5', 65, 4]
]);
add('gpu', 'id name price tdp lengthScale color tier', [
  ['gtx-1630', 'GTX 1630 4GB', 8900, 75, 0.7, 0x64748b, 1],
  ['rx-6500xt', 'Radeon RX 6500 XT 4GB', 13500, 107, 0.74, 0xef4444, 2],
  ['arc-b570', 'Intel Arc B570 10GB', 23500, 150, 0.9, 0x38bdf8, 3],
  ['rtx-5050', 'RTX 5050 8GB', 28500, 130, 0.88, 0x22c55e, 3],
  ['rx-9060xt', 'Radeon RX 9060 XT 16GB', 42000, 160, 0.98, 0xef4444, 4]
]);
add('cooler', 'id name price type maxTdp size color', [
  ['id-214', 'ID-Cooling SE-214-XT', 1900, 'air', 180, 0.98, 0x94a3b8],
  ['ak400', 'DeepCool AK400', 2800, 'air', 220, 1.05, 0xe2e8f0],
  ['pa120', 'Thermalright PA120 SE', 3900, 'air', 245, 1.2, 0x94a3b8],
  ['ak620', 'DeepCool AK620', 5900, 'air', 260, 1.3, 0x475569]
]);
add('case', 'id name price supports color accent', [
  ['h5-flow', 'NZXT H5 Flow', 9900, ['mATX', 'ATX'], 0x111318, 0xe2e8f0],
  ['o11-evo', 'Lian Li O11 Dynamic EVO', 16500, ['mATX', 'ATX'], 0x0f1115, 0x94a3b8]
]);
add('storage', 'id name price kind color', [
  ['nv3-1tb', 'Kingston NV3 1 ТБ', 6200, 'nvme', 0x94a3b8],
  ['990pro-2tb', 'Samsung 990 Pro 2 ТБ', 18900, 'nvme', 0xe2e8f0]
]);
add('monitor', 'id name price size glow', [
  ['mon-34-uw', '34" Ultrawide 165Hz', 38000, 1.38, 0x475569],
  ['mon-49-oled', '49" OLED 240Hz', 105000, 1.55, 0x64748b]
]);
add('keyboard', 'id name price width color led', [
  ['apex-pro-tkl', 'SteelSeries Apex Pro TKL', 19500, 1.12, 0x111318, 0xe2e8f0],
  ['huntsman-v3', 'Razer Huntsman V3 Pro', 23500, 1.3, 0x0f1115, 0x22c55e]
]);
add('mouse', 'id name price color led', [
  ['g102', 'Logitech G102', 1800, 0x14171f, 0x38bdf8],
  ['da-v3', 'Razer DeathAdder V3', 6900, 0x111318, 0x22c55e]
]);
add('headset', 'id name price visible color accent', [
  ['cloud-2', 'HyperX Cloud II', 7500, true, 0x14171f, 0xef4444],
  ['gprox-2', 'Logitech G Pro X 2', 19500, true, 0x111318, 0xe2e8f0]
]);
add('mic', 'id name price visible color led', [
  ['am8', 'Fifine AM8', 4500, true, 0x14171f, 0xe2e8f0],
  ['quadcast-2', 'HyperX QuadCast 2', 12500, true, 0x111318, 0xef4444]
]);

CATALOG.webcam = [
  { id: 'cam-none', name: 'Без веб-камеры', price: 0, visible: false },
  { id: 'c920', name: 'Logitech C920 1080p', price: 6500, visible: true },
  { id: 'kiyo-pro', name: 'Razer Kiyo Pro', price: 13500, visible: true },
  { id: 'facecam-mk2', name: 'Elgato Facecam MK.2', price: 16500, visible: true }
];

// --- ДОП. КОМПЛЕКТУЮЩИЕ И ПЕРИФЕРИЯ ---
add('cpu', 'id name price socket ram tdp tier', [
  ['i5-13500', 'Intel Core i5-13500', 21500, 'LGA1700', 'DDR4', 65, 4],
  ['i5-14500', 'Intel Core i5-14500', 22900, 'LGA1700', 'DDR4', 65, 4],
  ['r7-7600x-eco', 'AMD Ryzen 5 7600 (Box)', 18900, 'AM5', 'DDR5', 65, 4],
  ['r7-7900', 'AMD Ryzen 9 7900', 34500, 'AM5', 'DDR5', 65, 5],
  ['r7-8700f', 'AMD Ryzen 7 8700F', 23900, 'AM5', 'DDR5', 65, 4],
  ['i7-14700f', 'Intel Core i7-14700F', 36900, 'LGA1700', 'DDR4', 65, 5]
]);

add('gpu', 'id name price tdp lengthScale color tier', [
  ['rtx-4070s-white', 'RTX 4070 Super White 12GB', 61000, 220, 1.03, 0xe2e8f0, 5],
  ['rtx-4080', 'RTX 4080 16GB', 104000, 320, 1.18, 0x94a3b8, 5],
  ['rx-7900xt', 'Radeon RX 7900 XT 20GB', 74500, 315, 1.14, 0xdc2626, 5],
  ['rx-7800xt-white', 'Radeon RX 7800 XT White 16GB', 52500, 263, 1.06, 0xf1f5f9, 4],
  ['rtx-5070-fe', 'RTX 5070 Founders Edition', 72000, 250, 1.06, 0xf5b041, 5],
  ['rtx-5080-gold', 'RTX 5080 ROG Astral Gold', 148000, 360, 1.24, 0xfbbf24, 5]
]);

add('cooler', 'id name price type maxTdp size color', [
  ['lt720', 'DeepCool LT720 360mm', 12900, 'aio', 300, 1.25, 0x38bdf8],
  ['arctic-lf3-360', 'ARCTIC Liquid Freezer III 360', 11800, 'aio', 320, 1.28, 0x475569],
  ['nh-d15', 'Noctua NH-D15 Chromax.Black', 10900, 'air', 250, 1.32, 0x1e2430],
  ['ak500-digital', 'DeepCool AK500 Digital', 4900, 'air', 240, 1.12, 0x64748b]
]);

add('mobo', 'id name price socket ram form', [
  ['b650-tomahawk', 'MSI MAG B650 Tomahawk WiFi', 21900, 'AM5', 'DDR5', 'ATX'],
  ['b650m-aorus', 'Gigabyte B650M AORUS Elite', 17900, 'AM5', 'DDR5', 'mATX'],
  ['b760-strix', 'ASUS ROG Strix B760-F DDR4', 19500, 'LGA1700', 'DDR4', 'ATX'],
  ['z790-edge', 'MSI MPG Z790 Edge WiFi DDR4', 26500, 'LGA1700', 'DDR4', 'ATX'],
  ['b550-aorus-elite', 'Gigabyte B550 AORUS Elite V2', 13400, 'AM4', 'DDR4', 'ATX']
]);

add('ram', 'id name price ram gb sticks', [
  ['ddr4-32-corsair', '32 ГБ DDR4 3600 Corsair Vengeance', 8200, 'DDR4', 32, 2],
  ['ddr5-32-trident', '32 ГБ DDR5 6000 G.Skill Trident Z5', 13500, 'DDR5', 32, 2],
  ['ddr5-32-fury', '32 ГБ DDR5 6000 Kingston Fury Beast', 11900, 'DDR5', 32, 2],
  ['ddr5-64-dominator', '64 ГБ DDR5 6400 Corsair Dominator', 26900, 'DDR5', 64, 2]
]);

add('storage', 'id name price kind color', [
  ['kc3000-1tb', 'Kingston KC3000 1 ТБ PCIe 4.0', 8900, 'nvme', 0x38bdf8],
  ['kc3000-2tb', 'Kingston KC3000 2 ТБ PCIe 4.0', 15500, 'nvme', 0x0ea5e9],
  ['wd-sn850x-2tb', 'WD Black SN850X 2 ТБ', 17200, 'nvme', 0xf5b041],
  ['980pro-1tb', 'Samsung 980 Pro 1 ТБ', 9800, 'nvme', 0xe2e8f0]
]);

add('psu', 'id name price watts', [
  ['rm750e', 'Corsair RM750e 750W ATX 3.0', 10500, 750],
  ['rm850x', 'Corsair RM850x 850W 80+ Gold', 13200, 850],
  ['px850g', 'DeepCool PX850G 850W Gold', 11900, 850],
  ['hx1000i', 'Corsair HX1000i 1000W Platinum', 22500, 1000]
]);

add('case', 'id name price supports color accent', [
  ['lancool-216', 'Lian Li Lancool 216 Black', 11200, ['mATX', 'ATX'], 0x161922, 0xf5b041],
  ['north-black', 'Fractal Design North Charcoal', 15900, ['mATX', 'ATX'], 0x1d1a16, 0xd4a373],
  ['h9-flow', 'NZXT H9 Flow White', 17500, ['mATX', 'ATX'], 0xe2e8f0, 0x38bdf8],
  ['4000d-airflow', 'Corsair 4000D Airflow Black', 9400, ['mATX', 'ATX'], 0x181b22, 0x94a3b8]
]);

add('monitor', 'id name price size glow', [
  ['benq-xl2546x', 'ZOWIE XL2546X 24.5" 240Hz DyAc2', 42000, 1.04, 0x22c55e],
  ['benq-xl2566k', 'ZOWIE XL2566K 24.5" 360Hz Esports', 54000, 1.04, 0xef4444],
  ['lg-27gp850', 'LG UltraGear 27GP850 2K 180Hz', 28900, 1.16, 0x38bdf8],
  ['odyssey-g8-oled', 'Samsung Odyssey OLED G8 34" 175Hz', 89000, 1.38, 0xa855f7]
]);

add('keyboard', 'id name price width color led', [
  ['drunkdeer-a75', 'DrunkDeer A75 Rapid Trigger (HE)', 9800, 1.04, 0x161922, 0x06b6d4],
  ['aula-f75', 'AULA F75 Gasket Mount', 5600, 1.04, 0xe2e8f0, 0x38bdf8],
  ['logi-g915-tkl', 'Logitech G915 TKL Wireless', 18900, 1.14, 0x181b22, 0xf5b041],
  ['ducky-one-3', 'Ducky One 3 Mini 60%', 10500, 0.9, 0x1e2430, 0xfbbf24]
]);

add('mouse', 'id name price color led', [
  ['lamzu-atlantis', 'Lamzu Atlantis Mini Pro 4K', 8900, 0x181b22, 0x06b6d4],
  ['pulsar-x2h', 'Pulsar X2H Wireless', 9200, 0xf1f5f9, 0x38bdf8],
  ['zowie-ec2-cw', 'ZOWIE EC2-CW Wireless', 13500, 0x14171f, 0xef4444],
  ['finalmouse-ulx', 'Finalmouse UltralightX', 21900, 0x1a1712, 0xf5b041]
]);

add('headset', 'id name price visible color accent', [
  ['cloud-3-wireless', 'HyperX Cloud III Wireless', 14900, true, 0x14171f, 0xef4444],
  ['arctis-nova-pro', 'SteelSeries Arctis Nova Pro Wireless', 29500, true, 0x161922, 0x38bdf8],
  ['dt-990-pro', 'Beyerdynamic DT 990 Pro (250 Ohm)', 16500, true, 0x1f2430, 0x94a3b8],
  ['razer-blackshark-v2', 'Razer BlackShark V2 Pro', 16900, true, 0x11151d, 0x22c55e]
]);

add('mic', 'id name price visible color led', [
  ['shure-sm7b', 'Shure SM7B (Studio XLR)', 39500, true, 0x14171f, 0xf5b041],
  ['elgato-wave-3', 'Elgato Wave:3 USB', 14500, true, 0x181b22, 0x38bdf8],
  ['rode-podmic', 'Rode PodMic USB', 19500, true, 0x11151d, 0xef4444],
  ['dexp-specter', 'DEXP Specter (USB)', 3200, true, 0x14171f, 0xfbbf24]
]);

add('speaker', 'id name price visible color led', [
  ['edifier-r1280db', 'Edifier R1280DB (Дерево)', 12500, true, 0x3b281c, 0xf5b041],
  ['creative-pebble-v3', 'Creative Pebble V3 Black', 4200, true, 0x14171f, 0x38bdf8],
  ['audioengine-a2', 'Audioengine A2+ Wireless', 24900, true, 0xe2e8f0, 0x06b6d4]
]);

add('controller', 'id name price visible color accent', [
  ['dualsense-black', 'PS5 DualSense Midnight Black', 6900, true, 0x14171f, 0x38bdf8],
  ['dualsense-edge', 'PS5 DualSense Edge Pro', 19900, true, 0xf1f5f9, 0x06b6d4],
  ['xbox-elite-2', 'Xbox Elite Wireless Series 2', 16500, true, 0x181b22, 0xf5b041]
]);

add('pad', 'id name price color width', [
  ['artisan-zero', 'Artisan Ninja FX Zero (Soft)', 6500, 0x1a1715, 2.0],
  ['steelseries-qck', 'SteelSeries QcK Heavy', 2400, 0x14171f, 1.9],
  ['zowie-g-sr-se', 'ZOWIE G-SR-SE Rouge', 3900, 0x3b1820, 1.95],
  ['lgg-saturn-pro', 'Lethal Gaming Gear Saturn Pro', 5800, 0x1b1e26, 2.0]
]);

add('webcam', 'id name price visible', [
  ['brio-4k', 'Logitech Brio 4K Ultra HD', 18500, true],
  ['obsbot-tiny-2', 'OBSBOT Tiny 2 (4K AI)', 28900, true]
]);

const CATEGORIES = [
  { key: 'cpu', label: 'CPU' },
  { key: 'gpu', label: 'GPU' },
  { key: 'cooler', label: 'Охлад' },
  { key: 'mobo', label: 'Плата' },
  { key: 'ram', label: 'ОЗУ' },
  { key: 'storage', label: 'Диски' },
  { key: 'psu', label: 'БП' },
  { key: 'case', label: 'Корпус' },
  { key: 'desk', label: 'Стол' },
  { key: 'chair', label: 'Кресло' },
  { key: 'decor', label: 'Декор' },
  { key: 'monitor', label: 'Монитор' },
  { key: 'keyboard', label: 'Клава' },
  { key: 'mouse', label: 'Мышь' },
  { key: 'headset', label: 'Уши' },
  { key: 'mic', label: 'Микро' },
  { key: 'webcam', label: 'Камера' },
  { key: 'speaker', label: 'Колонки' },
  { key: 'controller', label: 'Контроллер' },
  { key: 'pad', label: 'Коврик' },
  { key: 'led', label: 'LED стола' },
  { key: 'lightbar', label: 'Light Bar' }
];

const byId = (cat, id) => (CATALOG[cat] && CATALOG[cat].find((x) => x.id === id)) || CATALOG[cat][0];

const PRESETS = {
  qwaza: {
    cpu: byId('cpu', 'r7-7800x3d'),
    gpu: byId('gpu', 'rtx-5070'),
    cooler: byId('cooler', 'aio-240'),
    mobo: byId('mobo', 'b650-atx'),
    ram: byId('ram', 'ddr5-32'),
    storage: byId('storage', 'nvme-2tb'),
    psu: byId('psu', 'psu-850w'),
    case: byId('case', 'case-atx-gold'),
    desk: byId('desk', 'desk-walnut'),
    chair: byId('chair', 'chair-qwaza-gold'),
    decor: byId('decor', 'decor-gold-totem'),
    monitor: byId('monitor', 'mon-27-165'),
    keyboard: byId('keyboard', 'ajazz-ak820-max-he'),
    mouse: byId('mouse', 'vgn-dragonfly-3-pro-max'),
    headset: byId('headset', 'hs-black-gold'),
    mic: byId('mic', 'dexp-specter'),
    webcam: byId('webcam', 'c920'),
    speaker: byId('speaker', 'spk-gold-ring'),
    controller: byId('controller', 'pad-ctrl-gold'),
    pad: byId('pad', 'ardor-asian-tiger'),
    led: byId('led', 'led-gold'),
    lightbar: byId('lightbar', 'lb-warm-gold')
  },
  budget: {
    cpu: byId('cpu', 'xeon-2680v4'),
    gpu: byId('gpu', 'rx-580'),
    cooler: byId('cooler', 'air-basic'),
    mobo: byId('mobo', 'x99-huanan'),
    ram: byId('ram', 'ddr4-16'),
    storage: byId('storage', 'ssd-sata-512'),
    psu: byId('psu', 'psu-550w'),
    case: byId('case', 'case-atx-black'),
    desk: byId('desk', 'desk-graphite'),
    chair: byId('chair', 'chair-none'),
    decor: byId('decor', 'decor-none'),
    monitor: byId('monitor', 'mon-22-75'),
    keyboard: byId('keyboard', 'kb-office'),
    mouse: byId('mouse', 'mouse-wired'),
    headset: byId('headset', 'hs-none'),
    mic: byId('mic', 'mic-none'),
    webcam: byId('webcam', 'cam-none'),
    speaker: byId('speaker', 'spk-none'),
    controller: byId('controller', 'pad-ctrl-none'),
    pad: byId('pad', 'pad-black'),
    led: byId('led', 'led-off'),
    lightbar: byId('lightbar', 'lb-off')
  },
  mid: {
    cpu: byId('cpu', 'r5-5600'),
    gpu: byId('gpu', 'rtx-4060'),
    cooler: byId('cooler', 'air-tower'),
    mobo: byId('mobo', 'b550-matx'),
    ram: byId('ram', 'ddr4-32'),
    storage: byId('storage', 'nvme-1tb'),
    psu: byId('psu', 'psu-650w'),
    case: byId('case', 'case-matx'),
    desk: byId('desk', 'desk-graphite'),
    chair: byId('chair', 'chair-pro-black'),
    decor: byId('decor', 'decor-neon-cube'),
    monitor: byId('monitor', 'mon-24-144'),
    keyboard: byId('keyboard', 'kb-tkl-red'),
    mouse: byId('mouse', 'mouse-budget-rgb'),
    headset: byId('headset', 'hs-red'),
    mic: byId('mic', 'mic-none'),
    webcam: byId('webcam', 'cam-none'),
    speaker: byId('speaker', 'spk-compact-black'),
    controller: byId('controller', 'pad-ctrl-black'),
    pad: byId('pad', 'pad-black'),
    led: byId('led', 'led-cyan'),
    lightbar: byId('lightbar', 'lb-off')
  },
  top: {
    cpu: byId('cpu', 'r9-9950x3d'),
    gpu: byId('gpu', 'rtx-5090'),
    cooler: byId('cooler', 'aio-420-pro'),
    mobo: byId('mobo', 'x870e-ddr5'),
    ram: byId('ram', 'ddr5-64'),
    storage: byId('storage', 'nvme-2tb-hdd-2tb'),
    psu: byId('psu', 'psu-1200w'),
    case: byId('case', 'case-fish-tank-gold'),
    desk: byId('desk', 'desk-obsidian'),
    chair: byId('chair', 'chair-qwaza-gold'),
    decor: byId('decor', 'decor-gold-totem'),
    monitor: byId('monitor', 'mon-27-360'),
    keyboard: byId('keyboard', 'kb-pro-gold'),
    mouse: byId('mouse', 'mouse-ultra-gold'),
    headset: byId('headset', 'hs-studio-gold'),
    mic: byId('mic', 'shure-sm7b'),
    webcam: byId('webcam', 'obsbot-tiny-2'),
    speaker: byId('speaker', 'audioengine-a2'),
    controller: byId('controller', 'dualsense-edge'),
    pad: byId('pad', 'artisan-zero'),
    led: byId('led', 'led-purple'),
    lightbar: byId('lightbar', 'lb-warm-gold')
  }
};

function cloneParts(src) {
  const out = {};
  Object.keys(CATALOG).forEach((k) => {
    out[k] = src[k] || CATALOG[k][0];
  });
  return out;
}

function parseHashParts() {
  try {
    const hash = window.location.hash || '';
    const match = hash.match(/build=([^&]+)/);
    if (!match) return null;
    const raw = JSON.parse(decodeURIComponent(match[1]));
    if (!raw || typeof raw !== 'object') return null;
    const parts = {};
    Object.keys(CATALOG).forEach((k) => {
      parts[k] = byId(k, raw[k]);
    });
    return parts;
  } catch {
    return null;
  }
}

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;

    const parts = {};
    Object.keys(CATALOG).forEach((k) => {
      parts[k] = byId(k, parsed.selected?.[k]);
    });

    return {
      parts,
      slotA: parsed.slotA
        ? Object.fromEntries(Object.keys(CATALOG).map((k) => [k, byId(k, parsed.slotA[k])]))
        : null,
      slotB: parsed.slotB
        ? Object.fromEntries(Object.keys(CATALOG).map((k) => [k, byId(k, parsed.slotB[k])]))
        : null,
      nightMode: Boolean(parsed.nightMode),
      glassSide: parsed.glassSide !== undefined ? Boolean(parsed.glassSide) : true,
      autoRotate: Boolean(parsed.autoRotate),
      currency: CURRENCIES[parsed.currency] ? parsed.currency : 'RUB',
      preferredShop: SHOPS[parsed.preferredShop] ? parsed.preferredShop : 'kaspi',
      budgetRub: typeof parsed.budgetRub === 'number' && parsed.budgetRub > 0 ? parsed.budgetRub : 0,
      caseLightIndex: Number.isInteger(parsed.caseLightIndex) ? parsed.caseLightIndex : 0,
      wallpaperId: parsed.wallpaperId || 'wp-qwaza'
    };
  } catch {
    return null;
  }
}

const hashParts = parseHashParts();
const saved = loadSavedState();

let activeCategory = 'gpu';
let onlyCompatible = false;
let searchQuery = '';
let budgetRub = saved ? saved.budgetRub : 0;
let nightMode = saved ? saved.nightMode : false;
let glassSide = saved ? saved.glassSide : true;
let autoRotate = saved ? saved.autoRotate : false;
let filmingMode = false;
let currency = saved ? saved.currency : 'RUB';
let preferredShop = saved ? saved.preferredShop : 'kaspi';
let caseLightIndex = saved ? saved.caseLightIndex % CASE_LIGHTS.length : 0;
let wallpaperId = saved ? saved.wallpaperId : 'wp-qwaza';
let hasCustomImage = false;
let rainbow = false;
let hue = 0;

const selected = hashParts || (saved ? saved.parts : cloneParts(PRESETS.qwaza));
let slotA = saved?.slotA || cloneParts(PRESETS.mid);
let slotB = saved?.slotB || cloneParts(PRESETS.qwaza);

function formatPrice(rubValue) {
  const cfg = CURRENCIES[currency] || CURRENCIES.RUB;
  const converted = Math.round(rubValue * cfg.rate);
  return `${converted.toLocaleString(cfg.locale)} ${cfg.symbol}`;
}

function saveState() {
  try {
    const compact = (obj) => Object.fromEntries(Object.keys(CATALOG).map((k) => [k, obj[k].id]));
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        selected: compact(selected),
        slotA: compact(slotA),
        slotB: compact(slotB),
        nightMode,
        glassSide,
        autoRotate,
        currency,
        preferredShop,
        budgetRub,
        caseLightIndex,
        wallpaperId
      })
    );
    const encoded = encodeURIComponent(JSON.stringify(compact(selected)));
    window.history.replaceState(null, '', `#build=${encoded}`);
  } catch {}
}

function addButton(parent, text, onClick) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'tab-btn';
  b.textContent = text;
  b.addEventListener('click', onClick);
  parent.appendChild(b);
  return b;
}

// Индикатор нагрузки БП
const compatBox = document.getElementById('compat-status');
const psuMeterWrap = document.createElement('div');
psuMeterWrap.style.margin = '6px 0';
psuMeterWrap.innerHTML = `
  <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:3px;">
    <span id="psu-load-label">Нагрузка БП</span>
    <span id="psu-load-pct">0%</span>
  </div>
  <div style="height:8px;border-radius:999px;background:rgba(255,255,255,0.08);overflow:hidden;">
    <div id="psu-load-bar" style="height:100%;width:40%;background:#22c55e;transition:width 0.2s,background 0.2s;"></div>
  </div>
`;
compatBox?.insertAdjacentElement('afterend', psuMeterWrap);

// Панель пресетов, слотов A/B, рандома, фильтра, автоподбора, валюты, магазина и экспорта
const toolbarEl = document.createElement('div');
toolbarEl.style.display = 'flex';
toolbarEl.style.flexWrap = 'wrap';
toolbarEl.style.gap = '6px';
toolbarEl.style.alignItems = 'center';
toolbarEl.innerHTML = `
  <button id="preset-qwaza" type="button" class="tab-btn active">Сброс: Qwaza Setup</button>
  <button id="preset-budget" type="button" class="tab-btn">Бюджет</button>
  <button id="preset-mid" type="button" class="tab-btn">Средний</button>
  <button id="preset-top" type="button" class="tab-btn">Топ</button>
  <button id="random-build" type="button" class="tab-btn">Случайная сборка</button>
  <button id="save-a" type="button" class="tab-btn">В слот A</button>
  <button id="load-a" type="button" class="tab-btn">Открыть A</button>
  <button id="save-b" type="button" class="tab-btn">В слот B</button>
  <button id="load-b" type="button" class="tab-btn">Открыть B</button>
  <button id="toggle-compat-filter" type="button" class="tab-btn">Только совместимые: ВЫКЛ</button>
  <button id="autofix-build" type="button" class="tab-btn">Подобрать совместимое</button>
  <button id="cycle-currency" type="button" class="tab-btn">Валюта: ${currency}</button>
  <button id="copy-build" type="button" class="tab-btn">Скопировать конфиг</button>
  <button id="download-txt" type="button" class="tab-btn">Скачать TXT</button>
`;
psuMeterWrap.insertAdjacentElement('afterend', toolbarEl);

// Выбор одного магазина по умолчанию
const shopSelect = document.createElement('select');
shopSelect.className = 'tab-btn';
shopSelect.style.background = '#1b202c';
shopSelect.style.color = '#f3f5f8';
shopSelect.innerHTML = Object.entries(SHOPS)
  .map(([k, v]) => `<option value="${k}">Магазин: ${v.label}</option>`)
  .join('');
shopSelect.value = preferredShop;
shopSelect.addEventListener('change', (e) => {
  preferredShop = e.target.value;
  saveState();
  renderPartList();
});
toolbarEl.appendChild(shopSelect);

// Панель поиска внутри категории и лимита бюджета
const filterControlsEl = document.createElement('div');
filterControlsEl.style.display = 'flex';
filterControlsEl.style.flexWrap = 'wrap';
filterControlsEl.style.gap = '8px';
filterControlsEl.style.alignItems = 'center';

const searchInput = document.createElement('input');
searchInput.type = 'search';
searchInput.placeholder = 'Поиск модели в категории...';
searchInput.style.flex = '1 1 180px';
searchInput.style.padding = '7px 10px';
searchInput.style.borderRadius = '8px';
searchInput.style.border = '1px solid #394157';
searchInput.style.background = '#1b202c';
searchInput.style.color = '#f3f5f8';
searchInput.style.fontSize = '0.85rem';

const budgetWrap = document.createElement('div');
budgetWrap.style.display = 'flex';
budgetWrap.style.alignItems = 'center';
budgetWrap.style.gap = '6px';
budgetWrap.style.fontSize = '0.82rem';
budgetWrap.style.color = '#cbd5e1';

const budgetInput = document.createElement('input');
budgetInput.type = 'number';
budgetInput.min = '0';
budgetInput.step = '500';
budgetInput.placeholder = 'Лимит бюджета';
budgetInput.style.width = '120px';
budgetInput.style.padding = '7px 9px';
budgetInput.style.borderRadius = '8px';
budgetInput.style.border = '1px solid #394157';
budgetInput.style.background = '#1b202c';
budgetInput.style.color = '#f3f5f8';
budgetInput.style.fontSize = '0.85rem';

const budgetStatusEl = document.createElement('span');
budgetStatusEl.style.color = '#9aa3b2';

budgetWrap.append('Бюджет:', budgetInput, budgetStatusEl);
filterControlsEl.append(searchInput, budgetWrap);

const partListEl = document.getElementById('part-list');
partListEl?.parentElement?.insertBefore(filterControlsEl, partListEl);

function syncBudgetInputDisplay() {
  const cfg = CURRENCIES[currency] || CURRENCIES.RUB;
  budgetInput.value = budgetRub > 0 ? String(Math.round(budgetRub * cfg.rate)) : '';
}

function updateBudgetStatus(totalRub) {
  if (!budgetRub || budgetRub <= 0) {
    budgetStatusEl.textContent = 'без лимита';
    budgetStatusEl.style.color = '#9aa3b2';
    return;
  }
  const diff = budgetRub - totalRub;
  if (diff >= 0) {
    budgetStatusEl.textContent = `запас ${formatPrice(diff)}`;
    budgetStatusEl.style.color = '#86efac';
  } else {
    budgetStatusEl.textContent = `превышение на ${formatPrice(Math.abs(diff))}`;
    budgetStatusEl.style.color = '#fcd34d';
  }
}

searchInput.addEventListener('input', (e) => {
  searchQuery = (e.target.value || '').trim().toLowerCase();
  renderPartList();
});

budgetInput.addEventListener('input', (e) => {
  const cfg = CURRENCIES[currency] || CURRENCIES.RUB;
  const val = parseFloat(e.target.value);
  budgetRub = Number.isFinite(val) && val > 0 ? val / cfg.rate : 0;
  const totalRub = Object.values(selected).reduce((sum, part) => sum + (part?.price || 0), 0);
  updateBudgetStatus(totalRub);
  saveState();
});

// Панель кнопок управления сценой — сверху над 3D-холстом (#scene-3d)
const scenePanel = document.querySelector('.scene-panel');
const sceneContainer = document.getElementById('scene-3d');
const sceneControls = document.querySelector('.scene-controls');

window.addEventListener('error', (event) => {
  if (sceneContainer) {
    sceneContainer.innerHTML = `<div style="padding:16px;color:#fca5a5;font-family:monospace;font-size:13px;white-space:pre-wrap;">Ошибка скрипта: ${event.message}\n${event.filename || ''}:${event.lineno || ''}</div>`;
  }
});

const camPresetsBar = document.createElement('div');
camPresetsBar.style.display = 'flex';
camPresetsBar.style.flexWrap = 'wrap';
camPresetsBar.style.gap = '6px';
camPresetsBar.style.alignItems = 'center';
camPresetsBar.innerHTML = `
  <button id="cam-inside" type="button">Внутрь ПК</button>
  <button id="cam-desk" type="button">Стол</button>
  <button id="cam-top" type="button">Сверху</button>
  <button id="toggle-rotate" type="button">Автоповорот: ${autoRotate ? 'ВКЛ' : 'ВЫКЛ'}</button>
  <button id="toggle-glass" type="button">Стекло: ${glassSide ? 'ВКЛ' : 'ВЫКЛ'}</button>
  <button id="cycle-case-light" type="button">${CASE_LIGHTS[caseLightIndex].name}</button>
  <button id="toggle-night" type="button">Ночь: ${nightMode ? 'ВКЛ' : 'ВЫКЛ'}</button>
  <button id="cycle-wallpaper" type="button">Сменить обои</button>
  <button id="upload-screen" type="button">Картинка на экран</button>
  <button id="clear-screen" type="button">Сброс экрана</button>
  <button id="take-shot" type="button">Скрин PNG</button>
  <button id="toggle-filming" type="button">Съёмка: ВЫКЛ</button>
  <button id="toggle-clean-ui" type="button">Скрыть UI</button>
`;

if (scenePanel && sceneContainer) {
  scenePanel.insertBefore(camPresetsBar, sceneContainer);
  if (sceneControls) {
    camPresetsBar.appendChild(sceneControls);
  }
}

const restoreUiBtn = document.createElement('button');
restoreUiBtn.type = 'button';
restoreUiBtn.textContent = 'Показать UI';
restoreUiBtn.style.position = 'fixed';
restoreUiBtn.style.top = '12px';
restoreUiBtn.style.right = '12px';
restoreUiBtn.style.zIndex = '9999';
restoreUiBtn.style.display = 'none';
document.body.appendChild(restoreUiBtn);

const screenFileInput = document.createElement('input');
screenFileInput.type = 'file';
screenFileInput.accept = 'image/*';
screenFileInput.style.display = 'none';
document.body.appendChild(screenFileInput);

// --- 3D СЦЕНА ---
const container = sceneContainer;
const scene = new THREE.Scene();
const DAY_BG = 0x11151d;
const NIGHT_BG = 0x06080d;
scene.background = new THREE.Color(nightMode ? NIGHT_BG : DAY_BG);

const width = (container && container.clientWidth) || 600;
const height = (container && container.clientHeight) || 360;

const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
const DEFAULT_CAM_POS = new THREE.Vector3(3.6, 2.7, 4.9);
const DEFAULT_TARGET = new THREE.Vector3(0.3, 0.9, 0);
camera.position.copy(DEFAULT_CAM_POS);

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(width, height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
renderer.outputColorSpace = THREE.SRGBColorSpace;
container?.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.autoRotate = autoRotate;
controls.autoRotateSpeed = 1.4;
controls.target.copy(DEFAULT_TARGET);

let desiredCamPos = null;
let desiredTarget = null;

function glideCameraTo(pos, target) {
  desiredCamPos = pos.clone();
  desiredTarget = target.clone();
}

controls.addEventListener('start', () => {
  desiredCamPos = null;
  desiredTarget = null;
});

const pmremGenerator = new THREE.PMREMGenerator(renderer);
const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environment = envTexture;
scene.environmentIntensity = nightMode ? 0.35 : 0.78;
scene.fog = new THREE.FogExp2(nightMode ? NIGHT_BG : DAY_BG, nightMode ? 0.038 : 0.024);

const ambientLight = new THREE.AmbientLight(0xffffff, nightMode ? 0.22 : 0.75);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, nightMode ? 0.35 : 1.25);
dirLight.position.set(4, 7, 5);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(2048, 2048);
dirLight.shadow.camera.near = 0.5;
dirLight.shadow.camera.far = 22;
const shadowBound = 5.5;
dirLight.shadow.camera.left = -shadowBound;
dirLight.shadow.camera.right = shadowBound;
dirLight.shadow.camera.top = shadowBound;
dirLight.shadow.camera.bottom = -shadowBound;
dirLight.shadow.bias = -0.0005;
scene.add(dirLight);

const rimLight = new THREE.DirectionalLight(0x93c5fd, nightMode ? 0.65 : 0.45);
rimLight.position.set(-4, 4.5, -5);
scene.add(rimLight);

function createProceduralTexture(mode = 'wood') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  if (mode === 'wood') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 2) {
      const wave = Math.sin(y * 0.045) * 18 + Math.cos(y * 0.13) * 8;
      const shade = Math.max(175, Math.min(245, Math.round(215 + wave)));
      ctx.fillStyle = `rgb(${shade},${Math.round(shade * 0.94)},${Math.round(shade * 0.86)})`;
      ctx.fillRect(0, y, 512, 2);
    }
    ctx.strokeStyle = 'rgba(0,0,0,0.08)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 60; i++) {
      ctx.beginPath();
      const sy = (i * 19) % 512;
      ctx.moveTo(0, sy);
      ctx.bezierCurveTo(170, sy - 10, 340, sy + 10, 512, sy);
      ctx.stroke();
    }
  } else if (mode === 'fabric') {
    ctx.fillStyle = '#e5e7eb';
    ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    for (let x = 0; x < 512; x += 4) {
      for (let y = 0; y < 512; y += 4) {
        if (((x + y) / 4) % 2 === 0) ctx.fillRect(x, y, 2, 2);
      }
    }
  } else {
    ctx.fillStyle = '#d1d5db';
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    for (let y = 0; y < 512; y += 4) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

const woodTex = createProceduralTexture('wood');
woodTex.repeat.set(2, 1);
const fabricTex = createProceduralTexture('fabric');
fabricTex.repeat.set(6, 3);
const metalTex = createProceduralTexture('metal');
metalTex.repeat.set(2, 2);

const armMat = new THREE.MeshStandardMaterial({
  color: 0x1e2430,
  metalness: 0.6,
  roughness: 0.35,
  map: metalTex,
  bumpMap: metalTex,
  bumpScale: 0.004
});

// Комната и ножки стола
const roomMat = new THREE.MeshStandardMaterial({ color: 0x15171c, roughness: 0.82, metalness: 0.08 });
const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), roomMat);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -1.6;
const wall = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), roomMat);
wall.position.set(0, 3, -2.4);
floor.receiveShadow = wall.receiveShadow = true;
scene.add(floor, wall);
[
  [-2.9, -1.4],
  [3.3, -1.4],
  [-2.9, 1.4],
  [3.3, 1.4]
].forEach(([x, z]) => {
  const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.45, 0.14), armMat);
  leg.position.set(x, -0.88, z);
  scene.add(leg);
});

// Стол
const deskMat = new THREE.MeshStandardMaterial({
  color: selected.desk.color,
  map: woodTex,
  bumpMap: woodTex,
  bumpScale: 0.015,
  roughness: 0.58,
  metalness: 0.08
});
const desk = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.16, 3.4), deskMat);
desk.position.set(0.2, -0.08, 0);
scene.add(desk);

// LED-лента подсветки стола
const deskLedMat = new THREE.MeshStandardMaterial({
  color: selected.led.color,
  emissive: selected.led.color,
  emissiveIntensity: selected.led.intensity
});
const deskLedStrip = new THREE.Mesh(new THREE.BoxGeometry(6.75, 0.05, 0.06), deskLedMat);
deskLedStrip.position.set(0.2, -0.02, -1.72);
scene.add(deskLedStrip);

const deskGlowLight = new THREE.PointLight(selected.led.color, selected.led.intensity, 6.5);
deskGlowLight.position.set(1.0, 0.5, -1.4);
scene.add(deskGlowLight);

// Коврик
const padMat = new THREE.MeshStandardMaterial({
  color: selected.pad.color,
  map: fabricTex,
  bumpMap: fabricTex,
  bumpScale: 0.008,
  roughness: 0.88
});
const pad = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.02, 1.1), padMat);
pad.position.set(1.2, 0.01, 0.55);
scene.add(pad);

// Кресло
const chairGroup = new THREE.Group();
chairGroup.position.set(1.2, 0, 1.65);
scene.add(chairGroup);

const chairMat = new THREE.MeshStandardMaterial({ color: selected.chair.color, roughness: 0.52, metalness: 0.1 });
const chairAccentMat = new THREE.MeshStandardMaterial({
  color: selected.chair.accent,
  emissive: selected.chair.accent,
  emissiveIntensity: 0.35,
  roughness: 0.35,
  metalness: 0.3
});

const chairBase = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.45, 16), chairAccentMat);
chairBase.position.set(0, 0.22, 0);
chairGroup.add(chairBase);

const chairSeat = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.12, 0.82), chairMat);
chairSeat.position.set(0, 0.5, 0);
chairGroup.add(chairSeat);

const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.78, 1.05, 0.12), chairMat);
chairBack.position.set(0, 1.08, 0.36);
chairBack.rotation.x = -0.1;
chairGroup.add(chairBack);

const chairPillow = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.2, 0.08), chairAccentMat);
chairPillow.position.set(0, 1.48, 0.32);
chairGroup.add(chairPillow);

// Декор на столе
const decorGroup = new THREE.Group();
decorGroup.position.set(2.55, 0.01, -0.55);
scene.add(decorGroup);

const decorMat = new THREE.MeshStandardMaterial({
  color: selected.decor.color,
  emissive: selected.decor.color,
  emissiveIntensity: 0.55,
  metalness: 0.65,
  roughness: 0.22
});
const decorBase = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.05, 20), chairMat);
decorBase.position.set(0, 0.025, 0);
decorGroup.add(decorBase);

const decorMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), decorMat);
decorMesh.position.set(0, 0.2, 0);
decorGroup.add(decorMesh);

// Группа ПК + расширенные детали корпуса
const pcGroup = new THREE.Group();
pcGroup.position.set(-1.35, 0, 0.1);
scene.add(pcGroup);

const activeCaseLight = CASE_LIGHTS[caseLightIndex] || CASE_LIGHTS[0];
const caseInternalLight = new THREE.PointLight(activeCaseLight.color, activeCaseLight.intensity, 3.6);
caseInternalLight.position.set(0.05, 1.25, 0.05);
pcGroup.add(caseInternalLight);

const caseStripMat = new THREE.MeshStandardMaterial({
  color: activeCaseLight.color,
  emissive: activeCaseLight.color,
  emissiveIntensity: activeCaseLight.intensity > 0 ? 0.95 : 0
});
const caseStrip = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.75, 0.04), caseStripMat);
caseStrip.position.set(0.48, 1.1, -0.58);
pcGroup.add(caseStrip);

const caseMat = new THREE.MeshStandardMaterial({
  color: selected.case.color,
  map: metalTex,
  bumpMap: metalTex,
  bumpScale: 0.006,
  metalness: 0.64,
  roughness: 0.34
});

const caseAccentMat = new THREE.MeshStandardMaterial({
  color: selected.case.accent || 0xf5b041,
  emissive: selected.case.accent || 0xf5b041,
  emissiveIntensity: 0.5,
  metalness: 0.55,
  roughness: 0.32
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

const topMeshInsert = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.02, 1.04), caseAccentMat);
topMeshInsert.position.set(0, 2.1, 0);
pcGroup.add(topMeshInsert);

const frontPanel = new THREE.Mesh(new THREE.BoxGeometry(1.18, 2.0, 0.08), caseMat);
frontPanel.position.set(0, 1.05, 0.66);
pcGroup.add(frontPanel);

[
  [-0.45, -0.04, -0.55],
  [0.45, -0.04, -0.55],
  [-0.45, -0.04, 0.55],
  [0.45, -0.04, 0.55]
].forEach(([fx, fy, fz]) => {
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.08, 16), caseAccentMat);
  foot.position.set(fx, fy, fz);
  pcGroup.add(foot);
});

const frontFanMeshes = [];
[0.52, 1.05, 1.58].forEach((fy) => {
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.02, 10, 24), caseAccentMat);
  ring.position.set(0.05, fy, 0.56);
  pcGroup.add(ring);

  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.05, 0.02), caseAccentMat);
  blade.position.set(0.05, fy, 0.56);
  pcGroup.add(blade);
  frontFanMeshes.push(blade);
});

const psuShroud = new THREE.Mesh(
  new THREE.BoxGeometry(1.06, 0.34, 1.28),
  new THREE.MeshStandardMaterial({ color: 0x151922, metalness: 0.5, roughness: 0.5 })
);
psuShroud.position.set(0.02, 0.25, 0);
pcGroup.add(psuShroud);

const psuBadge = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.08, 0.48), caseAccentMat);
psuBadge.position.set(0.55, 0.27, 0.05);
pcGroup.add(psuBadge);

const glassMat = new THREE.MeshStandardMaterial({
  color: 0x93c5fd,
  transparent: true,
  opacity: 0.2,
  roughness: 0.06,
  metalness: 0.15
});
const glassPanel = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.92, 1.28), glassMat);
glassPanel.position.set(0.56, 1.05, 0);
glassPanel.visible = glassSide;
pcGroup.add(glassPanel);

const mobo = new THREE.Mesh(
  new THREE.BoxGeometry(0.05, 1.35, 1.05),
  new THREE.MeshStandardMaterial({ color: 0x2b303c, roughness: 0.55, metalness: 0.25 })
);
mobo.position.set(-0.46, 1.15, -0.05);
pcGroup.add(mobo);

const coolerMat = new THREE.MeshStandardMaterial({
  color: selected.cooler.color,
  metalness: 0.72,
  roughness: 0.24
});
const airCoolerGroup = new THREE.Group();
airCoolerGroup.position.set(-0.3, 1.35, -0.05);
pcGroup.add(airCoolerGroup);

const airTower = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.28, 24), coolerMat);
airTower.rotation.z = Math.PI / 2;
airCoolerGroup.add(airTower);

const cpuFanBlade = new THREE.Mesh(
  new THREE.BoxGeometry(0.04, 0.42, 0.08),
  new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 })
);
cpuFanBlade.position.set(0.15, 0, 0);
airCoolerGroup.add(cpuFanBlade);

const aioGroup = new THREE.Group();
pcGroup.add(aioGroup);

const aioPump = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.14, 24), coolerMat);
aioPump.rotation.z = Math.PI / 2;
aioPump.position.set(-0.38, 1.35, -0.05);
aioGroup.add(aioPump);

const aioRadiator = new THREE.Mesh(
  new THREE.BoxGeometry(0.75, 0.12, 0.42),
  new THREE.MeshStandardMaterial({ color: 0x1e2430, roughness: 0.45, metalness: 0.4 })
);
aioRadiator.position.set(-0.08, 1.94, -0.1);
aioGroup.add(aioRadiator);

const aioTube1 = new THREE.Mesh(
  new THREE.BoxGeometry(0.05, 0.58, 0.05),
  new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55 })
);
aioTube1.position.set(-0.26, 1.64, -0.18);
aioGroup.add(aioTube1);

const aioTube2 = new THREE.Mesh(
  new THREE.BoxGeometry(0.05, 0.58, 0.05),
  new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55 })
);
aioTube2.position.set(-0.26, 1.64, 0.02);
aioGroup.add(aioTube2);

const ramStick1 = new THREE.Mesh(
  new THREE.BoxGeometry(0.08, 0.45, 0.04),
  new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.35, metalness: 0.3 })
);
ramStick1.position.set(-0.38, 1.42, -0.35);
pcGroup.add(ramStick1);

const ramStick2 = new THREE.Mesh(
  new THREE.BoxGeometry(0.08, 0.45, 0.04),
  new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.35, metalness: 0.3 })
);
ramStick2.position.set(-0.38, 1.42, -0.25);
pcGroup.add(ramStick2);

const storageMat = new THREE.MeshStandardMaterial({
  color: selected.storage.color,
  roughness: 0.42,
  metalness: 0.35
});
const nvmeDrive = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.08, 0.36), storageMat);
nvmeDrive.position.set(-0.42, 0.72, -0.15);
pcGroup.add(nvmeDrive);

const sataOrHddDrive = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.46), storageMat);
sataOrHddDrive.position.set(-0.15, 0.2, 0.32);
pcGroup.add(sataOrHddDrive);

const gpuGroup = new THREE.Group();
gpuGroup.position.set(0.02, 0.92, -0.05);
pcGroup.add(gpuGroup);

const gpuBody = new THREE.Mesh(
  new THREE.BoxGeometry(0.95, 0.2, 0.42),
  new THREE.MeshStandardMaterial({ color: 0x262b38, metalness: 0.62, roughness: 0.32 })
);
gpuGroup.add(gpuBody);

const accentMat = new THREE.MeshStandardMaterial({
  color: selected.gpu.color,
  emissive: selected.gpu.color,
  emissiveIntensity: 0.55
});
const gpuStrip = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.04, 0.04), accentMat);
gpuStrip.position.set(0, 0.08, 0.21);
gpuGroup.add(gpuStrip);

const gpuFan = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 16), accentMat);
gpuFan.rotation.x = Math.PI / 2;
gpuFan.position.set(-0.18, -0.04, 0.21);
gpuGroup.add(gpuFan);

// Монитор + экран + Light Bar + веб-камера + свечение экрана
const monitorGroup = new THREE.Group();
monitorGroup.position.set(1.2, 0, -0.65);
scene.add(monitorGroup);

const monitorBodyMat = new THREE.MeshStandardMaterial({ color: 0x161922, roughness: 0.28, metalness: 0.35 });
const monitorScreenMat = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  emissive: 0xffffff,
  emissiveIntensity: 0.28,
  roughness: 0.2
});

const monitorFrame = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.12, 0.06), monitorBodyMat);
monitorFrame.position.set(0, 1.08, 0);
monitorGroup.add(monitorFrame);

const monitorDisplay = new THREE.Mesh(new THREE.PlaneGeometry(1.88, 1.0), monitorScreenMat);
monitorDisplay.position.set(0, 1.08, 0.032);
monitorGroup.add(monitorDisplay);

const monitorStand = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.55, 0.14), caseMat);
monitorStand.position.set(0, 0.27, -0.05);
monitorGroup.add(monitorStand);

const monitorBase = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.04, 0.45), caseMat);
monitorBase.position.set(0, 0.02, -0.05);
monitorGroup.add(monitorBase);

const monitorScreenGlow = new THREE.PointLight(selected.monitor.glow || 0xf5b041, 0.65, 3.8);
monitorScreenGlow.position.set(1.2, 1.05, -0.15);
scene.add(monitorScreenGlow);

const lightBarMat = new THREE.MeshStandardMaterial({
  color: selected.lightbar.color,
  emissive: selected.lightbar.color,
  emissiveIntensity: selected.lightbar.intensity
});
const lightBarMesh = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.05, 0.08), lightBarMat);
lightBarMesh.position.set(0, 1.66, 0.02);
monitorGroup.add(lightBarMesh);

const webcam = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.1, 0.1), armMat);
monitorGroup.add(webcam);

const lightBarSpot = new THREE.PointLight(selected.lightbar.color, selected.lightbar.intensity, 4.5);
lightBarSpot.position.set(1.2, 1.55, -0.35);
scene.add(lightBarSpot);

const textureLoader = new THREE.TextureLoader();
const wpCanvas = document.createElement('canvas');
wpCanvas.width = 640;
wpCanvas.height = 360;
const wpCtx = wpCanvas.getContext('2d');
const wpTexture = new THREE.CanvasTexture(wpCanvas);
wpTexture.colorSpace = THREE.SRGBColorSpace;

function drawWallpaper(style) {
  if (!wpCtx) return;
  wpCtx.clearRect(0, 0, wpCanvas.width, wpCanvas.height);

  if (style === 'gold') {
    const grad = wpCtx.createLinearGradient(0, 0, 640, 360);
    grad.addColorStop(0, '#14110c');
    grad.addColorStop(0.55, '#2b200e');
    grad.addColorStop(1, '#0b0d12');
    wpCtx.fillStyle = grad;
    wpCtx.fillRect(0, 0, 640, 360);
    wpCtx.strokeStyle = '#f5b041';
    wpCtx.lineWidth = 3;
    wpCtx.beginPath();
    wpCtx.moveTo(0, 260);
    wpCtx.bezierCurveTo(210, 120, 420, 310, 640, 160);
    wpCtx.stroke();
  } else if (style === 'neon') {
    wpCtx.fillStyle = '#070b14';
    wpCtx.fillRect(0, 0, 640, 360);
    wpCtx.strokeStyle = 'rgba(6, 182, 212, 0.35)';
    wpCtx.lineWidth = 1.5;
    for (let x = 0; x <= 640; x += 40) {
      wpCtx.beginPath();
      wpCtx.moveTo(x, 0);
      wpCtx.lineTo(x, 360);
      wpCtx.stroke();
    }
    for (let y = 0; y <= 360; y += 40) {
      wpCtx.beginPath();
      wpCtx.moveTo(0, y);
      wpCtx.lineTo(640, y);
      wpCtx.stroke();
    }
  } else if (style === 'dark') {
    wpCtx.fillStyle = '#0c1018';
    wpCtx.fillRect(0, 0, 640, 360);
  } else {
    wpCtx.fillStyle = '#0c0f16';
    wpCtx.fillRect(0, 0, 640, 360);
    wpCtx.strokeStyle = '#f5b041';
    wpCtx.lineWidth = 2;
    wpCtx.strokeRect(24, 24, 592, 312);
    wpCtx.fillStyle = '#f5b041';
    wpCtx.font = 'bold 34px sans-serif';
    wpCtx.fillText('QWAZA SETUP', 48, 86);
    wpCtx.fillStyle = '#e2e8f0';
    wpCtx.font = '20px monospace';
    wpCtx.fillText(`${selected.cpu.name} // ${selected.gpu.name}`, 48, 145);
    wpCtx.fillText(`RAM: ${selected.ram.name} // PSU: ${selected.psu.watts}W`, 48, 182);
  }

  wpTexture.needsUpdate = true;
  if (!hasCustomImage) {
    monitorScreenMat.map = wpTexture;
    monitorScreenMat.emissiveMap = wpTexture;
    monitorScreenMat.color.setHex(0xffffff);
    monitorScreenMat.emissive.setHex(0xffffff);
    monitorScreenMat.emissiveIntensity = 0.28;
    monitorScreenMat.needsUpdate = true;
  }
}

function applyCustomMonitorImage(dataUrl) {
  if (!dataUrl) {
    if (hasCustomImage && monitorScreenMat.map && monitorScreenMat.map !== wpTexture) {
      monitorScreenMat.map.dispose();
    }
    if (hasCustomImage && monitorScreenMat.emissiveMap && monitorScreenMat.emissiveMap !== wpTexture) {
      monitorScreenMat.emissiveMap.dispose();
    }
    hasCustomImage = false;
    drawWallpaper(wallpaperId);
    return;
  }

  textureLoader.load(dataUrl, (texture) => {
    texture.colorSpace = THREE.SRGBColorSpace;
    hasCustomImage = true;
    monitorScreenMat.map = texture;
    monitorScreenMat.emissiveMap = texture;
    monitorScreenMat.color.setHex(0xffffff);
    monitorScreenMat.emissive.setHex(0xffffff);
    monitorScreenMat.emissiveIntensity = 0.24;
    monitorScreenMat.needsUpdate = true;
  });
}

document.getElementById('cycle-wallpaper')?.addEventListener('click', () => {
  hasCustomImage = false;
  try {
    localStorage.removeItem(SCREEN_STORAGE_KEY);
  } catch {}
  const idx = WALLPAPERS.findIndex((w) => w.id === wallpaperId);
  wallpaperId = WALLPAPERS[(idx + 1) % WALLPAPERS.length].id;
  drawWallpaper(wallpaperId);
  saveState();
});

document.getElementById('upload-screen')?.addEventListener('click', () => {
  screenFileInput.click();
});

screenFileInput.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = typeof reader.result === 'string' ? reader.result : '';
    if (!dataUrl) return;
    applyCustomMonitorImage(dataUrl);
    try {
      localStorage.setItem(SCREEN_STORAGE_KEY, dataUrl);
    } catch {}
  };
  reader.readAsDataURL(file);
  e.target.value = '';
});

document.getElementById('clear-screen')?.addEventListener('click', () => {
  try {
    localStorage.removeItem(SCREEN_STORAGE_KEY);
  } catch {}
  applyCustomMonitorImage(null);
});

const kbGroup = new THREE.Group();
kbGroup.position.set(0.85, 0.06, 0.58);
scene.add(kbGroup);

const kbMat = new THREE.MeshStandardMaterial({ color: selected.keyboard.color, roughness: 0.45, metalness: 0.15 });
const kbBody = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.07, 0.4), kbMat);
kbGroup.add(kbBody);

const kbLedMat = new THREE.MeshStandardMaterial({
  color: selected.keyboard.led,
  emissive: selected.keyboard.led,
  emissiveIntensity: 0.6
});
const kbKeys = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.03, 0.28), kbLedMat);
kbKeys.position.set(0, 0.04, 0);
kbGroup.add(kbKeys);

const mouseGroup = new THREE.Group();
mouseGroup.position.set(2.0, 0.05, 0.62);
scene.add(mouseGroup);

const mouseMat = new THREE.MeshStandardMaterial({ color: selected.mouse.color, roughness: 0.35, metalness: 0.15 });
const mouseBody = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.09, 0.36), mouseMat);
mouseGroup.add(mouseBody);

const mouseLedMat = new THREE.MeshStandardMaterial({
  color: selected.mouse.led,
  emissive: selected.mouse.led,
  emissiveIntensity: 0.65
});
const mouseWheel = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.03, 0.08), mouseLedMat);
mouseWheel.position.set(0, 0.045, -0.09);
mouseGroup.add(mouseWheel);

const headsetGroup = new THREE.Group();
headsetGroup.position.set(2.85, 0, -0.45);
scene.add(headsetGroup);

const hsBodyMat = new THREE.MeshStandardMaterial({ color: selected.headset.color, roughness: 0.45, metalness: 0.15 });
const hsAccentMat = new THREE.MeshStandardMaterial({
  color: selected.headset.accent,
  emissive: selected.headset.accent,
  emissiveIntensity: 0.4
});

const hsStandBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.05, 24), caseMat);
hsStandBase.position.set(0, 0.025, 0);
headsetGroup.add(hsStandBase);

const hsStandPole = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.9, 0.06), caseMat);
hsStandPole.position.set(0, 0.45, 0);
headsetGroup.add(hsStandPole);

const hsBand = new THREE.Mesh(
  new THREE.TorusGeometry(0.26, 0.04, 12, 24, Math.PI),
  hsBodyMat
);
hsBand.position.set(0, 0.68, 0);
headsetGroup.add(hsBand);

const hsCupL = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.09, 20), hsAccentMat);
hsCupL.rotation.z = Math.PI / 2;
hsCupL.position.set(-0.24, 0.56, 0);
headsetGroup.add(hsCupL);

const hsCupR = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.09, 20), hsAccentMat);
hsCupR.rotation.z = Math.PI / 2;
hsCupR.position.set(0.24, 0.56, 0);
headsetGroup.add(hsCupR);

const micGroup = new THREE.Group();
scene.add(micGroup);

const micBodyMat = new THREE.MeshStandardMaterial({ color: selected.mic.color, metalness: 0.45, roughness: 0.35 });
const micLedMat = new THREE.MeshStandardMaterial({
  color: selected.mic.led,
  emissive: selected.mic.led,
  emissiveIntensity: 0.75
});

const micClamp = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.18), armMat);
micClamp.position.set(-0.15, 0.08, -1.52);
micGroup.add(micClamp);

const arm1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.9, 0.05), armMat);
arm1.position.set(-0.15, 0.52, -1.3);
arm1.rotation.x = 0.42;
micGroup.add(arm1);

const arm2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.95, 0.05), armMat);
arm2.position.set(0.08, 0.88, -0.65);
arm2.rotation.x = 1.48;
arm2.rotation.z = -0.3;
micGroup.add(arm2);

const micCapsule = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.34, 20), micBodyMat);
micCapsule.position.set(0.28, 0.68, -0.18);
micCapsule.rotation.x = 0.35;
micGroup.add(micCapsule);

const micRing = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.015, 10, 20), micLedMat);
micRing.rotation.x = Math.PI / 2 + 0.35;
micRing.position.set(0.28, 0.72, -0.17);
micGroup.add(micRing);

const speakerGroup = new THREE.Group();
scene.add(speakerGroup);

const spkMat = new THREE.MeshStandardMaterial({ color: selected.speaker.color, roughness: 0.45, metalness: 0.2 });
const spkConeMat = new THREE.MeshStandardMaterial({ color: 0x11151d, metalness: 0.45, roughness: 0.45 });
const spkLedMat = new THREE.MeshStandardMaterial({
  color: selected.speaker.led,
  emissive: selected.speaker.led,
  emissiveIntensity: 0.65
});

function buildSpeakerUnit(xPos, zPos) {
  const unit = new THREE.Group();
  unit.position.set(xPos, 0, zPos);

  const cabinet = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.42, 0.24), spkMat);
  cabinet.position.set(0, 0.23, 0);
  unit.add(cabinet);

  [
    [-0.08, 0.015, -0.07],
    [0.08, 0.015, -0.07],
    [-0.08, 0.015, 0.07],
    [0.08, 0.015, 0.07]
  ].forEach(([nx, ny, nz]) => {
    const padFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.03, 12), spkConeMat);
    padFoot.position.set(nx, ny, nz);
    unit.add(padFoot);
  });

  const tweeterRing = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.012, 10, 20), spkLedMat);
  tweeterRing.position.set(0, 0.34, 0.125);
  unit.add(tweeterRing);

  const wooferOuter = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.014, 12, 24), spkLedMat);
  wooferOuter.position.set(0, 0.17, 0.125);
  unit.add(wooferOuter);

  const wooferCone = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.025, 0.02, 20), spkConeMat);
  wooferCone.rotation.x = Math.PI / 2;
  wooferCone.position.set(0, 0.17, 0.122);
  unit.add(wooferCone);

  return unit;
}

speakerGroup.add(buildSpeakerUnit(0.05, -0.65));
speakerGroup.add(buildSpeakerUnit(2.35, -0.65));

const controllerGroup = new THREE.Group();
controllerGroup.position.set(1.55, 0.05, 1.15);
scene.add(controllerGroup);

const ctrlBodyMat = new THREE.MeshStandardMaterial({ color: selected.controller.color, roughness: 0.42, metalness: 0.15 });
const ctrlDarkMat = new THREE.MeshStandardMaterial({ color: 0x11141c, roughness: 0.5 });
const ctrlAccentMat = new THREE.MeshStandardMaterial({
  color: selected.controller.accent,
  emissive: selected.controller.accent,
  emissiveIntensity: 0.55
});

const ctrlCenter = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.075, 0.15), ctrlBodyMat);
controllerGroup.add(ctrlCenter);

const ctrlGripL = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.042, 0.21, 16), ctrlBodyMat);
ctrlGripL.rotation.x = Math.PI / 2.35;
ctrlGripL.rotation.z = -0.35;
ctrlGripL.position.set(-0.145, -0.01, 0.085);
controllerGroup.add(ctrlGripL);

const ctrlGripR = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.042, 0.21, 16), ctrlBodyMat);
ctrlGripR.rotation.x = Math.PI / 2.35;
ctrlGripR.rotation.z = 0.35;
ctrlGripR.position.set(0.145, -0.01, 0.085);
controllerGroup.add(ctrlGripR);

const bumperL = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.03, 0.05), ctrlAccentMat);
bumperL.position.set(-0.13, 0.02, -0.08);
controllerGroup.add(bumperL);

const bumperR = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.03, 0.05), ctrlAccentMat);
bumperR.position.set(0.13, 0.02, -0.08);
controllerGroup.add(bumperR);

const ctrlLight = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.02, 16), ctrlAccentMat);
ctrlLight.position.set(0, 0.042, -0.02);
controllerGroup.add(ctrlLight);

const stickL = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.022, 0.035, 16), ctrlDarkMat);
stickL.position.set(-0.075, 0.05, 0.02);
controllerGroup.add(stickL);

const stickR = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.022, 0.035, 16), ctrlDarkMat);
stickR.position.set(0.065, 0.05, 0.055);
controllerGroup.add(stickR);

const dpadH = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.018, 0.022), ctrlDarkMat);
dpadH.position.set(-0.085, 0.044, -0.035);
controllerGroup.add(dpadH);

const dpadV = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.018, 0.065), ctrlDarkMat);
dpadV.position.set(-0.085, 0.044, -0.035);
controllerGroup.add(dpadV);

[
  [0.085, -0.045],
  [0.115, -0.015],
  [0.085, 0.015],
  [0.055, -0.015]
].forEach(([bx, bz]) => {
  const btnMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.018, 12), ctrlAccentMat);
  btnMesh.position.set(bx, 0.045, bz);
  controllerGroup.add(btnMesh);
});

function enableShadowsRecursive(root) {
  root.traverse((obj) => {
    if (obj.isMesh) {
      if (obj === floor || obj === wall) {
        obj.receiveShadow = true;
      } else if (obj === glassPanel || obj === deskLedStrip || obj === lightBarMesh || obj === monitorDisplay) {
        obj.castShadow = false;
        obj.receiveShadow = false;
      } else {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    }
  });
}

enableShadowsRecursive(scene);

function syncRendererSize() {
  if (!container || !container.clientWidth || !container.clientHeight) return;
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
}

document.getElementById('reset-camera')?.addEventListener('click', () => {
  glideCameraTo(DEFAULT_CAM_POS, DEFAULT_TARGET);
});

document.getElementById('cam-inside')?.addEventListener('click', () => {
  glideCameraTo(new THREE.Vector3(0.4, 1.35, 1.35), new THREE.Vector3(-1.35, 1.15, 0.05));
});

document.getElementById('cam-desk')?.addEventListener('click', () => {
  glideCameraTo(new THREE.Vector3(1.4, 1.65, 2.7), new THREE.Vector3(1.2, 0.65, 0.05));
});

document.getElementById('cam-top')?.addEventListener('click', () => {
  glideCameraTo(new THREE.Vector3(0.3, 5.4, 1.6), new THREE.Vector3(0.3, 0.2, 0.1));
});

document.getElementById('toggle-rotate')?.addEventListener('click', (e) => {
  autoRotate = !autoRotate;
  controls.autoRotate = autoRotate;
  e.target.textContent = `Автоповорот: ${autoRotate ? 'ВКЛ' : 'ВЫКЛ'}`;
  saveState();
});

document.getElementById('toggle-glass')?.addEventListener('click', (e) => {
  glassSide = !glassSide;
  glassPanel.visible = glassSide;
  e.target.textContent = `Стекло: ${glassSide ? 'ВКЛ' : 'ВЫКЛ'}`;
  saveState();
});

document.getElementById('cycle-case-light')?.addEventListener('click', (e) => {
  rainbow = false;
  caseLightIndex = (caseLightIndex + 1) % CASE_LIGHTS.length;
  const cl = CASE_LIGHTS[caseLightIndex];
  caseInternalLight.color.setHex(cl.color);
  caseInternalLight.intensity = cl.intensity;
  caseStripMat.color.setHex(cl.color);
  caseStripMat.emissive.setHex(cl.color);
  caseStripMat.emissiveIntensity = cl.intensity > 0 ? 0.95 : 0;
  e.target.textContent = cl.name;
  saveState();
});

function applyLightingMode() {
  const bgHex = nightMode ? NIGHT_BG : DAY_BG;
  scene.background.setHex(bgHex);
  if (scene.fog) {
    scene.fog.color.setHex(bgHex);
    scene.fog.density = nightMode ? 0.038 : 0.024;
  }
  ambientLight.intensity = nightMode ? 0.22 : 0.75;
  dirLight.intensity = nightMode ? 0.35 : 1.25;
  rimLight.intensity = nightMode ? 0.65 : 0.45;
  scene.environmentIntensity = nightMode ? 0.35 : 0.78;
  monitorScreenGlow.intensity = nightMode ? 1.15 : 0.55;
}

function toggleNightMode() {
  nightMode = !nightMode;
  const nightBtn = document.getElementById('toggle-night');
  if (nightBtn) nightBtn.textContent = `Ночь: ${nightMode ? 'ВКЛ' : 'ВЫКЛ'}`;
  applyLightingMode();
  saveState();
}

document.getElementById('toggle-night')?.addEventListener('click', toggleNightMode);

document.getElementById('take-shot')?.addEventListener('click', () => {
  renderer.render(scene, camera);
  const link = document.createElement('a');
  link.download = 'qwaza-configurate-setup.png';
  link.href = renderer.domElement.toDataURL('image/png');
  link.click();
});

function setCleanUiMode(hidden) {
  const scenePanelEl = document.querySelector('.scene-panel');

  document.querySelectorAll('body > *').forEach((el) => {
    if (el === restoreUiBtn) return;
    if (hidden && scenePanelEl && (el === scenePanelEl || el.contains(scenePanelEl))) {
      el.style.display = '';
      scenePanelEl.style.position = 'fixed';
      scenePanelEl.style.inset = '0';
      scenePanelEl.style.zIndex = '9990';
      scenePanelEl.style.width = '100vw';
      scenePanelEl.style.height = '100vh';
      if (camPresetsBar) camPresetsBar.style.display = 'none';
    } else {
      el.style.display = hidden ? 'none' : '';
    }
  });

  if (!hidden && scenePanelEl) {
    scenePanelEl.style.position = '';
    scenePanelEl.style.inset = '';
    scenePanelEl.style.zIndex = '';
    scenePanelEl.style.width = '';
    scenePanelEl.style.height = '';
    if (camPresetsBar) camPresetsBar.style.display = 'flex';
  }

  screenFileInput.style.display = 'none';
  restoreUiBtn.style.display = hidden ? '' : 'none';
  requestAnimationFrame(syncRendererSize);
}

const filmingBtn = document.getElementById('toggle-filming');
const rotateBtn = document.getElementById('toggle-rotate');

function syncFilmingButtons() {
  if (filmingBtn) {
    filmingBtn.textContent = filmingMode ? 'Съёмка: ВКЛ' : 'Съёмка: ВЫКЛ';
  }
  if (rotateBtn) {
    rotateBtn.textContent = `Автоповорот: ${autoRotate ? 'ВКЛ' : 'ВЫКЛ'}`;
  }
}

function toggleFilmingMode() {
  filmingMode = !filmingMode;
  autoRotate = filmingMode;
  controls.autoRotate = filmingMode;
  syncFilmingButtons();
  setCleanUiMode(filmingMode);
  saveState();
}

filmingBtn?.addEventListener('click', toggleFilmingMode);

document.getElementById('toggle-clean-ui')?.addEventListener('click', () => setCleanUiMode(true));
restoreUiBtn.addEventListener('click', () => {
  filmingMode = false;
  syncFilmingButtons();
  setCleanUiMode(false);
});

window.addEventListener('keydown', (e) => {
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
  if (e.key === 'r' || e.key === 'R') glideCameraTo(DEFAULT_CAM_POS, DEFAULT_TARGET);
  if (e.key === 'n' || e.key === 'N') toggleNightMode();
  if (e.key === 'f' || e.key === 'F') toggleFilmingMode();
});

Object.entries(PRESETS).forEach(([key, presetParts]) => {
  document.getElementById(`preset-${key}`)?.addEventListener('click', () => {
    Object.assign(selected, cloneParts(presetParts));
    renderAll();
  });
});

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

document.getElementById('random-build')?.addEventListener('click', () => {
  const cpu = pickRandom(CATALOG.cpu);
  const matchingMobos = CATALOG.mobo.filter((m) => m.socket === cpu.socket && m.ram === cpu.ram);
  const mobo = matchingMobos.length ? pickRandom(matchingMobos) : pickRandom(CATALOG.mobo);
  const matchingRams = CATALOG.ram.filter((r) => r.ram === mobo.ram);
  const ram = matchingRams.length ? pickRandom(matchingRams) : pickRandom(CATALOG.ram);
  const matchingCases = CATALOG.case.filter((c) => c.supports.includes(mobo.form));
  const pcCase = matchingCases.length ? pickRandom(matchingCases) : pickRandom(CATALOG.case);
  const matchingCoolers = CATALOG.cooler.filter((c) => c.maxTdp >= cpu.tdp);
  const cooler = matchingCoolers.length ? pickRandom(matchingCoolers) : pickRandom(CATALOG.cooler);
  const gpu = pickRandom(CATALOG.gpu);
  const neededWatts = cpu.tdp + gpu.tdp + 80;
  const matchingPsus = CATALOG.psu.filter((p) => p.watts >= neededWatts);
  const psu = matchingPsus.length ? pickRandom(matchingPsus) : CATALOG.psu[CATALOG.psu.length - 1];

  Object.assign(selected, {
    cpu,
    mobo,
    ram,
    case: pcCase,
    cooler,
    gpu,
    psu,
    storage: pickRandom(CATALOG.storage),
    desk: pickRandom(CATALOG.desk),
    chair: pickRandom(CATALOG.chair),
    decor: pickRandom(CATALOG.decor),
    monitor: pickRandom(CATALOG.monitor),
    keyboard: pickRandom(CATALOG.keyboard),
    mouse: pickRandom(CATALOG.mouse),
    headset: pickRandom(CATALOG.headset),
    mic: pickRandom(CATALOG.mic),
    webcam: pickRandom(CATALOG.webcam),
    speaker: pickRandom(CATALOG.speaker),
    controller: pickRandom(CATALOG.controller),
    pad: pickRandom(CATALOG.pad),
    led: pickRandom(CATALOG.led),
    lightbar: pickRandom(CATALOG.lightbar)
  });

  renderAll();
});

document.getElementById('save-a')?.addEventListener('click', () => {
  slotA = cloneParts(selected);
  saveState();
});

document.getElementById('load-a')?.addEventListener('click', () => {
  Object.assign(selected, cloneParts(slotA));
  renderAll();
});

document.getElementById('save-b')?.addEventListener('click', () => {
  slotB = cloneParts(selected);
  saveState();
});

document.getElementById('load-b')?.addEventListener('click', () => {
  Object.assign(selected, cloneParts(slotB));
  renderAll();
});

document.getElementById('cycle-currency')?.addEventListener('click', (e) => {
  const order = ['RUB', 'KZT', 'USD'];
  currency = order[(order.indexOf(currency) + 1) % order.length];
  e.target.textContent = `Валюта: ${currency}`;
  syncBudgetInputDisplay();
  renderAll();
});

document.getElementById('toggle-compat-filter')?.addEventListener('click', (e) => {
  onlyCompatible = !onlyCompatible;
  e.target.textContent = `Только совместимые: ${onlyCompatible ? 'ВКЛ' : 'ВЫКЛ'}`;
  e.target.classList.toggle('active', onlyCompatible);
  renderPartList();
});

document.getElementById('autofix-build')?.addEventListener('click', () => {
  if (selected.mobo.socket !== selected.cpu.socket) {
    selected.mobo = CATALOG.mobo.find((m) => m.socket === selected.cpu.socket) || selected.mobo;
  }
  ['ram', 'case', 'cooler', 'psu'].forEach((k) => {
    if (!isItemCompatible(k, selected[k])) {
      selected[k] = CATALOG[k].find((i) => isItemCompatible(k, i)) || selected[k];
    }
  });
  renderAll();
});

function rgbLoop() {
  if (!rainbow) return;
  hue = (hue + 0.003) % 1;
  [accentMat, caseAccentMat, caseStripMat].forEach((m, i) => {
    m.color.setHSL((hue + i * 0.12) % 1, 0.9, 0.55);
    m.emissive.copy(m.color);
    m.emissiveIntensity = 0.75;
  });
  caseInternalLight.color.copy(caseStripMat.color);
  caseInternalLight.intensity = 1.4;
  requestAnimationFrame(rgbLoop);
}

addButton(camPresetsBar, 'RGB-радуга', () => {
  rainbow = !rainbow;
  if (rainbow) return rgbLoop();
  const cl = CASE_LIGHTS[caseLightIndex];
  caseInternalLight.color.setHex(cl.color);
  caseInternalLight.intensity = cl.intensity;
  caseStripMat.color.setHex(cl.color);
  caseStripMat.emissive.setHex(cl.color);
  caseStripMat.emissiveIntensity = cl.intensity > 0 ? 0.95 : 0;
  renderSummaryAnd3D();
});

addButton(toolbarEl, 'Собрать под бюджет', () => {
  if (!budgetRub) return alert('Сначала введи сумму в поле «Бюджет»');
  const keys = ['cpu', 'gpu', 'mobo', 'ram', 'cooler', 'psu', 'case', 'storage'];
  const others = Object.keys(CATALOG)
    .filter((k) => !keys.includes(k))
    .reduce((s, k) => s + selected[k].price, 0);
  const cheap = (k, test) => CATALOG[k].filter(test).sort((a, b) => a.price - b.price)[0];
  const storage = byId('storage', 'nvme-1tb');
  let best = null;
  CATALOG.cpu.forEach((cpu) => {
    const mobo = cheap('mobo', (m) => m.socket === cpu.socket && m.ram === cpu.ram);
    if (!mobo) return;
    const ram = cheap('ram', (r) => r.ram === mobo.ram && r.gb >= 16);
    const cooler = cheap('cooler', (c) => c.maxTdp >= cpu.tdp);
    const pcCase = cheap('case', (c) => c.supports.includes(mobo.form) && c.id !== 'case-retro-beige');
    CATALOG.gpu.forEach((gpu) => {
      const psu = cheap('psu', (p) => p.watts >= cpu.tdp + gpu.tdp + 80);
      if (!ram || !cooler || !pcCase || !psu) return;
      const build = { cpu, gpu, mobo, ram, cooler, psu, case: pcCase, storage };
      const total = keys.reduce((s, k) => s + build[k].price, others);
      if (total > budgetRub) return;
      const score = Math.min(cpu.tier, gpu.tier) * 1e7 + gpu.price + cpu.price * 0.6;
      if (!best || score > best.score) best = { build, score };
    });
  });
  if (!best) return alert('На эту сумму не собрать, увеличь бюджет');
  Object.assign(selected, best.build);
  renderAll();
});

function getPerformanceEstimate() {
  const effectiveTier = Math.min(selected.cpu.tier, selected.gpu.tier);
  if (effectiveTier >= 5) return '2K/4K Ультра · тяжёлые ААА и стриминг';
  if (effectiveTier >= 4) return '2K Высокие / FHD 180+ FPS';
  if (effectiveTier >= 3) return 'FHD Высокие · киберспорт и новинки';
  if (effectiveTier >= 2) return 'FHD Средне-высокие · онлайн и классика';
  return 'Базовый уровень · офис, учёба и лёгкие игры';
}

function buildReportText() {
  const approxLoad = selected.cpu.tdp + selected.gpu.tdp + 80;
  const totalRub = Object.values(selected).reduce((sum, part) => sum + (part?.price || 0), 0);
  const issues = checkCompatibility();
  return [
    'Сборка Qwaza.configurate:',
    `• CPU: ${selected.cpu.name}`,
    `• GPU: ${selected.gpu.name}`,
    `• Охлад: ${selected.cooler.name}`,
    `• Плата: ${selected.mobo.name}`,
    `• ОЗУ: ${selected.ram.name}`,
    `• Диски: ${selected.storage.name}`,
    `• БП: ${selected.psu.name} (оценка нагрузки ~${approxLoad}W)`,
    `• Корпус: ${selected.case.name} · ${selected.desk.name} · ${selected.chair.name}`,
    `• Монитор: ${selected.monitor.name} · ${selected.lightbar.name} · Декор: ${selected.decor.name}`,
    `• Клава / Мышь: ${selected.keyboard.name} / ${selected.mouse.name}`,
    `• Уши / Микро / Камера: ${selected.headset.name} / ${selected.mic.name} / ${selected.webcam.name}`,
    `• Колонки / Контроллер: ${selected.speaker.name} / ${selected.controller.name}`,
    `• Коврик / LED: ${selected.pad.name} / ${selected.led.name}`,
    `• Уровень: ${getPerformanceEstimate()}`,
    `• Совместимость: ${issues.length === 0 ? 'OK' : issues.join('; ')}`,
    `• Итого: ${formatPrice(totalRub)}`,
    `• Ссылка: ${window.location.href}`
  ].join('\n');
}

document.getElementById('copy-build')?.addEventListener('click', async (e) => {
  try {
    await navigator.clipboard.writeText(buildReportText());
    e.target.textContent = 'Скопировано!';
    setTimeout(() => {
      e.target.textContent = 'Скопировать конфиг';
    }, 1500);
  } catch {
    e.target.textContent = 'Ошибка буфера';
  }
});

document.getElementById('download-txt')?.addEventListener('click', () => {
  const blob = new Blob([buildReportText()], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'qwaza-build.txt';
  link.click();
  URL.revokeObjectURL(url);
});

window.addEventListener('resize', syncRendererSize);

let pulseTime = 0;
function animate() {
  requestAnimationFrame(animate);
  pulseTime += 0.04;
  cpuFanBlade.rotation.x += 0.14;
  gpuFan.rotation.z += 0.18;
  frontFanMeshes.forEach((blade) => {
    blade.rotation.z += 0.12;
  });
  decorMesh.rotation.y += 0.015;

  if (desiredCamPos && desiredTarget) {
    camera.position.lerp(desiredCamPos, 0.1);
    controls.target.lerp(desiredTarget, 0.1);
    if (camera.position.distanceTo(desiredCamPos) < 0.02 && controls.target.distanceTo(desiredTarget) < 0.02) {
      camera.position.copy(desiredCamPos);
      controls.target.copy(desiredTarget);
      desiredCamPos = null;
      desiredTarget = null;
    }
  }

  if (nightMode && selected.led.intensity > 0) {
    const pulse = 0.85 + Math.sin(pulseTime) * 0.25;
    deskLedMat.emissiveIntensity = selected.led.intensity * pulse;
    deskGlowLight.intensity = selected.led.intensity * pulse;
  }

  controls.update();
  renderer.render(scene, camera);
}
animate();

function isItemCompatible(catKey, item) {
  if (catKey === 'cpu') {
    return item.socket === selected.mobo.socket && item.ram === selected.mobo.ram;
  }
  if (catKey === 'mobo') {
    return (
      item.socket === selected.cpu.socket &&
      item.ram === selected.ram.ram &&
      selected.case.supports.includes(item.form)
    );
  }
  if (catKey === 'ram') {
    return item.ram === selected.mobo.ram;
  }
  if (catKey === 'case') {
    return item.supports.includes(selected.mobo.form);
  }
  if (catKey === 'cooler') {
    return item.maxTdp >= selected.cpu.tdp;
  }
  if (catKey === 'psu') {
    return item.watts >= selected.cpu.tdp + selected.gpu.tdp + 80;
  }
  if (catKey === 'gpu') {
    return selected.psu.watts >= selected.cpu.tdp + item.tdp + 80;
  }
  return true;
}

function getPartMeta(catKey, item) {
  if (catKey === 'cpu') return `${item.socket} · ${item.ram} · ${item.tdp}W`;
  if (catKey === 'gpu') return `TDP ${item.tdp}W`;
  if (catKey === 'cooler') {
    const headroom = item.maxTdp >= selected.cpu.tdp ? ' · запас по TDP' : ' · мало TDP';
    return `${item.type === 'aio' ? 'СЖО' : 'Воздух'} · до ${item.maxTdp}W${headroom}`;
  }
  if (catKey === 'mobo') return `${item.socket} · ${item.ram} · ${item.form}`;
  if (catKey === 'ram') return `${item.ram} · ${item.gb} ГБ`;
  if (catKey === 'storage') return `Тип: ${item.kind.toUpperCase()}`;
  if (catKey === 'psu') return `${item.watts}W`;
  if (catKey === 'case') return `Форм-фактор: ${item.supports.join(' / ')}`;
  if (catKey === 'desk') return 'Поверхность стола';
  if (catKey === 'chair') return 'Рабочее место';
  if (catKey === 'decor') return 'Акцент на столе';
  if (catKey === 'webcam') return item.visible ? 'Камера на монитор' : 'Отключена';
  return 'Сетап и периферия';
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
  if (selected.cooler.maxTdp < selected.cpu.tdp) {
    issues.push(`Охлад (${selected.cooler.name}) слабоват для CPU ${selected.cpu.tdp}W`);
  }
  const approxLoad = selected.cpu.tdp + selected.gpu.tdp + 80;
  if (approxLoad > selected.psu.watts) {
    issues.push(`БП ${selected.psu.watts}W может не хватить (оценка нагрузки ~${approxLoad}W)`);
  }
  return issues;
}

function getBalanceNote() {
  const notes = [];
  if (selected.gpu.tier - selected.cpu.tier >= 2) {
    notes.push('CPU может сдерживать мощную GPU');
  }
  if (selected.cpu.tier - selected.gpu.tier >= 2) {
    notes.push('GPU проще уровня CPU');
  }
  if (selected.ram.gb < 16) {
    notes.push('8 ГБ ОЗУ мало для современных игр');
  }
  return notes.length ? ` · Баланс: ${notes.join(', ')}` : ' · Баланс связки ровный';
}

function updatePsuMeter(approxLoad) {
  const labelEl = document.getElementById('psu-load-label');
  const pctEl = document.getElementById('psu-load-pct');
  const barEl = document.getElementById('psu-load-bar');
  if (!labelEl || !pctEl || !barEl) return;

  const pct = Math.round((approxLoad / selected.psu.watts) * 100);
  const clamped = Math.min(100, Math.max(5, pct));
  labelEl.textContent = `Нагрузка БП: ~${approxLoad}W / ${selected.psu.watts}W`;
  pctEl.textContent = `${pct}%`;
  barEl.style.width = `${clamped}%`;

  if (pct > 100) {
    barEl.style.background = '#ef4444';
  } else if (pct >= 80) {
    barEl.style.background = '#f59e0b';
  } else {
    barEl.style.background = '#22c55e';
  }
}

function renderTabs() {
  const tabsEl = document.getElementById('category-tabs');
  if (!tabsEl) return;
  tabsEl.innerHTML = '';
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `tab-btn ${cat.key === activeCategory ? 'active' : ''}`;
    btn.textContent = `${cat.label} (${CATALOG[cat.key].length})`;
    btn.addEventListener('click', () => {
      activeCategory = cat.key;
      renderAll();
    });
    tabsEl.appendChild(btn);
  });
}

function renderPartList() {
  if (!partListEl) return;
  partListEl.innerHTML = '';
  const rawItems = CATALOG[activeCategory] || [];
  const items = rawItems.filter((item) => {
    if (onlyCompatible && !isItemCompatible(activeCategory, item)) return false;
    if (searchQuery) {
      const hay = `${item.name} ${getPartMeta(activeCategory, item)}`.toLowerCase();
      if (!hay.includes(searchQuery)) return false;
    }
    return true;
  });
  const current = selected[activeCategory];

  if (items.length === 0) {
    partListEl.innerHTML = `<div class="card"><div><strong>Ничего не найдено</strong><small>Очисти поиск, отключи фильтр или нажми «Подобрать совместимое»</small></div></div>`;
    return;
  }

  const shop = SHOPS[preferredShop] || SHOPS.kaspi;

  items.forEach((item) => {
    const ok = isItemCompatible(activeCategory, item);
    const q = encodeURIComponent(item.name);
    const card = document.createElement('div');
    card.className = `card ${item.id === current?.id ? 'active' : ''}`;
    card.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <small>${getPartMeta(activeCategory, item)} · ${formatPrice(item.price)}${!ok ? ' · ⚠ не подходит' : ''}</small>
        <div style="margin-top:4px;font-size:11px;">
          <a href="${shop.url(q)}" target="_blank" style="color:${shop.color};text-decoration:none;">Цена в ${shop.label} ↗</a>
        </div>
      </div>
      <button type="button">Выбрать</button>
    `;
    card.querySelector('button').addEventListener('click', () => {
      selected[activeCategory] = item;
      renderAll();
    });
    partListEl.appendChild(card);
  });
}

function renderSummaryAnd3D() {
  const issues = checkCompatibility();
  const approxLoad = selected.cpu.tdp + selected.gpu.tdp + 80;
  updatePsuMeter(approxLoad);

  const compatEl = document.getElementById('compat-status');
  if (compatEl) {
    if (issues.length === 0) {
      compatEl.className = 'compat-box compat-ok';
      compatEl.textContent = `Совместимость в норме · Нагрузка ~${approxLoad}W из ${selected.psu.watts}W${getBalanceNote()} · ${getPerformanceEstimate()}.`;
    } else {
      compatEl.className = 'compat-box compat-warn';
      compatEl.textContent = `Внимание: ${issues.join(' · ')}.`;
    }
  }

  const priceA = formatPrice(Object.values(slotA).reduce((s, p) => s + (p?.price || 0), 0));
  const priceB = formatPrice(Object.values(slotB).reduce((s, p) => s + (p?.price || 0), 0));

  const specsEl = document.getElementById('build-specs');
  if (specsEl) {
    specsEl.innerHTML = `
      <div>CPU: <strong>${selected.cpu.name}</strong> · Охлад: <strong>${selected.cooler.name}</strong></div>
      <div>GPU: <strong>${selected.gpu.name}</strong></div>
      <div>Плата: <strong>${selected.mobo.name}</strong> · ОЗУ: <strong>${selected.ram.name}</strong></div>
      <div>Диски: <strong>${selected.storage.name}</strong> · БП: <strong>${selected.psu.name}</strong></div>
      <div>Корпус: <strong>${selected.case.name}</strong> · <strong>${selected.desk.name}</strong> · <strong>${selected.chair.name}</strong></div>
      <div>Монитор: <strong>${selected.monitor.name}</strong> · <strong>${selected.lightbar.name}</strong> · Декор: <strong>${selected.decor.name}</strong></div>
      <div>Сетап: <strong>${selected.keyboard.name}</strong> · <strong>${selected.mouse.name}</strong></div>
      <div>Аудио и камера: <strong>${selected.headset.name}</strong> · <strong>${selected.mic.name}</strong> · <strong>${selected.speaker.name}</strong> · <strong>${selected.webcam.name}</strong></div>
      <div>Контроллер и коврик: <strong>${selected.controller.name}</strong> · <strong>${selected.pad.name}</strong> · Слоты: <strong>A</strong> (${priceA}) vs <strong>B</strong> (${priceB})</div>
    `;
  }

  const totalRub = Object.values(selected).reduce((sum, part) => sum + (part?.price || 0), 0);
  const totalEl = document.getElementById('total-price');
  if (totalEl) totalEl.textContent = formatPrice(totalRub);
  updateBudgetStatus(totalRub);

  deskMat.color.setHex(selected.desk.color);
  const isWoodDesk = selected.desk.id === 'desk-walnut' || selected.desk.id === 'desk-light';
  deskMat.map = isWoodDesk ? woodTex : metalTex;
  deskMat.bumpMap = isWoodDesk ? woodTex : metalTex;
  deskMat.roughness = isWoodDesk ? 0.62 : 0.42;
  deskMat.metalness = isWoodDesk ? 0.04 : 0.22;
  deskMat.needsUpdate = true;

  chairGroup.visible = Boolean(selected.chair?.visible);
  chairMat.color.setHex(selected.chair?.color || 0x181c26);
  chairAccentMat.color.setHex(selected.chair?.accent || 0x38bdf8);
  chairAccentMat.emissive.setHex(selected.chair?.accent || 0x38bdf8);

  decorGroup.visible = Boolean(selected.decor?.visible);
  decorMat.color.setHex(selected.decor?.color || 0xfbbf24);
  decorMat.emissive.setHex(selected.decor?.color || 0xfbbf24);

  glassPanel.visible = glassSide;
  controls.autoRotate = autoRotate;

  const isAio = selected.cooler.type === 'aio';
  airCoolerGroup.visible = !isAio;
  aioGroup.visible = isAio;
  coolerMat.color.setHex(selected.cooler.color);
  airCoolerGroup.scale.setScalar(selected.cooler.size || 1);
  aioRadiator.scale.x = selected.cooler.size || 1;

  storageMat.color.setHex(selected.storage.color);
  nvmeDrive.visible = selected.storage.kind === 'nvme' || selected.storage.kind === 'combo';
  sataOrHddDrive.visible =
    selected.storage.kind === 'ssd' ||
    selected.storage.kind === 'hdd' ||
    selected.storage.kind === 'combo';
  sataOrHddDrive.scale.y = selected.storage.kind === 'hdd' || selected.storage.kind === 'combo' ? 1.5 : 0.7;

  if (!rainbow) {
    accentMat.color.setHex(selected.gpu.color);
    accentMat.emissive.setHex(selected.gpu.color);
    accentMat.emissiveIntensity = 0.55;
  }
  gpuGroup.scale.x = selected.gpu.lengthScale || 1;
  caseMat.color.setHex(selected.case.color);

  if (!rainbow) {
    const caseAccentHex = selected.case.accent || 0xf5b041;
    caseAccentMat.color.setHex(caseAccentHex);
    caseAccentMat.emissive.setHex(caseAccentHex);
    caseAccentMat.emissiveIntensity = 0.5;
  }

  const isCompactCase = selected.case.supports.length === 1 && selected.case.supports[0] === 'mATX';
  const caseHeightScale = isCompactCase ? 0.88 : 1.0;
  backPanel.scale.y = caseHeightScale;
  glassPanel.scale.y = caseHeightScale;
  topPanel.position.y = 2.06 * caseHeightScale;
  topMeshInsert.position.y = 2.1 * caseHeightScale;

  const ramColor = selected.ram.ram === 'DDR5' ? 0xf5b041 : selected.ram.ram === 'DDR4' ? 0x38bdf8 : 0x94a3b8;
  ramStick1.material.color.setHex(ramColor);
  ramStick2.material.color.setHex(ramColor);

  monitorFrame.scale.set(selected.monitor.size, selected.monitor.size, 1);
  monitorDisplay.scale.set(selected.monitor.size, selected.monitor.size, 1);
  monitorScreenGlow.color.setHex(selected.monitor.glow || 0xf5b041);
  monitorScreenGlow.intensity = nightMode ? 1.15 : 0.55;
  if (!hasCustomImage) {
    drawWallpaper(wallpaperId);
  }

  lightBarMesh.visible = selected.lightbar.intensity > 0;
  lightBarMesh.position.y = 1.12 + 0.56 * selected.monitor.size;
  lightBarMat.color.setHex(selected.lightbar.color);
  lightBarMat.emissive.setHex(selected.lightbar.color);
  lightBarMat.emissiveIntensity = selected.lightbar.intensity;
  lightBarSpot.color.setHex(selected.lightbar.color);
  lightBarSpot.intensity = selected.lightbar.intensity;

  webcam.visible = Boolean(selected.webcam?.visible);
  webcam.position.set(0, 1.19 + 0.56 * selected.monitor.size, 0.03);

  kbGroup.scale.x = selected.keyboard.width;
  kbMat.color.setHex(selected.keyboard.color);
  kbLedMat.color.setHex(selected.keyboard.led);
  kbLedMat.emissive.setHex(selected.keyboard.led);

  mouseMat.color.setHex(selected.mouse.color);
  mouseLedMat.color.setHex(selected.mouse.led);
  mouseLedMat.emissive.setHex(selected.mouse.led);

  headsetGroup.visible = selected.headset.visible;
  hsBodyMat.color.setHex(selected.headset.color);
  hsAccentMat.color.setHex(selected.headset.accent);
  hsAccentMat.emissive.setHex(selected.headset.accent);

  micGroup.visible = selected.mic.visible;
  micBodyMat.color.setHex(selected.mic.color);
  micLedMat.color.setHex(selected.mic.led);
  micLedMat.emissive.setHex(selected.mic.led);

  speakerGroup.visible = selected.speaker.visible;
  spkMat.color.setHex(selected.speaker.color);
  spkLedMat.color.setHex(selected.speaker.led);
  spkLedMat.emissive.setHex(selected.speaker.led);

  controllerGroup.visible = selected.controller.visible;
  ctrlBodyMat.color.setHex(selected.controller.color);
  ctrlAccentMat.color.setHex(selected.controller.accent);
  ctrlAccentMat.emissive.setHex(selected.controller.accent);

  padMat.color.setHex(selected.pad.color);
  pad.scale.x = (selected.pad.width || 2.5) / 2.5;

  deskLedStrip.visible = selected.led.intensity > 0;
  deskLedMat.color.setHex(selected.led.color);
  deskLedMat.emissive.setHex(selected.led.color);
  deskLedMat.emissiveIntensity = selected.led.intensity;
  deskGlowLight.color.setHex(selected.led.color);
  deskGlowLight.intensity = selected.led.intensity;

  saveState();
}

function renderAll() {
  renderTabs();
  renderPartList();
  renderSummaryAnd3D();
}

// --- АВТООБНОВЛЕНИЕ КУРСА ВАЛЮТ (RUB / KZT / USD) ---
async function updateLiveCurrencyRates() {
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/RUB');
    if (!res.ok) return;
    const data = await res.json();
    if (data?.rates?.KZT && data?.rates?.USD) {
      CURRENCIES.KZT.rate = data.rates.KZT;
      CURRENCIES.USD.rate = data.rates.USD;
      syncBudgetInputDisplay();
      renderAll();
    }
  } catch (err) {
    console.warn('Не удалось обновить курсы валют, используются базовые.', err);
  }
}

syncBudgetInputDisplay();
renderAll();
updateLiveCurrencyRates();
requestAnimationFrame(syncRendererSize);

try {
  const savedScreen = localStorage.getItem(SCREEN_STORAGE_KEY);
  if (savedScreen) applyCustomMonitorImage(savedScreen);
} catch {}
