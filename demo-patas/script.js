const $=id=>document.getElementById(id)
const show=value=>$('result').textContent=value
const brl=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const num=id=>Number($(id).value)
function search(){
 const pets=[['Lua',1,2,'Gosta de locais tranquilos'],['Bento',2,1,'Precisa de tempo para brincar'],['Sol',3,2,'Adora caminhadas longas'],['Pipoca',1,1,'Está aprendendo a usar a guia']]
 const found=pets.filter(([n,s,a])=>(!num('size')||num('size')===s)&&(!num('age')||num('age')===a))
 $('list').innerHTML=found.map(([n,s,a,d])=>'<article><h3>'+n+'</h3>'+['','Pequeno','Médio','Grande'][s]+' • '+(a===1?'Filhote':'Adulto')+'<p>'+d+'</p></article>').join('')
 show(found.length?'':'Nenhum perfil encontrado. Tente outro porte.')
}
$('size').onchange=$('age').onchange=search
search()