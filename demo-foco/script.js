const $=id=>document.getElementById(id)
const show=value=>$('result').textContent=value
const brl=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const num=id=>Number($(id).value)
$('calc').onsubmit=e=>{
 e.preventDefault()
 const p=num('plan'),q=num('extra')
show(([10,25][p]+q)+' fotos • '+brl([280,490][p]+q*15+num('album')*180))
}
$('calc').oninput=()=>show('')