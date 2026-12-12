const objectTypes = document.querySelectorAll('.vf-switch button');
for (const type of objectTypes) {
  type.addEventListener('click', () => {
    for (const button of objectTypes) {
      button.setAttribute('aria-pressed', String(type === button));
      document.getElementById(button.getAttribute('aria-controls')).hidden = type !== button;
    }
  });
}

const deadline = document.querySelector('#deadline');
const dates = document.querySelectorAll('.vf-calendar li b');
const initialLabels = Array.from(dates, node => node.textContent);
const notice = document.querySelector('.vf-notice');
const format = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
});

deadline.addEventListener('input', () => {
  const end = deadline.valueAsDate;
  notice.hidden = true;
  if (!end || !deadline.validity.valid) {
    dates.forEach((node, i) => { node.textContent = initialLabels[i]; });
    return;
  }
  [42, 30, 0].forEach((days, i) => {
    const date = new Date(end);
    date.setUTCDate(date.getUTCDate() - days);
    dates[i].textContent = format.format(date);
  });
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const remaining = (end.getTime() - today) / 86400000;
  if (remaining < 42) {
    notice.hidden = false;
    notice.textContent = remaining < 0
      ? 'Указанный срок прошёл. Свяжитесь с инженером, чтобы согласовать дальнейшие действия.'
      : 'До указанной даты меньше шести недель. Уточните у инженера ближайший срок работ.';
  }
});
