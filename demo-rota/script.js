const $=id=>document.getElementById(id)
const show=value=>$('result').textContent=value
const brl=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const num=id=>Number($(id).value)
$('calc').onsubmit=e=>{
 e.preventDefault()
 let left=num('limit'),lines=[]
const mode=num('style')
for(const [hour,options] of [['08h',[['Flutuação',170],['Trilha da mata',95],['Ateliê regional',45]]],['12h',[['Almoço no centro',48],['Piquenique',30],['Feira gastronômica',38]]],['15h',[['Balneário',80],['Mirante',35],['Museu',25]]]]){
 const [name,cost]=options[mode]
 if(cost<=left){lines.push(hour+' • '+name+' — '+brl(cost));left-=cost}
 else lines.push(hour+' • Tempo livre')
}
show([...lines,'Total '+brl(num('limit')-left)+' • Saldo '+brl(left)].join('\n'))
}
$('calc').oninput=()=>show('')