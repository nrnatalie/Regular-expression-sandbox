document.getElementById('test-btn').addEventListener('click', () => { 
  const patternInput = document.getElementById('pattern').value;
  const testStringEl = document.getElementById('test-string');
  const resultEl = document.getElementById('result');

  // Получаем выбранные флаги
  let flags = '';
  if (document.getElementById('i').checked) flags += 'i';
  if (document.getElementById('g').checked) flags += 'g';

  // Получаем тестовую строку из контентедитабл
  const testString = testStringEl.textContent;

  try {
    // Создаем регулярное выражение
    const regex = new RegExp(patternInput, flags);

    // Выполняем поиск совпадений
    const matches = testString.match(regex);

    if (matches) {
      resultEl.textContent = `Найдено совпадений: ${matches.length} — ${matches.join(', ')}`;
      
      if (flags.includes('g')) {
        // Подсветим все совпадения в тестовой строке
        // Для подсветки заменим innerHTML с выделением <span>
        const highlighted = testString.replace(regex, match => `<span class="highlight">${match}</span>`);
        testStringEl.innerHTML = highlighted;
      } else {
        // Без флага g подсвечиваем первое совпадение
        const firstIndex = testString.search(regex);
        if (firstIndex !== -1) {
          const before = testString.slice(0, firstIndex);
          const matchText = testString.match(regex)[0];
          const after = testString.slice(firstIndex + matchText.length);
          testStringEl.innerHTML = `${before}<span class="highlight">${matchText}</span>${after}`;
        } else {
          testStringEl.textContent = testString;
        }
      }

    } else {
      resultEl.textContent = 'Совпадений не найдено.';
      testStringEl.textContent = testString; // убираем подсветку, если была
    }

  } catch (e) {
    // Если в паттерне ошибка
    resultEl.textContent = `Ошибка в регулярном выражении: ${e.message}`;
  }
});