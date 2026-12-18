const $=id=>document.getElementById(id)
const show=value=>$('result').textContent=value
const brl=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const num=id=>Number($(id).value)
const quiz=[['Copiar uma seleção','C','V','X'],['Desfazer a última ação','Z','A','P'],['Colar o conteúdo copiado','V','X','C'],['Imprimir no Chrome','P','F','N'],['Abrir uma nova guia no Chrome','T','W','R']]
let pos=0,score=0
function ask(){
 show('');$('next').hidden=true
 const [q,correct,...others]=quiz[pos]
 $('question').textContent=(pos+1)+'/5 • Windows • '+q
 $('answers').replaceChildren()
 others.splice((pos+1)%3,0,correct)
 for(const k of others){
 const b=document.createElement('button')
 b.textContent='Ctrl + '+k
 b.onclick=()=>{
 if(k===correct)score++
 show((k===correct?'Acertou! ':'Resposta correta — ')+'Ctrl + '+correct+' • '+score+' ponto(s)')
 for(const el of $('answers').children)el.disabled=true
 $('next').hidden=false
 $('next').textContent=pos===4?'Jogar novamente':'Próxima'
 }
 $('answers').append(b)
 }
}
$('next').onclick=()=>{if(++pos===5){pos=score=0}ask()}
ask()