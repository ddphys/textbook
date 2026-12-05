// SI units, with the origin at the crest and positive y pointing down.
export const g = 10;
export const mass = 1000;
export const criticalSpeed = (radius: number) => Math.sqrt(g * radius);
export function crest(speed: number, radius: number) {
  const acceleration = Math.min(g, (speed * speed) / radius);
  return { acceleration, normal: mass * (g - acceleration) };
}
export interface Position {
  x: number;
  y: number;
  angle: number;
  flight: boolean;
}
export function projectile(vx: number, vy: number, t: number): Position {
  return { x: vx * t, y: vy * t + (g * t * t) / 2, angle: Math.atan2(vy + g * t, vx), flight: true };
}

// On the arc, energy gives u² = v₀² + 2gR(1 − cos θ).
// Release when u² = gR cos θ. Start the parabola at that tangent.
export function trajectory(v0: number, r: number, scale: number, maxX: number, maxY: number) {
  const dt = 1 / 240;
  const release = Math.acos(Math.min(1, ((v0 * v0) / (g * r) + 2) / 3));
  const speed = (angle: number) => Math.sqrt(v0 * v0 + 2 * g * r * (1 - Math.cos(angle)));
  const start = { x: r * Math.sin(release), y: r * (1 - Math.cos(release)) };
  const vx = speed(release) * Math.cos(release);
  const vy = speed(release) * Math.sin(release);
  let angle = 0;
  let airTime = 0;
  const points: Position[] = [];
  for (let i = 0; i < 120 * 240; i++) {
    let point: Position;
    if (angle >= release) {
      point = projectile(vx, vy, airTime);
      point.x += start.x;
      point.y += start.y;
      airTime += dt;
    } else {
      point = { x: r * Math.sin(angle), y: r * (1 - Math.cos(angle)), angle, flight: false };
      const delta = (dt * speed(angle + (dt * speed(angle)) / (2 * r))) / r;
      if (angle + delta >= release) airTime = dt * (1 - (release - angle) / delta);
      angle = Math.min(release, angle + delta);
    }
    if (point.x * scale > maxX || point.y * scale > maxY) break;
    points.push(point);
    if (!v0) break;
  }
  return { points, dt };
}
