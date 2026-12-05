export type Attempt = { value:string; ok:boolean; at:number };
export interface RecordBook {
  visited:boolean;
  complete:boolean;
  guesses:Record<string,number>;
  attempts:Record<string,Attempt[]>;
  steps:Record<string,'attempt'|'direct'>;
  hints:Record<string,number[]>;
}
const prefix='ddphys.textbook.v1.';
const memory=new Map<string,string>();
export function read(key:string):string|null {
  try { return localStorage.getItem(prefix+key) ?? memory.get(key) ?? null; }
  catch { return memory.get(key) ?? null; }
}
export function write(key:string,value:string) {
  memory.set(key,value);
  try { localStorage.setItem(prefix+key,value); } catch { /* Current tab keeps working. */ }
}
export function record(slug:string):RecordBook {
  const empty:RecordBook={visited:false,complete:false,guesses:{},attempts:{},steps:{},hints:{}};
  try { return {...empty,...JSON.parse(read('lesson.'+slug) ?? '{}')}; } catch {return empty;}
}
export function update(slug:string, change:(book:RecordBook)=>void) {
  const book=record(slug);
  change(book);
  write('lesson.'+slug,JSON.stringify(book));
}
