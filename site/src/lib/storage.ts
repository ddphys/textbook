export type Attempt = { value:string; ok:boolean; at:number };
export interface RecordBook {
  visited:boolean;
  complete:boolean;
  guesses:Record<string,number>;
  attempts:Record<string,Attempt[]>;
  steps:Record<string,'attempt'|'direct'>;
  hints:Record<string,number[]>;
  // Last submitted answers, grouped by task. Absent until a legacy chapter is revisited.
  practice?:Record<string,boolean | null>;
}
const prefix='ddphys.textbook.v1.';
const memory=new Map<string,string>();
export function read(key:string):string|null {
  if (memory.has(key)) return memory.get(key)!;
  try { return localStorage.getItem(prefix+key); }
  catch { return null; }
}
export function write(key:string,value:string) {
  try {
    localStorage.setItem(prefix+key,value);
    memory.delete(key);
  } catch {
    memory.set(key,value);
    const notice = document.querySelector<HTMLElement>('[data-storage-warning]');
    if (notice) notice.hidden = false;
  }
}

function fields<T>(value: unknown, valid: (item: unknown) => boolean): Record<string,T> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value).filter(([,item]) => valid(item)));
}

export function record(slug:string):RecordBook {
  let raw;
  try { raw = JSON.parse(read('lesson.'+slug) ?? '{}'); }
  catch { raw = {}; }
  return {
    visited: raw?.visited === true,
    complete: raw?.complete === true,
    guesses: fields(raw?.guesses, Number.isInteger),
    steps: fields(raw?.steps, mode => mode === 'attempt' || mode === 'direct'),
    hints: fields(raw?.hints, list => Array.isArray(list) && list.every(Number.isFinite)),
    attempts: fields(raw?.attempts, list => Array.isArray(list) && list.every(a =>
      typeof a?.value === 'string' && typeof a.ok === 'boolean' && Number.isFinite(a.at))),
    practice: raw?.practice ? fields(raw.practice, ok => ok === null || typeof ok === 'boolean') : undefined,
  };
}
export function update(slug:string, change:(book:RecordBook)=>void) {
  const book=record(slug);
  change(book);
  write('lesson.'+slug,JSON.stringify(book));
}
