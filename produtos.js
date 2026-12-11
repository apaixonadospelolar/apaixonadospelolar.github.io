// LISTA DE PRODUTOS — Apaixonados pelo Lar
// Para adicionar um produto, copie um bloco { ... }, cole abaixo e troque os dados.
//   k   = código do post (ex.: 'JD02')
//   n   = nome do produto            d = descrição curta
//   c   = categoria (cria o filtro automaticamente)
//   s   = loja: 'shopee', 'ml' (Mercado Livre) ou 'amazon'
//   p   = preço atual  o = preço antigo (use só se for real)
//   url = SEU LINK DE AFILIADO
//   img = foto do produto, ex.: 'fotos/jd02.jpg' (opcional; sem foto aparece uma ilustração)
//   ic / col = ilustração e cor de fundo usadas quando não há foto
//   f:1 = produto em destaque ("Achado do dia")
// Atenção: os produtos abaixo são EXEMPLOS. Troque pelos reais.
window.PRODUTOS = [
 {id:'sofa',k:'SF01',n:'Sofá-cama retrátil 3 lugares',d:'Vira cama em poucos segundos. Tecido suede.',c:'Conforto',s:'shopee',p:1093.38,o:1499.0,ic:'sofa',col:'#efdccb',url:'https://shopee.com.br/',f:1},
 {id:'toalha',k:'TL01',n:'Jogo de toalhas 4 peças',d:'2 banho 68×140 cm e 2 rosto 44×80 cm, algodão.',c:'Banho',s:'shopee',p:69.9,o:119.9,ic:'toalha',col:'#ead9d2',url:'https://shopee.com.br/'},
 {id:'org',k:'OR03',n:'Kit organizador de gaveta (6 peças)',d:'Encaixáveis, transparentes, sem ferramentas.',c:'Organização',s:'amazon',p:39.9,o:59.9,ic:'org',col:'#f1e4cf',url:'https://www.amazon.com.br/'},
 {id:'vaso',k:'DC04',n:'Vaso de cerâmica com planta artificial',d:'Costela-de-adão que não precisa regar. 45 cm.',c:'Decoração',s:'shopee',p:69.9,o:109.9,ic:'vaso',col:'#dfe5d3',url:'https://shopee.com.br/'},
 {id:'catraca',k:'CZ02',n:'Catraca + soquetes, kit 46 peças',d:'Maleta organizada, aço cromo-vanádio.',c:'Ferramentas',s:'ml',p:89.9,o:149.9,ic:'catraca',col:'#e3ddd4',url:'https://www.mercadolivre.com.br/'},
 {id:'mangueira',k:'JD02',n:'Mangueira de jardim 20 m reforçada',d:'PVC trançado, com esguicho e engates.',c:'Jardim',s:'shopee',p:79.9,o:129.9,ic:'mangueira',col:'#dce6d6',url:'https://shopee.com.br/'},
 {id:'panela',k:'CZ05',n:'Jogo de panelas antiaderente 5 peças',d:'Revestimento cerâmico, serve em indução.',c:'Cozinha',s:'ml',p:249.9,o:389.9,ic:'panela',col:'#f0dccd',url:'https://www.mercadolivre.com.br/'},
 {id:'almofada',k:'DC07',n:'Kit 4 capas de almofada',d:'Tecido macio, zíper invisível, 45×45 cm.',c:'Decoração',s:'shopee',p:44.9,o:79.9,ic:'almofada',col:'#f3e3d3',url:'https://shopee.com.br/'},
 {id:'air',k:'CZ08',n:'Air fryer 4L digital',d:'Painel touch e cesto antiaderente fácil de lavar.',c:'Cozinha',s:'amazon',p:279.0,o:399.0,ic:'air',col:'#efdccb',url:'https://www.amazon.com.br/'},
 {id:'mop',k:'LP01',n:'Mop giratório com balde',d:'Centrífuga que torce sozinha, refil de microfibra.',c:'Limpeza',s:'shopee',p:89.9,o:149.9,ic:'mop',col:'#dde3dc',url:'https://shopee.com.br/'}
];
