// Номер круга из адреса (?round=1..3). Карта двух тем удалена 2026-12-13;
// функция осталась для ссылок доски и демонстрации, сохранённых у учеников.
export function roundNumber() {
  const n = Number(new URLSearchParams(location.search).get('round'));
  return [1,2,3].includes(n) ? n : 0;
}
