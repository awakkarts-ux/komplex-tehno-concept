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
    {"id":"km-5","code":"КМ-5","type":"heat","alias":"km-5","manufacturer":"ООО «ТБН Энергосервис»","interval":"4 года","photo":"img/verification/meter-1.jpg","lead":"КМ-5 — комплектный (совмещённый) электромагнитный теплосчётчик для коммерческого учёта тепловой энергии в открытых, закрытых и тупиковых системах теплоснабжения, а также в системах ГВС и ХВС. Выпускается в модификациях КМ-5-1…КМ-5-7, а также в версиях КМ-5-6И, КМ-5-Б1 и КМ-5-Б3."},
    {"id":"tsk-tk","code":"ТСК-ТК","type":"heat","alias":"tsk-tk","manufacturer":"ООО «ИВТрейд»","interval":"4 года","photo":"img/verification/meter-2.png","lead":"ТСК-ТК — составной теплосчётчик (прибор учёта тепла) для измерения и регистрации параметров теплоносителя (температуры, давления, расхода), количества теплоносителя и тепловой энергии в открытых и закрытых водяных системах теплопотребления, водоснабжения и водоотведения."},
    {"id":"tsk-prem","code":"ТСК-ПРЭМ","type":"heat","alias":"tsk-prem","manufacturer":"ООО «ИВТрейд»","interval":"4 года","photo":"img/verification/meter-3.jpg","lead":"ТСК-ПРЭМ — составной теплосчётчик (прибор учёта тепла) для измерения и регистрации параметров: тепловой энергии, тепловой мощности, объёма, массы, объёмного расхода, температуры, разности температур и избыточного давления теплоносителя в открытых и закрытых водяных системах теплопотребления, водоснабжения и водоотведения."},
    {"id":"encont","code":"ЭНКОНТ","type":"heat","alias":"encont","manufacturer":"ООО «Эй-Си Электроникс»","interval":"4 года","photo":"img/verification/meter-4.jpg","lead":"ЭНКОНТ — ультразвуковой теплосчётчик-регистратор для коммерческого учёта тепловой энергии и теплоносителя в системах теплоснабжения и теплопотребления. Обслуживает до четырёх трубопроводов и поддерживает два независимых контура расчёта — один прибор закрывает узел целиком: и на источнике теплоты, и у потребителя."},
    {"id":"tem-104","code":"ТЭМ-104","type":"heat","alias":"tem-104","manufacturer":"ООО «Энергосберегающая компания «ТЭМ»","interval":"4 года","photo":"img/verification/meter-5.png","lead":"ТЭМ-104 — многоканальный составной теплосчётчик (прибор учёта тепла) для измерений и регистрации объёмного и массового расхода, температур и избыточного давления теплоносителя, количества (массы и объёма) теплоносителя и потребленной (отпущенной) тепловой энергии в водяных системах теплопотребления (теплоснабжения)."},
    {"id":"is-tmk-n","code":"ИС.ТМК-Н","type":"heat","alias":"is-tmk-n","manufacturer":"ООО «ТехПромСервис»","interval":"4 года (зависит от комплектации)","photo":"img/verification/meter-6.jpg","lead":"ИС.ТМК-Н — система измерительная тепловой энергии и теплоносителя (составной прибор учёта тепла) для измерений расхода, избыточного давления, температуры и разности температур теплоносителя и вычисления тепловой энергии в водяных системах теплоснабжения."},
    {"id":"vis-t1","code":"ВИС.Т1","type":"heat","alias":"vis-t1","manufacturer":"ЗАО «НПО «Тепловизор»","interval":"5 лет (зависит от класса точности)","photo":"img/verification/meter-7.png","lead":"ВИС.Т1 — многоканальный составной теплосчётчик (прибор учёта тепла) для измерения и коммерческого учёта тепловой энергии (количества теплоты), параметров и расхода теплоносителя в системах теплоснабжения и водоснабжения."},
    {"id":"mkts","code":"МКТС","type":"heat","alias":"mkts","manufacturer":"ООО «Интелприбор»","interval":"4 года","photo":"img/verification/meter-8.jpg","lead":"МКТС — многоканальный составной теплосчётчик (прибор учёта тепла) для измерения и учёта тепловой энергии, объёмного и массового расхода, объёма и массы, температуры и давления теплоносителя в открытых и закрытых системах водяного теплоснабжения, теплопотребления и теплоотведения."},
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
        return simplify([model.code, model.alias, model.manufacturer, categories[model.type].kind].join(' ')).includes(term);
      });
      rows.replaceChildren();
      for (const model of visible) {
        const url = new URLSearchParams({ id: model.id });
        if (type) url.set('type', type);
        if (query.value.trim()) url.set('q', query.value.trim());
        const href = 'poverka-model.html?' + url;
        const row = document.createElement('tr');
        row.innerHTML = '<th scope="row"><a class="vc-device" href="' + href + '"><img src="' + (model.photo || imagePath(model.type)) + '" alt="">' + model.code + '</a></th><td>' + categories[model.type].kind + (model.manufacturer ? '<small>' + model.manufacturer + '</small>' : '') + '</td><td>' + (model.interval || 'По паспорту') + '</td><td><a class="vc-open" href="' + href + '" aria-label="Открыть карточку ' + model.code + '">' + mark + '</a></td>';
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

  if (model.id === 'km-5') {
    const back = catalogHref(type, params.get('q') || '');
    document.title = 'Поверка теплосчётчика КМ-5 · Комплекс-Техно';
    const dialog = byId('consult');
    byId('consult-title').textContent = 'Узнать цену и сроки';
    dialog.querySelector('p').textContent = 'Чтобы подготовить смету, пришлите фото шильды или паспорт прибора на почту либо позвоните нам. Мы оперативно рассчитаем стоимость и сроки поверки.';
    const email = dialog.querySelector('a[href^="mailto"]');
    email.href = 'mailto:teplo@com-t.ru?subject=Поверка%20КМ-5';
    email.textContent = 'teplo@com-t.ru';
    page.replaceChildren(byId('km-template').content.cloneNode(true));
    page.querySelectorAll('[data-vc-back]').forEach(link => link.href = back);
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
  image.src = model.photo || imagePath(model.type);
  if (model.photo) {
    image.alt = model.code;
    page.querySelector('figcaption').textContent = model.manufacturer;
    byId('vc-model-type').textContent = 'Межповерочный интервал — ' + model.interval;
  }
  page.querySelectorAll('[data-vc-contact]').forEach(link => link.href = mailto(model.code));
  page.querySelector('[data-vc-back]').href = returnHref;
  category.checks.forEach(check => {
    const item = document.createElement('li');
    item.textContent = check;
    byId('vc-model-checks').append(item);
  });
})();
