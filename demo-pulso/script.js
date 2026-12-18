const $=id=>document.getElementById(id)
const show=value=>$('result').textContent=value
const brl=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const num=id=>Number($(id).value)
let timer,end,left,round,resting,w,r,n
function tick(){
 left=Math.max(0,end-Date.now())
 while(!left){
 if(!resting && round===n){clearInterval(timer);$('pause').disabled=true;$('clock').textContent='00:00';return show('Treino concluído!')}
 if(resting)round++
 resting=!resting
 end+=(resting?r:w)*1000
 left=Math.max(0,end-Date.now())
 }
 $('clock').textContent=new Date(Math.ceil(left/1000)*1000).toISOString().slice(14,19)
 show((resting?'Pausa':'Atividade')+' • '+round+' de '+n)
}
$('calc').onsubmit=e=>{
 e.preventDefault();clearInterval(timer)
 w=num('work');r=num('rest');n=num('rounds');round=1;resting=false
 end=Date.now()+w*1000;timer=setInterval(tick,150);tick()
 $('pause').disabled=false;$('pause').textContent='Pausar'
}
$('pause').onclick=()=>{
 if(timer){clearInterval(timer);timer=null;left=Math.max(0,end-Date.now());$('pause').textContent='Continuar'}
 else{end=Date.now()+left;timer=setInterval(tick,150);$('pause').textContent='Pausar'}
}
$('reset').onclick=()=>location.reload()