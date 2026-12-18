const $=id=>document.getElementById(id)
const show=value=>$('result').textContent=value
const brl=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const num=id=>Number($(id).value)
function brew(){
 const m=num('method'),water=150*num('cups')
 show($('cups').checkValidity()?Math.round(water/[15,13,11][m])+' g de café • '+water+' ml de água • '+['Moagem média, cerca de 3 min','Moagem grossa, aguarde 4 min antes de prensar','Moagem média fina, pressione após 1 min'][m]:'Informe de 1 a 20 xícaras.')
}
$('method').onchange=$('cups').oninput=brew
brew()