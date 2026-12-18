const $=id=>document.getElementById(id)
const show=value=>$('result').textContent=value
const brl=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const num=id=>Number($(id).value)
let rows
function render(){
 rows=['Campo Grande','Dourados','Três Lagoas'].map((name,i)=>[name,[[32,18,24],[38,22,21],[29,26,27]][num('month')][i]*1000,[35000,24000,25000][i]]).filter((_,i)=>!num('team')||num('team')===i+1)
 $('chart').innerHTML=rows.map(([city,v,m])=>'<article>'+city+' • '+brl(v)+' / '+brl(m)+' • '+Math.round(v/m*100)+'%<progress max="120" value="'+v/m*100+'"></progress></article>').join('')
 show('Total vendido '+brl(rows.reduce((a,b)=>a+b[1],0)))
}
function downloadCSV(){
 const a=document.createElement('a')
 a.href='data:text/csv;charset=utf-8,'+encodeURIComponent('\uFEFFPraça;Vendas;Meta\n'+rows.map(r=>r.join(';')).join('\n'))
 a.download='vendas-mes-'+(num('month')+1)+'.csv';a.click()
}
$('month').onchange=$('team').onchange=render
render()