// Renderers choose their own numeric channels (coordinates, opacities, camera, etc.).
export type Channel = number | { step: string; value: number } | { answer: string; value: number };
export type SceneStates = Record<string, Record<string, Channel>>;
export interface SceneFrame {
  state: string;
  values: Readonly<Record<string, number>>;
  target: Readonly<Record<string, number>>;
  reducedMotion: boolean;
}
export interface SceneHost extends HTMLElement {
  sceneFrame?: SceneFrame;
}

// A late-loading SVG, canvas or 3D renderer can read the current frame immediately.
export function observeScene(element: HTMLElement, paint: (frame: SceneFrame) => void) {
  const host = element.closest<SceneHost>('[data-scene]');
  if (!host) return;
  host.addEventListener('textbook:scene', () => paint(host.sceneFrame!));
  if (host.sceneFrame) paint(host.sceneFrame);
}
