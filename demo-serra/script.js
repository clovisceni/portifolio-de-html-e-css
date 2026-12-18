const $=id=>document.getElementById(id)
const show=value=>$('result').textContent=value
const brl=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const num=id=>Number($(id).value)
$('calc').onsubmit=e=>{
 e.preventDefault()
 const nights=($('out').valueAsNumber-$('in').valueAsNumber)/86400000
show(nights>0?nights+' diária(s) • '+brl(nights*([320,450][num('room')]+48*num('coffee'))):'Escolha uma saída após a entrada.')
}
$('calc').oninput=()=>show('')