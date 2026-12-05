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
    if (book.complete) complete++;
    else if (book.visited) active++;
    row.querySelector('[data-status]')!.textContent =
      book.complete ? 'Разобран' : book.visited ? 'В работе' : 'Ещё не открыт';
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
  const opened = steps.filter(step => b.steps[step.dataset.step!]).length;
  showNumber('[data-lesson-opened]', opened);
  showNumber('[data-lesson-hints]', hintCount(b));
  const bar = document.querySelector<HTMLProgressElement>('[data-lesson-bar]');
  if (bar) bar.value = opened;
  drawProgress();
  document.dispatchEvent(new Event('textbook:progress'));
}
function change(fn:(b:RecordBook)=>void){
  if(!slug)return;
  update(slug,b=>{
    fn(b);
    const practice=forms.filter(f=>!f.closest('[data-step]'));
    b.complete=(steps.length+practice.length>0) && steps.every(s=>Boolean(b.steps[s.dataset.step!])) &&
      practice.every(f=>b.attempts[f.dataset.answer!]?.some(a=>a.ok));
  });
  refresh(record(slug));
}
function feedback(form:HTMLFormElement,value:string,ok:boolean){
  const messages:string[]=JSON.parse(form.dataset.feedback!);
  const specific=form.querySelector('input[type=radio]')?messages[Number(value)]:undefined;
  const out=form.querySelector('output')!;
  out.textContent=(ok?'Верно. ':'Пока неверно. ')+(specific ?? (ok?'':form.dataset.retry));
  out.dataset.result=ok?'right':'wrong';
}
if(slug){
  for(const form of forms){
    const id=form.dataset.answer!;
    const last=record(slug).attempts[id]?.at(-1);
    if(last){
      for(const input of select<HTMLInputElement>('input',form)){
        if(input.type==='radio') input.checked=input.value===last.value;
        else input.value=last.value;
      }
      feedback(form,last.value,last.ok);
    }
    form.addEventListener('submit',event=>{
      event.preventDefault();
      const raw=String(new FormData(form).get('response')??'').trim();
      const normalized=raw.replace(',','.');
      if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(normalized)||!Number.isFinite(Number(normalized))){
        form.querySelector('output')!.textContent='Введите число, например 2,5.';return;
      }
      const ok=Math.abs(Number(normalized)-Number(form.dataset.key))<=Number(form.dataset.tolerance)+Number.EPSILON*Math.abs(Number(form.dataset.key));
      const step=form.closest<HTMLElement>('[data-step]');
      change(b=>{(b.attempts[id]??=[]).push({value:raw,ok,at:Date.now()});if(step)b.steps[id]??='attempt';});
      feedback(form,raw,ok);tone(ok?'right':'wrong');
    });
  }
  for(const step of steps)step.querySelector('[data-direct]')!.addEventListener('click',()=>{
    change(b=>{b.steps[step.dataset.step!]='direct';});tone();
  });
  for(const panel of select('[data-guess]'))panel.addEventListener('change',e=>{
    change(b=>{b.guesses[panel.dataset.guess!]??=Number((e.target as HTMLInputElement).value);});tone();
  });
  for(const panel of select('[data-hints]'))panel.querySelector('button')!.addEventListener('click',()=>{
    change(b=>{const marks=b.hints[panel.dataset.hints!]??=[];if(marks.length<panel.querySelectorAll('li').length)marks.push(Date.now());});tone();
  });
  change(b=>{b.visited=true;});
}
for(const link of select<HTMLAnchorElement>('.step-meta a'))link.addEventListener('click',()=>{
  const target=document.getElementById(decodeURIComponent(link.hash.slice(1)));
  const details=target?.closest('details');if(details)details.open=true;
});
drawProgress();
window.addEventListener('pageshow',()=>slug?refresh(record(slug)):drawProgress());
window.addEventListener('storage',()=>slug?refresh(record(slug)):drawProgress());
