const $=id=>document.getElementById(id)
const show=value=>$('result').textContent=value
const brl=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const num=id=>Number($(id).value)
let items=[]
try{items=JSON.parse(localStorage.quadroFreela||'[]')}catch{}
function draw(){
 const columns=['todo','doing','done'].map((id,i)=>{
 const col=$(id)
 col.innerHTML='<h3>'+['A fazer','Em andamento','Entregue'][i]+'</h3>'
 return col
 })
 items.forEach((item,i)=>{
 const card=document.createElement('article')
 const title=document.createElement('p');title.textContent=item.title;card.append(title)
 for(const [label,step] of [['Voltar',-1],['Avançar',1],['Excluir',0]]){
 if(item.stage+step<0||item.stage+step>2)continue
 const btn=document.createElement('button');btn.textContent=label
 btn.onclick=()=>{if(step)item.stage+=step;else items.splice(i,1);draw()}
 card.append(btn)
 }
 columns[item.stage].append(card)
 })
 show(items.filter(t=>t.stage===2).length+' de '+items.length+' concluídas')
 try{localStorage.quadroFreela=JSON.stringify(items)}catch{show('Salvamento local indisponível')}
}
$('new').onsubmit=e=>{
 e.preventDefault()
 if(!$('task').value.trim())return
 items.push({title:$('task').value.trim(),stage:0})
 $('task').value='';draw()
}
draw()