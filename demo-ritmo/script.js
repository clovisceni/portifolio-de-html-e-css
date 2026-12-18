const $=id=>document.getElementById(id)
const show=value=>$('result').textContent=value
const brl=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const num=id=>Number($(id).value)
let fav=[]
try{fav=JSON.parse(localStorage.ritmoSul||'[]')}catch{}
function toggle(i){
 if(i!=null)fav=fav.includes(i)?fav.filter(x=>x!==i):[...fav,i]
 for(let k=0;k<4;k++){
 const b=$('act'+k)
 b.textContent=fav.includes(k)?'✓ Remover':'+ Favoritar'
 b.setAttribute('aria-pressed',fav.includes(k))
 }
 show(fav.length+' show(s) selecionado(s)')
 try{localStorage.ritmoSul=JSON.stringify(fav)}catch{show('Favoritos disponíveis apenas nesta sessão')}
}
toggle()