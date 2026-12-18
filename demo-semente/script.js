const $=id=>document.getElementById(id)
const show=value=>$('result').textContent=value
const brl=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const num=id=>Number($(id).value)
function filterDay(k){
 const days=['Domingo • 9h e 18h | Celebração no auditório • sala infantil aberta','Sábado • 19h | Música e conversa no pátio • jovens','Quarta • 20h | Estudo de Marcos na biblioteca • traga sua Bíblia']
 $('events').innerHTML=days.filter((_,i)=>!k||i+1===k).map(s=>'<article>'+s+'</article>').join('')
}
filterDay(0)