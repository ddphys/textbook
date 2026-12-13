import { getCollection } from 'astro:content';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

// Целостность задачника. Astro проверяет ссылки между коллекциями только при выводе
// и при ошибке не останавливает сборку, поэтому проверяем всё явно и падаем.
export async function proveritZadachnik() {
  const [ochagi, idei, zadachi] = await Promise.all([
    getCollection('ochagi'), getCollection('idei'), getCollection('zadachi'),
  ]);
  const has = (list: { id: string }[], id?: string) => !id || list.some(e => e.id === id);
  const errors: string[] = [];
  const need = (ok: boolean, text: string) => { if (!ok) errors.push(text); };

  for (const idea of idei) {
    const d = idea.data;
    need(/^[A-Z]{1,2}-[A-Z0-9]{2,8}$/.test(idea.id), `идея ${idea.id}: код вида E-NODE`);
    need(has(ochagi, d.ochag.id), `идея ${idea.id}: нет очага ${d.ochag.id}`);
    need(has(zadachi, d.primer?.id), `идея ${idea.id}: нет задачи-примера ${d.primer?.id}`);
    for (const s of d.svyazi) need(has(idei, s.id), `идея ${idea.id}: нет связанной идеи ${s.id}`);
  }
  for (const task of zadachi) {
    const d = task.data;
    for (const s of d.razbor) need(has(idei, s.ideya.id), `задача ${task.id}: нет идеи ${s.ideya.id}`);
    const src = d.istochnik;
    if (src.vid === 'pohozhaya') need(has(zadachi, src.pohozha_na.id), `задача ${task.id}: нет задачи ${src.pohozha_na.id}`);
    if (src.vid === 'uchebnaya') need(has(zadachi, src.vedyot_k.id), `задача ${task.id}: нет задачи ${src.vedyot_k.id}`);
    if (src.vid === 'mgtu') need(/^\d{4}-(v\d+|typ\w*|sit\d+)-\d+$/.test(task.id), `задача ${task.id}: id как в индексе`);
    for (const r of d.risunki) {
      need(existsSync(join(process.cwd(), 'public', 'risunki', r.fajl)), `задача ${task.id}: нет файла ${r.fajl}`);
    }
    const body = task.body?.trim() ?? '';
    need(d.tekst === 'doslovno' ? body.length > 20 : body.length === 0, `задача ${task.id}: tekst=${d.tekst}, а условие ${body ? 'есть' : 'пустое'}`);
  }
  if (errors.length) throw new Error('Задачник не прошёл проверку:\n' + errors.join('\n'));
  return { ochagi: ochagi.length, idei: idei.length, zadachi: zadachi.length };
}
