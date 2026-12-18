const $=id=>document.getElementById(id)
const show=value=>$('result').textContent=value
const brl=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const num=id=>Number($(id).value)
function quote(){
 let total=0,time=0
 ;[35,25,60,45].forEach((price,i)=>{
 if($('s'+i).checked){total+=price;time+=[20,15,40,30][i]}
 })
 show(brl(total)+' • '+time+' min')
}
quote()