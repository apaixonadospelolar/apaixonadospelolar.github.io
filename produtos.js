// LISTA DE PRODUTOS — Apaixonados pelo Lar
// Para adicionar um produto, copie um bloco { ... }, cole abaixo e troque os dados.
//   id  = identificador interno único (minúsculas, sem espaço)
//   k   = código do post (ex.: 'BN01')
//   n   = nome do produto            d = descrição curta
//   c   = categoria (cria o filtro automaticamente)
//   s   = loja: 'shopee', 'ml' (Mercado Livre) ou 'amazon'
//   p   = preço atual (opcional; sem preço aparece "Ver preço na loja")
//   o   = preço antigo (opcional; use só se for real)
//   url = SEU LINK DE AFILIADO
//   img = foto principal (pasta fotos/)   mais = outras fotos (o visitante toca para trocar)
//   ic / col = ilustração e cor de fundo usadas quando não há foto
//   f:1 = produto em destaque ("Achado do dia")

// Para onde vão as sugestões do botão "Enviar sugestão":
// - sem whatsapp: a mensagem é copiada e abre o Direct do Instagram abaixo
// - com whatsapp (ex.: '5511999999999'): abre o WhatsApp com a mensagem pronta
window.CONTATO = { instagram: 'apaixonadospelolar_', whatsapp: '' };

window.PRODUTOS = [
 {id:'cf01',k:'CF01',n:'Sofá-cama Esther 3 lugares reclinável em linho',d:'Vira cama de casal. Espuma D-23, estrutura de madeira de reflorestamento, suporta 110 kg por pessoa.',c:'Sala',s:'shopee',url:'https://s.shopee.com.br/8AYLw3MP30',img:'fotos/cf01.jpg',mais:['fotos/cf01-medidas.jpg'],ic:'sofa',col:'#efdccb',f:1},
 {id:'bn01',k:'BN01',n:'Armário espelheira Cleópatra com porta',d:'Espelho com porta e prateleiras laterais. Cores: branco com amadeirado, branco ou preto.',c:'Banheiro',s:'shopee',url:'https://s.shopee.com.br/6AnHY7W52O',img:'fotos/bn01.jpg',mais:['fotos/bn01-branco.jpg','fotos/bn01-preto.jpg'],ic:'org',col:'#e3ddd4'},
 {id:'bn02',k:'BN02',n:'Prateleira porta-shampoo com adesivo',d:'Fixa sem furar a parede. Para box, pia ou cozinha. Modelos reto e de canto.',c:'Banheiro',s:'shopee',url:'https://s.shopee.com.br/60TrLoWiNN',img:'fotos/bn02.jpg',mais:['fotos/bn02-canto.jpg'],ic:'org',col:'#dde3dc'},
 {id:'cf02',k:'CF02',n:'Bicama Multimóveis com guarda-roupa 3 portas (1909)',d:'Cama com auxiliar, armário e nichos. 240 × 183 cm. Colchões 188 × 88 e 188 × 78 cm.',c:'Quarto',s:'shopee',url:'https://s.shopee.com.br/8Krm8MLli1',img:'fotos/cf02.jpg',mais:['fotos/cf02-medidas.jpg'],ic:'sofa',col:'#efe6da'}
];
