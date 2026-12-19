const $=id=>document.getElementById(id), LEN=25*60000, today=()=>new Date().toDateString();
let s={day:today(),task:'',done:false,left:LEN,end:0};
try{const v=JSON.parse(localStorage.getItem('onething'));if(v&&v.day===today())s=v}catch(e){}
const save=()=>{try{localStorage.setItem('onething',JSON.stringify(s))}catch(e){}};
function draw(){
  if(s.day!==today())s={day:today(),task:'',done:false,left:LEN,end:0};
  let left=s.end?Math.max(0,s.end-Date.now()):s.left;
  if(s.end&&!left){s.end=0;s.left=0;save()}
  $('date').textContent=new Date().toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'long'});
  $('ask').hidden=!!s.task;$('work').hidden=!s.task;
  $('title').textContent=s.task;
  const t=Math.ceil(left/1000);
  $('time').textContent=String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
  $('fill').style.width=left/LEN*100+'%';
  $('note').textContent=s.done?'Done. Everything else today is a bonus.':left===0?'Focus block finished. Take a short break.':'Put your phone away and do only this.';
  $('go').textContent=s.end?'Pause':left===0?'Go again':left<LEN?'Resume':'Start focus';
  $('go').hidden=s.done;$('done').textContent=s.done?'Not done yet':'Mark done';
}
$('ask').onsubmit=e=>{e.preventDefault();const v=$('task').value.trim();if(!v)return;s={day:today(),task:v,done:false,left:LEN,end:0};save();draw()};
$('go').onclick=()=>{if(s.end){s.left=Math.max(0,s.end-Date.now());s.end=0}else{if(!s.left)s.left=LEN;s.end=Date.now()+s.left}save();draw()};
$('done').onclick=()=>{if(s.end){s.left=Math.max(0,s.end-Date.now());s.end=0}s.done=!s.done;save();draw()};
$('change').onclick=()=>{$('task').value=s.task;s.task='';s.end=0;save();draw();$('task').focus()};
draw();setInterval(draw,250);
