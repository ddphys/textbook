// The positive direction in all three branches is from A to B.
// The second source drops 4 V before the resistor at D.
export function network(emf:number, reference:'A'|'B') {
  const u=emf/2+1;
  const b=reference==='B'?0:-u;
  const currents=[(u-emf)/2,(u-4)/4,u/4];
  return {a:b+u, d:b+u-4, b, u, currents};
}
export function number(value:number) {
  return String(value).replace('.',',').replace('-','−');
}

// The same three points in the circuit and the height view.
// B has a fixed screen height. Changing the reference never moves a point.
export function projection(u:number, fraction:number) {
  const mix=(start:number,end:number)=>start+(end-start)*fraction;
  const left=mix(380,213);
  const a=mix(58,270-u*22);
  const d=mix(216,270-(u-4)*22);
  const x=mix(380,637);
  const y=mix(384,270);
  return {left,a,d,x,y,length:Math.hypot(x-left,y-d),angle:Math.atan2(y-d,x-left)*180/Math.PI};
}
