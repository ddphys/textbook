import { observeScene, type SceneFrame } from './scene-types';
import { crest, criticalSpeed, g, projectile, trajectory, type Position } from './bridge-physics';
import { read, record, write } from './storage';
import { tone } from './sound';

const cx = 290,
  top = 122,
  water = 298;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const fmt = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 });
const xy = (x: number, y: number) => x.toFixed(2) + ' ' + y.toFixed(2);
const roadDepth = (x: number, r: number) => r - Math.sqrt(Math.max(0, r * r - (x - cx) ** 2));

function arc(r: number, y: number, thickness: number) {
  const reach = Math.sqrt(r * r - Math.max(0, r - (376 - y)) ** 2);
  const l = Math.max(-3, cx - reach),
    h = Math.min(723, cx + reach);
  const ends = [l, h].map((x) => y + roadDepth(x, r));
  const edge = 'M' + xy(l, ends[0]) + ' A' + xy(r, r) + ' 0 0 1 ' + xy(h, ends[1]);
  return {
    edge,
    band: edge + ' v' + thickness + ' A' + xy(r, r) + ' 0 0 0 ' + xy(l, ends[0] + thickness) + 'Z',
  };
}

function mount(root: HTMLElement) {
  const cache = new Map<string, Element>();
  function el<T extends Element = SVGElement>(key: string): T {
    if (!cache.has(key)) cache.set(key, root.querySelector('[data-' + key + ']')!);
    return cache.get(key) as T;
  }
  function attr(key: string, name: string, value: string | number) {
    el(key).setAttribute(name, String(value));
  }
  function opacity(key: string, value: number) {
    attr(key, 'opacity', value);
  }
  function label(key: string, value: string) {
    const node = el(key);
    if (node.textContent !== value) node.textContent = value;
  }
  const piers = Array.from(root.querySelectorAll<SVGPathElement>('[data-pier]'));
  const ghosts = Array.from(el('ghosts').children);
  const slider = root.querySelector<HTMLInputElement>('input')!;
  const radii = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-radius]'));
  const controls = el<HTMLElement>('controls');
  const run = el<HTMLButtonElement>('run');
  const inScene = !!root.closest('[data-scene]');
  const slug = document.body.dataset.lesson ?? '';
  const memoryKey = root.dataset.memoryId && 'model.' + slug + '.' + root.dataset.memoryId;
  let manualRadius = inScene ? 90 : 40;
  let manualSpeed = inScene ? 18 : 14;
  if (memoryKey) {
    const [r, v] = (read(memoryKey) ?? '').split(',').map(Number);
    if ([40, 90].includes(r) && Number.isInteger(v) && v >= 0 && v <= 36) {
      manualRadius = r;
      manualSpeed = v;
    }
  }
  let hasPreferences = !!memoryKey && read(memoryKey) !== null;
  const standalone = {
    speed: 14,
    radius: 40,
    lab: 1,
    direction: 1,
    gravity: 1,
    normal: 1,
    graph: 1,
    limit: 1,
    numberAtLimit: 1,
  };
  let frame: SceneFrame = { state: 'lab', reducedMotion: false, values: standalone, target: standalone };
  let geometry = NaN;
  let animation = 0;
  let playing = false;
  let trial: Position | undefined;
  let samples: Position[] = [];
  let trail = '';
  let previousState = '';
  let liveScale = 1;
  let labActive = !inScene;

  function structure(r: number) {
    if (r === geometry) return;
    geometry = r;
    const leftSpan = Math.min(255, 0.69 * r);
    const rightSpan = Math.min(374, 0.69 * r);
    attr('span', 'x', cx - leftSpan - 12);
    attr('span', 'width', leftSpan + rightSpan + 24);
    for (const side of ['left', 'right'] as const) {
      const sign = side === 'left' ? -1 : 1;
      const x = cx + sign * (side === 'left' ? leftSpan : rightSpan);
      const y = top + roadDepth(x, r) + 9;
      const edge = side === 'left' ? -3 : 723;
      attr(
        side + '-bank',
        'd',
        'M' +
          xy(edge, y - 4) +
          'L' +
          xy(x, y) +
          'Q' +
          xy(x - sign * 17, y + 70) +
          ' ' +
          xy(x - sign * 66, water + 8) +
          'L' +
          xy(edge, water + 22) +
          'Z',
      );
      attr(side + '-stone', 'd', 'M' + xy(x, y - 3) + 'h' + sign * 16 + 'v35l' + -sign * 16 + ' -5Z');
    }
    const deck = arc(r, top, 9);
    attr('road', 'd', deck.edge);
    attr('deck', 'd', deck.band);
    attr('hatch', 'd', deck.band);
    attr('dashed-road', 'd', deck.edge);
    const rib = r * 0.82;
    attr('arch', 'd', arc(rib, top + 31, 12).band);
    for (const pier of piers) {
      const x = Number(pier.dataset.pier);
      const start = top + roadDepth(x, r) + 9;
      const end = Math.min(376, top + 31 + roadDepth(x, rib));
      pier.setAttribute(
        'd',
        start > 376 || Math.abs(x - cx) >= r
          ? ''
          : 'M' + xy(x, start) + 'v' + (end - start) + 'h5V' + start + 'Z',
      );
    }
    attr('construction', 'cx', cx);
    attr('construction', 'cy', top + r);
    attr('construction', 'r', r);
    attr('radius-line', 'd', 'M' + xy(cx, top) + 'v' + r);
    attr('center', 'transform', 'translate(' + xy(cx, top + r) + ')');
  }
  function vector(
    key: string,
    alpha: number,
    x: number,
    y: number,
    dx: number,
    dy: number,
    tx: number,
    ty: number,
    morph = 0,
  ) {
    opacity(key, alpha);
    if (!alpha) return;
    const group = el(key);
    const path = group.firstElementChild!,
      text = group.lastElementChild!;
    const len = Math.hypot(dx, dy) || 1;
    const head = Math.min(6, len * 0.35) * (1 - morph);
    const h = head / len,
      ex = x + dx,
      ey = y + dy;
    path.setAttribute(
      'd',
      'M' +
        xy(x, y) +
        'L' +
        xy(ex, ey) +
        'm' +
        xy((-dx + dy * 0.55) * h, (-dy - dx * 0.55) * h) +
        'L' +
        xy(ex, ey) +
        'l' +
        xy((-dx - dy * 0.55) * h, (-dy + dx * 0.55) * h),
    );
    text.setAttribute('x', String(tx));
    text.setAttribute('y', String(ty));
  }
  function pose(p: Position, scale: number) {
    return (
      'translate(' +
      xy(cx + p.x * scale, top + p.y * scale) +
      ') rotate(' +
      (p.angle * 180) / Math.PI +
      ')'
    );
  }
  function paint() {
    const s = frame.values;
    const lab = s.lab || 0,
      circle = s.circle || 0,
      eq = s.equation || 0;
    const r = mix(s.radius, manualRadius, lab);
    const v = mix(s.speed + (s.extra || 0), manualSpeed, lab);
    const rv = mix((550 * r) / 40, 115, circle);
    const scale = rv / r;
    liveScale = scale;
    structure(rv);
    const { normal } = crest(v, r);
    const star = criticalSpeed(r);
    const flight = s.flight || 0;
    const t = 0.77 * flight;
    // The flight vignette starts only after the speed has reached the threshold.
    const airtime = v >= star ? t : 0;
    const angle = (s.travel || 0) * 0.19;
    const pos =
      trial ??
      (airtime
        ? projectile(v, 0, airtime)
        : { x: r * Math.sin(angle), y: r * (1 - Math.cos(angle)), angle, flight: false });
    const x = cx + pos.x * scale,
      y = top + pos.y * scale;
    attr('car', 'transform', pose(pos, scale) + ' scale(' + (1 - 0.48 * circle) + ')');
    opacity('scale', s.scale || 0);
    opacity('circle', circle);
    const detached = pos.flight || (v >= star && !playing);
    opacity('structure', 1 - 0.75 * (trial ? Number(pos.flight) : flight));
    opacity('dashed-road', trial ? Number(pos.flight) : flight);
    const localSpeed = Math.sqrt(v * v + 2 * g * pos.y);
    const dx = localSpeed * 2.7,
      dy = dx * Math.sin(pos.angle);
    vector(
      'velocity',
      Math.min(1, v / 3),
      x + 35 * (1 - 0.48 * circle),
      y - 17 * (1 - 0.48 * circle),
      dx * Math.cos(pos.angle),
      dy,
      x + 40 * (1 - 0.48 * circle) + dx * Math.cos(pos.angle),
      y - 20 * (1 - 0.48 * circle) + dy,
    );
    const onCrest = !playing && !angle && !pos.flight;
    const a = detached ? g : Math.hypot(localSpeed ** 2 / r, g * Math.sin(pos.angle));
    const aLength = 6.2 * a;
    vector(
      'acceleration',
      (s.direction || 0) * Number(a > 0 && (onCrest || pos.flight)),
      x + 13,
      y,
      0,
      aLength,
      x + 21,
      y + aLength + 1,
    );
    el('acceleration').lastElementChild!.textContent = detached ? 'g' : 'aₙ';
    // The force shafts flatten into underlines. Their labels remain the same SVG nodes.
    const mgX = mix(x - 10, 124, eq),
      mgY = mix(y - 12, 55, eq);
    vector(
      'mg',
      (s.gravity || 0) * Number(!playing || pos.flight),
      mgX,
      mgY,
      35 * eq,
      70 * (1 - eq),
      mix(x - 49, 124, eq),
      mix(y + 62, 50, eq),
      eq,
    );
    const nLength = 70 * Math.max(0, Math.cos(pos.angle) - localSpeed ** 2 / (r * g));
    vector(
      'normal',
      (s.normal || 0) * Number(!pos.flight && !playing && (normal > 0 || eq > 0)),
      mix(x - 10, 201, eq),
      mix(y - 12, 55, eq),
      mix(nLength * Math.sin(pos.angle), 21, eq),
      -nLength * Math.cos(pos.angle) * (1 - eq),
      mix(x - 35, 201, eq),
      mix(y - 19 - nLength, 50, eq),
      eq,
    );
    opacity('equation', eq);
    opacity('chart', s.graph || 0);
    if (s.graph) {
      const width = 190 / 36;
      const end = mix(Math.min(v, star), star, s.limit || 0);
      const endY = 80 * (end / star) ** 2;
      let d = 'M0 0 Q' + xy((end * width) / 2, 0) + ' ' + xy(end * width, endY);
      if (v > star) d += 'H' + v * width;
      attr('curve', 'd', d);
      attr('curve', 'stroke-dasharray', String(s.graph) + ' 1');
      attr('graph-point', 'cx', v * width);
      attr('graph-point', 'cy', 80 * (1 - normal / 10000));
      attr('critical', 'transform', 'translate(' + star * width + ' 0)');
      opacity('critical', s.limit || 0);
      el('critical').lastElementChild!.textContent = s.numberAtLimit > 0.99 ? 'v* = ' + fmt.format(star) : 'v*';
    }
    let line = trail;
    if (!trial) {
      line = '';
      samples = [];
      if (airtime) {
        for (let i = 0; i <= 24; i++) {
          const p = projectile(v, 0, (airtime * i) / 24);
          line += (i ? 'L' : 'M') + xy(cx + p.x * scale, top + p.y * scale);
        }
        for (let i = 0; i * 0.16 < airtime - 0.04; i++) samples.push(projectile(v, 0, i * 0.16));
      }
    }
    attr('trail', 'd', line);
    ghosts.forEach((ghost, i) => {
      const p = samples[i];
      ghost.setAttribute('opacity', p ? '.23' : '0');
      if (p) ghost.setAttribute('transform', pose(p, scale));
    });
    label('speed', fmt.format(v) + ' м/с');
    label('force', fmt.format(normal / 1000) + ' кН');
    label('accel', fmt.format(a) + ' м/с²');
    label(
      'description',
      'Радиус моста ' +
        fmt.format(r) +
        ' м. Скорость в вершине ' +
        fmt.format(v) +
        ' м/с, вес ' +
        fmt.format(normal / 1000) +
        ' кН. ' +
        (pos.flight ? 'Машина летит по параболе.' : ''),
    );
    root.dataset.state = frame.state;
    controls.hidden = inScene && (!labActive || lab < 0.999);
    slider.value = String(manualSpeed);
    for (const button of radii)
      button.setAttribute('aria-pressed', String(Number(button.dataset.radius) === manualRadius));
    label('radius-note', 'R = ' + fmt.format(r) + ' м');
  }

  function reset() {
    cancelAnimationFrame(animation);
    playing = false;
    trial = undefined;
    samples = [];
    trail = '';
    run.textContent = 'Запустить';
  }
  function remember() {
    reset();
    hasPreferences = true;
    if (memoryKey) write(memoryKey, manualRadius + ',' + manualSpeed);
    paint();
  }
  slider.addEventListener('input', () => {
    manualSpeed = Number(slider.value);
    remember();
  });
  for (const button of radii)
    button.addEventListener('click', () => {
      manualRadius = Number(button.dataset.radius);
      remember();
      tone();
    });

  run.addEventListener('click', () => {
    if (trial) {
      reset();
      paint();
      return;
    }
    const { points, dt } = trajectory(manualSpeed, manualRadius, liveScale, 390, water - top + 40);
    const last = points.length - 1;
    const start = performance.now();
    playing = true;
    run.textContent = 'Сбросить';
    tone('launch');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let sounded = false;
    function draw(now: number) {
      const i = reduce ? last : Math.min(last, Math.floor((now - start) / 1000 / dt));
      trial = points[i];
      if (trial.flight && !sounded) {
        tone('release');
        sounded = true;
      }
      samples = [];
      trail = '';
      for (let j = 0; j <= i; j += 4) {
        const p = points[j];
        trail += (j ? 'L' : 'M') + xy(cx + p.x * liveScale, top + p.y * liveScale);
      }
      for (let j = 0; j < i; j += Math.round(0.16 / dt)) samples.push(points[j]);
      samples = samples.slice(-ghosts.length);
      paint();
      if (i < last) animation = requestAnimationFrame(draw);
      else {
        const details = el<HTMLDetailsElement>('trials');
        const li = document.createElement('li');
        const outcome = points[0].flight
          ? 'отрыв в вершине'
          : trial.flight
            ? 'отрыв на спуске'
            : 'колёса на дороге';
        li.textContent =
          manualRadius +
          ' м, ' +
          manualSpeed +
          ' м/с — ' +
          outcome +
          '. Вес в вершине ' +
          fmt.format(crest(manualSpeed, manualRadius).normal / 1000) +
          ' кН.';
        const list = details.querySelector('ol')!;
        list.prepend(li);
        if (list.children.length > 5) list.lastElementChild!.remove();
        details.hidden = false;
      }
    }
    draw(start);
  });

  if (inScene) {
    controls.hidden = true;
    observeScene(root, (next) => {
      if (next.state !== previousState) reset();
      const config = next.target;
      labActive = Boolean(config.lab);
      if (labActive && !hasPreferences) {
        manualRadius = config.radius;
        manualSpeed = config.speed;
      }
      previousState = next.state;
      frame = next;
      paint();
    });
  } else {
    const sync = () => {
      const steps = record(slug).steps;
      standalone.gravity = Number(!root.dataset.gravityStep || !!steps[root.dataset.gravityStep]);
      standalone.normal = Number(!root.dataset.normalStep || !!steps[root.dataset.normalStep]);
      paint();
    };
    document.addEventListener('textbook:progress', sync);
    sync();
  }
}
document.querySelectorAll<HTMLElement>('[data-bridge]').forEach(mount);
