import {tone} from './sound';
import {record} from './storage';
for(const root of document.querySelectorAll<HTMLElement>('[data-bridge]')){
  const speed=root.querySelector<HTMLInputElement>('input')!;
  const radius=root.querySelector<HTMLSelectElement>('select');
  const run=root.querySelector<HTMLButtonElement>('[data-run]');
  const car=root.querySelector<SVGGElement>('[data-car]')!;
  const arrow=root.querySelector<SVGGElement>('[data-vectors]')!;
  const gravity=10;
  let frame=0;
  function inputs(){return {v:Number(speed.value),r:Number(radius?.value??40)};}
  function drawForces(){
    const slug=document.body.dataset.lesson;
    const steps=slug?record(slug).steps:{};
    const {v,r}=inputs();
    const ratio=Math.max(0,1-v*v/(gravity*r));
    const visible=(id?:string)=>!frame && Boolean(id && steps[id]);
    root.querySelector<SVGGElement>('[data-gravity]')!.style.display=visible(root.dataset.gravityStep)?'':'none';
    root.querySelector<SVGGElement>('[data-normal]')!.style.display=visible(root.dataset.normalStep)&&ratio>0?'':'none';
    const end=95-57*ratio,head=Math.min(5,57*ratio);
    root.querySelector('[data-normal-line]')!.setAttribute('d',`M287 95V${end}m-3 ${head} 3 -${head} 3 ${head}`);
    root.querySelector('[data-normal-label]')!.setAttribute('y',String(end));
  }
  document.addEventListener('textbook:progress',drawForces);
  function reset(){
    cancelAnimationFrame(frame);frame=0;
    const {v,r}=inputs();
    const n=gravity-v*v/r; // m = 1000 kg, so N in kN equals N/m in m/s².
    root.querySelector('[data-speed]')!.textContent=v+' м/с';
    root.querySelector('[data-force]')!.textContent=Math.max(0,n).toLocaleString('ru',{maximumFractionDigits:2})+' кН';
    root.querySelector('[data-condition]')!.textContent=n>0?'Есть контакт':n===0?'Порог отрыва':'Свободный полёт';
    car.setAttribute('transform','translate(280 105)');
    arrow.style.display=v>0?'':'none';
    drawForces();
    if(run)run.textContent='Запустить';
  }
  function start(){
    if(frame){reset();return;}
    const {v,r}=inputs();
    if(v===0){tone();return;}
    tone('launch');
    const scale=440/r;
    let angle=0,speedOnArc=v,x=0,y=0,vx=v,vy=0,flight=v*v>=gravity*r;
    let last=performance.now(),accumulated=0;
    const dt=1/300;
    run!.textContent='Сбросить';
    arrow.style.display='none';
    function advance(){
      if(!flight){
        speedOnArc+=gravity*Math.sin(angle)*dt;
        angle+=speedOnArc*dt/r;
        x=r*Math.sin(angle);y=r*(1-Math.cos(angle));
        if(speedOnArc**2>=gravity*r*Math.cos(angle)){
          flight=true;vx=speedOnArc*Math.cos(angle);vy=speedOnArc*Math.sin(angle);tone('release');
        }
      } else {
        x+=vx*dt;y+=vy*dt+gravity*dt*dt/2;vy+=gravity*dt;
      }
    }
    function draw(now:number){
      accumulated+=Math.min((now-last)/1000,0.08);last=now;
      while(accumulated>=dt){advance();accumulated-=dt;}
      car.setAttribute('transform',`translate(${280+x*scale} ${105+y*scale}) rotate(${angle*180/Math.PI})`);
      if(x*scale>340 || y*scale>138){reset();return;}
      frame=requestAnimationFrame(draw);
    }
    frame=requestAnimationFrame(draw);drawForces();
  }
  speed.addEventListener('input',reset);radius?.addEventListener('change',reset);run?.addEventListener('click',start);
  reset();
}
