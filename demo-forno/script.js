const $=id=>document.getElementById(id)
const show=value=>$('result').textContent=value
const brl=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const num=id=>Number($(id).value)
const cart=[0,0,0]
function add(i,delta){
 cart[i]=Math.max(0,cart[i]+delta)
 $('q'+i).textContent=cart[i]
 const total=cart.reduce((sum,q,k)=>sum+q*[42,48,56][k],0)
 $('print').disabled=!total
 show(total?'Retirada no balcão • '+brl(total):'Seu pedido está vazio')
}
add(0,0)