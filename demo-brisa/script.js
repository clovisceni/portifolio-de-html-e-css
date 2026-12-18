const $=id=>document.getElementById(id)
const show=value=>$('result').textContent=value
const brl=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const num=id=>Number($(id).value)
function update(){
 $('can').setAttribute('fill',['#307952','#a42d55','#b64421'][num('flavor')])
 const k=num('pack'), q=[1,6,12][k], unit=10*[1,.9,.85][k]
 show(brl(q*unit)+' no kit • '+brl(unit)+' por lata')
}
$('flavor').onchange=$('pack').onchange=update
update()