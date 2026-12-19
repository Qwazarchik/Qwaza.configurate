// Логика выбора комплектующих
document.addEventListener('DOMContentLoaded', () => {
  const gpuSelect = document.getElementById('gpu');
  const cpuSelect = document.getElementById('cpu');
  
  gpuSelect.addEventListener('change', (e) => {
    console.log('Выбрана видеокарта:', e.target.value);
    // Сюда в будущем подключается вызов функции Three.js для замены 3D-модели
  });
  
  cpuSelect.addEventListener('change', (e) => {
    console.log('Выбран процессор:', e.target.value);
  });
});