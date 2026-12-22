// Dados do passeio. Para mudar um texto ou mover um ponto, é só aqui.
// Ângulos em graus: giro 0 é o centro da panorâmica (direita positivo), altura positiva para cima.
//
// AMBIENTES[id] = {
//   n: número na planta, nome, area, piso: 'terreo' | 'superior',
//   xy: posição da câmera na planta (0 a 1700 na largura), rot: lugar do número na planta (opcional), norte: direção do giro 0 na planta (0 = direita, 90 = para baixo),
//   olhar: [giro, altura] ao chegar, aberto: true mantém a direção da caminhada,
//   portas: [destino, giro, altura, rótulo opcional],
//   pontos: [giro, altura, título, texto, material ou null],
//   fotos: renders em foto/
// }

window.MATERIAIS = {
  piso:    ['Porcelanato Bloomy', 'Portobello 90×90. Off White Natural nos ambientes e Fog Externo nos banheiros, exceto no WC Master, que segue em Off White.'],
  carvalho:['Carvalho Castanho', 'Tom de madeira quente nos degraus, em porcelanato, e no deck.'],
  granito: ['Granito Branco Siena', 'Escovado na cozinha, gourmet, lavabo e WC Master. Polido nos demais.'],
  pedra:   ['Pedra natural', 'Moledo Champagne bruta na churrasqueira e cubas em pedra orgânica.'],
  dourado: ['Dourado escovado', 'Metais Bracci no lavabo, WC Master e banheiros da Helena e do Baruch.'],
  bronze:  ['Bronze escovado', 'Misturadores New Bridge da cozinha e da gourmet, lustre, arandelas e puxadores.'],
  aco:     ['Aço escovado', 'Metais Bracci nos banheiros das Suítes 01 e 02.'],
  preto:   ['Preto fosco', 'Guarda-corpo em ferro, esquadrias, lavanderia e WC Deck.'],
  madeira: ['Nogueira e madeira', 'Nogueira média nos móveis e painéis. Teca maciça na mesa da gourmet.'],
  shaker:  ['Marcenaria Shaker', 'Off-white, até o teto, com cornija. Suspensa nas áreas molhadas.'],
  parede:  ['Paredes e papéis', 'Molduras clássicas na cor da parede e papéis de parede.'],
  tecido:  ['Tecidos e estofados', 'Linho, voal, couro e tapetes em tons claros e quentes.']
};

window.AMBIENTES = {
  hall: { n: 1, nome: 'Hall de entrada', area: 'Pé-direito duplo', piso: 'terreo', xy: [300, 745], norte: 0, olhar: [-8, 4], aberto: true,
    portas: [['estar', 12, -20], ['adega', -27, -12], ['mezanino', -47, 1, 'Subir a escada']],
    pontos: [[-66, -24, 'Degraus', 'Porcelanato em tom Carvalho Castanho, o mesmo do deck.', 'carvalho'], [-30, -28, 'Guarda-corpo', 'Ferro preto fosco, barras lisas e torcidas com cestinhos e corrimão em nogueira.', 'preto'], [27, 33, 'Molduras', 'Clássicas, até o topo do pé-direito duplo, valorizadas por spots de luz quente.', 'parede'], [52, -52, 'Piso', 'Portobello Bloomy Off White Natural 90×90, com aspecto de pedra, contínuo em toda a área social.', 'piso']],
    fotos: ['hall', 'escada'] },

  estar: { n: 2, nome: 'Sala de estar', area: '22,60 m²', piso: 'terreo', xy: [430, 800], rot: [540, 800], norte: -38, olhar: [18, -2], aberto: true,
    portas: [['hall', -118, -30], ['adega', -24, -20], ['jantar', 27, -9], ['mezanino', -78, 2, 'Subir a escada']],
    pontos: [[84, -24, 'Rack', 'Suspenso, em nogueira média, sob a TV 75”.', 'madeira'], [97, 28, 'Arandelas', 'Duas, em bronze escovado, com cúpula clara.', 'bronze'], [-6, -24, 'Sofá', 'Estofado claro, com base em trama de corda.', 'tecido'], [34, -19, 'Poltrona', 'Reclinável, em couro caramelo.', 'tecido'], [12, -62, 'Tapete', 'Persa, em tons claros.', 'tecido'], [118, 22, 'Paredes', 'Molduras clássicas até o topo, na cor da parede.', 'parede']],
    fotos: ['estar', 'jantar-estar'] },

  adega: { n: 1, nome: 'Adega', area: 'Sob a escada', piso: 'terreo', xy: [560, 605], rot: [612, 590], norte: -31, olhar: [-22, 2], aberto: true,
    portas: [['hall', -152, -24], ['lavabo', -79, -14], ['jantar', 44, -26], ['estar', 100, -36]],
    pontos: [[-15, 14, 'Adega', 'Nichos em nogueira média e portas de vidro com perfis pretos. Decorativa, sem refrigeração.', 'madeira'], [-40, -8, 'Fundo iluminado', 'Pedra translúcida com luz, em tons de âmbar.', 'pedra'], [-122, -28, 'Armário sob a escada', 'Gavetas em madeira, com puxadores dourados.', 'madeira'], [-52, 73, 'Guarda-corpo', 'Ferro preto fosco com cestinhos e corrimão em nogueira.', 'preto']],
    fotos: ['adega', 'escada'] },

  jantar: { n: 8, nome: 'Sala de jantar', area: '15,92 m²', piso: 'terreo', xy: [735, 590], rot: [850, 604], norte: 122, olhar: [-62, -6], aberto: true,
    portas: [['cozinha', -128, -28], ['estar', -8, -44], ['hall', 41, -10], ['suite01', 147, -14], ['suite02', 163, 2]],
    pontos: [[-72, -31, 'Mesa', 'Em nogueira, com base de pedestal, para oito lugares.', 'madeira'], [-52, -44, 'Cadeiras', 'Encosto medalhão, estrutura em nogueira e linho claro.', 'tecido'], [-67, 16, 'Lustre', 'Clássico, em bronze escovado, com cúpulas de tecido, centralizado na mesa.', 'bronze'], [-168, -8, 'Bancada', 'Granito Branco Siena escovado, com luz de tarefa sob os armários.', 'granito'], [93, 10, 'Adega', 'Em madeira e vidro, à vista da mesa.', 'madeira']],
    fotos: ['jantar', 'jantar-estar'] },

  cozinha: { n: 9, nome: 'Cozinha', area: '19,44 m²', piso: 'terreo', xy: [905, 800], rot: [1110, 602], norte: -70, olhar: [2, -6], aberto: true,
    portas: [['jantar', -44, -34], ['gourmet', 66, -4], ['despensa', 28, 6], ['estar', -100, -1]],
    pontos: [[-20, 14, 'Marcenaria', 'Shaker off-white até o teto, com cornija e puxadores em bronze escovado.', 'shaker'], [-19, 4, 'Coifa', 'Embutida na marcenaria.', null], [14, -19, 'Ilha', 'Tampo em granito Branco Siena escovado e painéis Shaker, com cinco banquetas.', 'granito'], [5, -6, 'Torneira', 'Misturador New Bridge, da Bracci, em bronze escovado.', 'bronze'], [24, -5, 'Geladeira', 'Side by side em inox, em nicho.', null], [-8, -56, 'Piso', 'Bloomy Off White 90×90, contínuo desde o hall.', 'piso']],
    fotos: ['cozinha', 'jantar'] },

  despensa: { n: 10, nome: 'Despensa', area: '3,69 m²', piso: 'terreo', xy: [1238, 415], norte: 180, olhar: [0, -4],
    portas: [['cozinha', -78, -6], ['lavanderia', 78, -6]],
    pontos: [[-27, -34, 'Marcenaria', 'Shaker off-white, com bancada em granito.', 'shaker'], [-14, -17, 'Bancada', 'Granito Branco Siena polido.', 'granito'], [12, 22, 'Prateleiras', 'Abertas, com potes e luz embutida.', 'shaker'], [25, -36, 'Freezer', 'Horizontal, em espaço próprio.', null]],
    fotos: ['despensa'] },

  lavanderia: { n: 15, nome: 'Lavanderia', area: '3,96 m²', piso: 'terreo', xy: [1236, 255], norte: 180, olhar: [2, -6],
    portas: [['despensa', -84, -6], ['deposito', 70, -8]],
    pontos: [[-8, -19, 'Bancada', 'Suspensa, em Branco Siena polido, com frontão e saia.', 'granito'], [-24, -20, 'Cuba', 'Em inox, embutida.', null], [-24, -8, 'Torneira', 'Misturador St Louise Basic, da Bracci, em preto fosco.', 'preto'], [0, 32, 'Armários', 'Shaker brancos, acima e abaixo, sem encostar no piso.', 'shaker'], [36, -41, 'Lava e seca', 'Grafite, sob a bancada.', null], [112, 24, 'Varal', 'Retrátil, na parede.', null]],
    fotos: ['lavanderia'] },

  deposito: { n: 14, nome: 'Depósito e oficina', area: '2,82 m²', piso: 'terreo', xy: [1308, 165], norte: 0, olhar: [0, 0], limite: 74,
    portas: [['lavanderia', -78, -12], ['gourmet', 78, -12]],
    pontos: [[10, -35, 'Bancada de trabalho', 'Tampo em madeira maciça e base preta, com gavetas e portas.', 'madeira'], [-28, -14, 'Painel perfurado', 'Para ferramentas, com prateleira em madeira.', 'preto'], [22, 44, 'Armários', 'Superiores pretos, com luz embutida.', 'preto']],
    fotos: ['deposito'] },

  gourmet: { n: 11, nome: 'Área gourmet', area: '24,69 m²', piso: 'terreo', xy: [1515, 885], rot: [1310, 770], norte: -120, olhar: [-12, -4], aberto: true,
    portas: [['cozinha', -46, -2], ['piscina', 112, -36, 'Deck e piscina'], ['academia', 45, -4]],
    pontos: [[33, 14, 'Churrasqueira', 'Corpo inteiro em Pedra Moledo Champagne bruta.', 'pedra'], [6, -9, 'Ilha', 'Tampo em Branco Siena escovado e fechamento com “X” de celeiro.', 'granito'], [21, -5, 'Torneira', 'Misturador New Bridge, da Bracci, em bronze escovado.', 'bronze'], [14, 11, 'Marcenaria', 'Superiores em creme, inferiores em nogueira.', 'shaker'], [-5, -23, 'Banquetas', 'Em couro caramelo.', 'tecido'], [-58, -36, 'Mesa', 'Teca maciça, com cadeiras de encosto em X.', 'madeira'], [-30, 42, 'Forro', 'Amadeirado, cobrindo a gourmet inteira.', 'madeira']],
    fotos: ['gourmet', 'gourmet-2'] },

  piscina: { n: null, nome: 'Deck e piscina', area: 'Lazer externo', piso: 'terreo', xy: [1668, 600], norte: -155, olhar: [-22, 6], aberto: true,
    portas: [['gourmet', -38, -14], ['academia', 28, -4], ['foto:wc-deck', 44, 3, 'WC Deck']],
    pontos: [[3, 8, 'Churrasqueira', 'A Pedra Moledo Champagne aparece desde a piscina.', 'pedra'], [-15, -42, 'Deck', 'Em tom Carvalho Castanho, ligando a gourmet à piscina.', 'carvalho'], [-20, 40, 'Fachada', 'Faixa em pedra e jardineira na varanda da Suíte Master.', 'pedra']],
    fotos: ['gourmet', 'wc-deck'] },

  academia: { n: 13, nome: 'Academia', area: '11,75 m²', piso: 'terreo', xy: [1420, 400], norte: -85, olhar: [62, -4],
    portas: [['piscina', 66, -10, 'Deck e piscina'], ['gourmet', 62, -40]],
    pontos: [[-92, 6, 'Força', 'Estação de musculação, banco e pesos livres.', null], [98, -8, 'Cardio', 'Esteira voltada para a janela.', null], [83, 27, 'TV 55”', 'No alto, de frente para a esteira.', null], [97, 14, 'Esquadrias', 'Panos de vidro com esquadria preta e persianas horizontais.', 'preto'], [-60, -52, 'Piso', 'Borracha na área de pesos e porcelanato claro no restante.', 'piso'], [-72, 34, 'Paredes', 'Suvinil Cinza Prata, com luz linear no forro.', 'parede']],
    fotos: ['academia-2', 'academia'] },

  lavabo: { n: 3, nome: 'Lavabo', area: '2,04 m²', piso: 'terreo', xy: [640, 468], norte: -90, olhar: [2, -10],
    portas: [['adega', -72, -4, 'Sala de estar']],
    pontos: [[62, 26, 'Papel de parede', 'Paisagem em tom terroso, com molduras clássicas na parte baixa.', 'parede'], [22, -36, 'Bancada', 'Suspensa, em Branco Siena escovado, com saia.', 'granito'], [4, -26, 'Cuba', 'De sobrepor, em pedra orgânica bege.', 'pedra'], [-31, 21, 'Arandelas', 'Dourado escovado, com cúpula de tecido, como os metais.', 'dourado'], [4, 14, 'Espelho', 'Cantos arredondados, sobre o papel de parede.', null]],
    fotos: ['lavabo', 'lavabo-2'] },

  suite01: { n: 4, nome: 'Suíte 01', area: '8,68 m²', piso: 'terreo', xy: [605, 365], norte: -46, olhar: [-8, -6],
    portas: [['wc01', -132, -6], ['jantar', 66, -2, 'Área social']],
    pontos: [[-25, -4, 'Cama', 'De casal, com cabeceira estofada bege.', 'tecido'], [-50, -28, 'Mesa de cabeceira', 'Branca, de linhas clássicas, com abajur.', 'shaker'], [20, 12, 'Guarda-roupa', 'Shaker branco, quatro portas, até o teto.', 'shaker'], [108, 16, 'TV 43”', 'Na parede, em frente à cama.', null], [-78, -12, 'Molduras', 'Clássicas, na cor da parede.', 'parede']],
    fotos: ['s1-a', 's1-c', 's1-b'] },

  wc01: { n: 5, nome: 'WC Suíte 01', area: '≈ 3,5 m²', piso: 'terreo', xy: [522, 310], norte: -175, olhar: [-52, -12],
    portas: [['suite01', -122, -6]],
    pontos: [[-66, -40, 'Gabinete', 'Suspenso, off-white, com duas portas e quatro gavetas.', 'shaker'], [-88, -27, 'Bancada', 'Granito Branco Siena polido, com frontão.', 'granito'], [-67, -12, 'Torneira', 'Misturador Essence alto, da Bracci, em aço escovado.', 'aco'], [-60, -22, 'Cuba', 'De sobrepor, retangular, branca.', null], [74, -6, 'Nicho', 'Horizontal, com luz embutida.', 'piso'], [68, 26, 'Chuveiro', 'De parede, linha Aria, da Bracci, em aço escovado. Box de correr em vidro.', 'aco'], [0, 24, 'Revestimento', 'Bloomy Fog Externo 90×90, do piso ao forro.', 'piso']],
    fotos: ['wc1-a', 'wc1-b'] },

  suite02: { n: 6, nome: 'Suíte 02', area: '13,99 m²', piso: 'terreo', xy: [965, 405], norte: -135, olhar: [4, -6],
    portas: [['jantar', -62, 2, 'Área social'], ['wc02', 141, -10]],
    pontos: [[-14, 0, 'Cama', 'Queen, com cabeceira estofada bege.', 'tecido'], [-41, -27, 'Mesas de cabeceira', 'Em madeira escura, com gavetas.', 'madeira'], [36, 8, 'Cortinas', 'Tecido areia e voal, do forro ao piso.', 'tecido'], [78, 16, 'TV 50”', 'Em frente à cama.', null], [-120, 10, 'Guarda-roupa', 'Shaker branco, do piso ao teto.', 'shaker']],
    fotos: ['s2-a', 's2-b', 's2-c'] },

  wc02: { n: 7, nome: 'WC Suíte 02', area: '≈ 3,5 m²', piso: 'terreo', xy: [1050, 310], norte: 0, olhar: [16, -12],
    portas: [['suite02', 72, -6]],
    pontos: [[8, -44, 'Gabinete', 'Suspenso, off-white, com porta e quatro gavetas.', 'shaker'], [38, -24, 'Bancada', 'Granito Branco Siena polido, com frontão.', 'granito'], [17, -12, 'Torneira', 'Misturador Essence alto, da Bracci, em aço escovado.', 'aco'], [22, -28, 'Cuba', 'De sobrepor, redonda, branca.', null], [-72, -10, 'Nicho', 'Horizontal, com luz embutida.', 'piso'], [-60, 22, 'Chuveiro', 'De parede, linha Aria, da Bracci, em aço escovado. Box de correr em vidro.', 'aco'], [-14, 26, 'Revestimento', 'Bloomy Fog Externo 90×90, do piso ao forro.', 'piso']],
    fotos: ['wc2-a', 'wc2-b'] },

  mezanino: { n: null, nome: 'Mezanino', area: 'Chegada da escada', piso: 'superior', xy: [585, 530], norte: 0, olhar: [32, -8],
    portas: [['hall', 158, -34, 'Descer a escada'], ['helena', -44, 6], ['baruch', -21, 0], ['master', -1, 6], ['escritorio', -8, -30]],
    pontos: [[60, -52, 'Guarda-corpo', 'O mesmo da escada: ferro preto fosco com cestinhos e corrimão em nogueira.', 'preto'], [84, 8, 'Pé-direito duplo', 'Molduras clássicas e spots de luz quente.', 'parede'], [-24, -70, 'Degraus', 'Porcelanato em tom Carvalho Castanho.', 'carvalho']],
    fotos: ['escada', 'roupeiro'] },

  escritorio: { n: 16, nome: 'Escritório e biblioteca', area: '12,14 m²', piso: 'superior', xy: [855, 665], norte: 38, olhar: [2, -4],
    portas: [['mezanino', -136, -4]],
    pontos: [[-22, 13, 'Biblioteca', 'Em nogueira média, com prateleiras iluminadas e armário na base.', 'madeira'], [-28, -26, 'Mesas', 'Duas mesas executivas em nogueira, com cadeiras em couro conhaque.', 'madeira'], [49, -18, 'Canto de leitura', 'Poltrona capitonê com puff, junto à janela.', 'tecido'], [-2, -56, 'Tapete', 'Persa, em tom vinho.', 'tecido'], [20, 44, 'Forro', 'Em caixotões, com molduras.', 'parede'], [148, 10, 'Painel', 'Parede em nogueira, com quadro iluminado.', 'madeira'], [32, 12, 'Cortinas', 'Voal claro, do forro ao piso.', 'tecido']],
    fotos: ['esc-a', 'esc-b', 'esc-c'] },

  master: { n: 17, nome: 'Suíte Master', area: '≈ 21 m²', piso: 'superior', xy: [1205, 565], norte: 40, olhar: [-14, -6], aberto: true,
    portas: [['master-2', 26, -42, 'Mais perto da janela'], ['closet', -51, 5], ['mezanino', 171, -6]],
    pontos: [[-76, -6, 'Cabeceira', 'Alta, em linho bege, com cama king.', 'tecido'], [-104, -46, 'Mesas de cabeceira', 'Em nogueira, com gavetas e abajures de linho.', 'madeira'], [14, -18, 'Cômoda', 'Em nogueira, com gavetas e portas.', 'madeira'], [70, -26, 'Canto de leitura', 'Duas poltronas claras e mesa redonda em madeira.', 'tecido'], [88, 0, 'Luminária de piso', 'Haste dourada e cúpula em tecido.', 'dourado'], [54, 14, 'Cortinas', 'Linho claro, do forro ao piso, embutidas na moldura.', 'tecido']],
    fotos: ['master-a', 'master-b', 'master-c', 'master-d'] },

  'master-2': { n: 17, nome: 'Suíte Master', area: 'Vista da janela', piso: 'superior', xy: [1500, 700], norte: -148, olhar: [-6, -6], aberto: true,
    portas: [['master', -40, -26, 'Canto de leitura'], ['closet', 63, 4], ['mezanino', -13, 8]],
    pontos: [[-67, 7, 'TV 55”', 'Em frente à cama, centralizada na moldura.', null], [-61, -32, 'Frigobar', 'Verde-escuro, integrado à cômoda.', null], [22, 0, 'Cabeceira', 'Alta, em linho bege.', 'tecido'], [50, 20, 'Paredes', 'Molduras clássicas na cor da parede.', 'parede'], [0, -66, 'Tapete', 'Trama em tom areia, sob a cama.', 'tecido']],
    fotos: ['master-d', 'master-a', 'master-b'] },

  closet: { n: 18, nome: 'Closet Master', area: '12,71 m²', piso: 'superior', xy: [1405, 415], norte: -42, olhar: [-12, -8],
    portas: [['wc-master', -83, 2], ['master', 60, -2]],
    pontos: [[-24, -38, 'Ilha central', 'Gavetas dos dois lados, tampo em madeira e puxadores dourados.', 'madeira'], [-36, 10, 'Nicho central', 'Todo em madeira, com luz embutida, para bolsas e sapatos.', 'madeira'], [30, 10, 'Espelho', 'Oval, com moldura em bronze e luz no contorno, suspenso do forro.', 'bronze'], [42, -20, 'Penteadeira', 'Bancada suspensa em madeira, com gavetas off-white.', 'madeira'], [25, -32, 'Banqueta', 'Estofada em tom bege.', 'tecido'], [-110, -30, 'Armários', 'Estilo boutique em off-white, com prateleiras em madeira.', 'shaker']],
    fotos: ['closet-a', 'closet-b', 'closet-c', 'closet-d'] },

  'wc-master': { n: 19, nome: 'WC Suíte Master', area: '10,37 m²', piso: 'superior', xy: [1225, 400], norte: -165, olhar: [10, -10],
    portas: [['closet', 160, -4]],
    pontos: [[-22, -34, 'Gabinete', 'Suspenso, em nogueira, com oito gavetas.', 'madeira'], [4, -22, 'Bancada', 'Granito Branco Siena escovado, com saia.', 'granito'], [-23, -9, 'Torneira', 'Misturador Aria Vita alto, da Bracci, em dourado escovado.', 'dourado'], [-24, -18, 'Cuba', 'De sobrepor, em pedra orgânica.', 'pedra'], [-8, 16, 'Espelhos', 'Dois, em arco, com moldura fina.', 'dourado'], [49, 20, 'Chuveiro', 'De parede com desviador, linha Aria, da Bracci, em dourado escovado.', 'dourado'], [80, -24, 'Banheira', 'Freestanding Lauren S, 1,80 m, com misturador de piso em dourado escovado.', 'dourado'], [-90, 18, 'Revestimento', 'Bloomy Off White Natural 90×90, no piso e nas paredes.', 'piso']],
    fotos: ['wcm-a', 'wcm-b'] },

  helena: { n: 20, nome: 'Suíte Helena', area: '15,84 m²', piso: 'superior', xy: [560, 408], norte: -115, olhar: [12, -8], aberto: true,
    portas: [['helena-2', -14, -28, 'Junto à varanda'], ['wc-helena', 125, -14], ['mezanino', 156, -4]],
    pontos: [[24, -48, 'Cama', 'Estofada em rosa antigo, com laterais baixas.', 'tecido'], [70, 14, 'Cabeceira', 'Arco com papel floral delicado e arandelas dos dois lados.', 'parede'], [8, -8, 'Estudo', 'Escrivaninha em madeira, entre estantes em arco.', 'madeira'], [-78, 20, 'Armário', 'Branco, até o teto, com puxadores dourados.', 'shaker'], [36, -16, 'Banco', 'Junto à janela, com gavetas.', 'shaker'], [-5, 38, 'Lustre', 'Dourado, com cúpulas de tecido.', 'dourado']],
    fotos: ['helena-a', 'helena-b', 'helena-c'] },

  'helena-2': { n: 20, nome: 'Suíte Helena', area: 'Vista da varanda', piso: 'superior', xy: [355, 255], norte: 6, olhar: [-10, -8], aberto: true,
    portas: [['helena', 20, -28, 'Junto ao armário']],
    pontos: [[-92, -22, 'Escrivaninha', 'Tampo em madeira e gavetas com puxadores dourados.', 'madeira'], [-51, -30, 'Cadeira', 'Com encosto em forma de laço.', 'tecido'], [-134, 14, 'Estante', 'Em arco, com prateleiras em madeira.', 'shaker'], [52, -18, 'Poltrona', 'Estofada em tecido claro.', 'tecido'], [-92, 34, 'Papel de parede', 'Floral delicado, em rosa e creme.', 'parede']],
    fotos: ['helena-c', 'helena-a', 'helena-b'] },

  'wc-helena': { n: 21, nome: 'WC Helena', area: '3,84 m²', piso: 'superior', xy: [650, 330], norte: -20, olhar: [16, -14],
    portas: [['helena', 90, -6]],
    pontos: [[42, -33, 'Bancada', 'Suspensa, em Branco Siena polido, com saia.', 'granito'], [20, -15, 'Torneira', 'Misturador Aria Vita alto, da Bracci, em dourado escovado.', 'dourado'], [6, -45, 'Gabinete', 'Suspenso, off-white, com porta e duas gavetas.', 'shaker'], [21, -28, 'Cuba', 'De sobrepor, em pedra.', 'pedra'], [-40, 14, 'Chuveiro', 'De parede com desviador, linha Aria, da Bracci, em dourado escovado.', 'dourado'], [-52, -8, 'Nicho', 'Horizontal, com luz embutida.', 'piso'], [8, 34, 'Revestimento', 'Bloomy Fog Externo 90×90, do piso ao forro.', 'piso']],
    fotos: ['wch'] },

  baruch: { n: 22, nome: 'Suíte Baruch', area: '15,84 m²', piso: 'superior', xy: [890, 375], norte: -40, olhar: [2, -6],
    portas: [['wc-baruch', -174, 0], ['mezanino', 170, -30]],
    pontos: [[22, -12, 'Cama', 'Estofada em verde-sálvia.', 'tecido'], [30, 16, 'Tema', 'Dinossauros em verde-sálvia e creme, com papel xadrez e prateleiras.', 'parede'], [-20, -18, 'Canto de leitura', 'Poltrona com puff, junto à janela.', 'tecido'], [-128, -33, 'Escrivaninha', 'Integrada, com tampo em madeira e cadeira de dinossauro.', 'madeira'], [-80, -27, 'Organização', 'Cestos na altura dele e estante lateral.', 'madeira'], [-108, 8, 'TV 55”', 'Em painel ripado branco, com luz embutida.', null], [112, 14, 'Guarda-roupa', 'Branco, do piso ao teto, com puxadores de dinossauro.', 'shaker']],
    fotos: ['baruch-a', 'baruch-c', 'baruch-b', 'baruch-d'] },

  'wc-baruch': { n: 23, nome: 'WC Baruch', area: '3,84 m²', piso: 'superior', xy: [790, 320], norte: -138, olhar: [-34, -12],
    portas: [['baruch', -107, -4]],
    pontos: [[-24, -34, 'Bancada', 'Suspensa, em Branco Siena polido, com saia.', 'granito'], [-61, -12, 'Torneira', 'Misturador Aria Vita alto, da Bracci, em dourado escovado.', 'dourado'], [-42, -46, 'Gabinete', 'Suspenso, off-white, com porta e duas gavetas.', 'shaker'], [-66, -23, 'Cuba', 'De sobrepor, em pedra rústica.', 'pedra'], [40, 18, 'Chuveiro', 'De parede com desviador, linha Aria, da Bracci, em dourado escovado.', 'dourado'], [52, -9, 'Nicho', 'Horizontal, com luz embutida.', 'piso'], [-40, 14, 'Espelho', 'Com moldura dourada.', 'dourado'], [2, 28, 'Revestimento', 'Bloomy Fog Externo 90×90, do piso ao forro.', 'piso']],
    fotos: ['wcb'] }
};

// Ordem do menu e do passeio guiado
window.ROTEIRO = ['hall', 'estar', 'adega', 'lavabo', 'suite01', 'wc01', 'suite02', 'wc02', 'jantar', 'cozinha', 'despensa', 'lavanderia', 'deposito', 'gourmet', 'piscina', 'academia',
  'mezanino', 'escritorio', 'master', 'master-2', 'closet', 'wc-master', 'helena', 'helena-2', 'wc-helena', 'baruch', 'wc-baruch'];
