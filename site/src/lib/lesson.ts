import { checkAnswer, gradeTasks, type AnswerRule, type Verdict } from './answer';
import {record,update,type RecordBook} from './storage';
import {tone} from './sound';
const slug=document.body.dataset.lesson;
const select=<T extends Element=HTMLElement>(s:string,root:ParentNode=document)=>Array.from(root.querySelectorAll<T>(s));
const steps=select('[data-step]');
const forms=select<HTMLFormElement>('form[data-answer]');
function showNumber(selector: string, value: number, root: ParentNode = document) {
  const element = root.querySelector(selector);
  if (element) element.textContent = String(value);
}
function hintCount(book: RecordBook) {
  return Object.values(book.hints).reduce((sum, hints) => sum + hints.length, 0);
}
function drawProgress() {
  let active = 0;
  let complete = 0;
  for (const row of select('[data-record]')) {
    const book = record(row.dataset.record!);
    const done = book.practice && book.complete;
    if (done) complete++;
    else if (book.visited) active++;
    row.querySelector('[data-status]')!.textContent =
      done ? 'Разобран' : book.visited ? 'В работе' : 'Ещё не открыт';
    for (const link of select('[data-practice]', row)) {
      const id = link.dataset.practice!;
      const result = book.practice?.[id];
      const hints = book.hints[id]?.length ?? 0;
      const state = result === true ? 'верно' : result === false ? 'проверьте ответ' :
        book.visited && !book.practice ? 'откройте для проверки' : 'нет ответа';
      link.querySelector('[data-state]')!.textContent = state + (hints ? ' · с подсказкой' : '');
    }
    showNumber('[data-count]', hintCount(book), row);
    showNumber('[data-direct-count]', Object.values(book.steps).filter(mode => mode === 'direct').length, row);
    const bar = row.querySelector('progress');
    if (bar) {
      bar.value = Math.min(Object.keys(book.steps).length, bar.max);
      showNumber('[data-opened]', bar.value, row);
    }
  }
  showNumber('[data-course-active]', active);
  showNumber('[data-course-complete]', complete);
}
function refresh(b:RecordBook){
  let precedingOpen=true;
  for(const [i,step] of steps.entries()){
    const mode=b.steps[step.dataset.step!];
    step.hidden=!precedingOpen;
    precedingOpen &&= Boolean(mode);
    step.querySelector<HTMLElement>('[data-explanation]')!.hidden=!mode;
    step.querySelector<HTMLButtonElement>('[data-direct]')!.hidden=Boolean(mode);
    step.querySelector('[data-number]')!.textContent='Шаг '+(i+1)+(mode==='direct'?' (вы открыли объяснение)':'');
  }
  for(const panel of select('[data-guess]')){
    const index=b.guesses[panel.dataset.guess!];
    for(const input of select<HTMLInputElement>('input',panel)){
      input.checked=Number(input.value)===index;
      input.disabled=index!==undefined;
    }
    const original=panel.querySelector('[data-original]');
    if(original){
      const options=JSON.parse(panel.querySelector<HTMLTemplateElement>('template')!.content.textContent!);
      original.textContent=index===undefined?'В начале вы пропустили этот вопрос.':('Вы выбрали «'+options[index]+'». '+(Number(panel.dataset.correct)===index?'Вы были правы.':'Теперь сравните свой ответ с объяснением.'));
    }
  }
  for(const panel of select('[data-hints]')){
    const count=b.hints[panel.dataset.hints!]?.length ?? 0;
    const items=select('li',panel);
    items.forEach((item,i)=>item.hidden=i>=count);
    panel.querySelector('button')!.hidden=count>=items.length;
    panel.querySelector('[data-hint-count]')!.textContent='Открыто '+count+' из '+items.length;
  }
  showNumber('[data-solved]', Object.values(b.practice ?? {}).filter(Boolean).length);
  const opened = steps.filter(step => b.steps[step.dataset.step!]).length;
  showNumber('[data-lesson-opened]', opened);
  showNumber('[data-lesson-hints]', hintCount(b));
  const bar = document.querySelector<HTMLProgressElement>('[data-lesson-bar]');
  if (bar) bar.value = opened;
  drawProgress();
  document.dispatchEvent(new Event('textbook:progress'));
}
const rules = new Map(forms.map(form => [form, JSON.parse(form.dataset.rule!) as AnswerRule]));
const practice = forms.filter(form => !form.closest('[data-step]'));

function change(fn:(b:RecordBook)=>void){
  if(!slug)return;
  update(slug,b=>{
    fn(b);
    // Re-evaluate legacy answers without overwriting historical attempts or their timestamps.
    const tasks = gradeTasks(practice.map(form => {
      const last = b.attempts[form.dataset.answer!]?.at(-1);
      const result = last ? checkAnswer(last.value, rules.get(form)!) === 'right' : null;
      return { task: form.dataset.task!, result };
    }));
    b.practice = tasks;
    b.complete = steps.length + practice.length > 0 && steps.every(s => Boolean(b.steps[s.dataset.step!])) &&
      Object.values(tasks).every(Boolean);
  });
  refresh(record(slug));
}

function bindAnswer(form: HTMLFormElement) {
  const id = form.dataset.answer!;
  const rule = rules.get(form)!;
  const output = form.querySelector('output')!;
  const input = form.querySelector<HTMLInputElement>('input[type=text]');
  const messages: string[] = JSON.parse(form.dataset.feedback!);
  function show(value: string, verdict: Verdict) {
    const responses = {
      right: 'Верно.',
      wrong: 'Пока неверно. Проверьте вычисления и единицы.',
      invalid: 'Введите число без единиц, например 2,5.',
      negative: 'Модуль не может быть отрицательным.',
      positive: 'Здесь нужно число больше нуля.',
      round: rule.decimals === 0 ? 'Округлите ответ до целого числа.'
        : rule.decimals === 3 ? 'Округлите ответ до тысячных.'
        : 'Проверьте округление по условию.',
    };
    const explanation = input ? '' : messages[Number(value)];
    output.textContent = explanation ? (verdict === 'right' ? 'Верно. ' : 'Пока неверно. ') + explanation : responses[verdict];
    output.dataset.result = verdict === 'right' ? 'right' : 'wrong';
  }

  const last = record(slug!).attempts[id]?.at(-1);
  output.textContent = '';
  if (last) {
    if (input) input.value = last.value;
    else for (const option of select<HTMLInputElement>('input', form)) option.checked = option.value === last.value;
    show(last.value, checkAnswer(last.value, rule));
  }
  form.addEventListener('input', () => {
    output.textContent = '';
    delete output.dataset.result;
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const value = (input?.value ?? form.querySelector<HTMLInputElement>('input:checked')?.value ?? '').trim();
    const verdict = checkAnswer(value, rule);
    show(value, verdict);
    if (verdict === 'invalid') return;
    const ok = verdict === 'right';
    const step = form.closest<HTMLElement>('[data-step]');
    change(b => {
      (b.attempts[id] ??= []).push({ value, ok, at: Date.now() });
      if (step) b.steps[id] ??= 'attempt';
    });
    tone(ok ? 'right' : 'wrong');
  });
  // The static page must not submit answers, even if the module fails to load.
  form.querySelector('fieldset')!.disabled = false;
  form.querySelector('button')!.disabled = false;
}

if(slug){
  for (const form of forms) bindAnswer(form);
  for(const step of steps)step.querySelector('[data-direct]')!.addEventListener('click',()=>{
    change(b=>{b.steps[step.dataset.step!]='direct';});tone();
  });
  for(const panel of select('[data-guess]'))panel.addEventListener('change',e=>{
    change(b=>{b.guesses[panel.dataset.guess!]??=Number((e.target as HTMLInputElement).value);});tone();
  });
  for(const panel of select('[data-hints]')){
    panel.querySelector<HTMLElement>('.hints-bar')!.hidden = false;
    panel.querySelector('button')!.addEventListener('click',()=>{
      change(b => {
        const marks = b.hints[panel.dataset.hints!] ??= [];
        if (marks.length < panel.querySelectorAll('li').length) marks.push(Date.now());
      });
      const items = select('li:not([hidden])', panel);
      items.at(-1)?.focus();
      tone();
    });
  }
  change(b=>{b.visited=true;});
}
for(const link of select<HTMLAnchorElement>('.step-meta a'))link.addEventListener('click',()=>{
  const target=document.getElementById(decodeURIComponent(link.hash.slice(1)));
  const details=target?.closest('details');if(details)details.open=true;
});
drawProgress();
window.addEventListener('pageshow',()=>slug?refresh(record(slug)):drawProgress());
window.addEventListener('storage',()=>slug?refresh(record(slug)):drawProgress());
