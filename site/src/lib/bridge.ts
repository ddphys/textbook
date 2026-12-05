import { tone } from './sound';
import { record } from './storage';

const SVG_NS = 'http://www.w3.org/2000/svg';

for (const root of document.querySelectorAll<HTMLElement>('[data-bridge]')) {
  const speedInput = root.querySelector<HTMLInputElement>('input[type="range"]');
  const car = root.querySelector<SVGGElement>('[data-car]');
  if (!speedInput || !car) continue;

  const isCompact = root.dataset.compact === 'true';
  const radiusButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-radius-btn]'));
  const runBtn = root.querySelector<HTMLButtonElement>('[data-run]');

  const vecV = root.querySelector<SVGGElement>('[data-vec-v]');
  const vLine = root.querySelector<SVGPathElement>('[data-v-line]');
  const vLabel = root.querySelector<SVGTextElement>('[data-v-label]');

  const vecA = root.querySelector<SVGGElement>('[data-vec-a]');
  const aLine = root.querySelector<SVGPathElement>('[data-a-line]');
  const aLabel = root.querySelector<SVGTextElement>('[data-a-label]');

  const gravityGroup = root.querySelector<SVGGElement>('[data-gravity]');
  const normalGroup = root.querySelector<SVGGElement>('[data-normal]');
  const normalLine = root.querySelector<SVGPathElement>('[data-normal-line]');
  const normalLabel = root.querySelector<SVGTextElement>('[data-normal-label]');
  const liftoffTag = root.querySelector<SVGGElement>('[data-liftoff]');
  const liftoffDot = root.querySelector<SVGGElement>('[data-liftoff-dot]');

  const trailPath = root.querySelector<SVGPathElement>('[data-trail]');
  const strobeGroup = root.querySelector<SVGGElement>('[data-strobe]');
  const radiusSvgLabel = root.querySelector<SVGTextElement>('[data-radius-svg]');

  const speedOut = root.querySelector<HTMLElement>('[data-speed]');
  const speedInline = root.querySelector<HTMLElement>('[data-speed-inline]');
  const accelOut = root.querySelector<HTMLElement>('[data-accel]');
  const forceOut = root.querySelector<HTMLElement>('[data-force]');
  const ratioPct = root.querySelector<HTMLElement>('[data-ratio-pct]');
  const ratioBar = root.querySelector<HTMLElement>('[data-ratio-bar]');
  const condOut = root.querySelector<HTMLElement>('[data-condition]');
  const statePill = root.querySelector<HTMLElement>('[data-state]');
  const critMark = root.querySelector<HTMLElement>('[data-crit-mark]');
  const lockNote = root.querySelector<HTMLElement>('[data-lock-note]');

  const trialEmpty = root.querySelector<HTMLElement>('[data-trial-empty]');
  const trialTable = root.querySelector<HTMLTableElement>('[data-trial-table]');
  const trialBody = root.querySelector<HTMLTableSectionElement>('[data-trial-body]');

  const g = 10;
  const rVis = 580;
  const cx = 280;
  const topY = 120;

  let currentRadius = 40;
  let frame = 0;
  let trialCount = 0;

  function getInputs() {
    return { v: Number(speedInput!.value), r: currentRadius };
  }

  function formatRu(n: number, digits = 2) {
    return n.toLocaleString('ru-RU', {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
  }

  function addGhost(x: number, y: number, deg: number) {
    if (!strobeGroup) return;
    const ghost = document.createElementNS(SVG_NS, 'g');
    ghost.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg.toFixed(1)})`);
    ghost.setAttribute('opacity', '0.22');
    const body = document.createElementNS(SVG_NS, 'path');
    body.setAttribute('d', 'M -24 -5 L -24 -12 L -16 -14 L -8 -22 L 10 -22 L 18 -14 L 25 -11 L 25 -5 Z');
    body.setAttribute('fill', 'none');
    body.setAttribute('stroke', 'var(--canvas-trail)');
    body.setAttribute('stroke-width', '1.2');
    ghost.appendChild(body);
    strobeGroup.appendChild(ghost);
  }

  function logTrial(r: number, v: number, n: number, outcome: string) {
    if (!trialBody || !trialTable || !trialEmpty) return;
    trialCount += 1;
    trialEmpty.hidden = true;
    trialTable.hidden = false;
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${trialCount}</td><td>${r} м</td><td>${v} м/с</td><td>${formatRu(Math.max(0, n), 1)} кН</td><td>${outcome}</td>`;
    trialBody.prepend(tr);
    while (trialBody.rows.length > 5) {
      trialBody.deleteRow(trialBody.rows.length - 1);
    }
  }

  function drawVectors() {
    const slug = document.body.dataset.lesson;
    const steps = slug ? record(slug).steps : {};
    const { v, r } = getInputs();
    const ratio = Math.max(0, 1 - (v * v) / (g * r));
    const atRest = frame === 0;

    // Velocity vector
    if (vecV && vLine && vLabel) {
      if (atRest && v > 0) {
        vecV.style.display = '';
        const len = Math.max(20, v * 3.1);
        const x0 = 307;
        const x1 = x0 + len;
        vLine.setAttribute('d', `M ${x0} 106 H ${x1.toFixed(1)} M ${(x1 - 6).toFixed(1)} 102 L ${x1.toFixed(1)} 106 L ${(x1 - 6).toFixed(1)} 110`);
        vLabel.setAttribute('x', String((x1 + 7).toFixed(1)));
      } else {
        vecV.style.display = 'none';
      }
    }

    // Centripetal acceleration vector
    if (vecA && aLine && aLabel) {
      const a = (v * v) / r;
      if (atRest && a > 0.05) {
        vecA.style.display = '';
        const len = Math.min(82, Math.max(16, a * 5.8));
        const y0 = 120;
        const y1 = y0 + len;
        aLine.setAttribute('d', `M 294 ${y0} V ${y1.toFixed(1)} M 290 ${(y1 - 6).toFixed(1)} L 294 ${y1.toFixed(1)} L 298 ${(y1 - 6).toFixed(1)}`);
        aLabel.setAttribute('y', String((y1 + 2).toFixed(1)));
      } else {
        vecA.style.display = 'none';
      }
    }

    // Gravity & Normal force visibility (compact always shows all; full respects step progression)
    const gStep = root.dataset.gravityStep;
    const nStep = root.dataset.normalStep;
    const gravityUnlocked = isCompact || !gStep || Boolean(steps[gStep]);
    const normalUnlocked = isCompact || !nStep || Boolean(steps[nStep]);

    if (gravityGroup) {
      gravityGroup.style.display = atRest && gravityUnlocked ? '' : 'none';
    }

    if (normalGroup && normalLine && normalLabel) {
      const showN = atRest && normalUnlocked && ratio > 0.001;
      normalGroup.style.display = showN ? '' : 'none';
      if (showN) {
        const len = 70 * ratio;
        const y0 = 112;
        const y1 = y0 - len;
        const head = Math.min(6, len * 0.45);
        normalLine.setAttribute(
          'd',
          `M 284 ${y0} V ${y1.toFixed(1)} M 280 ${(y1 + head).toFixed(1)} L 284 ${y1.toFixed(1)} L 288 ${(y1 + head).toFixed(1)}`,
        );
        normalLabel.setAttribute('y', String((y1 + 4).toFixed(1)));
      }
    }

    if (liftoffTag) {
      liftoffTag.style.display = atRest && v * v >= g * r ? '' : 'none';
    }

    if (lockNote) {
      if (!gravityUnlocked && !normalUnlocked) {
        lockNote.textContent = 'Векторы сил mg и N откроются в шагах разбора';
      } else if (!normalUnlocked) {
        lockNote.textContent = 'Вектор реакции N откроется на следующем шаге';
      } else {
        lockNote.textContent = '';
      }
    }
  }

  function updateCritMark() {
    if (!critMark) return;
    const vCrit = Math.sqrt(g * currentRadius);
    const pct = (vCrit / Number(speedInput!.max)) * 100;
    critMark.style.left = `${pct.toFixed(1)}%`;
    critMark.textContent = `▲ v* = ${Math.round(vCrit)}`;
  }

  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;

    const { v, r } = getInputs();
    const a = (v * v) / r;
    const n = g - a; // m = 1000 kg => N in kN equals N/m in m/s²
    const ratio = Math.max(0, n / g);

    if (speedOut) speedOut.textContent = `${v} м/с`;
    if (speedInline) speedInline.textContent = `${v} м/с`;
    if (accelOut) accelOut.textContent = `${formatRu(a, 2)} м/с²`;
    if (forceOut) forceOut.textContent = `${formatRu(Math.max(0, n), 2)} кН`;
    if (ratioPct) ratioPct.textContent = `${Math.round(ratio * 100)}% mg`;
    if (ratioBar) {
      ratioBar.style.width = `${(ratio * 100).toFixed(1)}%`;
      ratioBar.style.background = ratio <= 0.001 ? '#fbbf24' : '#f45b84';
    }

    const state = n > 0.001 ? 'contact' : Math.abs(n) <= 0.001 ? 'threshold' : 'flight';
    const label = state === 'contact' ? 'Есть контакт' : state === 'threshold' ? 'Порог отрыва' : 'Свободный полёт';
    if (condOut) condOut.textContent = label;
    if (statePill) statePill.dataset.state = state;
    if (radiusSvgLabel) radiusSvgLabel.textContent = `R = ${r} м`;

    car!.setAttribute('transform', `translate(${cx} ${topY})`);
    if (trailPath) trailPath.setAttribute('d', '');
    if (strobeGroup) strobeGroup.innerHTML = '';
    if (liftoffDot) liftoffDot.style.display = 'none';

    if (runBtn) {
      runBtn.textContent = 'Запустить';
      runBtn.dataset.running = 'false';
    }

    updateCritMark();
    drawVectors();
  }

  function start() {
    if (frame) {
      reset();
      return;
    }

    const { v, r } = getInputs();
    if (v === 0) {
      tone('tap');
      return;
    }

    tone('launch');
    const n0 = g - (v * v) / r;
    const scale = rVis / r;

    let angle = 0;
    let speedOnArc = v;
    let x = 0;
    let y = 0;
    let vx = v;
    let vy = 0;
    let flight = v * v >= g * r;
    let detachedAtStart = flight;
    let logged = false;

    const points: string[] = [`M ${cx} ${topY}`];
    let last = performance.now();
    let accumulated = 0;
    let elapsed = 0;
    let nextGhost = 0.16;
    const dt = 1 / 300;

    if (runBtn) {
      runBtn.textContent = 'Сбросить';
      runBtn.dataset.running = 'true';
    }

    if (flight && liftoffDot) {
      liftoffDot.setAttribute('transform', `translate(${cx} ${topY})`);
      liftoffDot.style.display = '';
      tone('release');
    }

    function finish(outcome: string) {
      if (!logged) {
        logged = true;
        logTrial(r, v, n0, outcome);
      }
      reset();
    }

    function advance() {
      elapsed += dt;
      if (!flight) {
        speedOnArc += g * Math.sin(angle) * dt;
        angle += (speedOnArc * dt) / r;
        x = r * Math.sin(angle);
        y = r * (1 - Math.cos(angle));
        if (speedOnArc * speedOnArc >= g * r * Math.cos(angle)) {
          flight = true;
          vx = speedOnArc * Math.cos(angle);
          vy = speedOnArc * Math.sin(angle);
          tone('release');
          if (liftoffDot) {
            liftoffDot.setAttribute('transform', `translate(${(cx + x * scale).toFixed(1)} ${(topY + y * scale).toFixed(1)})`);
            liftoffDot.style.display = '';
          }
        }
      } else {
        x += vx * dt;
        y += vy * dt + (g * dt * dt) / 2;
        vy += g * dt;
      }

      if (elapsed >= nextGhost && (strobeGroup?.childElementCount ?? 0) < 9) {
        nextGhost += 0.18;
        const deg = flight ? (Math.atan2(vy, vx) * 180) / Math.PI : (angle * 180) / Math.PI;
        addGhost(cx + x * scale, topY + y * scale, deg);
      }
    }

    function draw(now: number) {
      accumulated += Math.min((now - last) / 1000, 0.08);
      last = now;
      while (accumulated >= dt) {
        advance();
        accumulated -= dt;
      }

      const px = cx + x * scale;
      const py = topY + y * scale;
      const deg = flight ? (Math.atan2(vy, vx) * 180) / Math.PI : (angle * 180) / Math.PI;

      car!.setAttribute('transform', `translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${deg.toFixed(1)})`);
      points.push(`L ${px.toFixed(1)} ${py.toFixed(1)}`);
      if (trailPath) trailPath.setAttribute('d', points.join(' '));

      if (px > 755 || py > 316) {
        finish(detachedAtStart ? 'отрыв в вершине' : flight ? 'отрыв на спуске' : 'контакт');
        return;
      }

      frame = requestAnimationFrame(draw);
    }

    frame = requestAnimationFrame(draw);
    drawVectors();
  }

  speedInput.addEventListener('input', reset);
  runBtn?.addEventListener('click', start);

  for (const btn of radiusButtons) {
    btn.addEventListener('click', () => {
      currentRadius = Number(btn.dataset.radiusBtn ?? 40);
      for (const b of radiusButtons) {
        b.setAttribute('aria-pressed', String(b === btn));
      }
      tone('tap');
      reset();
    });
  }

  document.addEventListener('textbook:progress', drawVectors);
  reset();
}
