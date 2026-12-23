// 1. Находим кнопку по её id и все блоки с описаниями услуг.
const button = document.querySelector('#toggle-all');
const services = document.querySelectorAll('#practice details');

// 2. Если хотя бы один блок закрыт, предлагаем раскрыть все.
function updateButton() {
  const closed = document.querySelector('#practice details:not([open])');
  button.textContent = closed ? 'Раскрыть все' : 'Свернуть все';
}

// 3. При нажатии меняем свойство open у каждого блока.
button.addEventListener('click', () => {
  const shouldOpen = document.querySelector('#practice details:not([open])') !== null;
  for (const service of services) {
    service.open = shouldOpen;
  }
});

// 4. Обновляем надпись и при ручном открытии одного направления.
for (const service of services) {
  service.addEventListener('toggle', updateButton);
}

// Показываем кнопку только после запуска скрипта.
updateButton();
button.hidden = false;
