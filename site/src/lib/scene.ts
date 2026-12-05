import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { record } from './storage';
import type { SceneHost, SceneStates } from './scene-types';

gsap.registerPlugin(ScrollTrigger);
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let refreshFrame = 0;
function refreshLayout() {
  cancelAnimationFrame(refreshFrame);
  refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
}

for (const host of document.querySelectorAll<SceneHost>('[data-scene]')) {
  const states: SceneStates = JSON.parse(host.dataset.states!);
  const beats = Array.from(host.querySelectorAll<HTMLElement>('[data-beat]'));
  if (!beats.length) continue;
  const keys = new Set(Object.values(states).flatMap(Object.keys));
  const values: Record<string, number> = {};
  let book = record(document.body.dataset.lesson ?? '');
  let previousTarget = '';
  let transition: gsap.core.Tween | undefined;

  function selectState() {
    const middle = innerHeight / 2;
    const visible = beats.filter((beat) => !beat.hidden);
    const active =
      visible.reverse().find((beat) => beat.firstElementChild!.getBoundingClientRect().top <= middle) ??
      visible.at(-1);
    if (!active) return;
    const state = active.dataset.beat!;
    const target: Record<string, number> = {};
    for (const key of keys) {
      const channel = states[state]?.[key] ?? 0;
      if (typeof channel === 'number') target[key] = channel;
      else {
        const open =
          'step' in channel
            ? Boolean(book.steps[channel.step])
            : book.attempts[channel.answer]?.some((a) => a.ok);
        target[key] = open ? channel.value : 0;
      }
    }
    const signature = JSON.stringify([state, target, motion.matches]);
    if (signature === previousTarget) return;
    previousTarget = signature;
    transition?.kill();
    function publish() {
      host.sceneFrame = { state, values, target, reducedMotion: motion.matches };
      host.dispatchEvent(new Event('textbook:scene'));
    }
    if (!host.sceneFrame || motion.matches) {
      Object.assign(values, target);
      publish();
    } else {
      transition = gsap.to(values, {
        ...target,
        duration: 0.95,
        ease: 'power2.inOut',
        onUpdate: publish,
      });
    }
  }
  function syncProgress() {
    book = record(document.body.dataset.lesson ?? '');
    for (const beat of beats)
      beat.hidden = Boolean(beat.dataset.after && !book.steps[beat.dataset.after]);
    selectState();
    refreshLayout();
  }
  syncProgress();
  ScrollTrigger.create({
    trigger: host,
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: selectState,
    onRefresh: selectState,
  });
  const resize = new ResizeObserver(refreshLayout);
  for (const beat of beats) resize.observe(beat);
  document.addEventListener('textbook:progress', syncProgress);
  motion.addEventListener('change', selectState);
  window.addEventListener('pageshow', syncProgress);
}
