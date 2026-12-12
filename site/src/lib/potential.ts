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

// Oblique projection preserves horizontal lines at equal potential even when
// the reader changes the view. Only height represents potential.
// The flow markers represent conventional current through the resistor.
export function profile(canvas:HTMLCanvasElement, values:ReturnType<typeof network>, angle:number, phase:number) {
  const ctx=canvas.getContext('2d')!;
  ctx.setTransform(canvas.width/560,0,0,canvas.height/360,0,0);
  ctx.clearRect(0,0,560,360);
  type P=[number,number];
  const {a,d,b,u,currents}=values;
  const drop=u-4;
  const pitch=.28;
  const project=(x:number,v:number,z=0):P=>[x+Math.sin(angle)*z,
    238-20*v+Math.sin(pitch)*z];
  function draw(points:P[],paint:string,width=0,dashed=false) {
    ctx.beginPath();
    points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    if(width) {
      ctx.strokeStyle=paint; ctx.lineWidth=width;
      ctx.setLineDash(dashed?[4,5]:[]);ctx.stroke();ctx.setLineDash([]);
    } else {
      ctx.closePath();ctx.fillStyle=paint;ctx.fill();
    }
  }
  function label(point:P,txt:string,color:string,dy=0,size=19) {
    ctx.textAlign='center';ctx.fillStyle=color;
    ctx.font='600 '+size+'px Manrope, sans-serif';
    ctx.fillText(txt,point[0],point[1]+dy);
  }
  function track(x:number,v:number,end:number,h:number,top:string,edge:string) {
    const left=project(x,v,29), right=project(end,h,29);
    draw([left,right,project(end,h-.52,29),project(x,v-.52,29)],edge);
    draw([left,right,project(end,h,-29),project(x,v,-29)],top);
    draw([left,right],'#ffffffbb',1.5);
    draw([project(x,v,-29),project(end,h,-29)],edge,1.2);
  }
  ctx.lineJoin='round';ctx.lineCap='round';
  // Grid is anchored to the circuit, not to the chosen datum.
  for(let v=-4;v<=10;v+=2) {
    draw([project(50,v,-62),project(520,v,-62)],'#cfdae6',1);
    label(project(26,v,-62),number(v+b),'#556981',5,14);
  }
  for(const x of [80,186,461]) draw([project(x,-4,-62),project(x,10,-62)],'#cfdae6',1);
  draw([project(36,-b,-62),project(520,-b,-62)],'#5768b1',1.6,true);
  for(const [x,h] of [[80,u],[186,drop],[461,0]]) {
    draw([project(x,h,-62),project(x,h)],'#6d86a5',1.5,true);
    draw([project(x,h,0),project(x,-4,0)],'#b3c5d8',1.3,true);
  }
  // An ideal source between A and D. Its vertical extent stays fixed.
  track(59,u,141,u,'#9cacdc','#4f65a3');
  draw([project(141,u,-29),project(141,u,29),project(141,drop,29),project(141,drop,-29)],'#efbc81');
  draw([project(141,u,29),project(141,drop,29)],'#b66529',4);
  track(141,drop,186,drop,'#f7c896','#b57034');
  const [ax,ay]=project(141,u);
  draw([[ax-10,ay+15],[ax-10,ay+68]],'#98541f',1.6);
  for(const y of [ay+15,ay+68]) draw([[ax-15,y],[ax-5,y]],'#98541f',1.6);
  label([ax-47,ay+47],'−4 В','#85461a',0,16);
  track(186,drop,461,0,'#7bd9d2','#267e81');
  track(461,0,507,0,'#a9b9e6','#485d9c');
  const along=(f:number,z=0)=>project(186+275*f,drop*(1-f),z);
  for(const z of [-19,19]) draw([along(0,z),along(1,z)],'#d5ffff',1.6);
  const sign=Math.sign(currents[1]);
  if(sign) for(let j=0;j<8;j++) {
    const f=((j/8+phase)%1+1)%1;
    if(f>.05 && f<.95) draw([along(f-sign*.017,-12),along(f,0),along(f-sign*.017,12)],'#085968',3);
  }
  label(along(.53),'4 Ом','#15465d',43,17);
  for(const [x,h,name,value,color] of [[80,u,'A',a,'#4455a1'],[186,drop,'D',d,'#a34c18'],[461,0,'B',b,'#4455a1']] as const) {
    const pos=project(x,h);
    ctx.beginPath();ctx.arc(...pos,6,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();
    ctx.strokeStyle='white';ctx.lineWidth=2;ctx.stroke();
    label(pos,name+' · '+number(value)+' В',color,-23,17);
  }
}
