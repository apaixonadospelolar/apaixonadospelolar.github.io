// LISTA DE PRODUTOS — Apaixonados pelo Lar
// Para adicionar um produto, copie um bloco { ... }, cole abaixo e troque os dados.
//   id  = identificador interno único (minúsculas, sem espaço)
//   k   = código do post (ex.: 'BN01')
//   n   = nome do produto            d = descrição curta
//   c   = categoria (cria o filtro automaticamente)
//   s   = loja: 'shopee', 'ml' (Mercado Livre) ou 'amazon'
//   p   = preço atual (opcional; sem preço aparece "Ver preço na loja")
//   de:1 = mostra "a partir de" antes do preço (produto com vários tamanhos)
//   pix:1 = mostra "no Pix" depois do preço
//   o   = preço antigo (opcional; use só se for real)
//   url = SEU LINK DE AFILIADO
//   img = foto principal (pasta fotos/)   mais = outras fotos (o visitante toca para trocar)
//   ic / col = ilustração e cor de fundo usadas quando não há foto
//   f:1 = produto em destaque ("Achado do dia")

// As sugestões do botão "Enviar sugestão" vão para o Formulário Google (aba Respostas + aviso por e-mail).
// Se o envio falhar, a mensagem é copiada e o visitante pode abrir o Direct do Instagram.
window.CONTATO = {
 instagram: 'apaixonadospelolar_',
 formulario: 'https://docs.google.com/forms/d/e/1FAIpQLSfbOBy9BiG7Pt6Vaa4i0wjGoOjVx8y1zy-zeKpOIrAD2hCA-A/formResponse',
 campos: { tipo: 'entry.2145786376', mensagem: 'entry.809085790', nome: 'entry.352388481' }
};

// Preços conferidos na Shopee em 11/12/2026. Ofertas relâmpago que acabam às 23h59 de 11/12: CF01, BN02, CF02, CZ04, QT02, QT03, GR01, CB02 e JD01 (conferir depois).
window.PRODUTOS = [
 {id:'cf01',k:'CF01',n:'Sofá-cama Esther 3 lugares reclinável em linho',d:'Vira cama de casal. Espuma D-23, estrutura de madeira de reflorestamento, suporta 110 kg por pessoa.',c:'Sala',s:'shopee',p:1217.16,de:1,pix:1,url:'https://s.shopee.com.br/8AYLw3MP30',img:'fotos/cf01.jpg',mais:['fotos/cf01-medidas.jpg'],ic:'sofa',col:'#efdccb',f:1},
 {id:'bn01',k:'BN01',n:'Armário espelheira Cleópatra com porta',d:'Espelho com porta e prateleiras laterais. Cores: branco com amadeirado, branco ou preto.',c:'Banheiro',s:'shopee',p:123.49,de:1,pix:1,url:'https://s.shopee.com.br/6AnHY7W52O',img:'fotos/bn01.jpg',mais:['fotos/bn01-branco.jpg','fotos/bn01-preto.jpg'],ic:'org',col:'#e3ddd4'},
 {id:'bn02',k:'BN02',n:'Prateleira porta-shampoo com adesivo',d:'Fixa sem furar a parede. Para box, pia ou cozinha. Modelos reto e de canto.',c:'Banheiro',s:'shopee',p:12.50,de:1,url:'https://s.shopee.com.br/60TrLoWiNN',img:'fotos/bn02.jpg',mais:['fotos/bn02-canto.jpg'],ic:'org',col:'#dde3dc'},
 {id:'cf02',k:'CF02',n:'Bicama Multimóveis com guarda-roupa 3 portas (1909)',d:'Cama com auxiliar, armário e nichos. 240 × 183 cm. Colchões 188 × 88 e 188 × 78 cm.',c:'Quarto',s:'shopee',p:910.80,pix:1,url:'https://s.shopee.com.br/8Krm8MLli1',img:'fotos/cf02.jpg',mais:['fotos/cf02-medidas.jpg'],ic:'sofa',col:'#efe6da'},

 // Natal
 {id:'nt01',k:'NT01',n:'Cortina de luz natalina com 148 LEDs',d:'Cascata com estrelas, sinos, renas e árvores para janela, porta ou parede. Bivolt.',c:'Natal',s:'shopee',p:69.99,url:'https://s.shopee.com.br/8fUcc99clb',img:'fotos/nt01.jpg',ic:'lumi',col:'#e6dccb'},
 {id:'nt02',k:'NT02',n:'Mini árvore de Natal de LED acrílica',d:'Luz quente para decorar a mesa ou a estante. Confira o tamanho disponível na loja.',c:'Natal',s:'shopee',p:25.80,url:'https://s.shopee.com.br/6L6hprwAov',img:'fotos/nt02.jpg',ic:'lumi',col:'#e6dccb'},
 {id:'nt03',k:'NT03',n:'Cortina de luz LED 3 × 3 m com controle',d:'300 LEDs, ligação USB e 8 modos. Luz quente ou branca.',c:'Natal',s:'shopee',p:24.90,de:1,url:'https://s.shopee.com.br/2gDPT8nf3I',img:'fotos/nt03.jpg',ic:'lumi',col:'#e6dccb'},
 {id:'nt04',k:'NT04',n:'Toalha de mesa natalina',d:'Para mesa de 4 ou 6 lugares, ou caminho de mesa.',c:'Natal',s:'shopee',p:13.99,de:1,url:'https://s.shopee.com.br/1Li1shajY9',img:'fotos/nt04.jpg',ic:'toalha',col:'#e6dccb'},

 // Cozinha
 {id:'cz05',k:'CZ05',n:'Cortador de legumes multifuncional',d:'Corta, fatia e rala, com lâminas de inox intercambiáveis, cesta e recipiente.',c:'Cozinha',s:'shopee',p:80,url:'https://s.shopee.com.br/7pvVcM1nZ0',img:'fotos/cz01.jpg',ic:'org',col:'#dde3dc'},
 {id:'cz06',k:'CZ06',n:'Organizador de geladeira com tampa 2,2 L',d:'Com cesto de drenagem para frutas e verduras. Vendido com 1, 2 ou 4 unidades.',c:'Cozinha',s:'shopee',p:29.90,de:1,url:'https://s.shopee.com.br/2qWpfHmfNO',img:'fotos/cz02.jpg',ic:'org',col:'#dde3dc'},
 {id:'cz03',k:'CZ03',n:'Porta-temperos giratório',d:'Gira 360° e vem com potes de vidro e tampa dosadora. Versões com 6, 9 ou 12 potes.',c:'Cozinha',s:'shopee',p:27.99,de:1,url:'https://s.shopee.com.br/3VmWSXNK1u',img:'fotos/cz03.jpg',ic:'org',col:'#dde3dc'},
 {id:'cz04',k:'CZ04',n:'Torneira giratória com braço articulado',d:'Dois modos de jato. Modelos de parede ou mesa em preto, cinza ou prata.',c:'Cozinha',s:'shopee',p:25.98,de:1,url:'https://s.shopee.com.br/7AfopHn1sA',img:'fotos/cz04.jpg',ic:'org',col:'#dde3dc'},

 // Quarto
 {id:'qt01',k:'QT01',n:'Kit colcha casal box com 2 fronhas',d:'3 peças com babado e várias estampas para escolher.',c:'Quarto',s:'shopee',p:59.99,url:'https://s.shopee.com.br/1CeI7rqAy',img:'fotos/qt01.jpg',ic:'almofada',col:'#efe6da'},
 {id:'qt02',k:'QT02',n:'Jogo de lençol 400 fios toque acetinado',d:'Do berço ao king, em várias cores. Tecido de poliéster.',c:'Quarto',s:'shopee',p:15.89,de:1,url:'https://s.shopee.com.br/4fyTqiDKRH',img:'fotos/qt02.jpg',ic:'almofada',col:'#efe6da'},
 {id:'qt03',k:'QT03',n:'Cortina blackout 2,20 × 1,30 m',d:'Ajuda a barrar a luz no quarto ou na sala. Várias cores.',c:'Quarto',s:'shopee',p:30.90,de:1,url:'https://s.shopee.com.br/20xifowg9h',img:'fotos/qt03.jpg',ic:'toalha',col:'#efe6da'},

 // Banheiro
 {id:'bn03',k:'BN03',n:'Kit 4 toalhas de banho 100% algodão',d:'70 × 130 cm. As cores vão sortidas, conforme o estoque da loja.',c:'Banheiro',s:'shopee',p:94.91,pix:1,url:'https://s.shopee.com.br/9V3jbc84GU',img:'fotos/bn03.jpg',ic:'toalha',col:'#e3ddd4'},
 {id:'bn04',k:'BN04',n:'Kit escova sanitária com base e 8 esponjas',d:'Refil descartável. Para usar na parede ou no chão. Na loja, escolha "Escova+Base+8 Esponja".',c:'Banheiro',s:'shopee',p:49.90,url:'https://s.shopee.com.br/4fyTqmpist',img:'fotos/bn04.jpg',ic:'mop',col:'#e3ddd4'},

 // Organização
 {id:'or01',k:'OR01',n:'Sapateira com 9 prateleiras para 24 pares',d:'Com capa de tecido TNT. 158 × 60 × 30 cm.',c:'Organização',s:'shopee',p:57.99,url:'https://s.shopee.com.br/3B9g40dpHO',img:'fotos/or01.jpg',ic:'org',col:'#e3ddd4'},
 {id:'or02',k:'OR02',n:'Organizador móvel com rodinhas',d:'Para cozinha, banheiro ou lavanderia. Preto ou branco, em mais de um tamanho.',c:'Organização',s:'shopee',p:42.99,de:1,url:'https://s.shopee.com.br/40in3YEFdd',img:'fotos/or02.jpg',ic:'org',col:'#e3ddd4'},

 // Produtos que já estavam no Linktree
 {id:'sf01',k:'SF01',n:'Sofá-cama Sérvia 2,00 m em linho',d:'Bege, da King House. Vira cama para receber visitas.',c:'Sala',s:'shopee',p:1150.92,pix:1,url:'https://s.shopee.com.br/AKcl6au7yF',img:'fotos/sf01.jpg',ic:'sofa',col:'#efdccb'},
 {id:'cz01',k:'CZ01',n:'Jogo de panelas antiaderente 10 peças',d:'Cor cappuccino, com tampas de vidro, frigideira, fervedor e kit de talheres.',c:'Cozinha',s:'shopee',p:199.41,pix:1,url:'https://s.shopee.com.br/5LDzOxqu28',img:'fotos/cz01-panelas.jpg',ic:'panela',col:'#dde3dc'},
 {id:'cz02',k:'CZ02',n:'Garrafa térmica de café Verona 1,8 L',d:'Para café, chá ou água. Várias cores para escolher.',c:'Cozinha',s:'shopee',p:73.99,de:1,url:'https://s.shopee.com.br/9V3YLqld9P',img:'fotos/cz02-garrafa.jpg',ic:'garrafa',col:'#dde3dc'},
 {id:'es01',k:'ES01',n:'Espremedor elétrico automático',d:'Para laranja, limão e tangerina. Modelos Clássico e Premium.',c:'Cozinha',s:'shopee',p:50.99,de:1,url:'https://s.shopee.com.br/AUwDfsHDWe',img:'fotos/es01.jpg',ic:'org',col:'#dde3dc'},
 {id:'gr01',k:'GR01',n:'Garrafa térmica de inox 1 L',d:'Com capinha protetora de silicone antiderrapante. Confira as cores em estoque.',c:'Cozinha',s:'shopee',p:31.99,url:'https://s.shopee.com.br/115613orNV',img:'fotos/gr01.jpg',ic:'garrafa',col:'#dde3dc'},
 {id:'ct01',k:'CT01',n:'Copo térmico 1200 ml com alça e canudo',d:'Em aço inoxidável, com canudo de metal. Confira as cores em estoque.',c:'Cozinha',s:'shopee',p:52.99,url:'https://s.shopee.com.br/7AfjLo2GBS',img:'fotos/ct01.jpg',ic:'caneca',col:'#dde3dc'},
 {id:'cb02',k:'CB02',n:'Jogo de lençol Queen 400 fios 4 peças',d:'Com elástico, toque macio e várias estampas. Para cama box Queen.',c:'Quarto',s:'shopee',p:61.90,url:'https://s.shopee.com.br/9zzowljj8Y',img:'fotos/cb02.jpg',ic:'almofada',col:'#efe6da'},
 {id:'cb01',k:'CB01',n:'Jogo de toalhas de banho 4 peças',d:'100% algodão, felpuda e macia. Várias combinações de cores.',c:'Banheiro',s:'shopee',p:74.90,url:'https://s.shopee.com.br/AKcfLNiSSa',img:'fotos/cb01.jpg',ic:'toalha',col:'#e3ddd4'},
 {id:'jd01',k:'JD01',n:'Mangueira de jardim reforçada',d:'De 5 a 50 metros, com engate, conector e esguicho.',c:'Jardim',s:'shopee',p:20.55,de:1,url:'https://s.shopee.com.br/5qAFzsp01H',img:'fotos/jd01.jpg',ic:'mangueira',col:'#dde3dc'},
 {id:'jd02',k:'JD02',n:'Kit 4 ferramentas de jardinagem',d:'Em aço carbono com cabo de madeira, para vasos, horta e jardim.',c:'Jardim',s:'shopee',p:27.92,url:'https://s.shopee.com.br/AUw5Xghp7d',img:'fotos/jd02.jpg',ic:'vaso',col:'#dde3dc'},
 {id:'fe01',k:'FE01',n:'Jogo de chave catraca 40 ou 46 peças',d:'Maleta completa para reparos em casa e no carro.',c:'Ferramentas',s:'shopee',p:28.99,de:1,url:'https://s.shopee.com.br/5fqpnZpdME',img:'fotos/fe01.jpg',ic:'catraca',col:'#e3ddd4'},
 {id:'fe02',k:'FE02',n:'Parafusadeira e furadeira Nakasaki 25V',d:'Sem fio, com 1 bateria, acessórios e maleta.',c:'Ferramentas',s:'shopee',p:95.99,url:'https://s.shopee.com.br/5VXPbGqGhB',img:'fotos/fe02.jpg',ic:'catraca',col:'#e3ddd4'},
 {id:'ps01',k:'PS01',n:'Kit pesca traíra completo',d:'Com anzóis, chumbos, cabos de aço e boias.',c:'Pesca',s:'shopee',p:21.99,url:'https://s.shopee.com.br/8fURN6dOdv',img:'fotos/ps01.jpg',ic:'org',col:'#dde3dc'},
 {id:'ps02',k:'PS02',n:'Kit de pesca duplo com 2 varas',d:'2 varas telescópicas, 2 molinetes e acessórios.',c:'Pesca',s:'shopee',p:129.99,url:'https://s.shopee.com.br/8VB1Ane1yu',img:'fotos/ps02.jpg',ic:'org',col:'#dde3dc'},
 {id:'ps03',k:'PS03',n:'Kit de pesca completo com vara 1,70 m',d:'1 vara, 1 molinete e acessórios.',c:'Pesca',s:'shopee',p:77.99,url:'https://s.shopee.com.br/8KrayUefJt',img:'fotos/ps03.jpg',ic:'org',col:'#dde3dc'},
 {id:'jn01',k:'JN01',n:'Kit 3 calças jeans masculinas skinny',d:'Com elastano. Escolha a combinação de cores e o tamanho na loja.',c:'Moda',s:'shopee',p:135.99,url:'https://s.shopee.com.br/5fqvZ47ZAa',img:'fotos/jn01.jpg',ic:'mochila',col:'#e3ddd4'}
];
