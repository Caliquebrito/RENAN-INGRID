// Memorial de acabamentos, por ambiente.
// Fontes: Memorando de imagens de interiores (09/11/2026) e Memorando de metais Bracci (16/11/2026).
// Cada linha: [item, especificação, nome do ponto no 360° (opcional)]. O ponto faz a linha levar até o lugar exato.
{
  const PISO = ['Piso', 'Portobello Bloomy Off White Natural, 90×90'];
  const BANHO = ['Piso e paredes', 'Portobello Bloomy Fog Externo, 90×90, até o forro', 'Revestimento'];
  const metaisBanho = (mist, acab, chuveiro) => [
    ['Misturador da cuba', `${mist}, ${acab}`, 'Torneira'], ['Chuveiro', `${chuveiro}, ${acab}`, 'Chuveiro'], ['Monocomando do chuveiro', `Aria, ${acab}`],
    ['Ducha higiênica', acab], ['Toalheiro, ganchos e papeleira', `Linha Aria, ${acab}`], ['Ralos', `10×10, ${acab}`]];
  const OURO = metaisBanho('Aria Vita alto', 'dourado escovado', 'Aria de parede com desviador');
  const ACO = metaisBanho('Essence alto', 'aço escovado', 'Aria de parede');
  const NICHO = ['Nicho', 'Horizontal, no próprio porcelanato', 'Nicho'];
  const POLIDO = ['Bancada', 'Granito Branco Siena polido, suspensa', 'Bancada'];
  const CORTINA = ['Cortinas', 'Linho e voal, do forro ao piso', 'Cortinas'];

  window.MEMORIAL = {
    hall: { 'Pisos e paredes': [[...PISO, 'Piso'], ['Degraus', 'Porcelanato em tom Carvalho Castanho', 'Degraus'], ['Paredes', 'Molduras clássicas até o topo', 'Molduras']],
      'Serralheria': [['Guarda-corpo', 'Ferro preto fosco, barras lisas e torcidas com cestinhos', 'Guarda-corpo'], ['Corrimão', 'Nogueira']] },
    estar: { 'Pisos e paredes': [PISO, ['Paredes', 'Molduras clássicas até o topo, na cor da parede', 'Paredes'], ['Forro', 'Gesso com sanca para cortina e spots de 3000 K']],
      'Mobiliário': [['Sofá', 'Clássico americano, bege e areia', 'Sofá'], ['Poltrona', 'Reclinável, em couro caramelo', 'Poltrona'], ['Mesa de centro', 'Oval, em nogueira'], ['Rack', 'Suspenso, em nogueira média', 'Rack'], ['TV', '75”, fixada na parede'], ['Tapete', 'Persa, em tons claros', 'Tapete']],
      'Iluminação e tecidos': [['Arandelas', 'Duas, em bronze escovado', 'Arandelas'], ['Cortina', 'Linho areia até o piso, com blackout em segundo trilho']] },
    adega: { 'Marcenaria': [['Nichos', 'Nogueira média', 'Adega'], ['Portas', 'Vidro com perfis pretos'], ['Armário', 'Gavetas sob a escada', 'Armário sob a escada']], 'Pisos e paredes': [PISO] },
    jantar: { 'Mobiliário': [['Mesa', 'Nogueira, base de pedestal, oito lugares', 'Mesa'], ['Cadeiras', 'Nogueira e linho claro', 'Cadeiras'], ['Cristaleira', 'Off-white acetinada, portas de vidro e puxadores em bronze escovado']], 'Iluminação': [['Lustre', 'Clássico, em bronze escovado', 'Lustre']], 'Pisos e paredes': [PISO] },
    cozinha: { 'Pedra': [['Bancada, frontão e ilha', 'Granito Branco Siena escovado', 'Ilha']],
      'Metais': [['Misturador', 'New Bridge, bronze escovado', 'Torneira'], ['Dispenser e sifão', 'Bronze escovado'], ['Cuba', 'Inox, com calha úmida']],
      'Marcenaria': [['Armários', 'Shaker off-white até o teto, com cornija', 'Marcenaria'], ['Puxadores', 'Bronze escovado'], ['Ilha', 'Painéis Shaker nas laterais', 'Ilha'], ['Coifa', 'Embutida na marcenaria', 'Coifa']],
      'Equipamentos': [['Geladeira', 'Side by side em inox, em nicho', 'Geladeira'], ['Forno e micro-ondas', 'Empilhados']], 'Pisos e paredes': [[...PISO, 'Piso']] },
    despensa: { 'Marcenaria': [['Armários', 'Shaker off-white', 'Marcenaria'], ['Prateleiras', 'Abertas, para potes e cestos', 'Prateleiras']], 'Pedra': [['Bancada', 'Granito Branco Siena polido', 'Bancada']], 'Equipamentos': [['Freezer', 'Horizontal, em espaço próprio', 'Freezer']], 'Pisos e paredes': [PISO] },
    lavanderia: { 'Pedra': [['Bancada', 'Granito Branco Siena polido, com frontão e saia', 'Bancada']], 'Metais': [['Misturador', 'St Louise Basic, preto fosco', 'Torneira'], ['Ralo', '10×10, preto fosco'], ['Cuba', 'Inox, embutida', 'Cuba']],
      'Marcenaria': [['Armários', 'Shaker brancos, suspensos', 'Armários']], 'Equipamentos': [['Lava e seca', 'Grafite, sob a bancada', 'Lava e seca']] },
    deposito: { 'Marcenaria': [['Bancada', 'Madeira maciça com base preta', 'Bancada de trabalho'], ['Painel', 'Perfurado, para ferramentas', 'Painel perfurado']], 'Pisos e paredes': [['Piso', 'Portobello Bloomy Fog Externo'], ['Soleira', 'Granito escuro'], ['Porta externa', 'Alumínio preto fosco']] },
    gourmet: { 'Pedra': [['Churrasqueira', 'Pedra Moledo Champagne bruta', 'Churrasqueira'], ['Bancadas e ilha', 'Granito Branco Siena escovado', 'Ilha']],
      'Metais': [['Misturador', 'New Bridge, bronze escovado', 'Torneira'], ['Dispenser e sifão', 'Bronze escovado'], ['Cuba', 'Inox']],
      'Marcenaria': [['Superiores e ilha', 'Creme, com “X” de celeiro', 'Marcenaria'], ['Inferiores', 'Nogueira'], ['Forro', 'Amadeirado', 'Forro']],
      'Mobiliário': [['Mesa', 'Teca maciça', 'Mesa'], ['Banquetas', 'Couro caramelo', 'Banquetas'], ['TV', '75”']] },
    piscina: { 'Pisos e paredes': [['Deck', 'Em tom Carvalho Castanho', 'Deck'], ['Fachada', 'Faixa em pedra e jardineira', 'Fachada']], 'Ducha externa': [['Chuveiro', 'Aria de parede, cromado'], ['Registro', 'Cromado'], ['Ralo', '10×10, aço escovado']],
      'WC Deck': [['Piso e paredes', 'Portobello Bloomy Fog Externo, até o forro'], ['Bancada', 'Granito Branco Siena polido, suspensa'], ['Cuba', 'De sobrepor, em pedra cinza-chumbo'], ['Misturador', 'Essence alto, preto fosco'], ['Chuveiro', 'Venza de parede, preto fosco'], ['Monocomando do chuveiro', 'Preto fosco'], ['Ducha higiênica', 'Preto fosco'], ['Ralos', '10×10, preto fosco'], ['Toalheiro, ganchos e papeleira', 'Linha Essence, preto']] },
    academia: { 'Pisos e paredes': [['Piso', 'Portobello Bloomy Fog, com borracha na área de pesos', 'Piso'], ['Paredes e teto', 'Suvinil Cinza Prata', 'Paredes'], ['Esquadrias', 'Pretas, com panos de vidro', 'Esquadrias']], 'Equipamentos': [['Força', 'Estação, banco e pesos livres', 'Força'], ['Cardio', 'Esteira', 'Cardio'], ['TV', '55”', 'TV 55”']] },
    lavabo: { 'Pisos e paredes': [PISO, ['Paredes', 'Papel de parede com molduras clássicas', 'Papel de parede']], 'Pedra': [['Bancada', 'Granito Branco Siena escovado, suspensa, com saia', 'Bancada'], ['Cuba', 'De sobrepor, em pedra orgânica bege', 'Cuba']],
      'Metais': [['Misturador da cuba', 'Aria Vita alto, dourado escovado'], ['Ducha higiênica', 'Dourado escovado'], ['Gancho e papeleira', 'Linha Aria, dourado escovado'], ['Ralo', '10×10, dourado escovado']], 'Iluminação': [['Arandelas', 'Dourado escovado', 'Arandelas']] },
    suite01: { 'Marcenaria': [['Guarda-roupa', 'Shaker branco', 'Guarda-roupa'], ['Mesas de cabeceira', 'Brancas, compactas', 'Mesa de cabeceira']], 'Mobiliário': [['Cama', 'De casal, cabeceira estofada bege', 'Cama'], ['TV', '43”', 'TV 43”']], 'Pisos e paredes': [PISO, ['Paredes', 'Molduras clássicas', 'Molduras']] },
    wc01: { 'Pisos e paredes': [BANHO, NICHO], 'Pedra': [POLIDO, ['Cuba', 'De sobrepor, branca', 'Cuba']], 'Metais': ACO, 'Marcenaria': [['Gabinete', 'Suspenso, off-white', 'Gabinete']] },
    suite02: { 'Marcenaria': [['Guarda-roupa', 'Shaker branco', 'Guarda-roupa'], ['Mesas de cabeceira', 'Nogueira', 'Mesas de cabeceira']], 'Mobiliário': [['Cama', 'Queen, cabeceira estofada bege', 'Cama'], ['TV', '50”', 'TV 50”']], 'Tecidos': [CORTINA], 'Pisos e paredes': [PISO] },
    wc02: { 'Pisos e paredes': [BANHO, NICHO], 'Pedra': [POLIDO, ['Cuba', 'De sobrepor, branca', 'Cuba']], 'Metais': ACO, 'Marcenaria': [['Gabinete', 'Suspenso, off-white', 'Gabinete']] },
    mezanino: { 'Serralheria': [['Guarda-corpo', 'Ferro preto fosco com cestinhos', 'Guarda-corpo'], ['Corrimão', 'Nogueira']], 'Pisos e paredes': [PISO, ['Degraus', 'Porcelanato em tom Carvalho Castanho', 'Degraus'], ['Paredes', 'Molduras clássicas', 'Pé-direito duplo']] },
    escritorio: { 'Marcenaria': [['Biblioteca', 'Nogueira média, até o teto, com cornija', 'Biblioteca'], ['Mesas', 'Duas, executivas, em nogueira', 'Mesas'], ['Painel', 'Nogueira', 'Painel'], ['Porta', 'Nogueira, 2,10 m']], 'Mobiliário': [['Cadeiras', 'Couro conhaque'], ['Poltrona', 'De leitura, com puff', 'Canto de leitura'], ['Tapete', 'Persa, em tom vinho', 'Tapete']],
      'Pisos e paredes': [PISO, ['Forro', 'Gesso com molduras', 'Forro']], 'Tecidos': [CORTINA] },
    master: { 'Mobiliário': [['Cama', 'King, cabeceira alta em linho bege', 'Cabeceira'], ['Mesas de cabeceira', 'Nogueira, com abajures de linho', 'Mesas de cabeceira'], ['Cômoda', 'Baixa, em nogueira', 'Cômoda'], ['Poltronas', 'Duas, com mesa redonda', 'Canto de leitura'], ['Tapete', 'De lã, liso, em marfim e areia'], ['TV', '55”, em frente à cama']], 'Iluminação e tecidos': [['Luminária de piso', 'Cúpula em tecido', 'Luminária de piso'], CORTINA], 'Pisos e paredes': [PISO, ['Porta', 'Nogueira, 2,10 m']] },
    closet: { 'Marcenaria': [['Armários', 'Estilo boutique, off-white com detalhes em nogueira', 'Armários'], ['Ilha central', 'Gavetas dos dois lados', 'Ilha central'], ['Penteadeira', 'Com gavetas off-white', 'Penteadeira'], ['Nicho central', 'Para bolsas e sapatos', 'Nicho central']], 'Mobiliário': [['Espelho', 'Oval, moldura em bronze', 'Espelho'], ['Banqueta', 'Estofada, bege', 'Banqueta']], 'Pisos e paredes': [PISO] },
    'wc-master': { 'Pisos e paredes': [['Piso e paredes', 'Portobello Bloomy Off White Natural, 90×90', 'Revestimento'], ['Nicho', 'Horizontal, no próprio porcelanato']], 'Pedra': [['Bancada', 'Granito Branco Siena escovado', 'Bancada'], ['Cuba', 'De sobrepor, em pedra orgânica', 'Cuba']],
      'Metais': [...OURO, ['Banheira', 'Lauren S, freestanding, 1,80 m, branca', 'Banheira'], ['Misturador da banheira', 'Monocomando de piso, dourado escovado', 'Banheira']], 'Marcenaria': [['Gabinete', 'Suspenso, em nogueira', 'Gabinete']] },
    helena: { 'Mobiliário': [['Cama', 'Estofada em rosa antigo, laterais baixas', 'Cama'], ['Banco', 'Junto à janela, com gavetas', 'Banco']], 'Marcenaria': [['Armário', 'Branco, até o teto', 'Armário'], ['Escrivaninha', 'Tampo em madeira', 'Estudo']], 'Pisos e paredes': [PISO, ['Papel de parede', 'Floral, em rosa antigo e creme', 'Cabeceira']], 'Iluminação': [['Lustre', 'Pequeno, dourado', 'Lustre']] },
    'wc-helena': { 'Pisos e paredes': [BANHO, NICHO], 'Pedra': [POLIDO, ['Cuba', 'De sobrepor, em pedra clara e delicada', 'Cuba']], 'Metais': OURO, 'Marcenaria': [['Gabinete', 'Suspenso, off-white', 'Gabinete']] },
    baruch: { 'Mobiliário': [['Cama', 'Estofada em verde-sálvia', 'Cama'], ['Poltrona', 'Com puff', 'Canto de leitura'], ['TV', '55”', 'TV 55”']], 'Marcenaria': [['Guarda-roupa', 'Branco, até o teto', 'Guarda-roupa'], ['Escrivaninha', 'Tampo em madeira', 'Escrivaninha']], 'Pisos e paredes': [PISO, ['Papel de parede', 'Tema dinossauros, verde-sálvia e creme', 'Tema']], 'Iluminação': [['Lustre', 'Pequeno, dourado']] },
    'wc-baruch': { 'Pisos e paredes': [BANHO, NICHO], 'Pedra': [POLIDO, ['Cuba', 'De sobrepor, em pedra rústica', 'Cuba']], 'Metais': OURO, 'Marcenaria': [['Gabinete', 'Suspenso, off-white', 'Gabinete']] }
  };
}

// Plantas: gerais e por ambiente. "ir" é o ambiente que abre em 360°.
window.PLANTAS = [
  ['terreo', 'Térreo'], ['superior', 'Superior'], ['implantacao', 'Implantação'],
  ['social', 'Área social', 'estar'], ['lazer', 'Lazer', 'gourmet'], ['suite-mae', 'Suíte 01', 'suite01'], ['suite-hospedes', 'Suíte 02', 'suite02'], ['academia', 'Academia', 'academia'], ['servico', 'Serviço', 'lavanderia'],
  ['suite-master', 'Suíte Master', 'master'], ['suite-helena', 'Suíte Helena', 'helena'], ['suite-baruch', 'Suíte Baruch', 'baruch'], ['escritorio', 'Escritório', 'escritorio']
];
