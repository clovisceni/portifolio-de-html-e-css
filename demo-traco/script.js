const $=id=>document.getElementById(id)
const show=value=>$('result').textContent=value
const brl=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const num=id=>Number($(id).value)
function view(i){
 $('glass').setAttribute('fill',['#584634','#657e74','#ad5828'][i])
 $('info').textContent=['Campo Grande • 164 m²','Bonito • 72 m²','Dourados • 230 m²'][i]
 show(['Casa Pátio — Os quartos se abrem para um jardim interno, longe do movimento da rua.','Refúgio 02 — A varanda cobre toda a fachada oeste para sombrear a sala à tarde.','Vila Jardim — Duas casas dividem o quintal e têm entradas independentes.'][i])
}
view(0)