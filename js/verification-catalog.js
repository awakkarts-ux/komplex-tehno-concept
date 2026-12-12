(() => {
  const page = document.querySelector('[data-vc-page]');
  const byId = id => document.getElementById(id);
  const mark = '<svg class="ic" aria-hidden="true"><use href="#chev2"/></svg>';
  const categories = {
    heat: {
      name: 'Теплосчётчики', kind: 'Теплосчётчик',
      checks: ['Работу измерительных каналов в составе прибора', 'Соответствие комплектации описанию типа']
    },
    calc: {
      name: 'Тепловычислители', kind: 'Тепловычислитель',
      checks: ['Приём и обработку сигналов измерительных каналов', 'Соответствие настроек и расчётов методике поверки']
    },
    flow: {
      name: 'Расходомеры', kind: 'Расходомер',
      checks: ['Показания прибора в контрольных точках диапазона', 'Стабильность измерений расхода']
    },
    temp: {
      name: 'Термопреобразователи', kind: 'Термопреобразователь',
      checks: ['Показания при контрольных значениях температуры', 'Согласованность комплекта, если этого требует методика']
    }
  };
  const models = [
    { id: 'tsk71-08', code: 'ТСК71-08', type: 'heat', alias: 'TSK71, ТСК 71', lead: 'Теплосчётчик. Для выбора порядка поверки сверяем исполнение и состав комплекта по паспорту.' },
    { id: 'vkt-7-03', code: 'ВКТ-7-03', type: 'calc', alias: 'VKT-7, BKT-7', lead: 'Тепловычислитель. Для подготовки к поверке сверяем исполнение, заводской номер и сведения об измерительных каналах.' },
    { id: 'us800', code: 'US800', type: 'flow', alias: 'УС800, УС-800, ультразвуковой', lead: 'Ультразвуковой расходомер. Для выбора порядка поверки сверяем исполнение и маркировку измерительного блока.' },
    { id: 'kts-b-pt100', code: 'КТС-Б Pt100', type: 'temp', alias: 'KTS-B, КТС Б, термодатчик', lead: 'Комплект термопреобразователей. Маркировку и состав комплекта сверяем по паспорту.' }
  ];
  const imagePath = type => 'img/verification/' + type + '.svg';
  const params = new URLSearchParams(location.search);
  const type = Object.hasOwn(categories, params.get('type')) ? params.get('type') : '';
  const mailto = code => 'mailto:complex-t@yandex.ru?subject=' + encodeURIComponent('Поверка ' + code);
  const catalogHref = (category, term = '') => {
    const query = new URLSearchParams();
    if (category) query.set('type', category);
    if (term) query.set('q', term);
    return 'poverka-catalog.html' + (query.size ? '?' + query : '');
  };

  if (page.dataset.vcPage === 'catalog') {
    const query = byId('vc-query');
    const rows = byId('vc-rows');
    const count = byId('vc-result-count');
    const table = byId('vc-results');
    const empty = byId('vc-empty');
    const simplify = value => value.toLocaleLowerCase('ru').replace(/[^a-zа-яё\d]+/giu, '');
    query.value = params.get('q') || '';
    byId('vc-result-title').textContent = type ? categories[type].name : 'Все приборы';
    Object.entries({ '': { name: 'Все приборы' }, ...categories }).forEach(([category, data]) => {
      const row = document.createElement('li');
      const link = document.createElement('a');
      const total = document.createElement('small');
      total.textContent = category ? models.filter(model => model.type === category).length : models.length;
      link.textContent = data.name;
      link.href = catalogHref(category);
      if (category === type) link.setAttribute('aria-current', 'true');
      link.append(total);
      row.append(link);
      byId('vc-categories').append(row);
    });
    function updateResults() {
      const term = simplify(query.value);
      const visible = models.filter(model => {
        if (type && model.type !== type) return false;
        return simplify([model.code, model.alias, categories[model.type].kind].join(' ')).includes(term);
      });
      rows.replaceChildren();
      for (const model of visible) {
        const url = new URLSearchParams({ id: model.id });
        if (type) url.set('type', type);
        if (query.value.trim()) url.set('q', query.value.trim());
        const href = 'poverka-model.html?' + url;
        const row = document.createElement('tr');
        row.innerHTML = '<th scope="row"><a class="vc-device" href="' + href + '"><img src="' + imagePath(model.type) + '" alt="">' + model.code + '</a></th><td>' + categories[model.type].kind + '</td><td>По паспорту</td><td><a class="vc-open" href="' + href + '" aria-label="Открыть карточку ' + model.code + '">' + mark + '</a></td>';
        rows.append(row);
      }
      count.textContent = 'Найдено: ' + visible.length;
      table.hidden = !visible.length;
      empty.hidden = Boolean(visible.length);
      empty.querySelector('a').href = type && term ? catalogHref('', query.value.trim()) : catalogHref('');
    }
    query.addEventListener('input', updateResults);
    byId('vc-search').addEventListener('submit', event => event.preventDefault());
    updateResults();
    return;
  }

  const model = models.find(entry => entry.id === params.get('id'));
  if (!model) {
    byId('vc-model-title').textContent = 'Карточка прибора не найдена';
    byId('vc-model-current').textContent = 'Прибор';
    byId('vc-model-type').hidden = true;
    byId('vc-model-layout').hidden = true;
    page.querySelector('.vc-equipment').hidden = true;
    return;
  }

  const category = categories[model.type];
  const returnHref = catalogHref(type, params.get('q') || '');
  const image = byId('vc-model-image');
  document.title = model.code + ' — поверка прибора · Комплекс-Техно';
  byId('vc-model-title').textContent = model.code;
  byId('vc-model-current').textContent = model.code;
  byId('vc-model-type').textContent = category.kind;
  byId('vc-model-lead').textContent = model.lead;
  byId('vc-model-crumb').href = returnHref;
  byId('vc-parameter-code').textContent = model.code;
  byId('vc-parameter-type').textContent = category.kind;
  image.src = imagePath(model.type);
  page.querySelectorAll('[data-vc-contact]').forEach(link => link.href = mailto(model.code));
  page.querySelector('[data-vc-back]').href = returnHref;
  category.checks.forEach(check => {
    const item = document.createElement('li');
    item.textContent = check;
    byId('vc-model-checks').append(item);
  });
})();
