export interface Exercise {
  id: string;
  title: string;
  given: string;
  idea: string;
  source: string;
  from?: number;
  round?: number;
}
export const topics: {slug:string;title:string;field:string;links:Exercise[]}[] = [
  {
    slug:'uslovie-otryva',title:'Условие отрыва',field:'Механика',
    links:[
      {id:'пример-решения', title:'Автомобиль на дуге', given:'R = 40 м. При какой скорости исчезнет контакт с дорогой?', idea:'Проекция сил на радиус', source:'Разбор',round:1},
      {id:'task-most-90',title:'Пологий мост',given:'R = 90 м. Как изменится предельная скорость?',idea:'Изменить радиус, сохранив условие отрыва',source:'Задача 1',from:0,round:2},
      {id:'task-ves-na-mostu',title:'Вес на вершине',given:'1,5 т · 10 м/с · R = 50 м. С какой силой машина давит на мост?',idea:'Найти реакцию до отрыва',source:'Задача 2',from:0},
      {id:'task-mertvaya-petlya',title:'Мёртвая петля',given:'R = 10 м. С какой высоты отпустить тележку внутри петли?',idea:'Изменить направление реакции и учесть энергию',source:'Задача 3',from:1,round:3},
      {id:'task-shayba-na-polusfere',title:'Шайба на полусфере',given:'R = 30 см. На какой высоте шайба отделится от поверхности?',idea:'Связать проекцию тяжести с высотой отрыва',source:'Задача 4',from:1},
    ],
  },
  {
    slug:'potencialy-uzlov',title:'Потенциалы узлов',field:'Постоянный ток',
    links:[
      {id:'board',title:'Три ветви',given:'Источники 12 и 4 В. Как найти токи через одно напряжение?',idea:'Выразить три тока и составить баланс',source:'Разбор',round:1},
      {id:'task-uzly-v1-v',title:'Четыре ветви',given:'Три ЭДС. Что покажут приборы? При каком сопротивлении ток в первой ветви исчезнет?',idea:'Вернуться от узла к участку провода',source:'МГТУ 2025/26 · В1 №2',from:0,round:2},
      {id:'task-uzly-most',title:'Электрический мост',given:'12 В между шинами. Найти ток в перемычке 4 Ом между серединами ветвей.',idea:'Вместо одного неизвестного потенциала ввести два',source:'Задача 3 · авторская',from:0,round:3},
      {id:'task-uzly-v2-a',title:'Обратная полярность',given:'Первый источник перевёрнут. Когда исчезнет ток в четвёртой ветви?',idea:'Пересмотреть знак ЭДС при том же обходе',source:'Учебная версия В2 №2',from:1},
    ],
  },
];
export const rounds=[
  'Стрелка показывает, какой приём переносится в следующую задачу. В каждой ветви можно начать с любого места.',
  'Сначала два разбора. В каждом выберите положительное направление и объясните знак результата.',
  'На следующем занятии восстановите первые уравнения без подсказок. Решите задачи с другим радиусом и с дополнительной ветвью.',
  'Перейдите к петле и электрическому мосту. В первой задаче понадобится ещё один закон, во второй — ещё одно уравнение баланса.',
];
export function destination(topic:number, round:number) {
  const {slug,links} = topics[topic];
  return 'razvoroty/'+slug+'/?round='+round+'#'+links.find(t=>t.round===round)!.id;
}
export function roundNumber() {
  const n = Number(new URLSearchParams(location.search).get('round'));
  return [1,2,3].includes(n) ? n : 0;
}
