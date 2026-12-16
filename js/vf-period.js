(() => {
  const table = document.querySelector('#intervals .vf-table');
  if (!table) return;

  const panel = document.createElement('div');
  panel.className = 'vfp';
  panel.innerHTML = `
    <div class="vfp-head">
      <h3 class="sv2-h5">Пример расчёта для КМ-5</h3>
      <div role="group" aria-label="Межповерочный интервал">
        <button type="button" value="4">4 года</button>
        <button type="button" value="5">5 лет</button>
        <button type="button" value="6">6 лет</button>
      </div>
    </div>
    <div class="vfp-scale" aria-hidden="true">
      <div class="vfp-line"></div>
      ${Array.from({length:7},(_,i)=>`<span style="left:${100*i/6}%">${2024+i}</span>`).join('')}
    </div>
    <div class="vfp-key">
      <div>Первичная поверка<strong>15 мая 2024</strong></div>
      <div aria-live="polite" aria-atomic="true">Периодическая поверка<strong></strong></div>
    </div>`;
  const buttons = panel.querySelectorAll('button');
  function select(years) {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(+b.value === years)));
    panel.querySelector('h3').textContent = {4:'Пример расчёта для КМ-5',5:'ВИС.Т1 · срок зависит от класса точности',6:'Пример для ультразвукового расходомера'}[years];
    panel.style.setProperty('--until', 100 * years / 6 + '%');
    panel.querySelector('.vfp-key div:last-child strong').textContent = '15 мая ' + (2024 + years);
  }
  buttons.forEach(b => b.addEventListener('click', () => select(+b.value)));
  select(4);
  table.before(panel);
})();

