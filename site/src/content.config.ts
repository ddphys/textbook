import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod';
import { glob, file } from 'astro/loaders';

// Задачник (решение владельца 2026-12-13): раздел → очаг → идея → задача.
// Порядок заполнения и требования — docs/tasks/15-chatgpt-zadachnik.md.
const razdel = z.enum(['mehanika', 'termodinamika', 'elektrodinamika', 'optika', 'kvantovaya', 'drugoe']);
// id записи — имя файла как есть: коды идей пишутся заглавными (E-NODE).
const asIs = ({ entry }: { entry: string }) => entry.replace(/\.md$/, '');
const svg = z.string().regex(/^[0-9a-z-]+\.svg$/, 'Рисунок — SVG из site/public/risunki/');

// Один шаг решения и идея, которая в нём нужна. Ключевая — та, без которой
// ученик, уверенно решающий ЕГЭ, застрянет. Базовая — обычный школьный шаг.
const shag = z.object({
  shag: z.string().min(10),
  ideya: reference('idei'),
  rol: z.enum(['klyuchevaya', 'bazovaya']),
});

const proverka = z.object({
  vopros: z.string(),
  znachenie: z.number(),
  edinica: z.string().optional(),
  okruglenie: z.number().int().min(0).optional(),
  // Частые неверные ответы и их причина: для подсказки по конкретной ошибке.
  oshibki: z.array(z.object({ znachenie: z.number(), prichina: z.string() })).default([]),
});

const istochnik = z.discriminatedUnion('vid', [
  // Настоящая задача олимпиады. id файла — как в materials/shag-v-budushchee/text/index.md.
  z.object({
    vid: z.literal('mgtu'),
    sezon: z.string().regex(/^\d{4}\/\d{2}$/),
    profil: z.string(),
    variant: z.string(),
    nomer: z.number().int().positive(),
    bally: z.number().int().positive().nullable(),
    ssylka: z.string().url(),
    stranica: z.number().int().positive().optional(),
    fajl: z.string().optional(),
  }),
  // Максимально похожая: другая олимпиада или наша переделка задачи МГТУ.
  z.object({
    vid: z.literal('pohozhaya'),
    pohozha_na: reference('zadachi'),
    otkuda: z.string(),
    ssylka: z.string().url().optional(),
    chto_izmeneno: z.string(),
  }),
  // Учебная ступень лесенки: одно умение, ведёт к настоящей задаче.
  z.object({
    vid: z.literal('uchebnaya'),
    vedyot_k: reference('zadachi'),
    stupen: z.number().int().positive(),
    umenie: z.string(),
  }),
  // Дополнительная: сверх уровня олимпиады или на соседнюю идею.
  z.object({
    vid: z.literal('dop'),
    otkuda: z.string(),
    ssylka: z.string().url().optional(),
  }),
]);

export const collections = {
  razvoroty: defineCollection({
    loader: glob({ pattern: ['**/*.mdx', '!**/_*.mdx'], base: './src/content/razvoroty' }),
    schema: z.object({ title: z.string(), section: z.string(), intro: z.string(), technique: z.string().optional(), order: z.number().int() }),
  }),
  ochagi: defineCollection({
    loader: file('./src/content/ochagi.json'),
    schema: z.object({ nazvanie: z.string().max(40), razdel, opisanie: z.string().max(200) }),
  }),
  idei: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/idei', generateId: asIs }),
    schema: z.object({
      nazvanie: z.string().max(50),
      ochag: reference('ochagi'),
      umenie: z.string().max(200),
      // Вопрос в одну строку, по которому видно, есть ли у ученика это умение.
      proverochnyj_vopros: z.string().max(200),
      baza_ege: z.boolean(),
      primer: reference('zadachi').optional(),
      svyazi: z.array(reference('idei')).default([]),
      // Ссылки на объяснения вне сайта: занятия владельца, видео, пособия. Заполняет владелец.
      obyasnenie: z.array(z.object({ nazvanie: z.string(), ssylka: z.string().url() })).default([]),
    }),
  }),
  zadachi: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/zadachi', generateId: asIs }),
    schema: z.object({
      nazvanie: z.string().max(80),
      razdel,
      istochnik,
      // Совпадающие постановки из индекса: отдельных файлов у них нет.
      dubli: z.array(z.string()).default([]),
      tekst: z.enum(['doslovno', 'net']),
      risunki: z.array(z.object({ fajl: svg, chto: z.enum(['uslovie', 'reshenie']) })).default([]),
      // Раскладка на идеи. Пусто, пока задача только перенесена.
      razbor: z.array(shag).max(8).default([]).refine(
        steps => steps.filter(s => s.rol === 'klyuchevaya').length <= 2,
        'Не больше двух ключевых идей на задачу',
      ),
      // true, если отдельного «Ответа» в источнике нет и otvet_oficialnyj собран из конечных выражений решения.
      otvet_iz_resheniya: z.boolean().default(false),
      otvet_oficialnyj: z.string().optional(),
      // Официальное решение дословно, если оно есть в источнике.
      reshenie_oficialnoe: z.string().optional(),
      kriterii: z.array(z.object({ opisanie: z.string(), bally: z.number().int() })).default([]),
      proverka: z.array(proverka).default([]),
      pometki: z.string().optional(),
      // Подозрение на ошибку официальных материалов. Не исправлять: порядок проверки — в AGENTS.md.
      podozrenie: z.string().optional(),
    }),
  }),
};
