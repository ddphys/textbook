import {read,write} from './storage';
let context:AudioContext|undefined;
export function tone(kind:'tap'|'right'|'wrong'|'launch'|'release'='tap'){
  if(read('sound')!=='on') return;
  try {
    context ??=new AudioContext();
    void context.resume().catch(()=>{});
    const osc=context.createOscillator(), gain=context.createGain(), t=context.currentTime;
    const frequency={tap:420,right:620,wrong:220,launch:350,release:740}[kind];
    osc.frequency.setValueAtTime(frequency,t);
    gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(0.032,t+0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001,t+0.095);
    osc.connect(gain).connect(context.destination); osc.start(t); osc.stop(t+0.1);
  } catch { /* Audio is optional. */ }
}
const toggle=document.querySelector<HTMLButtonElement>('[data-sound]');
function label(){const on=read('sound')==='on';toggle?.setAttribute('aria-pressed',String(on));if(toggle)toggle.textContent=on?'Звук включён':'Звук выключен';}
toggle?.addEventListener('click',()=>{write('sound',read('sound')==='on'?'off':'on');label();tone();});
label();
