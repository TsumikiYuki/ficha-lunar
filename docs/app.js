/* Ficha Lunar · criador rápido de fichas 5e (SRD 5.1) — Lunar Neko
   Sem build: este arquivo + estilo.css + regras.json + texto-xx.json. */
{
'use strict'

// ============================================================ apoio
// Coloque aqui o link de apoio (Livepix, apoia.se, Ko-fi…). Vazio = o botão não aparece.
const APOIO = { url: 'https://livepix.gg/tsumiki', nome: 'Livepix' }
// Contador de visitas (GoatCounter: grátis, sem cookies). Coloque o código da sua conta, ex.: 'lunarneko'. Vazio = desligado.
const CONTADOR = 'lunarneko'
// Rodando dentro do app Android (Capacitor)?
const NATIVO = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform())

// ============================================================ textos da interface (PT / EN / ES)
const UI = {
  carregando: ['carregando regras…', 'loading rules…', 'cargando reglas…'],
  semNome: ['Sem nome', 'Unnamed', 'Sin nombre'],
  nome: ['Nome', 'Name', 'Nombre'], nivel: ['Nível', 'Level', 'Nivel'],
  iniciativa: ['Iniciativa', 'Initiative', 'Iniciativa'], pv: ['PV', 'HP', 'PG'], desl: ['Desloc.', 'Speed', 'Velocidad'],
  dv: ['Dados de Vida', 'Hit Dice', 'Dados de golpe'], ca: ['CA', 'AC', 'CA'], prof: ['Proficiência', 'Proficiency', 'Competencia'],
  valor: ['Valor', 'Score', 'Valor'], mod: ['Mod', 'Mod', 'Mod'], salv: ['Salv.', 'Save', 'Salv.'],
  inspiracao: ['Inspiração', 'Inspiration', 'Inspiración'], percPassiva: ['Percepção passiva', 'Passive Perception', 'Percepción pasiva'],
  abaPericias: ['Perícias', 'Skills', 'Habilidades'], abaAtaques: ['Ataques', 'Attacks', 'Ataques'], abaMagias: ['Magias', 'Spells', 'Conjuros'],
  abaTracos: ['Traços', 'Features', 'Rasgos'], abaItens: ['Itens', 'Items', 'Objetos'], abaNotas: ['Notas', 'Notes', 'Notas'],
  voltar: ['Voltar', 'Back', 'Atrás'], proximo: ['Próximo', 'Next', 'Siguiente'], pronto: ['Pronto', 'Done', 'Listo'], cancelar: ['Cancelar', 'Cancel', 'Cancelar'],
  aplicar: ['Aplicar', 'Apply', 'Aplicar'], concluir: ['Concluir', 'Finish', 'Terminar'], fechar: ['Fechar', 'Close', 'Cerrar'], pular: ['Pular (usar sugestões)', 'Skip (use suggestions)', 'Saltar (usar sugerencias)'],
  // passos de criação
  cRaca: ['Raça', 'Race', 'Raza'], cRacaD: ['Já vem escolhido. Troque se quiser — o bônus aparece do lado.', 'Already picked. Change it if you like — the bonus is on the right.', 'Ya está elegido. Cámbialo si quieres: el bono aparece al lado.'],
  cClasse: ['Classe', 'Class', 'Clase'], cClasseD: ['A cor da ficha segue a classe.', 'The sheet color follows the class.', 'El color de la hoja sigue la clase.'],
  cSub: ['Arquétipo', 'Archetype', 'Arquetipo'], cSubD: ['Escolhas da classe no 1º nível.', 'Class choices at 1st level.', 'Elecciones de clase en el nivel 1.'],
  outraSub: ['Outro (escrever o nome)', 'Other (type a name)', 'Otro (escribir el nombre)'],
  cAtr: ['Atributos', 'Ability Scores', 'Características'], cAtrD: ['Já distribuídos para a classe. Toque num valor para trocar.', 'Already set for your class. Tap a value to swap.', 'Ya repartidos para tu clase. Toca un valor para cambiarlo.'],
  padrao: ['Padrão', 'Standard', 'Estándar'], compra: ['Compra', 'Point Buy', 'Compra'], rolar: ['Rolar', 'Roll', 'Tirar'], livre: ['Livre', 'Custom', 'Libre'],
  pontosRest: ['Pontos restantes', 'Points left', 'Puntos restantes'], rolarDeNovo: ['Rolar 4d6 de novo', 'Reroll 4d6', 'Volver a tirar 4d6'],
  bonusRaca: ['Bônus de raça', 'Racial bonus', 'Bono racial'], meioElfo: ['+1 em dois atributos (Meio-Elfo)', '+1 to two scores (Half-Elf)', '+1 a dos características (Semielfo)'],
  cPer: ['Perícias', 'Skills', 'Habilidades'], cPerD: ['Antecedente e perícias já marcados. Troque o que quiser.', 'Background and skills are pre-marked. Swap anything.', 'Trasfondo y habilidades ya marcados. Cambia lo que quieras.'],
  antecedente: ['Antecedente', 'Background', 'Trasfondo'], bgCustom: ['Personalizado', 'Custom', 'Personalizado'], bgNome: ['Nome do antecedente', 'Background name', 'Nombre del trasfondo'],
  daClasse: ['Da classe', 'From class', 'De clase'], doBg: ['Do antecedente', 'From background', 'Del trasfondo'], daRaca: ['Da raça', 'From race', 'De raza'],
  especialista: ['Especialização (dobra a proficiência)', 'Expertise (double proficiency)', 'Pericia (competencia doble)'],
  cEq: ['Equipamento', 'Equipment', 'Equipo'], cEqD: ['Pacote inicial da classe. Escolha uma opção de cada.', 'Class starting kit. Pick one of each.', 'Equipo inicial de clase. Elige una de cada.'],
  semProf: ['sem proficiência', 'not proficient', 'sin competencia'], fixo: ['Também recebe', 'You also get', 'También recibes'],
  cMag: ['Magias', 'Spells', 'Conjuros'], cMagD: ['Já tem sugestões marcadas. Toque para trocar.', 'Suggestions are pre-marked. Tap to swap.', 'Hay sugerencias marcadas. Toca para cambiar.'],
  truques: ['Truques', 'Cantrips', 'Trucos'], conhecidas: ['Magias conhecidas', 'Spells known', 'Conjuros conocidos'], grimorio: ['Grimório', 'Spellbook', 'Libro de conjuros'], preparadas: ['Preparadas', 'Prepared', 'Preparados'],
  cNome: ['Nome', 'Name', 'Nombre'], cNomeD: ['Último passo. Dá pra mudar tudo depois na ficha.', 'Last step. You can change everything on the sheet later.', 'Último paso. Puedes cambiarlo todo después en la hoja.'],
  sortear: ['Sortear nome', 'Random name', 'Nombre al azar'], alinhamento: ['Alinhamento', 'Alignment', 'Alineamiento'],
  concluirQ: ['Concluir criação?', 'Finish creation?', '¿Terminar la creación?'],
  // subir de nível
  subirQ: ['Subir {n} de nível?', 'Level up {n}?', '¿Subir de nivel a {n}?'], novidades: ['Novidades', "What's new", 'Novedades'],
  multiAviso: ['Multiclasse ainda não está disponível.', 'Multiclassing is not available yet.', 'El multiclase aún no está disponible.'],
  pvT: ['Pontos de Vida', 'Hit Points', 'Puntos de golpe'], atual: ['Atual', 'Current', 'Actual'], proxNivel: ['Próximo nível', 'Next level', 'Siguiente nivel'],
  max: ['Máx', 'Max', 'Máx'], media: ['Média', 'Avg', 'Media'], dado: ['dado', 'die', 'dado'], modCon: ['Mod CON', 'CON mod', 'Mod CON'],
  asiT: ['Aumento de atributo', 'Ability Score Improvement', 'Mejora de característica'], asiD: ['Escolha um (+2) ou dois (+1 cada) atributos — ou um talento.', 'Pick one (+2) or two (+1 each) scores — or a feat.', 'Elige una (+2) o dos (+1 cada) características, o una dote.'],
  talento: ['Talento', 'Feat', 'Dote'], nomeTalento: ['Nome do talento', 'Feat name', 'Nombre de la dote'],
  escolhaN: ['escolha {n}', 'choose {n}', 'elige {n}'], novasMagias: ['Novas magias', 'New spells', 'Conjuros nuevos'],
  subiu: ['Nível {n}!', 'Level {n}!', '¡Nivel {n}!'], desfazerNivel: ['Desfazer último nível', 'Undo last level', 'Deshacer último nivel'],
  // menu
  abaFicha: ['Ficha', 'Sheet', 'Hoja'], destino: ['Ao baixar', 'When downloading', 'Al descargar'], galeria: ['Salvar na galeria', 'Save to gallery', 'Guardar en la galería'],
  salvoGaleria: ['Salvo na galeria ✦ (álbum Ficha Lunar)', 'Saved to your gallery ✦ (Ficha Lunar album)', 'Guardado en la galería ✦ (álbum Ficha Lunar)'],
  salvoDownloads: ['Salvo em Downloads › Ficha Lunar ✦', 'Saved to Downloads › Ficha Lunar ✦', 'Guardado en Descargas › Ficha Lunar ✦'], idiomaAuto: ['Automático (do sistema)', 'Automatic (system)', 'Automático (sistema)'], idiomaAutoC: ['Auto', 'Auto', 'Auto'], profCurto: ['Profic.', 'Prof.', 'Compet.'], config: ['Configurações', 'Settings', 'Ajustes'], cfgFicha: ['Esta ficha', 'This character', 'Esta hoja'], cfgSobre: ['Sobre e termos', 'About & terms', 'Acerca y términos'],
  novoPerso: ['Novo personagem', 'New character', 'Nuevo personaje'], fotosT: ['Fotos e visual', 'Photos & look', 'Fotos y estilo'], fotoPersoD: ['Retrato que aparece no topo e na imagem baixada', 'Portrait shown at the top and in the exported image', 'Retrato arriba y en la imagen descargada'],
  fotoFundoD: ['Wallpaper atrás da ficha inteira', 'Wallpaper behind the whole sheet', 'Fondo detrás de toda la hoja'], visualD: ['Cores, tema e cantos', 'Colors, theme and corners', 'Colores, tema y esquinas'],
  modoEdD2: ['Toque em qualquer número pra mudar', 'Tap any number to change it', 'Toca cualquier número para cambiarlo'], dicaSegurar: ['Dica: segure qualquer número pra editar', 'Tip: press and hold any number to edit it', 'Consejo: mantén pulsado un número para editarlo'], abaMais: ['Mais', 'More', 'Más'], compartilhar: ['Compartilhar', 'Share', 'Compartir'], sairDeNovo: ['Toque em voltar de novo para sair', 'Press back again to exit', 'Pulsa atrás otra vez para salir'],
  menu: ['Menu', 'Menu', 'Menú'], subirNivel: ['Subir de nível', 'Level Up', 'Subir de nivel'], descCurto: ['Descanso curto', 'Short Rest', 'Descanso corto'], descLongo: ['Descanso longo', 'Long Rest', 'Descanso largo'],
  personalizar: ['Personalizar visual', 'Customize look', 'Personalizar aspecto'], exportar: ['Baixar / Importar', 'Download / Import', 'Descargar / Importar'],
  salvs: ['Salvaguardas', 'Saving Throws', 'Salvaciones'],
  avisos: ['Avisos', 'Notices', 'Avisos'],
  raPers: ['Raça personalizada', 'Custom race', 'Raza personalizada'], clPers: ['Classe personalizada', 'Custom class', 'Clase personalizada'],
  persD: ['Homebrew: você escreve o nome e os bônus', 'Homebrew: you type the name and bonuses', 'Homebrew: tú escribes el nombre y los bonos'],
  nomeRaca: ['Nome da raça', 'Race name', 'Nombre de la raza'], exRaca: ['ex.: Sereia', 'e.g. Merfolk', 'ej.: Sirena'], exIdiomas: ['ex.: Comum, Aquan', 'e.g. Common, Aquan', 'ej.: Común, Acuano'],
  tracosRaca: ['Traços (um por linha: Nome: descrição)', 'Traits (one per line: Name: description)', 'Rasgos (uno por línea: Nombre: descripción)'],
  exTracos: ['Respirar na água: você respira debaixo d’água.\nVisão no escuro: enxerga 18 m no escuro.', 'Water breathing: you can breathe underwater.\nDarkvision: you see 60 ft in the dark.', 'Respirar bajo el agua: respiras bajo el agua.\nVisión en la oscuridad: ves 18 m en la oscuridad.'],
  nomeClasse: ['Nome da classe', 'Class name', 'Nombre de la clase'], exClasse: ['ex.: Mahou Shoujo', 'e.g. Magical Girl', 'ej.: Chica Mágica'],
  quantasPer: ['Perícias à escolha (de qualquer lista)', 'Skill picks (from any list)', 'Habilidades a elegir (de cualquier lista)'],
  semMagia: ['Nenhuma', 'None', 'Ninguna'], magCompleta: ['Completa', 'Full', 'Completa'], magMetade: ['Metade', 'Half', 'Media'], magPacto: ['Pacto', 'Pact', 'Pacto'],
  caracteristicas: ['Características (uma por linha: Nome: descrição)', 'Features (one per line: Name: description)', 'Rasgos de clase (uno por línea: Nombre: descripción)'],
  exCarac: ['Transformação: ação bônus, ganha 10 PV temporários.\nVarinha estelar: ataque mágico 1d8 radiante.', 'Transformation: bonus action, gain 10 temporary HP.\nStar wand: magic attack 1d8 radiant.', 'Transformación: acción adicional, ganas 10 PG temporales.\nVarita estelar: ataque mágico 1d8 radiante.'],
  ataquePers: ['Ataque personalizado', 'Custom attack', 'Ataque personalizado'], ataquePersD: ['Pra armas mágicas, ataques naturais ou homebrew.', 'For magic weapons, natural attacks or homebrew.', 'Para armas mágicas, ataques naturales o homebrew.'],
  exAtaque: ['ex.: Garras', 'e.g. Claws', 'ej.: Garras'], tipoNota: ['Tipo de dano ou nota', 'Damage type or note', 'Tipo de daño o nota'], exTipo: ['cortante, alcance 1,5 m', 'slashing, reach 5 ft', 'cortante, alcance 1,5 m'],
  remover: ['Remover', 'Remove', 'Quitar'], adicionar: ['Adicionar', 'Add', 'Añadir'], descricao: ['Descrição', 'Description', 'Descripción'],
  magiasPers: ['Magias personalizadas', 'Custom spells', 'Conjuros personalizados'], exMagia: ['ex.: Raio Estelar', 'e.g. Star Ray', 'ej.: Rayo Estelar'],
  semMagiaClasse: ['Sua classe não conjura magias, mas você pode criar magias personalizadas abaixo.', "Your class doesn't cast spells, but you can create custom spells below.", 'Tu clase no lanza conjuros, pero puedes crear conjuros personalizados abajo.'],
  dicaEditarExtra: ['Pra mudar ou apagar um ataque personalizado, use o modo edição (✎).', 'To change or delete a custom attack, use edit mode (✎).', 'Para cambiar o borrar un ataque personalizado, usa el modo edición (✎).'],
  appAndroid: ['Baixar app Android', 'Download Android app', 'Descargar app Android'], appAndroidD: ['APK · funciona sem internet', 'APK · works offline', 'APK · funciona sin internet'],
  apoiar: ['Apoiar', 'Support', 'Apoyar'], apoioD: ['A Ficha Lunar é grátis e sem anúncios. Se ela te ajudou, dá uma força pra manter o projeto vivo ✦', 'Ficha Lunar is free and ad-free. If it helped you, chip in to keep the project alive ✦', 'Ficha Lunar es gratis y sin anuncios. Si te ayudó, échale una mano al proyecto ✦'],
  sobreT: ['Sobre a Ficha Lunar', 'About Ficha Lunar', 'Sobre Ficha Lunar'],
  tituloSite: ['Ficha Lunar · Criador de ficha de D&D 5e grátis, rápido e no celular', 'Ficha Lunar · Free, fast D&D 5e character sheet maker for mobile', 'Ficha Lunar · Creador de hojas de D&D 5e gratis, rápido y en el móvil'],
  faq: [[
    ['O que é a Ficha Lunar?', 'Um criador e ficha de personagem de D&D 5ª edição feito pra ser rápido no celular: tudo já vem pré-escolhido e você só ajusta o que quiser. Depois é só jogar — a ficha calcula, rola os dados e sobe de nível.'],
    ['É grátis? Precisa de conta?', 'É grátis, sem cadastro e sem anúncios.'],
    ['Tem app pra Android?', 'Tem! Menu (⋮) → Baixar app Android. Ele funciona sem internet. No iPhone, use o menu do navegador → "Adicionar à tela inicial".'],
    ['Posso usar raças e classes de outros livros?', 'As regras prontas são as abertas do SRD 5.1. Pra coisas de outros livros, use o arquétipo "Outro", os itens livres e o modo edição (✎) pra ajustar qualquer número.'],
  ], [
    ['What is Ficha Lunar?', 'A D&D 5th edition character builder and sheet made to be fast on your phone: everything comes pre-picked and you only tweak what you want. Then just play — the sheet does the math, rolls dice and levels up.'],
    ['Is it free? Do I need an account?', 'It is free, with no sign-up and no ads.'],
    ['Is there an Android app?', 'Yes! Menu (⋮) → Download Android app. It works offline. On iPhone, use the browser menu → "Add to Home Screen".'],
    ['Can I use races and classes from other books?', 'The built-in rules are the open SRD 5.1. For other books, use the "Other" archetype, free items and edit mode (✎) to change any number.'],
  ], [
    ['¿Qué es Ficha Lunar?', 'Un creador y hoja de personaje de D&D 5ª edición hecho para ser rápido en el móvil: todo viene preelegido y solo ajustas lo que quieras. Luego a jugar: la hoja calcula, tira los dados y sube de nivel.'],
    ['¿Es gratis? ¿Necesito cuenta?', 'Es gratis, sin registro y sin anuncios.'],
    ['¿Hay app para Android?', '¡Sí! Menú (⋮) → Descargar app Android. Funciona sin internet. En iPhone, usa el menú del navegador → "Añadir a pantalla de inicio".'],
    ['¿Puedo usar razas y clases de otros libros?', 'Las reglas incluidas son las abiertas del SRD 5.1. Para otros libros, usa el arquetipo "Otro", los objetos libres y el modo edición (✎) para cambiar cualquier número.'],
  ]], editar: ['Editar ficha', 'Edit sheet', 'Editar hoja'],
  modoEdD: ['Modo edição: toque em qualquer número para mudar', 'Edit mode: tap any number to change it', 'Modo edición: toca cualquier número para cambiarlo'],
  editarD: ['Deixe vazio para usar o valor calculado.', 'Leave empty to use the calculated value.', 'Déjalo vacío para usar el valor calculado.'],
  automatico: ['Automático', 'Automatic', 'Automático'], salvar: ['Salvar', 'Save', 'Guardar'], proficiente: ['Proficiente', 'Proficient', 'Competente'],
  proficiencia: ['Proficiência', 'Proficiency', 'Competencia'], bonusExtra: ['Bônus extra (item mágico, talento…)', 'Extra bonus (magic item, feat…)', 'Bono extra (objeto mágico, dote…)'],
  valorFinal: ['Valor agora', 'Current value', 'Valor actual'], bonusAtaque: ['Bônus de ataque', 'Attack bonus', 'Bono de ataque'], ajusteMaxT: ['PV máximo', 'Max HP', 'PG máximos'],
  termos: ['Termos de Uso e Privacidade', 'Terms of Use & Privacy', 'Términos de uso y privacidad'], termosData: ['Última atualização: 21 de dezembro de 2026.', 'Last updated: December 21, 2026.', 'Última actualización: 21 de diciembre de 2026.'], entendi: ['Entendi, escolher imagem', 'Got it, choose image', 'Entendido, elegir imagen'],
  avisoImgT: ['Antes de enviar a imagem', 'Before you add an image', 'Antes de subir la imagen'],
  avisoImg: ['Use só imagens que você tem o direito de usar: desenhos seus, artes que você comprou ou encomendou, ou imagens com permissão do artista. Não use arte de outra pessoa sem autorização, principalmente se for postar a imagem da ficha. A imagem fica só no seu aparelho — não é enviada pra nenhum servidor.', 'Only use images you have the right to use: your own drawings, art you bought or commissioned, or images the artist allowed. Don\'t use someone else\'s art without permission, especially if you will post the sheet image. The image stays on your device — it is not uploaded anywhere.', 'Usa solo imágenes que tengas derecho a usar: dibujos tuyos, arte que compraste o encargaste, o imágenes con permiso del artista. No uses arte ajena sin permiso, sobre todo si vas a publicar la imagen de la hoja. La imagen queda solo en tu dispositivo: no se sube a ningún servidor.'],
  avisoLista: [[
    ['🖼 Imagens', 'Use só fotos e artes que você tem direito de usar (suas, compradas, encomendadas ou com permissão). Ao postar a imagem da ficha, o retrato e o fundo vão junto.'],
    ['💾 Suas fichas', 'As fichas ficam salvas só neste navegador, neste aparelho. Se limpar os dados do navegador ou trocar de celular, elas somem. Faça backup: Baixar → JSON.'],
    ['🔒 Privacidade', 'Nada é enviado pra servidor: fichas, fotos e anotações ficam no seu aparelho. Só contamos visitas, de forma anônima e sem cookies.'],
    ['📖 Regras', 'Usa o conteúdo aberto do SRD 5.1 (CC-BY-4.0). Raças, classes e magias de outros livros não vêm prontas — use os campos livres. Não é um produto oficial de D&D.'],
    ['🎲 Mestre manda', 'Os números são calculados pelas regras, mas a palavra final é do mestre da sua mesa.'],
  ], [
    ['🖼 Images', 'Only use photos and art you have the right to use (your own, bought, commissioned or with permission). When you post the sheet image, the portrait and background go with it.'],
    ['💾 Your characters', 'Characters are saved only in this browser, on this device. Clearing browser data or switching phones deletes them. Back up: Download → JSON.'],
    ['🔒 Privacy', 'Nothing is sent to a server: sheets, photos and notes stay on your device.'],
    ['📖 Rules', 'Uses the open SRD 5.1 content (CC-BY-4.0). Races, classes and spells from other books are not included — use the free fields. Not an official D&D product.'],
    ['🎲 The DM decides', 'Numbers follow the rules, but your table\'s DM has the final word.'],
  ], [
    ['🖼 Imágenes', 'Usa solo fotos y arte que tengas derecho a usar (tuyas, compradas, encargadas o con permiso). Al publicar la imagen de la hoja, el retrato y el fondo van con ella.'],
    ['💾 Tus hojas', 'Las hojas se guardan solo en este navegador, en este dispositivo. Si borras los datos o cambias de móvil, se pierden. Haz copia: Descargar → JSON.'],
    ['🔒 Privacidad', 'No se envía nada a ningún servidor: hojas, fotos y notas quedan en tu dispositivo.'],
    ['📖 Reglas', 'Usa el contenido abierto del SRD 5.1 (CC-BY-4.0). Razas, clases y conjuros de otros libros no vienen incluidos: usa los campos libres. No es un producto oficial de D&D.'],
    ['🎲 Manda el máster', 'Los números siguen las reglas, pero la última palabra es del máster de tu mesa.'],
  ]],
  baixarImg: ['Baixar imagem', 'Download image', 'Descargar imagen'], qualPagina: ['Qual página', 'Which page', 'Qué página'], todas: ['Todas', 'All', 'Todas'],
  pag1: ['Personagem', 'Character', 'Personaje'], pag2: ['Perícias', 'Skills', 'Habilidades'], pag3: ['Magias', 'Spells', 'Conjuros'], paraImportar: ['pra importar depois', 'to import later', 'para importar luego'],
  baixarComo: ['Baixar a ficha como', 'Download the sheet as', 'Descargar la hoja como'], ou: ['Ou copie o texto', 'Or copy the text', 'O copia el texto'],
  gerando: ['Gerando o arquivo…', 'Making the file…', 'Generando el archivo…'], baixado: ['Pronto! Arquivo salvo.', 'Done! File saved.', '¡Listo! Archivo guardado.'],
  erroBaixar: ['Não deu pra baixar aqui.', "Couldn't download here.", 'No se pudo descargar aquí.'],
  editarCriacao: ['Refazer criação', 'Redo creation', 'Rehacer creación'], novaFicha: ['Nova ficha', 'New character', 'Nueva hoja'], apagar: ['Apagar ficha', 'Delete character', 'Borrar hoja'],
  idioma: ['Idioma', 'Language', 'Idioma'], minhasFichas: ['Minhas fichas', 'My characters', 'Mis hojas'],
  apagarQ: ['Apagar {n}? Não tem como desfazer.', 'Delete {n}? This cannot be undone.', '¿Borrar a {n}? No se puede deshacer.'],
  refazerQ: ['Refazer a criação do zero? Nível, PV e itens voltam ao início.', 'Redo creation from scratch? Level, HP and items reset.', '¿Rehacer la creación? Nivel, PG y objetos se reinician.'],
  // pv
  dano: ['Dano', 'Damage', 'Daño'], cura: ['Cura', 'Heal', 'Curar'], temp: ['Temp.', 'Temp', 'Temp.'], quanto: ['Quanto?', 'How much?', '¿Cuánto?'],
  maximo: ['máximo', 'max', 'máximo'], salvMorte: ['Salvaguardas contra a morte', 'Death saves', 'Salvaciones contra muerte'], sucesso: ['Sucesso', 'Success', 'Éxito'], falha: ['Falha', 'Failure', 'Fallo'],
  ajustarMax: ['Bônus no PV máximo', 'Max HP bonus', 'Bono a PG máximos'],
  // descansos
  curtoD: ['Gaste Dados de Vida para recuperar PV. Recursos de descanso curto voltam.', 'Spend Hit Dice to heal. Short-rest resources come back.', 'Gasta Dados de golpe para curarte. Vuelven los recursos de descanso corto.'],
  gastarDado: ['Gastar 1 dado ({d})', 'Spend 1 die ({d})', 'Gastar 1 dado ({d})'], restantes: ['restantes', 'left', 'restantes'],
  longoD: ['PV no máximo, espaços de magia e recursos de volta, metade dos Dados de Vida.', 'Full HP, spell slots and resources back, half your Hit Dice.', 'PG al máximo, espacios y recursos de vuelta, la mitad de los Dados de golpe.'],
  descansou: ['Descansado ✦', 'Rested ✦', 'Descansado ✦'],
  // magias
  cd: ['CD', 'DC', 'CD'], ataqueMag: ['Ataque', 'Attack', 'Ataque'], atributoMag: ['Atributo', 'Ability', 'Característica'],
  espacos: ['Espaços', 'Slots', 'Espacios'], nv: ['Nv', 'Lv', 'Nv'], gerenciarMag: ['Escolher magias', 'Choose spells', 'Elegir conjuros'],
  buscar: ['Buscar…', 'Search…', 'Buscar…'], semMagias: ['Nenhuma magia ainda.', 'No spells yet.', 'Ningún conjuro todavía.'],
  dominio: ['sempre preparada', 'always prepared', 'siempre preparado'], conc: ['concentração', 'concentration', 'concentración'], ritual: ['ritual', 'ritual', 'ritual'],
  tempo: ['Tempo', 'Time', 'Tiempo'], alcance: ['Alcance', 'Range', 'Alcance'], comp: ['Componentes', 'Components', 'Componentes'], duracao: ['Duração', 'Duration', 'Duración'],
  truque: ['Truque', 'Cantrip', 'Truco'], nivelN: ['{n}º nível', 'Level {n}', 'Nivel {n}'],
  // itens
  vestindo: ['Armadura vestida', 'Armor worn', 'Armadura puesta'], nenhuma: ['nenhuma', 'none', 'ninguna'], escudo: ['Escudo', 'Shield', 'Escudo'],
  addItem: ['Adicionar item', 'Add item', 'Añadir objeto'], addArma: ['+ arma ou armadura do livro', '+ weapon or armor from the book', '+ arma o armadura del libro'],
  nomeItem: ['Nome do item', 'Item name', 'Nombre del objeto'], moedas: ['Moedas', 'Coins', 'Monedas'], ouro: ['po', 'gp', 'po'],
  desarmado: ['Ataque desarmado', 'Unarmed strike', 'Ataque sin armas'],
  // notas
  idiomas: ['Idiomas', 'Languages', 'Idiomas'], idiomasExtra: ['Idiomas extras', 'Extra languages', 'Idiomas extra'], profs: ['Proficiências', 'Proficiencies', 'Competencias'],
  armaduras: ['Armaduras', 'Armor', 'Armaduras'], armas: ['Armas', 'Weapons', 'Armas'], ferramentas: ['Ferramentas', 'Tools', 'Herramientas'],
  aparencia: ['Aparência', 'Appearance', 'Apariencia'], personalidade: ['Personalidade', 'Personality', 'Personalidad'], historia: ['História', 'Backstory', 'Historia'], notas: ['Notas', 'Notes', 'Notas'],
  recursos: ['Recursos', 'Resources', 'Recursos'],
  aEscolha: ['à escolha', 'of your choice', 'a elegir'],
  // visual
  corDestaque: ['Cor de destaque', 'Accent color', 'Color de acento'], corClasse: ['Cor da classe', 'Class color', 'Color de la clase'],
  estiloCaixas: ['Estilo das caixas', 'Box style', 'Estilo de cajas'], cortado: ['Cortado', 'Cut', 'Cortado'], arredondado: ['Arredondado', 'Rounded', 'Redondeado'],
  fundo: ['Fundo', 'Background', 'Fondo'], grade: ['Grade', 'Grid', 'Rejilla'], estrelas: ['Estrelas', 'Stars', 'Estrellas'], liso: ['Liso', 'Plain', 'Liso'], imagem: ['Imagem', 'Image', 'Imagen'],
  escolherImg: ['Escolher imagem…', 'Choose image…', 'Elegir imagen…'], retrato: ['Retrato', 'Portrait', 'Retrato'], tirar: ['Tirar', 'Remove', 'Quitar'],
  brilho: ['Brilho', 'Glow', 'Brillo'], fotoPerso: ['Foto do personagem', 'Character photo', 'Foto del personaje'],
  fotoFundo: ['Foto de fundo', 'Background photo', 'Foto de fondo'], tirarFundo: ['Tirar fundo', 'Remove background', 'Quitar fondo'], tema: ['Tema', 'Theme', 'Tema'],
  tema_lunar: ['Lunar', 'Lunar', 'Lunar'], tema_pergaminho: ['Pergaminho', 'Parchment', 'Pergamino'], tema_neon: ['Neon', 'Neon', 'Neón'], ligado: ['Ligado', 'On', 'Encendido'], desligado: ['Desligado', 'Off', 'Apagado'],
  // export
  exportD: ['Baixe a ficha em imagem (PNG, JPG ou GIF animado) ou em JSON pra importar depois. Pra importar, cole o texto aqui ou abra o arquivo.', 'Download the sheet as an image (PNG, JPG or animated GIF) or as JSON to import later. To import, paste the text here or open the file.', 'Descarga la hoja como imagen (PNG, JPG o GIF animado) o en JSON para importarla luego. Para importar, pega el texto aquí o abre el archivo.'],
  copiar: ['Copiar', 'Copy', 'Copiar'], copiado: ['Copiado!', 'Copied!', '¡Copiado!'], baixar: ['Baixar .json', 'Download .json', 'Descargar .json'], importar: ['Importar', 'Import', 'Importar'],
  abrirArquivo: ['Abrir arquivo…', 'Open file…', 'Abrir archivo…'], importErro: ['Esse texto não é uma ficha válida.', "That text isn't a valid character.", 'Ese texto no es una hoja válida.'],
  importOk: ['Ficha importada!', 'Character imported!', '¡Hoja importada!'],
  // rolagens
  teste: ['teste', 'check', 'prueba'], salvaguarda: ['salvaguarda', 'save', 'salvación'], vant: ['Vantagem', 'Advantage', 'Ventaja'], desv: ['Desvantagem', 'Disadvantage', 'Desventaja'],
  ataque: ['ataque', 'attack', 'ataque'], danoR: ['dano', 'damage', 'daño'], critico: ['CRÍTICO!', 'CRIT!', '¡CRÍTICO!'],
  rodape: ['Regras do SRD 5.1 (CC-BY-4.0). Não é um produto oficial. Fichas salvas só neste navegador.', 'SRD 5.1 rules (CC-BY-4.0). Not an official product. Characters are saved in this browser only.', 'Reglas del SRD 5.1 (CC-BY-4.0). No es un producto oficial. Hojas guardadas solo en este navegador.'],
}
// explicações do botão (i): [título, texto] em PT / EN / ES
const INFO = {
  ini: [['Iniciativa', 'Iniciativa', 'Iniciativa'], ['Define a ordem de quem age primeiro no combate. No começo da luta todo mundo rola 1d20 + esse número; o maior começa. Vem do modificador de Destreza.', 'Decides who acts first in combat. When a fight starts everyone rolls 1d20 + this number; highest goes first. It comes from your Dexterity modifier.', 'Decide quién actúa primero en combate. Al empezar, todos tiran 1d20 + este número; el mayor empieza. Viene del modificador de Destreza.']],
  pv: [['Pontos de Vida (PV)', 'Hit Points (HP)', 'Puntos de golpe (PG)'], ['Quanto dano você aguenta. Quando chega a 0 você cai inconsciente e passa a fazer salvaguardas contra a morte. Toque na caixa para marcar dano, cura ou PV temporário.', 'How much damage you can take. At 0 you fall unconscious and start making death saving throws. Tap the box to mark damage, healing or temporary HP.', 'Cuánto daño aguantas. A 0 caes inconsciente y haces salvaciones contra muerte. Toca la caja para marcar daño, curación o PG temporales.']],
  desl: [['Deslocamento', 'Speed', 'Velocidad'], ['Quanto você anda no seu turno (1,5 m = 1 quadrado do mapa; 9 m = 6 quadrados). Vem da sua raça.', 'How far you move on your turn (5 ft = 1 map square; 30 ft = 6 squares). It comes from your race.', 'Cuánto te mueves en tu turno (1,5 m = 1 casilla; 9 m = 6 casillas). Viene de tu raza.']],
  dv: [['Dados de Vida', 'Hit Dice', 'Dados de golpe'], ['Dados que você gasta num descanso curto para recuperar PV (rola o dado + Constituição). Você tem um por nível e recupera metade no descanso longo. Toque na caixa para descansar.', 'Dice you spend on a short rest to heal (roll the die + Constitution). You have one per level and get half back on a long rest. Tap the box to rest.', 'Dados que gastas en un descanso corto para curarte (tira el dado + Constitución). Tienes uno por nivel y recuperas la mitad en un descanso largo. Toca la caja para descansar.']],
  ca: [['Classe de Armadura (CA)', 'Armor Class (AC)', 'Clase de Armadura (CA)'], ['O quão difícil é te acertar. Um ataque precisa tirar esse número ou mais para te atingir. Muda com armadura, escudo e Destreza.', 'How hard you are to hit. An attack has to roll this number or higher to hit you. Armor, shield and Dexterity change it.', 'Lo difícil que es acertarte. Un ataque debe sacar este número o más. Cambia con armadura, escudo y Destreza.']],
  prof: [['Bônus de Proficiência', 'Proficiency Bonus', 'Bonificador de competencia'], ['Bônus que você soma em tudo que sabe fazer bem: perícias marcadas, salvaguardas da classe, ataques com armas que domina e magias. Sobe com o nível (+2 no 1º, +6 no 17º).', 'A bonus you add to everything you are trained in: marked skills, class saving throws, attacks with weapons you know, and spells. It grows with level (+2 at 1st, +6 at 17th).', 'Bono que sumas a todo lo que dominas: habilidades marcadas, salvaciones de clase, ataques con armas que conoces y conjuros. Sube con el nivel (+2 en 1º, +6 en 17º).']],
  str: [['Força', 'Strength', 'Fuerza'], ['Poder físico: levantar, empurrar, escalar, nadar e ataques corpo a corpo com armas pesadas.', 'Physical power: lifting, pushing, climbing, swimming and melee attacks with heavy weapons.', 'Poder físico: levantar, empujar, trepar, nadar y ataques cuerpo a cuerpo con armas pesadas.']],
  dex: [['Destreza', 'Dexterity', 'Destreza'], ['Agilidade e reflexos: esquivar, se esconder, iniciativa, ataques à distância e com armas leves. Também aumenta a CA.', 'Agility and reflexes: dodging, hiding, initiative, ranged and light-weapon attacks. It also raises your AC.', 'Agilidad y reflejos: esquivar, esconderse, iniciativa, ataques a distancia y con armas ligeras. También sube tu CA.']],
  con: [['Constituição', 'Constitution', 'Constitución'], ['Saúde e resistência. Soma nos seus PV a cada nível e ajuda a manter a concentração em magias.', 'Health and stamina. It adds to your HP every level and helps you keep concentration on spells.', 'Salud y aguante. Suma a tus PG en cada nivel y ayuda a mantener la concentración en conjuros.']],
  int: [['Inteligência', 'Intelligence', 'Inteligencia'], ['Raciocínio e memória: conhecimento, investigação e as magias do Mago.', 'Reasoning and memory: knowledge, investigation and Wizard spells.', 'Razonamiento y memoria: conocimiento, investigación y los conjuros del Mago.']],
  wis: [['Sabedoria', 'Wisdom', 'Sabiduría'], ['Percepção e intuição: notar coisas, ler pessoas, sobreviver na natureza. Magias de Clérigo, Druida e Patrulheiro.', 'Perception and intuition: noticing things, reading people, surviving in the wild. Cleric, Druid and Ranger spells.', 'Percepción e intuición: notar cosas, leer a la gente, sobrevivir en la naturaleza. Conjuros de Clérigo, Druida y Explorador.']],
  cha: [['Carisma', 'Charisma', 'Carisma'], ['Presença e personalidade: convencer, enganar, intimidar, se apresentar. Magias de Bardo, Bruxo, Feiticeiro e Paladino.', 'Presence and personality: persuading, deceiving, intimidating, performing. Bard, Warlock, Sorcerer and Paladin spells.', 'Presencia y personalidad: persuadir, engañar, intimidar, actuar. Conjuros de Bardo, Brujo, Hechicero y Paladín.']],
  atr: [['Valor, Mod e Salv.', 'Score, Mod and Save', 'Valor, Mod y Salv.'], ['Valor é o número do atributo (10 é a média humana). Mod é o que você soma nos dados — é ele que importa na hora de rolar. Salv. é a salvaguarda: o que você rola para resistir a algo (veneno, magia, armadilha). Em verde = a classe te dá proficiência nela. Toque para rolar.', 'Score is the ability number (10 is human average). Mod is what you add to rolls — the number that matters when rolling. Save is what you roll to resist something (poison, spells, traps). Green = your class makes you proficient. Tap to roll.', 'Valor es el número de la característica (10 es la media). Mod es lo que sumas a las tiradas: el que importa al tirar. Salv. es la salvación: lo que tiras para resistir algo (veneno, magia, trampas). En verde = tu clase te da competencia. Toca para tirar.']],
  insp: [['Inspiração', 'Inspiration', 'Inspiración'], ['O mestre dá quando você interpreta bem o personagem. Você gasta para ter vantagem (rolar 2d20 e ficar com o maior) em uma rolagem.', 'The DM gives it when you play your character well. Spend it to get advantage (roll 2d20, keep the higher) on one roll.', 'El máster la da cuando interpretas bien. La gastas para tener ventaja (tirar 2d20 y quedarte el mayor) en una tirada.']],
  perc: [['Percepção passiva', 'Passive Perception', 'Percepción pasiva'], ['O quanto você percebe sem estar procurando (10 + Percepção). O mestre usa para ver se você nota armadilhas ou inimigos escondidos.', 'How much you notice without actively looking (10 + Perception). The DM uses it to see if you spot traps or hidden enemies.', 'Lo que notas sin buscar (10 + Percepción). El máster la usa para ver si ves trampas o enemigos ocultos.']],
  pericias: [['Perícias', 'Skills', 'Habilidades'], ['Coisas que o personagem tenta fazer fora do combate. Cada uma usa um atributo. ◆ cheio = você é proficiente (soma o bônus de proficiência); ◆ verde = especialização (soma em dobro). Toque numa perícia para rolar 1d20 + o número dela.', 'Things your character tries to do outside combat. Each uses an ability. Filled ◆ = proficient (add your proficiency bonus); green ◆ = expertise (add it twice). Tap a skill to roll 1d20 + its number.', 'Cosas que el personaje intenta hacer fuera del combate. Cada una usa una característica. ◆ lleno = competente (sumas el bono); ◆ verde = pericia (lo sumas dos veces). Toca una habilidad para tirar 1d20 + su número.']],
  ataques: [['Ataques', 'Attacks', 'Ataques'], ['O número grande é o que você soma no d20 para acertar (precisa igualar ou passar a CA do alvo). Embaixo está o dano que você rola se acertar. Tirar 20 natural é crítico: dados de dano em dobro. Toque para rolar.', 'The big number is what you add to the d20 to hit (you need to meet or beat the target\'s AC). Below is the damage you roll on a hit. A natural 20 is a critical: double the damage dice. Tap to roll.', 'El número grande es lo que sumas al d20 para acertar (debes igualar o superar la CA del objetivo). Debajo está el daño si aciertas. Un 20 natural es crítico: dados de daño dobles. Toca para tirar.']],
  magias: [['Magias', 'Spells', 'Conjuros'], ['CD é o número que o alvo precisa tirar numa salvaguarda para resistir à sua magia. Ataque é o que você soma no d20 em magias de ataque. Espaços de magia são a "energia" que você gasta para lançar magias de 1º nível ou mais; truques são de graça. Os espaços voltam no descanso longo.', 'DC is the number a target must roll on a saving throw to resist your spell. Attack is what you add to the d20 for spell attacks. Spell slots are the "energy" you spend to cast 1st-level or higher spells; cantrips are free. Slots come back on a long rest.', 'CD es lo que el objetivo debe sacar en una salvación para resistir tu conjuro. Ataque es lo que sumas al d20 en conjuros de ataque. Los espacios son la "energía" para lanzar conjuros de nivel 1 o más; los trucos son gratis. Vuelven en el descanso largo.']],
  recursos: [['Recursos', 'Resources', 'Recursos'], ['Poderes da classe com usos limitados. Toque num ◆ cheio quando usar; eles voltam no descanso indicado (curto ou longo).', 'Class powers with limited uses. Tap a filled ◆ when you use one; they come back on the rest shown (short or long).', 'Poderes de clase con usos limitados. Toca un ◆ lleno al usarlo; vuelven con el descanso indicado (corto o largo).']],
  nivel: [['Subir de nível', 'Level up', 'Subir de nivel'], ['Quando o mestre disser que vocês subiram de nível, toque em Subir de nível: escolha os PV e as novidades da classe já vêm sugeridas. Errou? Menu → Desfazer último nível.', 'When the DM says you level up, tap Level Up: HP and new class features come pre-picked. Made a mistake? Menu → Undo last level.', 'Cuando el máster diga que subís de nivel, toca Subir de nivel: los PG y las novedades de la clase vienen sugeridas. ¿Te equivocaste? Menú → Deshacer último nivel.']],
}
const TERMOS_USO = [[
  ['1. Aceitação', 'Ao usar a Ficha Lunar você concorda com estes termos. Se não concordar, não use o site.'],
  ['2. O serviço', 'A Ficha Lunar é um site gratuito da Lunar Neko (@lunarnekobr) para criar e usar fichas de personagem de RPG de mesa. Ele é oferecido "como está", sem garantia de funcionamento contínuo, de que os cálculos estejam sempre certos ou de que os dados nunca se percam. Confira os números com o mestre da sua mesa.'],
  ['3. Suas fichas e dados', 'Tudo o que você cria (fichas, fotos, anotações) fica salvo só no seu navegador, no seu aparelho. A Lunar Neko não recebe, não guarda e não tem acesso a esses dados. Se você limpar os dados do navegador, usar aba anônima ou trocar de aparelho, as fichas podem ser perdidas — faça backup pelo botão Baixar → JSON.'],
  ['4. Imagens e conteúdo que você coloca', 'Você é o único responsável pelas imagens e textos que coloca na ficha. Só use imagens que você tem o direito de usar (criação sua, compradas, encomendadas ou com autorização do autor). É proibido usar o site para conteúdo ilegal, ofensivo, que viole direitos de terceiros ou que envolva menores de forma inadequada. Ao compartilhar a imagem da ficha, você responde por ela.'],
  ['5. Privacidade', 'O site não tem contas, não usa cookies de rastreamento e não coleta dados pessoais. Ele é hospedado no GitHub Pages e carrega fontes do Google Fonts; esses serviços podem registrar dados técnicos da conexão (como endereço IP), conforme as políticas de privacidade do GitHub e do Google. Para saber quantas pessoas visitam o site, usamos o GoatCounter, que conta visitas de forma anônima, sem cookies e sem guardar seu IP.'],
  ['6. Regras e marcas', 'As regras vêm do System Reference Document 5.1 (SRD 5.1) da Wizards of the Coast, usado sob a licença Creative Commons Atribuição 4.0 (CC-BY-4.0). A Ficha Lunar não é um produto oficial e não tem ligação, patrocínio ou aprovação da Wizards of the Coast. Dungeons & Dragons e D&D são marcas da Wizards of the Coast.'],
  ['7. Uso do site', 'Você pode usar o site e as imagens geradas das suas fichas livremente, inclusive em lives e vídeos. O código, o visual e a marca Ficha Lunar / Lunar Neko pertencem à Lunar Neko; não copie o site para apresentar como seu.'],
  ['8. Responsabilidade', 'Na medida permitida pela lei, a Lunar Neko não se responsabiliza por perdas de dados, erros de cálculo ou qualquer dano decorrente do uso do site. Nada aqui limita direitos que a lei garante a você como consumidor.'],
  ['9. Mudanças', 'Estes termos podem mudar. A data da última atualização fica no topo. Continuar usando o site depois de uma mudança significa que você concorda com a nova versão.'],
  ['10. Contato', 'Dúvidas, pedidos ou remoção de conteúdo: contato@lunarneko.com.br · @lunarnekobr · lunarneko.com.br.'],
], [
  ['1. Acceptance', 'By using Ficha Lunar you agree to these terms. If you do not agree, do not use the site.'],
  ['2. The service', 'Ficha Lunar is a free site by Lunar Neko (@lunarnekobr) to create and use tabletop RPG character sheets. It is provided "as is", with no guarantee of continuous availability, that the math is always right, or that data will never be lost. Check numbers with your DM.'],
  ['3. Your characters and data', 'Everything you create (sheets, photos, notes) is saved only in your browser, on your device. Lunar Neko does not receive, store or have access to it. Clearing browser data, using a private window or changing devices can lose your sheets — back up with Download → JSON.'],
  ['4. Images and content you add', 'You alone are responsible for the images and text you add. Only use images you have the right to use (your own, bought, commissioned or with the author\'s permission). Do not use the site for illegal or offensive content, content that infringes others\' rights, or that involves minors inappropriately. When you share a sheet image, you are responsible for it.'],
  ['5. Privacy', 'The site has no accounts, no tracking cookies and collects no personal data. It is hosted on GitHub Pages and loads fonts from Google Fonts; those services may log technical connection data (such as IP address) under GitHub\'s and Google\'s privacy policies. To know how many people visit, we use GoatCounter, which counts visits anonymously, without cookies and without storing your IP.'],
  ['6. Rules and trademarks', 'Rules come from Wizards of the Coast\'s System Reference Document 5.1 (SRD 5.1), used under the Creative Commons Attribution 4.0 license (CC-BY-4.0). Ficha Lunar is not an official product and is not affiliated with, sponsored or endorsed by Wizards of the Coast. Dungeons & Dragons and D&D are trademarks of Wizards of the Coast.'],
  ['7. Using the site', 'You may freely use the site and the images generated from your sheets, including in streams and videos. The code, design and the Ficha Lunar / Lunar Neko brand belong to Lunar Neko; do not copy the site and present it as yours.'],
  ['8. Liability', 'To the extent the law allows, Lunar Neko is not liable for data loss, calculation errors or any damage from using the site. Nothing here limits rights the law gives you as a consumer.'],
  ['9. Changes', 'These terms may change. The last update date is shown at the top. Continuing to use the site after a change means you accept the new version.'],
  ['10. Contact', 'Questions, requests or content removal: contato@lunarneko.com.br · @lunarnekobr · lunarneko.com.br.'],
], [
  ['1. Aceptación', 'Al usar Ficha Lunar aceptas estos términos. Si no estás de acuerdo, no uses el sitio.'],
  ['2. El servicio', 'Ficha Lunar es un sitio gratuito de Lunar Neko (@lunarnekobr) para crear y usar hojas de personaje de rol. Se ofrece "tal cual", sin garantía de funcionamiento continuo, de que los cálculos sean siempre correctos ni de que los datos nunca se pierdan. Revisa los números con tu máster.'],
  ['3. Tus hojas y datos', 'Todo lo que creas (hojas, fotos, notas) se guarda solo en tu navegador, en tu dispositivo. Lunar Neko no lo recibe, no lo guarda y no tiene acceso. Si borras los datos del navegador, usas una ventana privada o cambias de dispositivo, puedes perder las hojas: haz copia con Descargar → JSON.'],
  ['4. Imágenes y contenido que añades', 'Eres el único responsable de las imágenes y textos que añades. Usa solo imágenes que tengas derecho a usar (tuyas, compradas, encargadas o con permiso del autor). No uses el sitio para contenido ilegal u ofensivo, que vulnere derechos de terceros o que involucre a menores de forma inapropiada. Al compartir la imagen de la hoja, respondes por ella.'],
  ['5. Privacidad', 'El sitio no tiene cuentas, no usa cookies de rastreo y no recoge datos personales. Está alojado en GitHub Pages y carga fuentes de Google Fonts; esos servicios pueden registrar datos técnicos de la conexión (como la IP) según las políticas de privacidad de GitHub y Google. Para saber cuántas personas visitan el sitio usamos GoatCounter, que cuenta visitas de forma anónima, sin cookies y sin guardar tu IP.'],
  ['6. Reglas y marcas', 'Las reglas vienen del System Reference Document 5.1 (SRD 5.1) de Wizards of the Coast, usado bajo la licencia Creative Commons Atribución 4.0 (CC-BY-4.0). Ficha Lunar no es un producto oficial ni está afiliada, patrocinada o aprobada por Wizards of the Coast. Dungeons & Dragons y D&D son marcas de Wizards of the Coast.'],
  ['7. Uso del sitio', 'Puedes usar libremente el sitio y las imágenes de tus hojas, también en directos y vídeos. El código, el diseño y la marca Ficha Lunar / Lunar Neko pertenecen a Lunar Neko; no copies el sitio para presentarlo como tuyo.'],
  ['8. Responsabilidad', 'En la medida que permita la ley, Lunar Neko no se hace responsable de pérdidas de datos, errores de cálculo ni daños derivados del uso del sitio. Nada de esto limita los derechos que la ley te da como consumidor.'],
  ['9. Cambios', 'Estos términos pueden cambiar. La fecha de la última actualización aparece arriba. Seguir usando el sitio tras un cambio significa que aceptas la nueva versión.'],
  ['10. Contacto', 'Dudas, pedidos o retirada de contenido: contato@lunarneko.com.br · @lunarnekobr · lunarneko.com.br.'],
]]
const AB = { str: ['FOR', 'STR', 'FUE'], dex: ['DES', 'DEX', 'DES'], con: ['CON', 'CON', 'CON'], int: ['INT', 'INT', 'INT'], wis: ['SAB', 'WIS', 'SAB'], cha: ['CAR', 'CHA', 'CAR'] }
const ITENS = {
  'explorers-pack': ['Pacote de Aventureiro', "Explorer's Pack", 'Equipo de explorador'], 'dungeoneers-pack': ['Pacote de Masmorra', "Dungeoneer's Pack", 'Equipo de explorador de mazmorras'],
  'priests-pack': ['Pacote de Sacerdote', "Priest's Pack", 'Equipo de sacerdote'], 'diplomats-pack': ['Pacote de Diplomata', "Diplomat's Pack", 'Equipo de diplomático'],
  'entertainers-pack': ['Pacote de Artista', "Entertainer's Pack", 'Equipo de artista'], 'burglars-pack': ['Pacote de Assaltante', "Burglar's Pack", 'Equipo de ladrón'],
  'scholars-pack': ['Pacote de Estudioso', "Scholar's Pack", 'Equipo de erudito'], 'holy-symbol': ['Símbolo sagrado', 'Holy symbol', 'Símbolo sagrado'],
  'druidic-focus': ['Foco druídico', 'Druidic focus', 'Canalizador druídico'], 'arcane-focus': ['Foco arcano', 'Arcane focus', 'Canalizador arcano'],
  'component-pouch': ['Bolsa de componentes', 'Component pouch', 'Bolsa de componentes'], spellbook: ['Grimório', 'Spellbook', 'Libro de conjuros'],
  'thieves-tools': ['Ferramentas de ladrão', "Thieves' tools", 'Herramientas de ladrón'], lute: ['Alaúde', 'Lute', 'Laúd'], flute: ['Flauta', 'Flute', 'Flauta'],
  bolts: ['Virotes', 'Crossbow bolts', 'Virotes'], arrows: ['Flechas', 'Arrows', 'Flechas'], 'prayer-book': ['Livro de orações', 'Prayer book', 'Libro de oraciones'],
  incense: ['Incenso', 'Incense', 'Incienso'], vestments: ['Vestes', 'Vestments', 'Vestiduras'], clothes: ['Roupas comuns', 'Common clothes', 'Ropa común'], pouch: ['Bolsa', 'Pouch', 'Bolsa'],
}
const PROF_NOMES = {
  'light-armor': ['leves', 'light', 'ligeras'], 'medium-armor': ['médias', 'medium', 'medias'], 'heavy-armor': ['pesadas', 'heavy', 'pesadas'], 'all-armor': ['todas', 'all', 'todas'], shields: ['escudos', 'shields', 'escudos'],
  'simple-weapons': ['simples', 'simple', 'sencillas'], 'martial-weapons': ['marciais', 'martial', 'marciales'],
}

// ============================================================ estado
const LS = 'fichaLunar2'
let R = null, TX = {}, idioma = 'pt', idiomaFixo = '' // '' = segue o idioma do sistema
function idiomaSistema() {
  for (const l of (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'pt'])) {
    const c = String(l).slice(0, 2).toLowerCase(); if (IDIOMAS.includes(c)) return c
  }
  return 'pt'
}
let fichas = [], atualId = null
let ui = { aba: NATIVO ? 'ficha' : 'pericias', sub: 'tracos', dlg: null, rolagem: {} }
const LI = () => ({ pt: 0, en: 1, es: 2, ja: 3, zh: 4 }[idioma])
// siglas das moedas na ordem pc, pp, pe, po, pl (cobre, prata, electro, ouro, platina)
const MOEDAS_SIG = { pt: ['PC', 'PP', 'PE', 'PO', 'PL'], en: ['CP', 'SP', 'EP', 'GP', 'PP'], es: ['PC', 'PP', 'PE', 'PO', 'PPT'], ja: ['CP', 'SP', 'EP', 'GP', 'PP'], zh: ['铜', '银', '琥珀', '金', '铂'] }
// app: baixar vai direto pra galeria (padrão) ou abre o Compartilhar
const destinoApp = () => { try { return localStorage.getItem('fichaLunar2.destino') || 'galeria' } catch (x) { return 'galeria' } }
const moedaSig = (m) => MOEDAS_SIG[idioma][['pc', 'pp', 'pe', 'po', 'pl'].indexOf(m)]
const IDIOMAS = ['pt', 'en', 'es', 'ja', 'zh'], NOME_IDIOMA = { pt: 'Português', en: 'English', es: 'Español', ja: '日本語', zh: '中文（简体）' }
// número com vírgula só em português/espanhol
const dec = (n) => (['pt', 'es'].includes(idioma) ? String(n).replace('.', ',') : String(n))
const t = (k, v) => { let s = (UI[k] || [k])[LI()] || (UI[k] || [])[1] || (UI[k] || [k])[0]; if (v) for (const [a, b] of Object.entries(v)) s = s.replace('{' + a + '}', b); return s }
const nm = (cat, id, f = atual()) => {
  if (id === 'custom' && cat === 'ra') return f?.racaCustom?.nome || t('raPers')
  if (id === 'custom' && cat === 'cl') return f?.classeCustom?.nome || t('clPers')
  if (cat === 'sp' && String(id).startsWith('x_')) return (f?.magExtra || []).find((m) => m.id === id)?.nome || '?'
  return (TX[cat + ':' + id] || [])[0] || String(id).replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase())
}
const ds = (cat, id) => {
  if (cat === 'sp' && String(id).startsWith('x_')) return (atual()?.magExtra || []).find((m) => m.id === id)?.desc || ''
  return (TX[cat + ':' + id] || [])[1] || ''
}
const ab3 = (a) => AB[a][LI()] || AB[a][1]
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const sg = (n) => (n >= 0 ? '+' + n : '−' + Math.abs(n))
const md = (v) => Math.floor((v - 10) / 2)
const d = (n) => 1 + Math.floor(Math.random() * n)
const uid = () => Math.random().toString(36).slice(2, 10)
const ATR = ['str', 'dex', 'con', 'int', 'wis', 'cha']
const atual = () => fichas.find((f) => f.id === atualId)

function salvar() {
  try { localStorage.setItem(LS, JSON.stringify({ fichas, atualId, idiomaFixo, ui: { aba: ui.aba, dlg: ui.dlg } })) } catch (e) { /* sem armazenamento: tudo bem */ }
}
function carregarLocal() {
  try { const s = JSON.parse(localStorage.getItem(LS) || 'null'); if (s) return s } catch (e) {}
  return window.claude?.hot?.data?.estado || null
}
window.claude?.hot?.snapshot?.(() => ({ estado: { fichas, atualId, idioma, ui: { aba: ui.aba, dlg: ui.dlg } } }))

// ============================================================ regras
const CORES = { custom: '#d9b45a', barbarian: '#e8584a', bard: '#e46ad0', cleric: '#f0cf5a', druid: '#86c97a', fighter: '#ec8d45', monk: '#4fc7d4', paladin: '#f3d98a', ranger: '#5fcf8f', rogue: '#a596ff', sorcerer: '#ef6f9f', warlock: '#b07cff', wizard: '#62a2ff' }
const SUG_ATR = {
  barbarian: { str: 15, con: 14, dex: 13, wis: 12, cha: 10, int: 8 }, bard: { cha: 15, dex: 14, con: 13, wis: 12, int: 10, str: 8 },
  cleric: { wis: 15, con: 14, str: 13, cha: 12, dex: 10, int: 8 }, druid: { wis: 15, con: 14, dex: 13, int: 12, cha: 10, str: 8 },
  fighter: { str: 15, con: 14, dex: 13, wis: 12, cha: 10, int: 8 }, monk: { dex: 15, wis: 14, con: 13, str: 12, int: 10, cha: 8 },
  paladin: { str: 15, cha: 14, con: 13, wis: 12, dex: 10, int: 8 }, ranger: { dex: 15, wis: 14, con: 13, str: 12, int: 10, cha: 8 },
  rogue: { dex: 15, int: 14, con: 13, wis: 12, cha: 10, str: 8 }, sorcerer: { cha: 15, con: 14, dex: 13, wis: 12, int: 10, str: 8 },
  warlock: { cha: 15, con: 14, dex: 13, wis: 12, int: 10, str: 8 }, wizard: { int: 15, con: 14, dex: 13, wis: 12, cha: 10, str: 8 },
  custom: { str: 15, con: 14, dex: 13, wis: 12, cha: 10, int: 8 },
}
function sugAtr(f) {
  if (f.classe !== 'custom') return SUG_ATR[f.classe]
  const cc = { ...CC0(), ...(f.classeCustom || {}) }
  const pri = cc.magia ? cc.ab : cc.saves[0] || 'str'
  const ord = [pri, 'con', ...['dex', 'str', 'wis', 'cha', 'int'].filter((x) => x !== pri)]
  return Object.fromEntries(ord.map((x, i) => [x, [15, 14, 13, 12, 10, 8][i]]))
}
const SUG_PER = {
  barbarian: ['athletics', 'perception', 'intimidation', 'survival'], bard: ['persuasion', 'deception', 'performance', 'insight', 'perception', 'stealth'],
  cleric: ['insight', 'medicine', 'persuasion', 'history', 'religion'], druid: ['perception', 'nature', 'survival', 'insight', 'medicine'],
  fighter: ['athletics', 'perception', 'intimidation', 'survival'], monk: ['acrobatics', 'stealth', 'insight', 'athletics'],
  paladin: ['athletics', 'persuasion', 'insight', 'intimidation'], ranger: ['perception', 'stealth', 'survival', 'nature', 'athletics'],
  rogue: ['stealth', 'perception', 'sleight-of-hand', 'acrobatics', 'deception', 'investigation', 'insight'], sorcerer: ['arcana', 'persuasion', 'deception', 'insight'],
  warlock: ['arcana', 'deception', 'intimidation', 'investigation'], wizard: ['arcana', 'investigation', 'history', 'insight'],
  custom: ['perception', 'athletics', 'insight', 'persuasion', 'stealth', 'arcana'],
}
const SUG_MAG = {
  bard: ['vicious-mockery', 'mage-hand', 'light', 'healing-word', 'cure-wounds', 'sleep', 'charm-person', 'faerie-fire', 'dissonant-whispers'],
  cleric: ['sacred-flame', 'guidance', 'spare-the-dying', 'light', 'cure-wounds', 'bless', 'guiding-bolt', 'healing-word', 'shield-of-faith', 'sanctuary'],
  druid: ['produce-flame', 'guidance', 'shillelagh', 'cure-wounds', 'entangle', 'faerie-fire', 'healing-word', 'thunderwave', 'goodberry'],
  sorcerer: ['fire-bolt', 'ray-of-frost', 'mage-hand', 'light', 'prestidigitation', 'magic-missile', 'shield', 'burning-hands', 'sleep'],
  warlock: ['eldritch-blast', 'mage-hand', 'minor-illusion', 'charm-person', 'protection-from-evil-and-good', 'expeditious-retreat'],
  wizard: ['fire-bolt', 'mage-hand', 'light', 'magic-missile', 'shield', 'mage-armor', 'sleep', 'detect-magic', 'burning-hands', 'thunderwave'],
  ranger: ['cure-wounds', 'hunters-mark', 'goodberry', 'fog-cloud'],
  custom: ['fire-bolt', 'light', 'mage-hand', 'guidance', 'magic-missile', 'cure-wounds', 'shield', 'healing-word', 'bless', 'sleep', 'thunderwave'], paladin: ['cure-wounds', 'bless', 'shield-of-faith', 'divine-favor', 'heroism'],
}
const SUG_OPC = { 'fighter-fighting-style': 'fighter-fighting-style-defense', 'paladin-fighting-style': 'fighting-style-defense', 'ranger-fighting-style': 'fighting-style-archery' }
const CONHECIDAS = {
  bard: [4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 15, 16, 18, 19, 19, 20, 22, 22, 22],
  sorcerer: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 15, 15],
  warlock: [2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 11, 11, 12, 12, 13, 13, 14, 14, 15, 15],
  ranger: [0, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11],
}
const KITS = {
  barbarian: { g: [[['w:greataxe'], ['w:greatsword']], [['w:handaxe*2'], ['w:spear']]], f: ['w:javelin*4', 'i:explorers-pack'] },
  bard: { g: [[['w:rapier'], ['w:longsword'], ['w:shortsword']], [['i:diplomats-pack'], ['i:entertainers-pack']], [['i:lute'], ['i:flute']]], f: ['a:leather-armor', 'w:dagger'] },
  cleric: { g: [[['w:mace'], ['w:warhammer']], [['a:scale-mail'], ['a:leather-armor'], ['a:chain-mail']], [['w:crossbow-light', 'i:bolts*20'], ['w:spear']], [['i:priests-pack'], ['i:explorers-pack']]], f: ['s', 'i:holy-symbol'] },
  druid: { g: [[['s'], ['w:quarterstaff']], [['w:scimitar'], ['w:club']]], f: ['a:leather-armor', 'i:explorers-pack', 'i:druidic-focus'] },
  fighter: { g: [[['a:chain-mail'], ['a:leather-armor', 'w:longbow', 'i:arrows*20']], [['w:longsword', 's'], ['w:greatsword'], ['w:longsword', 'w:shortsword']], [['w:crossbow-light', 'i:bolts*20'], ['w:handaxe*2']], [['i:dungeoneers-pack'], ['i:explorers-pack']]], f: [] },
  monk: { g: [[['w:shortsword'], ['w:quarterstaff']], [['i:dungeoneers-pack'], ['i:explorers-pack']]], f: ['w:dart*10'] },
  paladin: { g: [[['w:longsword', 's'], ['w:greatsword'], ['w:warhammer', 's']], [['w:javelin*5'], ['w:mace']], [['i:priests-pack'], ['i:explorers-pack']]], f: ['a:chain-mail', 'i:holy-symbol'] },
  ranger: { g: [[['a:scale-mail'], ['a:leather-armor']], [['w:shortsword*2'], ['w:handaxe*2']], [['i:dungeoneers-pack'], ['i:explorers-pack']]], f: ['w:longbow', 'i:arrows*20'] },
  rogue: { g: [[['w:rapier'], ['w:shortsword']], [['w:shortbow', 'i:arrows*20'], ['w:shortsword']], [['i:burglars-pack'], ['i:dungeoneers-pack'], ['i:explorers-pack']]], f: ['a:leather-armor', 'w:dagger*2', 'i:thieves-tools'] },
  sorcerer: { g: [[['w:crossbow-light', 'i:bolts*20'], ['w:quarterstaff']], [['i:component-pouch'], ['i:arcane-focus']], [['i:dungeoneers-pack'], ['i:explorers-pack']]], f: ['w:dagger*2'] },
  warlock: { g: [[['w:crossbow-light', 'i:bolts*20'], ['w:quarterstaff']], [['i:component-pouch'], ['i:arcane-focus']], [['i:scholars-pack'], ['i:dungeoneers-pack']]], f: ['a:leather-armor', 'w:dagger*2'] },
  wizard: { g: [[['w:quarterstaff'], ['w:dagger']], [['i:component-pouch'], ['i:arcane-focus']], [['i:scholars-pack'], ['i:explorers-pack']]], f: ['i:spellbook'] },
  custom: { g: [[['w:dagger'], ['w:quarterstaff'], ['w:longsword']], [['a:leather-armor'], []], [['i:explorers-pack'], ['i:dungeoneers-pack']]], f: [] },
}
const BG_ITENS = ['i:prayer-book', 'i:incense*5', 'i:vestments', 'i:clothes', 'i:pouch']
const NOMES = { a: ['Ae', 'Bri', 'Cael', 'Da', 'El', 'Fen', 'Gal', 'Ha', 'Is', 'Ka', 'Lu', 'Mi', 'Na', 'Or', 'Ry', 'Se', 'Tha', 'Va', 'Ys', 'Zo'], b: ['ra', 'len', 'mir', 'dor', 'wyn', 'thas', 'ria', 'ven', 'lis', 'gar', 'nna', 'rin', 'sa', 'th', 'van'], c: ['', '', 'a', 'el', 'is', 'or', 'ys', 'iel'] }
const pick = (a) => a[Math.floor(Math.random() * a.length)]

const cls = (id) => (id === 'custom' ? classeCustom() : R.classes.find((c) => c.id === id))
const rac = (id) => (id === 'custom' ? racaCustom() : R.races.find((r) => r.id === id))
const RC0 = () => ({ nome: '', bonus: {}, desl: 30, idiomas: '', tracos: '' })
const CC0 = () => ({ nome: '', hd: 8, saves: ['str', 'con'], nPer: 2, profs: ['light-armor', 'simple-weapons'], magia: '', ab: 'int', tracos: '' })
function racaCustom() {
  const rc = { ...RC0(), ...(atual()?.racaCustom || {}) }
  return { id: 'custom', base: 'custom', speed: +rc.desl || 30, bonus: rc.bonus || {}, traits: [], langs: [], custom: rc }
}
// classe montada com as escolhas da pessoa; espaços de magia copiados de uma classe do livro
let _cc = { k: '', v: null }
function classeCustom() {
  const cc = { ...CC0(), ...(atual()?.classeCustom || {}) }
  const k = JSON.stringify(cc)
  if (_cc.k === k) return _cc.v
  const mod = { completa: 'wizard', metade: 'paladin', pacto: 'warlock' }[cc.magia]
  const base = mod ? R.classes.find((c) => c.id === mod) : null
  const wiz = R.classes.find((c) => c.id === 'wizard')
  const L = wiz.L.map((l, i) => {
    const e = { p: l.p, f: [], a: l.a }
    if (base?.L[i].s) e.s = base.L[i].s
    if (base?.L[i].c) e.c = base.L[i].c
    return e
  })
  const v = { id: 'custom', hd: +cc.hd || 8, saves: cc.saves.slice(0, 6), sk: { n: +cc.nPer || 2, from: R.skills.map((s) => s.id) }, profs: cc.profs, ab: cc.magia ? cc.ab : null, subLvl: 99, subs: [], L, custom: cc }
  _cc = { k, v }
  return v
}
const daClasse = (s, f) => f.classe === 'custom' || s[2].includes(f.classe)
// linhas "Nome: descrição" viram traços
const linhasTraco = (txt) => String(txt || '').split('\n').map((l) => l.trim()).filter(Boolean).map((l) => { const i = l.indexOf(':'); return i > 0 ? [l.slice(0, i).trim(), l.slice(i + 1).trim()] : [l, ''] })
const arma = (id) => R.weapons.find((w) => w.id === id)
const armad = (id) => R.armor.find((a) => a.id === id)
const spl = (id) => {
  if (String(id).startsWith('x_')) { const m = (atual()?.magExtra || []).find((x) => x.id === id); return m ? [m.id, +m.nv || 0, [], '', m.tempo || '', m.alcance || '', '', '', 0, 0] : undefined }
  return R.spellMap[id]
}

function novaFicha() {
  const f = {
    id: uid(), v: 2, criado: false, passo: 0, nome: '', raca: 'human', classe: 'fighter', sub: '', subNome: '', nivel: 1,
    metodo: 'padrao', base: { ...SUG_ATR.fighter }, rolados: [], meio: [], racaPer: [], per: [], bg: 'acolyte', bgNome: '', bgPer: [], esp: [],
    opc: {}, asi: {}, pvG: [], pvBonus: 0, pv: { a: null, t: 0 }, dvU: 0, mag: { c: [], k: [], p: [] }, slotU: [0, 0, 0, 0, 0, 0, 0, 0, 0], rec: {},
    eq: { g: {}, armadura: '', escudo: false }, itens: [], moedas: { pc: 0, pp: 0, pe: 0, po: 15, pl: 0 },
    notas: { aparencia: '', personalidade: '', historia: '', notas: '', idiomas: '' }, alin: '', insp: false, morte: { s: 0, f: 0 },
    visual: { tema: 'lunar', cor: '', canto: 'redondo', fundo: 'estrelas', retrato: '', img: '', neon: true }, hist: [],
    racaCustom: RC0(), classeCustom: CC0(), magExtra: [], ataquesExtra: [],
  }
  sugerirTudo(f)
  return f
}

// ---------- sugestões automáticas (tudo pré-escolhido)
function sugerirTudo(f) {
  const c = cls(f.classe)
  f.sub = c.subLvl <= f.nivel ? c.subs[0].id : ''
  f.subNome = ''
  if (f.metodo === 'padrao' || f.metodo === 'compra') f.base = { ...sugAtr(f) }
  if (f.metodo === 'rolar' && f.rolados.length) distribuir(f, f.rolados)
  sugerirMeio(f); sugerirPericias(f); sugerirOpcoes(f); sugerirEquip(f); sugerirMagias(f)
}
function distribuir(f, nums) {
  const ord = Object.entries(sugAtr(f)).sort((a, b) => b[1] - a[1]).map((x) => x[0])
  const s = [...nums].sort((a, b) => b - a)
  ord.forEach((a, i) => (f.base[a] = s[i]))
}
function sugerirMeio(f) {
  if (f.raca !== 'half-elf') { f.meio = []; return }
  const ord = Object.entries(sugAtr(f)).sort((a, b) => b[1] - a[1]).map((x) => x[0]).filter((a) => a !== 'cha')
  f.meio = ord.slice(0, 2)
}
function perFixas(f) {
  const s = new Set()
  if (f.raca === 'half-orc') s.add('intimidation')
  if (rac(f.raca).base === 'elf') s.add('perception')
  for (const p of f.racaPer) s.add(p)
  for (const p of (f.bg === 'acolyte' ? ['insight', 'religion'] : f.bgPer)) s.add(p)
  return s
}
function sugerirPericias(f) {
  const c = cls(f.classe)
  if (f.bg === 'custom' && f.bgPer.length < 2) f.bgPer = ['perception', 'persuasion'].concat(f.bgPer).slice(0, 2)
  if (f.raca === 'half-elf') f.racaPer = SUG_PER[f.classe].filter((p) => !c.sk.from.includes(p)).concat(['perception', 'persuasion']).filter((p, i, a) => a.indexOf(p) === i).slice(0, 2)
  else f.racaPer = []
  const fixas = perFixas(f)
  const ordem = SUG_PER[f.classe].concat(c.sk.from).filter((p, i, a) => a.indexOf(p) === i && c.sk.from.includes(p) && !fixas.has(p))
  f.per = ordem.slice(0, c.sk.n)
  sugerirEsp(f)
}
function totalEsp(f) {
  let n = 0
  for (const fid of featsAte(f)) n += R.feat[fid]?.ex ? 2 : 0
  return n
}
function sugerirEsp(f) {
  const n = totalEsp(f)
  const profs = todasPericias(f)
  const pref = f.classe === 'rogue' ? ['stealth', 'perception', 'sleight-of-hand', 'acrobatics', 'deception', 'investigation'] : SUG_PER[f.classe]
  const ok = f.esp.filter((p) => profs.has(p))
  for (const p of pref.concat([...profs])) if (ok.length < n && profs.has(p) && !ok.includes(p)) ok.push(p)
  f.esp = ok.slice(0, n)
}
function todasPericias(f) { const s = perFixas(f); for (const p of f.per) s.add(p); return s }
function featsAte(f, ate = f.nivel) {
  const c = cls(f.classe), out = []
  for (let i = 1; i <= ate; i++) {
    out.push(...c.L[i - 1].f)
    const s = c.subs.find((x) => x.id === f.sub)
    if (s && s.lv[i]) out.push(...s.lv[i])
  }
  return out
}
function opcoesPendentes(f, ate = f.nivel, desde = 1) {
  const c = cls(f.classe), out = []
  for (let i = desde; i <= ate; i++) {
    const s = c.subs.find((x) => x.id === f.sub)
    for (const fid of [...c.L[i - 1].f, ...((s && s.lv[i]) || [])]) {
      const fe = R.feat[fid]
      if (fe?.o) out.push({ fid, n: fe.n || 1, ops: fe.o })
    }
  }
  if (f.classe === 'warlock') {
    const n = c.L[ate - 1].x?.invocations_known || 0
    const antes = desde > 1 ? (c.L[desde - 2].x?.invocations_known || 0) : 0
    if (n > antes || (desde === 1 && n)) out.push({ fid: 'eldritch-invocations', n, ops: (R.feat['eldritch-invocations']?.inv || []).filter((x) => (R.feat[x]?.l || 1) <= ate) })
  }
  return out
}
function sugerirOpcoes(f) {
  f.opc = {}
  for (const o of opcoesPendentes(f)) f.opc[o.fid] = (SUG_OPC[o.fid] && o.ops.includes(SUG_OPC[o.fid]) ? [SUG_OPC[o.fid]] : []).concat(o.ops).filter((x, i, a) => a.indexOf(x) === i).slice(0, o.n)
}
function sugerirEquip(f) {
  const k = KITS[f.classe]
  f.eq.g = {}
  k.g.forEach((grp, i) => { const ok = grp.findIndex((op) => op.every((it) => podeUsar(f, it))); f.eq.g[i] = ok < 0 ? 0 : ok })
  aplicarEquip(f)
}
function aplicarEquip(f) {
  const k = KITS[f.classe], codigos = []
  k.g.forEach((grp, i) => codigos.push(...grp[f.eq.g[i] || 0]))
  codigos.push(...k.f)
  if (f.bg === 'acolyte') codigos.push(...BG_ITENS)
  f.itens = []
  f.eq.armadura = ''; f.eq.escudo = false
  for (const cd of codigos) {
    if (cd === 's') { f.eq.escudo = true; addItem(f, 'a:shield', 1); continue }
    const [k2, q] = cd.split('*')
    addItem(f, k2, +q || 1)
    if (k2.startsWith('a:') && !f.eq.armadura) f.eq.armadura = k2.slice(2)
  }
  f.moedas.po = f.bg === 'acolyte' ? 15 : 10
}
function addItem(f, k, q) { const e = f.itens.find((x) => x.k === k); if (e) e.q += q; else f.itens.push({ k, q, id: uid() }) }
function podeUsar(f, cd) {
  if (cd === 's') return profArmadura(f, 'shield')
  if (cd.startsWith('w:')) return profArma(f, arma(cd.slice(2).split('*')[0]))
  if (cd.startsWith('a:')) return profArmadura(f, cd.slice(2))
  return true
}
function maxNivelMagia(f) {
  const c = cls(f.classe), s = c.L[f.nivel - 1].s
  if (!s) return 0
  let m = 0; s.forEach((v, i) => { if (v) m = i + 1 }); return m
}
function regraMagia(f) {
  const c = cls(f.classe)
  if (!c.ab) return null
  const lv = f.nivel, L = c.L[lv - 1], mo = md(atrTotal(f)[c.ab])
  const r = { ab: c.ab, truques: L.c || 0, max: maxNivelMagia(f), tipo: '', n: 0 }
  if (c.id === 'custom') {
    const m = c.custom.magia
    if (m === 'pacto') { r.tipo = 'k'; r.n = CONHECIDAS.warlock[lv - 1] }
    else { r.tipo = 'p'; r.n = m === 'metade' ? (lv >= 2 ? Math.max(1, mo + Math.floor(lv / 2)) : 0) : Math.max(1, mo + lv) }
  } else if (CONHECIDAS[c.id]) { r.tipo = 'k'; r.n = CONHECIDAS[c.id][lv - 1] }
  else if (c.id === 'wizard') { r.tipo = 'w'; r.n = 6 + 2 * (lv - 1); r.prep = Math.max(1, mo + lv) }
  else if (c.id === 'paladin') { r.tipo = 'p'; r.n = lv >= 2 ? Math.max(1, mo + Math.floor(lv / 2)) : 0 }
  else { r.tipo = 'p'; r.n = Math.max(1, mo + lv) }
  if (!r.truques && !r.n && !r.max) return null
  return r
}
function listaClasse(f, lvlMax) { return R.spells.filter((s) => daClasse(s, f) && s[1] >= (lvlMax === 0 ? 0 : 1) && s[1] <= lvlMax) }
function magiasDominio(f) {
  const s = cls(f.classe).subs.find((x) => x.id === f.sub)
  if (!s || !s.sp.length) return []
  return s.sp.filter((x) => x.lvl <= f.nivel).map((x) => x.spell).filter((x) => spl(x))
}
function completarMagias(f) {
  const r = regraMagia(f)
  if (!r) return
  const sug = SUG_MAG[f.classe] || [], dom = new Set(magiasDominio(f))
  const completa = (atual, n, lista) => { const ids = new Set(lista.map((s) => s[0])); const out = atual.filter((x) => ids.has(x)); for (const id of sug.concat(lista.map((s) => s[0]))) if (out.length < n && ids.has(id) && !out.includes(id) && !dom.has(id)) out.push(id); return out }
  const cant = R.spells.filter((s) => s[1] === 0 && daClasse(s, f))
  f.mag.c = completa(f.mag.c, r.truques, cant)
  const lst = listaClasse(f, r.max).sort((a, b) => b[1] - a[1])
  if (r.tipo === 'k' || r.tipo === 'w') f.mag.k = completa(f.mag.k, r.n, lst)
  if (r.tipo === 'w') f.mag.p = completa(f.mag.p, r.prep, lst.filter((s) => f.mag.k.includes(s[0])))
  if (r.tipo === 'p') f.mag.p = completa(f.mag.p, r.n, lst)
}
function sugerirMagias(f) {
  const r = regraMagia(f)
  f.mag = { c: [], k: [], p: [] }
  if (!r) return
  const sug = SUG_MAG[f.classe] || []
  const enche = (lista, n, ids) => { const out = []; for (const id of sug.concat(lista.map((s) => s[0]))) if (out.length < n && ids.has(id) && !out.includes(id)) out.push(id); return out }
  const cant = R.spells.filter((s) => s[1] === 0 && daClasse(s, f))
  f.mag.c = enche(cant, r.truques, new Set(cant.map((s) => s[0])))
  const lst = listaClasse(f, r.max), ids = new Set(lst.map((s) => s[0])), dom = new Set(magiasDominio(f))
  for (const x of dom) ids.delete(x)
  if (r.tipo === 'k') f.mag.k = enche(lst, r.n, ids)
  else if (r.tipo === 'w') { f.mag.k = enche(lst, r.n, ids); f.mag.p = f.mag.k.slice(0, r.prep) }
  else f.mag.p = enche(lst, r.n, ids)
}

// ---------- contas da ficha
function atrTotal(f) {
  const r = rac(f.raca), o = {}
  for (const a of ATR) {
    let v = (f.base[a] || 10) + (r.bonus[a] || 0)
    if (f.raca === 'half-elf' && f.meio.includes(a)) v += 1
    for (const [lv, x] of Object.entries(f.asi)) if (+lv <= f.nivel && x.a) v += x.a[a] || 0
    o[a] = Math.min(v, Math.max(20, f.base[a] || 0))
  }
  return o
}
function profArma(f, w) {
  if (!w) return false
  const c = cls(f.classe)
  const pid = { 'crossbow-light': 'crossbows-light', 'crossbow-heavy': 'crossbows-heavy', 'crossbow-hand': 'hand-crossbows' }[w.id] || w.id + 's'
  if (c.profs.includes(w.cat + '-weapons') || c.profs.includes(pid)) return true
  const b = rac(f.raca).base
  if (b === 'dwarf' && ['battleaxe', 'handaxe', 'light-hammer', 'warhammer'].includes(w.id)) return true
  if (f.raca === 'high-elf' && ['longsword', 'shortsword', 'shortbow', 'longbow'].includes(w.id)) return true
  return false
}
function profArmadura(f, id) {
  const a = armad(id), c = cls(f.classe)
  if (!a) return false
  if (a.cat === 'shield') return c.profs.includes('shields')
  if (a.cat === 'heavy' && f.sub === 'life') return true
  return c.profs.includes(a.cat + '-armor') || c.profs.includes('all-armor')
}
function calc(f) {
  const c = cls(f.classe), r = rac(f.raca), lv = f.nivel, L = c.L[lv - 1]
  const ov = f.ov || {}, num = (v) => v !== '' && v != null && !isNaN(+v)
  const A = atrTotal(f), M = {}; for (const a of ATR) { if (num(ov['atr:' + a])) A[a] = +ov['atr:' + a]; M[a] = md(A[a]) }
  const prof = num(ov.prof) ? +ov.prof : L.p, feats = featsAte(f), temFeat = (x) => feats.includes(x)
  const opc = Object.values(f.opc).flat()
  const per = todasPericias(f)
  // PV
  let pvMax = c.hd + M.con
  f.pvG.slice(0, lv - 1).forEach((g) => (pvMax += Math.max(1, g + M.con)))
  if (f.raca === 'hill-dwarf') pvMax += lv
  if (temFeat('draconic-resilience')) pvMax += lv
  pvMax = Math.max(1, pvMax + (+f.pvBonus || 0))
  // CA
  const arm = f.eq.armadura ? armad(f.eq.armadura) : null
  const temEscudo = f.eq.escudo && f.itens.some((i) => i.k === 'a:shield')
  let ca, caNota
  if (arm) { ca = arm.b + (arm.dex ? (arm.max ? Math.min(arm.max, M.dex) : M.dex) : 0); caNota = nm('ar', arm.id) }
  else if (f.classe === 'barbarian') { ca = 10 + M.dex + M.con; caNota = nm('fe', 'barbarian-unarmored-defense') }
  else if (f.classe === 'monk' && !temEscudo) { ca = 10 + M.dex + M.wis; caNota = nm('fe', 'monk-unarmored-defense') }
  else if (temFeat('draconic-resilience')) { ca = 13 + M.dex; caNota = nm('fe', 'draconic-resilience') }
  else { ca = 10 + M.dex; caNota = '' }
  if (temEscudo) { ca += 2; caNota += (caNota ? ' + ' : '') + t('escudo') }
  if (arm && opc.some((o) => /fighting-style-defense$/.test(o))) ca += 1
  // deslocamento
  let desl = r.speed
  if (f.classe === 'monk' && !arm && !temEscudo) desl += L.x?.unarmored_movement || 0
  if (f.classe === 'barbarian' && lv >= 5 && arm?.cat !== 'heavy') desl += 10
  // perícias
  const pericias = R.skills.map((s) => {
    const o = ov['pe:' + s.id] || {}
    let p = per.has(s.id), e = p && f.esp.includes(s.id)
    if (o.n) { p = o.n !== 'n'; e = o.n === 'e' }
    let v = M[s.ab] + (e ? prof * 2 : p ? prof : (f.classe === 'bard' && lv >= 2 ? Math.floor(prof / 2) : 0)) + (+o.b || 0)
    return { id: s.id, ab: s.ab, v, p, e, ed: !!(o.n || +o.b) }
  })
  const sv = {}
  for (const a of ATR) {
    const o = ov['sv:' + a] || {}
    const p = o.p === 's' ? true : o.p === 'n' ? false : c.saves.includes(a)
    sv[a] = { p, v: M[a] + (p ? prof : 0) + (+o.b || 0), ed: !!(o.p || +o.b) }
  }
  const percep = 10 + pericias.find((s) => s.id === 'perception').v
  // ataques
  const ataques = []
  const vistos = new Set()
  for (const it of f.itens) {
    if (!it.k?.startsWith('w:')) continue
    const w = arma(it.k.slice(2)); if (!w || vistos.has(w.id)) continue
    vistos.add(w.id)
    const ranged = w.rg === 'Ranged', fin = w.pr.includes('finesse')
    const monge = f.classe === 'monk' && (w.id === 'shortsword' || (w.cat === 'simple' && !ranged && !w.pr.includes('two-handed') && !w.pr.includes('heavy')))
    let atr = ranged ? 'dex' : 'str'
    if (fin || monge) atr = M.dex > M.str ? 'dex' : 'str'
    const pf = profArma(f, w)
    let bon = M[atr] + (pf ? prof : 0) + (ranged && opc.some((o) => /archery$/.test(o)) ? 2 : 0)
    let dado = w.d
    if (monge && L.x?.ma) { const [a1, b1] = L.x.ma.split('d'); const [a2, b2] = w.d.split('d'); if (+b1 > +b2) dado = L.x.ma }
    let dmg = M[atr] + (!ranged && !w.pr.includes('two-handed') && opc.some((o) => /dueling$/.test(o)) ? 2 : 0)
    const props = w.pr.filter((p) => p !== 'monk').map((p) => nm('pr', p)).concat(w.r && ranged ? [w.r[0] + '/' + w.r[1] + ' ft'] : [])
    ataques.push({ id: w.id, n: nm('we', w.id), bon, dado, dmg, tipo: nm('da', w.t), props: props.join(' · '), pf })
  }
  for (const x of f.ataquesExtra || []) {
    const m = String(x.d || '').replace(/\s/g, '').toLowerCase().match(/^(\d+d\d+)?([+-]\d+)?$/)
    ataques.push({ id: x.id, n: x.n, bon: +x.bon || 0, dado: m?.[1] || null, dmg: m ? +(m[2] || 0) : 0, tipo: x.tipo || '', props: m ? '' : x.d, extra: true })
  }
  const desD = f.classe === 'monk' && L.x?.ma ? L.x.ma : null
  ataques.push({ id: 'unarmed', n: t('desarmado'), bon: Math.max(M.str, desD ? M.dex : -9) + prof, dado: desD, dmg: desD ? Math.max(M.str, M.dex) : 1 + M.str, tipo: nm('da', 'bludgeoning'), props: '' })
  // magia
  const rm = regraMagia(f)
  let mag = null
  if (rm) {
    const mo = M[rm.ab]
    mag = { ...rm, cd: num(ov.cd) ? +ov.cd : 8 + prof + mo, atq: num(ov.atq) ? +ov.atq : prof + mo, slots: L.s || [], dom: magiasDominio(f) }
  }
  // recursos
  const rec = []
  const add = (id, nome, max, desc, curto) => max > 0 && rec.push({ id, nome, max, desc, curto })
  const x = L.x || {}
  if (f.classe === 'barbarian') add('rage', nm('fe', 'rage'), lv >= 20 ? 99 : x.rage_count, '+' + x.rage_damage_bonus + ' ' + t('danoR'), false)
  if (f.classe === 'bard') add('bardic', nm('fe', 'bardic-inspiration-d6'.replace('d6', 'd' + (x.bardic_inspiration_die || 6))) || 'Inspiração', Math.max(1, M.cha), 'd' + (x.bardic_inspiration_die || 6), lv >= 5)
  if (x.channel_divinity_charges) add('cd', nm('fe', f.classe === 'cleric' ? 'channel-divinity-1-rest' : 'channel-divinity'), x.channel_divinity_charges, '', true)
  if (f.classe === 'paladin' && lv >= 3) add('cd', nm('fe', 'channel-divinity'), 1, '', true)
  if (f.classe === 'druid' && lv >= 2) add('ws', nm('fe', 'wild-shape-cr-1-4-or-below-no-flying-or-swim-speed'), lv >= 20 ? 99 : 2, '', true)
  if (f.classe === 'fighter') { add('sw', nm('fe', 'second-wind'), 1, '1d10+' + lv, true); add('as', nm('fe', 'action-surge-1-use'), x.action_surges, '', true) }
  if (f.classe === 'fighter' && lv >= 9) add('ind', nm('fe', 'indomitable-1-use'), lv >= 17 ? 3 : lv >= 13 ? 2 : 1, '', false)
  if (x.ki_points) add('ki', nm('fe', 'ki'), x.ki_points, 'CD ' + (8 + prof + M.wis), true)
  if (x.sorcery_points) add('sp', nm('fe', 'font-of-magic'), x.sorcery_points, '', false)
  if (f.classe === 'paladin') { add('loh', nm('fe', 'lay-on-hands'), lv * 5, '', false); add('ds', nm('fe', 'divine-sense'), 1 + M.cha, '', false) }
  if (f.classe === 'wizard') add('ar', nm('fe', 'arcane-recovery'), 1, '', false)
  // ataques editados à mão
  for (const at of ataques) {
    const o = ov['ak:' + at.id]; if (!o) continue
    if (o.n) at.n = o.n
    if (num(o.bon)) at.bon = +o.bon
    if (o.d && /^\s*\d+d\d+\s*([+-]\s*\d+)?\s*$/i.test(o.d)) { const m = o.d.replace(/\s/g, '').toLowerCase().match(/^(\d+d\d+)([+-]\d+)?$/); at.dado = m[1]; at.dmg = +(m[2] || 0) }
    at.ed = true
  }
  const ed = (k) => num(ov[k])
  return { A, M, prof, pvMax: ed('pvMax') ? Math.max(1, +ov.pvMax) : pvMax, ca: ed('ca') ? +ov.ca : ca, caNota: ed('ca') ? '✎' : caNota, desl: ed('desl') ? +ov.desl : desl,
    ini: ed('ini') ? +ov.ini : M.dex, pericias, percep: 10 + pericias.find((s) => s.id === 'perception').v, ataques, mag, rec, feats, c, r, saves: ATR.filter((x) => sv[x].p), sv, ov }
}

// ============================================================ desenho da ficha
const ICONES = {
  pasta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6h6l2 2h10v11H3z"/></svg>',
  lapis: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
  baixar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 4v11M7 10l5 5 5-5M5 19h14"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>',
}
const ii = (id) => `<span class="info" role="button" tabindex="0" data-a="info" data-v="${id}" aria-label="${esc(INFO[id][0][LI()])}: info">i</span>`
function corDe(f) { return f.visual.cor || CORES[f.classe] || '#ff8a3d' }
function aplicaVisual(f) {
  const b = document.body
  b.style.setProperty('--cor', corDe(f))
  if (!f.visual.tema) Object.assign(f.visual, { tema: 'lunar', canto: 'redondo', fundo: 'estrelas' }) // fichas antigas
  b.className = 't-' + f.visual.tema + ' f-' + (f.visual.fundo || 'estrelas') + ' ' + (f.visual.canto === 'redondo' ? 'redondo' : 'cortes') + (f.visual.neon !== false ? ' neon' : '')
  if (f.visual.fundo === 'imagem' && f.visual.img) b.style.setProperty('--img', 'url(' + f.visual.img + ')')
}
function nomeClasse(f) { return nm('cl', f.classe) + ' ' + f.nivel }
function nomeSub(f) { return f.subNome || (f.sub ? nm('sc', f.sub) : '') }

function desenhaFicha() {
  const f = atual(); if (!f) return
  const k = calc(f)
  if (f.pv.a == null || f.pv.a > k.pvMax) f.pv.a = k.pvMax
  aplicaVisual(f)
  const pvPct = Math.max(0, Math.min(100, (f.pv.a / k.pvMax) * 100))
  const nomeTopo = f.nome || t('semNome')
  const retrato = f.visual.retrato ? `style="background-image:url(${f.visual.retrato})"` : ''
  if (NATIVO) return desenhaApp(f, k)
  const abas = ['pericias', 'ataques', ...(k.mag || (f.magExtra || []).length ? ['magias'] : []), 'tracos', 'itens', 'notas']
  if (!abas.includes(ui.aba)) ui.aba = 'pericias'
  const abaNome = { pericias: 'abaPericias', ataques: 'abaAtaques', magias: 'abaMagias', tracos: 'abaTracos', itens: 'abaItens', notas: 'abaNotas' }
  document.getElementById('app').innerHTML = `
  <header class="topo">
    <div class="topo-ret" data-a="retrato" ${retrato}>${f.visual.retrato ? '' : esc((f.nome || '?')[0])}</div>
    <h1>${esc(nomeTopo)}</h1>
    ${APOIO.url ? `<a class="ico coracao" href="${esc(APOIO.url)}" target="_blank" rel="noopener" aria-label="${t('apoiar')}">♥</a>` : ''}
    <button class="ico ${ui.editar ? 'ligado' : ''}" data-a="modoEditar" aria-pressed="${!!ui.editar}" aria-label="${t('editar')}">${ICONES.lapis}</button>
    <button class="ico" data-a="export" aria-label="${t('baixarImg')}">${ICONES.baixar}</button>
    <button class="ico" data-a="lista" aria-label="${t('minhasFichas')}">${ICONES.pasta}</button>
    <button class="ico" data-a="menu" aria-label="${t('menu')}">${ICONES.menu}</button>
  </header>
  ${ui.editar ? `<div class="modo-ed"><span>✎ ${t('modoEdD')}</span><button class="bt pri" data-a="modoEditar">${t('pronto')}</button></div>` : ''}
  <main class="folha ${ui.editar ? 'editando' : ''}">
    ${blocoFicha(f, k)}
    <nav class="abas">${abas.map((a) => `<button class="${ui.aba === a ? 'on' : ''}" data-a="aba" data-v="${a}">${t(abaNome[a])}</button>`).join('')}</nav>
    ${desenhaAba(f, k)}
    ${APOIO.url ? `<section class="painel apoio"><p>${t('apoioD')}</p><a class="bt pri" href="${esc(APOIO.url)}" target="_blank" rel="noopener">♥ ${t('apoiar')}${APOIO.nome ? ' · ' + esc(APOIO.nome) : ''}</a></section>` : ''}
    <section class="painel sobre"><h2>${t('sobreT')}</h2>${UI.faq[LI()].map(([q, r]) => `<details><summary>${esc(q)}</summary><p>${esc(r)}</p></details>`).join('')}</section>
    <p class="rodape">Ficha Lunar · <a href="https://lunarneko.com.br" target="_blank" rel="noopener">Lunar Neko</a> · @lunarnekobr · <a href="mailto:contato@lunarneko.com.br">contato@lunarneko.com.br</a><br>${t('rodape')} <button class="link-av" data-a="avisos">${t('avisos')}</button> · <button class="link-av" data-a="termos">${t('termos')}</button></p>
  </main>`
}
function blocoFicha(f, k) {
  const pvPct = Math.max(0, Math.min(100, (f.pv.a / k.pvMax) * 100))
  const retrato = f.visual.retrato ? `style="background-image:url(${f.visual.retrato})"` : ''
  return `
    <div class="cab">
      <button class="foto" data-a="${NATIVO ? 'fotos' : 'retrato'}" aria-label="${t('fotoPerso')}" ${retrato}>${f.visual.retrato ? '' : `<b>+</b><small>${t('fotoPerso')}</small>`}</button>
      <div class="cab-d">
        <div class="chips">
          <button class="chip" data-a="nomeDlg">${esc(f.nome || t('nome'))}</button>
          <button class="chip" data-a="subir">${f.criado ? esc(nomeClasse(f)) : t('nivel')}</button>
        </div>
        ${f.criado && f.nivel < 20 ? `<div class="subir-l"><button class="bt pri subir-bt" data-a="subir">⬆ ${t('subirNivel')} <small>${f.nivel} → ${f.nivel + 1}</small></button>${ii('nivel')}</div>` : ''}
        <div class="faixa" style="margin:0">
          <button class="tag" data-a="img">🖼 ${t('fotoFundo')}</button>
          <button class="tag on" data-a="export">⬇ ${t('baixarImg')}</button>
          ${f.visual.img && f.visual.fundo === 'imagem' ? `<button class="tag" data-a="tirarFundo">${t('tirarFundo')}</button>` : ''}
        </div>
      </div>
    </div>
    <div class="linha1">
      <button class="caixa lateral ${k.ov.ini != null && k.ov.ini !== '' ? 'edt' : ''}" data-a="rolar" data-r="ini" data-ed="ini">${ii('ini')}<b>${t('iniciativa')}</b><strong>${sg(k.ini)}</strong></button>
      <button class="caixa pv ${f.pv.a <= 0 && f.criado ? 'caido' : ''}" data-a="pvDlg" data-ed="pvMax">${ii('pv')}<b>${t('pv')}</b><strong>${f.pv.a}</strong>${f.pv.t ? `<span class="temp">+${f.pv.t}</span>` : ''}<div class="barra"><i style="width:${pvPct}%"></i></div><small>${t('maximo')} ${k.pvMax}</small></button>
      <button class="caixa lateral" data-ed="desl">${ii('desl')}<b>${t('desl')}</b><strong>${['en', 'zh'].includes(idioma) ? k.desl : dec(Math.round(k.desl * 0.3 * 10) / 10)}</strong><small>${idioma === 'en' ? 'ft' : idioma === 'zh' ? '尺' : 'm · ' + k.desl + ' ft'}</small></button>
    </div>
    <div class="grupo">
      <div class="linha2">
        <button class="caixa" data-a="descanso" data-t="curto">${ii('dv')}<b>${t('dv')}</b><strong>${f.nivel - f.dvU}d${k.c.hd}</strong><small>${f.dvU ? f.nivel + 'd' + k.c.hd + ' ' + t('maximo') : '&nbsp;'}</small></button>
        <button class="caixa" data-ed="ca">${ii('ca')}<b>${t('ca')}</b><strong>${k.ca}</strong><small>${k.caNota ? esc(k.caNota) : '&nbsp;'}</small></button>
        <button class="caixa" data-ed="prof">${ii('prof')}<b><span class="lg">${t('prof')}</span><span class="ct">${t('profCurto')}</span></b><strong>${sg(k.prof)}</strong><small>&nbsp;</small></button>
      </div>
    </div>
    <div class="grupo">
      <div class="grupo-t"><span>${t('cAtr')}</span>${ii('atr')}</div>
      <div class="atrs">${ATR.map((a) => {
        const sv = k.sv[a].v
        return `<div class="atr">${ii(a)}<button data-a="rolar" data-r="at:${a}" data-ed="atr:${a}"><h3>${esc(nm('ab', a))}</h3>
          <span>${t('valor')}</span><span>${t('mod')}</span><span>${t('salv')}</span>
          <strong>${k.A[a]}</strong><strong class="m">${sg(k.M[a])}</strong></button>
          <button data-a="rolar" data-r="sv:${a}" data-ed="sv:${a}"><strong class="sv ${k.sv[a].p ? 'prof' : ''} ${k.sv[a].ed ? 'edt' : ''}">${sg(sv)}</strong></button></div>`
      }).join('')}</div>
    </div>
    <div class="faixa">
      <button class="tag ${f.insp ? 'on' : ''}" data-a="insp">✦ ${t('inspiracao')}${ii('insp')}</button>
      <span class="tag">${t('percPassiva')} <b>${k.percep}</b>${ii('perc')}</span>
      ${nomeSub(f) ? `<span class="tag">${esc(nomeSub(f))}</span>` : ''}
      <span class="tag">${esc(nm('ra', f.raca))}</span>
    </div>
`
}
// ---------- versão app (Android): barra de app, telas e navegação embaixo
const ICN = {
  ficha: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l7.5 4.3v9.4L12 21l-7.5-4.3V7.3z"/><path d="M12 3v18M4.5 7.3L12 12l7.5-4.7"/></svg>',
  pericias: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.3"/><circle cx="4.5" cy="12" r="1.3"/><circle cx="4.5" cy="18" r="1.3"/></svg>',
  ataques: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4H20v5.5L10 19.5 4.5 14z"/><path d="M7 16.5L3.5 20M5.5 13l5.5 5.5"/></svg>',
  magias: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z"/><path d="M18.5 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/></svg>',
  mais: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 8h12l-1 12H7z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
  fichas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c.6-3.3 3-5 6-5s5.4 1.7 6 5"/><path d="M15.5 5.2a3 3 0 0 1 0 5.6M17.5 14.8c1.8.6 3 2.1 3.4 4.7"/></svg>',
  compartilhar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8l7.6-4M8.2 13.2l7.6 4"/></svg>',
}
function telasApp(f, k = calc(f)) { return ['ficha', 'pericias', 'ataques', ...(k.mag || (f.magExtra || []).length ? ['magias'] : []), 'mais'] }
function desenhaApp(f, k) {
  const telas = telasApp(f, k)
  if (['tracos', 'itens', 'notas'].includes(ui.aba)) { ui.sub = ui.aba; ui.aba = 'mais' }
  if (!telas.includes(ui.aba)) ui.aba = 'ficha'
  const nomes = { ficha: 'abaFicha', pericias: 'abaPericias', ataques: 'abaAtaques', magias: 'abaMagias', mais: 'abaMais' }
  const retrato = f.visual.retrato ? `style="background-image:url(${f.visual.retrato})"` : ''
  let corpo
  if (ui.aba === 'ficha') corpo = blocoFicha(f, k) + (f.criado ? `<div class="descansos"><button class="bt" data-a="descanso" data-t="curto">☾ ${t('descCurto')}</button><button class="bt" data-a="descanso" data-t="longo">☀ ${t('descLongo')}</button></div>` : '')
  else if (ui.aba === 'mais') {
    const a0 = ui.aba; ui.aba = ui.sub || 'tracos'; const h = desenhaAba(f, k); ui.aba = a0
    corpo = `<div class="seg seg-app">${['tracos', 'itens', 'notas'].map((x) => `<button class="${(ui.sub || 'tracos') === x ? 'on' : ''}" data-a="subTela" data-v="${x}">${t({ tracos: 'abaTracos', itens: 'abaItens', notas: 'abaNotas' }[x])}</button>`).join('')}</div>${h}`
  } else corpo = desenhaAba(f, k)
  const sub = f.criado ? esc(nm('ra', f.raca) + ' · ' + nomeClasse(f)) : ''
  document.getElementById('app').innerHTML = `
  <header class="barra-app">
    <button class="av" data-a="fotos" aria-label="${t('fotosT')}" ${retrato}>${f.visual.retrato ? '' : esc((f.nome || '?')[0])}</button>
    <button class="tit" data-a="lista" aria-label="${t('minhasFichas')}"><h1>${esc(f.nome || t('semNome'))} <i class="seta">▾</i></h1>${sub ? `<small>${sub}</small>` : ''}</button>
    <button class="ico" data-a="lista" aria-label="${t('minhasFichas')}">${ICN.fichas}</button>
    <button class="ico" data-a="export" aria-label="${t('compartilhar')}">${ICN.compartilhar}</button>
    <button class="ico" data-a="menu" aria-label="${t('menu')}">${ICONES.menu}</button>
  </header>
  ${ui.editar ? `<div class="modo-ed"><span>✎ ${t('modoEdD2')}</span><button class="bt pri" data-a="modoEditar">${t('pronto')}</button></div>` : ''}
  <main class="folha tela tela-${ui.aba} ${ui.editar ? 'editando' : ''} ${ui.entra ? 'entra entra-' + ui.entra : ''}">${corpo}</main>
  <nav class="nav-app">${telas.map((a) => `<button class="${ui.aba === a ? 'on' : ''}" data-a="tela" data-v="${a}" aria-label="${t(nomes[a])}"><span class="pill">${ICN[a]}</span><b>${t(nomes[a])}</b></button>`).join('')}</nav>`
  ui.entra = ''
  if (f.criado && !ui.dicaVista) { ui.dicaVista = true; try { if (!localStorage.getItem('fichaLunar2.dicaSegurar')) { localStorage.setItem('fichaLunar2.dicaSegurar', '1'); setTimeout(() => window.FichaLunar.lanche?.(t('dicaSegurar'), 4000), 900) } } catch (x) {} }
}
function desenhaAba(f, k) {
  if (ui.aba === 'pericias') return `<section class="painel"><h2>${t('abaPericias')}${ii('pericias')}</h2>${ATR.filter((a) => k.pericias.some((s) => s.ab === a)).map((a) =>
    `<div class="per-grupo"><div class="per-cab"><b>${esc(nm('ab', a))}</b><span>${sg(k.M[a])}</span></div><div class="lst">${k.pericias.filter((s) => s.ab === a).map((s) =>
    `<button class="it" data-a="rolar" data-r="pe:${s.id}" data-ed="pe:${s.id}"><i class="bol ${s.e ? 'e' : s.p ? 'p' : ''}"></i><span class="nm">${esc(nm('sk', s.id))}${s.ed ? ' <small class="lap">✎</small>' : ''}</span><span class="vl">${sg(s.v)}</span></button>`).join('')}</div></div>`).join('')}</section>`
  if (ui.aba === 'ataques') return `<section class="painel"><h2>${t('abaAtaques')}${ii('ataques')}</h2><div class="lst">${k.ataques.map((a, i) =>
    `<button class="it" data-a="rolar" data-r="ak:${i}" data-ed="${a.extra ? 'akx:' : 'ak:'}${a.id}"><span class="nm">${esc(a.n)}${a.ed || a.extra ? ' ✎' : ''}<small>${esc((a.dado ? a.dado + sg(a.dmg) : a.dmg) + ' ' + a.tipo)}${a.props ? ' · ' + esc(a.props) : ''}${a.pf === false ? ' · ' + t('semProf') : ''}</small></span><span class="vl c">${sg(a.bon)}</span></button>`).join('')}</div>
    <button class="bt" style="width:100%;margin-top:8px" data-a="akExtra">+ ${t('ataquePers')}</button>
    ${(f.ataquesExtra || []).length ? `<p class="nota">${t('dicaEditarExtra')}</p>` : ''}</section>
    ${desenhaRecursos(f, k)}`
  if (ui.aba === 'magias') return desenhaMagias(f, k)
  if (ui.aba === 'tracos') return desenhaRecursos(f, k) + desenhaTracos(f, k)
  if (ui.aba === 'itens') return desenhaItens(f, k)
  return desenhaNotas(f, k)
}
function bolas(id, max, usados, tipo) {
  if (max > 12) return `<div class="contador"><button data-a="${tipo}" data-id="${id}" data-d="1" aria-label="-">−</button><output>${max - usados}/${max}</output><button data-a="${tipo}" data-id="${id}" data-d="-1" aria-label="+">+</button></div>`
  return `<div class="bolas">${Array.from({ length: max }, (_, i) => `<button class="${i < max - usados ? '' : 'g'}" data-a="${tipo}" data-id="${id}" data-i="${i}" aria-label="${i + 1}"></button>`).join('')}</div>`
}
function desenhaRecursos(f, k) {
  if (!k.rec.length) return ''
  return `<section class="painel"><h2>${t('recursos')}${ii('recursos')}</h2><div class="recs">${k.rec.map((r) => `<div class="rec"><span>${esc(r.nome)}<small>${esc(r.desc)}${r.desc ? ' · ' : ''}${r.curto ? t('descCurto') : t('descLongo')}</small></span>${r.max >= 99 ? '<b>∞</b>' : bolas(r.id, r.max, Math.min(r.max, f.rec[r.id] || 0), 'rec')}</div>`).join('')}</div></section>`
}
function desenhaTracos(f, k) {
  const r = rac(f.raca)
  const rt = f.raca === 'custom' ? linhasTraco(r.custom.tracos).map(([n, d]) => tr(n, d, nm('ra', f.raca))) : r.traits.map((x) => tr(nm('tr', x), ds('tr', x), nm('ra', f.raca)))
  const visto = new Set(), ct = []
  for (let i = 1; i <= f.nivel; i++) {
    const s = k.c.subs.find((x) => x.id === f.sub)
    for (const fid of [...k.c.L[i - 1].f, ...((s && s.lv[i]) || [])]) {
      if (visto.has(fid) || /^ability-score-improvement/.test(fid) || /^(domain-spells|circle-spells)/.test(fid)) continue
      visto.add(fid)
      let nome = nm('fe', fid)
      const esc2 = f.opc[fid]
      ct.push(tr(nome, ds('fe', fid), t('nivel') + ' ' + i))
      if (esc2) for (const o of esc2) ct.push(tr('↳ ' + nm('fe', o), ds('fe', o), ''))
    }
    const a = f.asi[i]
    if (a?.talento) ct.push(tr(t('talento') + ': ' + a.talento, '', t('nivel') + ' ' + i))
  }
  const bg = f.bg === 'acolyte' ? tr(nm('bg', 'acolyte'), ds('bg', 'acolyte'), t('antecedente')) : (f.bgNome ? tr(f.bgNome, '', t('antecedente')) : '')
  if (f.classe === 'custom') ct.unshift(...linhasTraco(k.c.custom.tracos).map(([n, d]) => tr(n, d, nm('cl', f.classe))))
  return `<section class="painel"><h2>${esc(nm('cl', f.classe))}${nomeSub(f) ? ' · ' + esc(nomeSub(f)) : ''}</h2>${ct.join('') || `<p class="nota">—</p>`}</section>
  <section class="painel"><h2>${esc(nm('ra', f.raca))}</h2>${rt.join('')}${bg}</section>`
}
function tr(nome, desc, extra) { return `<details class="tr"><summary>${esc(nome)}<small>${esc(extra)}</small></summary>${desc ? `<p>${esc(desc)}</p>` : ''}</details>` }
function desenhaMagias(f, k) {
  const m = k.mag || { tipo: '', ab: 'int', cd: 8 + k.prof + k.M.int, atq: k.prof + k.M.int, slots: [], dom: [] }
  const slots = m.slots.map((n, i) => (n ? `<div class="slot"><b>${t('nv')} ${i + 1}</b>${bolas(i, n, Math.min(n, f.slotU[i] || 0), 'slot')}</div>` : '')).join('')
  const ids = [...new Set([...f.mag.c, ...(m.tipo === 'k' ? f.mag.k : m.tipo === 'w' ? f.mag.k : f.mag.p), ...m.dom, ...(f.magExtra || []).map((x) => x.id)])]
  const porNv = {}
  for (const id of ids) { const s = spl(id); if (s) (porNv[s[1]] = porNv[s[1]] || []).push(s) }
  const lista = Object.keys(porNv).sort((a, b) => a - b).map((nv) => `<div class="mg-nv">${+nv ? t('nivelN', { n: nv }) : t('truques')}</div>
    ${porNv[nv].sort((a, b) => nm('sp', a[0]).localeCompare(nm('sp', b[0]))).map((s) => {
      const dom = m.dom.includes(s[0]), prep = m.tipo === 'w' && f.mag.p.includes(s[0])
      const meta = [trad(s[4]), trad(s[5])].filter(Boolean).join(' · ') + (s[8] ? ' · ' + t('conc') : '') + (s[9] ? ' · ' + t('ritual') : '')
      return `<button class="it" data-a="magia" data-id="${s[0]}"><span class="nm">${esc(nm('sp', s[0]))}${String(s[0]).startsWith('x_') ? ' ✎' : ''}<small>${esc(meta || t('magiasPers'))}</small></span>${dom ? `<span class="prep">${t('dominio')}</span>` : prep ? `<span class="prep">${t('preparadas')}</span>` : ''}</button>`
    }).join('')}`).join('')
  return `<section class="painel"><h2>${t('abaMagias')}${ii('magias')}<small>${esc(nm('ab', m.ab))}</small></h2>
    <div class="mag-topo"><button class="caixa" data-ed="cd"><b>${t('cd')}</b><strong>${m.cd}</strong></button><button class="caixa" data-ed="atq"><b>${t('ataqueMag')}</b><strong>${sg(m.atq)}</strong></button><div class="caixa"><b>${t('atributoMag')}</b><strong>${ab3(m.ab)}</strong></div></div>
    ${slots ? `<div class="slots">${slots}</div>` : ''}
    <button class="bt pri" style="width:100%" data-a="gerMag">${t('gerenciarMag')}</button>
    ${lista || `<p class="nota">${t('semMagias')}</p>`}</section>`
}
function nomeItem(it) {
  if (it.n) return it.n
  const [tp, id] = it.k.split(':')
  if (tp === 'w') return nm('we', id)
  if (tp === 'a') return nm('ar', id)
  return (ITENS[id] || [id])[LI()] || (ITENS[id] || [id])[1] || id
}
function desenhaItens(f, k) {
  const arms = f.itens.filter((i) => i.k?.startsWith('a:') && i.k !== 'a:shield')
  return `<section class="painel"><h2>${t('abaItens')}</h2>
    <div class="campo"><span>${t('vestindo')}</span><select class="sel" data-in="armadura"><option value="">${t('nenhuma')}</option>${arms.map((i) => `<option value="${i.k.slice(2)}" ${f.eq.armadura === i.k.slice(2) ? 'selected' : ''}>${esc(nomeItem(i))}</option>`).join('')}</select></div>
    ${f.itens.some((i) => i.k === 'a:shield') ? `<button class="op cx" role="checkbox" aria-checked="${!!f.eq.escudo}" data-a="escudo"><i class="bola"></i><span class="nm">${t('escudo')} (+2 ${t('ca')})</span></button>` : ''}
    <div class="lst" style="margin-top:8px">${f.itens.map((i) => `<div class="it"><span class="nm">${esc(nomeItem(i))}</span>
      <button class="mini" data-a="qtd" data-id="${i.id}" data-d="-1" aria-label="-">−</button><span class="qtd">${i.q}</span><button class="mini" data-a="qtd" data-id="${i.id}" data-d="1" aria-label="+">+</button></div>`).join('')}</div>
    <div class="campo" style="margin-top:12px"><span>${t('addItem')}</span><input class="ent" id="novoItem" placeholder="${t('nomeItem')}" data-enter="addItem"></div>
    <select class="sel" data-in="addLivro"><option value="">${t('addArma')}</option>
      <optgroup label="${t('armas')}">${R.weapons.map((w) => `<option value="w:${w.id}">${esc(nm('we', w.id))}</option>`).join('')}</optgroup>
      <optgroup label="${t('armaduras')}">${R.armor.map((a) => `<option value="a:${a.id}">${esc(nm('ar', a.id))}</option>`).join('')}</optgroup></select>
  </section>
  <section class="painel"><h2>${t('moedas')}</h2><div class="moedas">${['pc', 'pp', 'pe', 'po', 'pl'].map((m, i) => `<label>${moedaSig(m)}<input class="ent" type="number" inputmode="numeric" id="moeda-${m}" data-in="moeda:${m}" value="${f.moedas[m] || 0}"></label>`).join('')}</div></section>`
}
function desenhaNotas(f, k) {
  const r = rac(f.raca), c = k.c
  const profNome = (p) => (PROF_NOMES[p] ? PROF_NOMES[p][LI()] : TX['to:' + p] ? nm('to', p) : arma(p.replace(/s$/, '')) ? nm('we', p.replace(/s$/, '')) : p === 'crossbows-light' ? nm('we', 'crossbow-light') : p === 'hand-crossbows' ? nm('we', 'crossbow-hand') : nm('to', p))
  const arm = c.profs.filter((p) => /armor|shields/.test(p)).concat(f.sub === 'life' ? ['heavy-armor'] : [])
  const wep = c.profs.filter((p) => !/armor|shields/.test(p) && (/weapons$/.test(p) || arma(p.replace(/s$/, '')) || /crossbows/.test(p)))
  const tools = c.profs.filter((p) => !arm.includes(p) && !wep.includes(p))
  const extra = f.raca === 'human' || f.raca === 'high-elf' || f.raca === 'half-elf' ? 1 : 0
  const nExtra = extra + (f.bg === 'acolyte' ? 2 : 0)
  return `<section class="painel"><h2>${t('profs')}</h2>
    <p><b>${t('armaduras')}:</b> ${esc(arm.map(profNome).join(', ') || '—')}<br><b>${t('armas')}:</b> ${esc(wep.map(profNome).join(', ') || '—')}${tools.length ? `<br><b>${t('ferramentas')}:</b> ${esc(tools.map(profNome).join(', '))}` : ''}<br>
    <b>${t('idiomas')}:</b> ${esc(f.raca === 'custom' ? (r.custom.idiomas || '—') : r.langs.map((l) => nm('la', l)).join(', '))}${nExtra ? ` + ${nExtra} ${t('aEscolha')}` : ''}</p>
    <div class="campo"><span>${t('idiomasExtra')}</span><input class="ent" id="n-idiomas" data-in="nota:idiomas" value="${esc(f.notas.idiomas)}"></div></section>
  <section class="painel"><h2>${t('abaNotas')}</h2>
    <div class="campo"><span>${t('alinhamento')}</span><select class="sel" data-in="alin"><option value="">—</option>${Object.keys(TX).filter((x) => x.startsWith('al:')).map((x) => `<option value="${x.slice(3)}" ${f.alin === x.slice(3) ? 'selected' : ''}>${esc(TX[x][0])}</option>`).join('')}</select></div>
    ${['aparencia', 'personalidade', 'historia', 'notas'].map((n) => `<div class="campo"><span>${t(n)}</span><textarea class="ent" id="n-${n}" data-in="nota:${n}">${esc(f.notas[n])}</textarea></div>`).join('')}</section>`
}

// ============================================================ janelas
// Cada janela é um objeto { passos?, titulo, dica, corpo(), botoes() }. ui.dlg guarda { tipo, i, dados }.
const op = (sel, nome, sub, extra, attrs = '', cx = false, oc = '', dis = false) =>
  `<button class="op ${cx ? 'cx' : ''}" role="${cx ? 'checkbox' : 'radio'}" aria-checked="${!!sel}" ${attrs} ${oc ? `style="--oc:${oc}"` : ''} ${dis ? 'disabled' : ''}><i class="bola"></i><span class="nm">${esc(nome)}${sub ? `<small>${esc(sub)}</small>` : ''}</span>${extra ? `<span class="ex">${esc(extra)}</span>` : ''}</button>`
// "1 action", "30 feet", "Up to 1 minute"... em PT/ES (pés viram metros)
const TERMOS = [
  [/(\d+) bonus actions?/i, ['$1 ação bônus', '$1 acción adicional']], [/(\d+) actions?/i, ['$1 ação', '$1 acción']], [/(\d+) reactions?/i, ['$1 reação', '$1 reacción']],
  [/Up to /i, ['Até ', 'Hasta ']], [/Instantaneous/i, ['Instantânea', 'Instantáneo']], [/Until dispelled or triggered/i, ['Até ser dissipada ou ativada', 'Hasta disiparse o activarse']],
  [/Until dispelled/i, ['Até ser dissipada', 'Hasta disiparse']], [/Special/i, ['Especial', 'Especial']], [/Self/i, ['Pessoal', 'Personal']], [/Touch/i, ['Toque', 'Toque']],
  [/Sight/i, ['Visão', 'Vista']], [/Unlimited/i, ['Ilimitado', 'Ilimitado']], [/(\d+) rounds?/i, ['$1 rodada(s)', '$1 asalto(s)']], [/(\d+) minutes?/i, ['$1 minuto(s)', '$1 minuto(s)']],
  [/(\d+) hours?/i, ['$1 hora(s)', '$1 hora(s)']], [/(\d+) days?/i, ['$1 dia(s)', '$1 día(s)']], [/(\d+) miles?/i, ['$1 milha(s)', '$1 milla(s)']],
  [/(\d+) (feet|foot)/i, (m, n) => (idioma === 'zh' ? n + '尺' : dec(Math.round(+n * 0.3 * 10) / 10) + ' m')],
]
// japonês e chinês: as traduções ficam em idiomas-asia.js e entram aqui, nas posições 3 (ja) e 4 (zh)
;(function mesclarAsia() {
  const A = window.IDIOMAS_ASIA; if (!A) return
  for (const [k, v] of Object.entries(A.ui)) if (UI[k]) { UI[k][3] = v[0]; UI[k][4] = v[1] }
  for (const [k, v] of Object.entries(A.info)) if (INFO[k]) { INFO[k][0][3] = v[0][0]; INFO[k][0][4] = v[0][1]; INFO[k][1][3] = v[1][0]; INFO[k][1][4] = v[1][1] }
  TERMOS_USO[3] = A.termos[0]; TERMOS_USO[4] = A.termos[1]
  UI.faq[3] = A.faq[0]; UI.faq[4] = A.faq[1]; UI.avisoLista[3] = A.avisos[0]; UI.avisoLista[4] = A.avisos[1]
  for (const [k, v] of Object.entries(A.ab)) if (AB[k]) { AB[k][3] = v[0]; AB[k][4] = v[1] }
  for (const [k, v] of Object.entries(A.itens)) if (ITENS[k]) { ITENS[k][3] = v[0]; ITENS[k][4] = v[1] }
  for (const [k, v] of Object.entries(A.profNomes)) if (PROF_NOMES[k]) { PROF_NOMES[k][3] = v[0]; PROF_NOMES[k][4] = v[1] }
  TERMOS.forEach((x, i) => { if (Array.isArray(x[1]) && A.trad[i]) x[1].push(...A.trad[i]) })
})()
function trad(s) {
  if (idioma === 'en' || !s) return s
  let o = s
  const i = { pt: 0, es: 1, ja: 2, zh: 3 }[idioma]
  for (const [re, v] of TERMOS) o = o.replace(new RegExp(re.source, 'gi'), typeof v === 'function' ? v : (v[i] ?? v[0]))
  return o
}
const curto = (s, n) => (s.length > n ? s.slice(0, n).replace(/\s+\S*$/, '') + '…' : s)
const bonusTxt = (b) => Object.entries(b).map(([a, v]) => sg(v) + ' ' + ab3(a)).join(' ')

const CRIAR = {
  raca: {
    t: 'cRaca', d: 'cRacaD', corpo: (f) => `<div class="ops">${R.races.map((r) => op(f.raca === r.id, nm('ra', r.id), '', r.id === 'half-elf' ? sg(2) + ' ' + ab3('cha') + ' +1 +1' : bonusTxt(r.bonus), `data-a="set" data-k="raca" data-v="${r.id}"`)).join('')}
      ${op(f.raca === 'custom', '✎ ' + t('raPers'), t('persD'), '', `data-a="set" data-k="raca" data-v="custom"`, false, '#d9b45a')}</div>
      ${f.raca === 'custom' ? corpoRacaCustom(f) : ''}
      <p class="nota">${esc(ds('ra', f.raca) || ds('ra', rac(f.raca).base))}</p>`,
  },
  classe: {
    t: 'cClasse', d: 'cClasseD', corpo: (f) => `<div class="ops">${R.classes.map((c) => op(f.classe === c.id, nm('cl', c.id), f.classe === c.id ? ds('cl', c.id) : '', 'd' + c.hd, `data-a="set" data-k="classe" data-v="${c.id}"`, false, CORES[c.id])).join('')}
      ${op(f.classe === 'custom', '✎ ' + t('clPers'), t('persD'), 'd' + ((f.classeCustom || CC0()).hd), `data-a="set" data-k="classe" data-v="custom"`, false, CORES.custom)}</div>
      ${f.classe === 'custom' ? corpoClasseCustom(f) : ''}`,
  },
  sub: {
    t: 'cSub', d: 'cSubD', se: (f) => cls(f.classe).subLvl <= f.nivel || opcoesPendentes(f).length > 0,
    corpo: (f) => corpoSubOpcoes(f, 1, f.nivel),
  },
  atr: { t: 'cAtr', d: 'cAtrD', corpo: (f) => corpoAtributos(f) },
  per: { t: 'cPer', d: 'cPerD', corpo: (f) => corpoPericias(f) },
  eq: {
    t: 'cEq', d: 'cEqD', corpo: (f) => {
      const k = KITS[f.classe]
      const nomeOp = (o) => !o.length ? t('nenhuma') : o.map((cd) => { if (cd === 's') return t('escudo'); const [a, q] = cd.split('*'); return (q ? q + '× ' : '') + nomeItem({ k: a }) }).join(' + ')
      return k.g.map((grp, gi) => `<div class="grp-t">• ${gi + 1}</div><div class="ops">${grp.map((o, oi) => op((f.eq.g[gi] || 0) === oi, nomeOp(o), o.every((c) => podeUsar(f, c)) ? '' : t('semProf'), '', `data-a="eq" data-g="${gi}" data-v="${oi}"`)).join('')}</div>`).join('') +
        `<p class="nota"><b>${t('fixo')}:</b> ${esc(k.f.concat(f.bg === 'acolyte' ? BG_ITENS : []).map((c) => nomeOp([c])).join(', ') || '—')}</p>`
    },
  },
  mag: { t: 'cMag', d: 'cMagD', se: (f) => !!regraMagia(f) && (regraMagia(f).truques || regraMagia(f).n), corpo: (f) => corpoMagias(f, false) },
  nome: {
    t: 'cNome', d: 'cNomeD', corpo: (f) => `<div class="campo"><span>${t('nome')}</span><input class="ent" id="c-nome" data-in="nome" value="${esc(f.nome)}" autocomplete="off" data-enter="prox"></div>
      <button class="bt" style="width:100%" data-a="sortear">🎲 ${t('sortear')}</button>
      <div class="seg" style="margin-top:8px"><button data-a="retrato">${f.visual.retrato ? '✓ ' : '+ '}${t('fotoPerso')}</button><button data-a="img">${f.visual.img ? '✓ ' : '+ '}${t('fotoFundo')}</button></div>
      <div class="campo" style="margin-top:12px"><span>${t('alinhamento')}</span><select class="sel" data-in="alin"><option value="">—</option>${Object.keys(TX).filter((x) => x.startsWith('al:')).map((x) => `<option value="${x.slice(3)}" ${f.alin === x.slice(3) ? 'selected' : ''}>${esc(TX[x][0])}</option>`).join('')}</select></div>`,
  },
}
function passosCriar(f) { return Object.keys(CRIAR).filter((k) => !CRIAR[k].se || CRIAR[k].se(f)) }

// formulários da raça e da classe personalizadas (homebrew)
function corpoRacaCustom(f) {
  const rc = (f.racaCustom = { ...RC0(), ...(f.racaCustom || {}) })
  return `<div class="pers">
    <div class="campo"><span>${t('nomeRaca')}</span><input class="ent" id="rc-nome" data-in="rc:nome" value="${esc(rc.nome)}" placeholder="${t('exRaca')}"></div>
    <div class="grp-t">${t('bonusRaca')}</div>
    <div class="atr-ed">${ATR.map((x) => `<label><span class="n">${ab3(x)}</span><div class="passo-n"><button data-a="rcB" data-k="${x}" data-d="-1" ${(rc.bonus[x] || 0) <= -4 ? 'disabled' : ''} aria-label="-">−</button><output>${sg(rc.bonus[x] || 0)}</output><button data-a="rcB" data-k="${x}" data-d="1" ${(rc.bonus[x] || 0) >= 4 ? 'disabled' : ''} aria-label="+">+</button></div></label>`).join('')}</div>
    <div class="campo" style="margin-top:10px"><span>${t('desl')} (ft · 30 ft = 9 m)</span><input class="ent" type="number" inputmode="numeric" step="5" id="rc-desl" data-in="rc:desl" value="${esc(rc.desl)}"></div>
    <div class="campo"><span>${t('idiomas')}</span><input class="ent" id="rc-idiomas" data-in="rc:idiomas" value="${esc(rc.idiomas)}" placeholder="${t('exIdiomas')}"></div>
    <div class="campo"><span>${t('tracosRaca')}</span><textarea class="ent" id="rc-tracos" data-in="rc:tracos" placeholder="${t('exTracos')}">${esc(rc.tracos)}</textarea></div>
  </div>`
}
function corpoClasseCustom(f) {
  const cc = (f.classeCustom = { ...CC0(), ...(f.classeCustom || {}) })
  const chk = (lst, v, n) => `<button class="${cc[lst].includes(v) ? 'on' : ''}" data-a="ccTog" data-k="${lst}" data-v="${v}">${esc(n)}</button>`
  const pn = (p) => PROF_NOMES[p][LI()]
  return `<div class="pers">
    <div class="campo"><span>${t('nomeClasse')}</span><input class="ent" id="cc-nome" data-in="cc:nome" value="${esc(cc.nome)}" placeholder="${t('exClasse')}"></div>
    <div class="grp-t">${t('dv')}</div><div class="seg">${[6, 8, 10, 12].map((d) => `<button class="${+cc.hd === d ? 'on' : ''}" data-a="ccSet" data-k="hd" data-v="${d}">d${d}</button>`).join('')}</div>
    <div class="grp-t"><span>${t('salvs')}</span><span class="${cc.saves.length === 2 ? 'ok' : 'falta'}">${cc.saves.length}/2</span></div><div class="seg">${ATR.map((x) => chk('saves', x, ab3(x))).join('')}</div>
    <div class="grp-t">${t('quantasPer')}</div><div class="seg">${[2, 3, 4].map((n) => `<button class="${+cc.nPer === n ? 'on' : ''}" data-a="ccSet" data-k="nPer" data-v="${n}">${n}</button>`).join('')}</div>
    <div class="grp-t">${t('armaduras')}</div><div class="seg">${['light-armor', 'medium-armor', 'heavy-armor', 'shields'].map((p) => chk('profs', p, pn(p))).join('')}</div>
    <div class="grp-t">${t('armas')}</div><div class="seg">${['simple-weapons', 'martial-weapons'].map((p) => chk('profs', p, pn(p))).join('')}</div>
    <div class="grp-t">${t('abaMagias')}</div><div class="seg">${[['', 'semMagia'], ['completa', 'magCompleta'], ['metade', 'magMetade'], ['pacto', 'magPacto']].map(([v, k]) => `<button class="${cc.magia === v ? 'on' : ''}" data-a="ccSet" data-k="magia" data-v="${v}">${t(k)}</button>`).join('')}</div>
    ${cc.magia ? `<div class="seg">${['int', 'wis', 'cha'].map((x) => `<button class="${cc.ab === x ? 'on' : ''}" data-a="ccSet" data-k="ab" data-v="${x}">${ab3(x)}</button>`).join('')}</div>` : ''}
    <div class="campo"><span>${t('caracteristicas')}</span><textarea class="ent" id="cc-tracos" data-in="cc:tracos" placeholder="${t('exCarac')}">${esc(cc.tracos)}</textarea></div>
  </div>`
}
function corpoSubOpcoes(f, desde, ate) {
  const c = cls(f.classe)
  let h = ''
  if (c.subLvl >= desde && c.subLvl <= ate) {
    h += `<div class="grp-t">${esc(nm('cl', f.classe))}</div><div class="ops">${c.subs.map((s) => op(f.sub === s.id && !f.subNome, nm('sc', s.id), '', '', `data-a="sub" data-v="${s.id}"`)).join('')}
      ${op(!!f.subNome || f.sub === '_', t('outraSub'), '', '', 'data-a="sub" data-v="_"')}</div>
      ${f.sub === '_' ? `<div class="campo" style="margin-top:8px"><input class="ent" id="c-subnome" data-in="subNome" value="${esc(f.subNome)}" placeholder="${t('outraSub')}"></div>` : ''}`
  }
  for (const o of opcoesPendentes(f, ate, desde)) {
    const sel = f.opc[o.fid] || []
    h += `<div class="grp-t"><span>${esc(nm('fe', o.fid))}</span><span class="${sel.length === o.n ? 'ok' : 'falta'}">${sel.length}/${o.n}</span></div><div class="ops">${o.ops.map((x) => op(sel.includes(x), nm('fe', x), ds('fe', x), '', `data-a="opc" data-f="${o.fid}" data-v="${x}" data-n="${o.n}"`, o.n > 1, '', !sel.includes(x) && sel.length >= o.n && o.n > 1)).join('')}</div>`
  }
  return h || `<p class="nota">—</p>`
}
function corpoAtributos(f) {
  const r = rac(f.raca), A = atrTotal(f)
  const met = ['padrao', 'compra', 'rolar', 'livre']
  let h = `<div class="seg">${met.map((m) => `<button class="${f.metodo === m ? 'on' : ''}" data-a="metodo" data-v="${m}">${t(m)}</button>`).join('')}</div>`
  if (f.metodo === 'compra') {
    const custo = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 }
    const gasto = ATR.reduce((s, a) => s + (custo[f.base[a]] ?? 0), 0)
    h += `<p class="nota" style="margin:0 0 10px">${t('pontosRest')}: <b>${27 - gasto}</b> / 27</p>`
  }
  if (f.metodo === 'rolar') h += `<button class="bt" style="width:100%;margin-bottom:10px" data-a="rolarAtr">🎲 ${t('rolarDeNovo')}</button>`
  const valores = f.metodo === 'padrao' ? [15, 14, 13, 12, 10, 8] : f.metodo === 'rolar' ? [...f.rolados].sort((a, b) => b - a) : null
  h += `<div class="atr-ed">${ATR.map((a) => {
    let ctl
    if (valores) ctl = `<select class="sel" data-in="troca:${a}" id="atr-${a}">${valores.map((v, i) => `<option value="${i}" ${f.base[a] === v && valorIdx(f, a, valores) === i ? 'selected' : ''}>${v}</option>`).join('')}</select>`
    else if (f.metodo === 'compra') ctl = `<div class="passo-n"><button data-a="pt" data-k="${a}" data-d="-1" ${f.base[a] <= 8 ? 'disabled' : ''} aria-label="-">−</button><output>${f.base[a]}</output><button data-a="pt" data-k="${a}" data-d="1" ${f.base[a] >= 15 ? 'disabled' : ''} aria-label="+">+</button></div>`
    else ctl = `<input class="ent" type="number" inputmode="numeric" min="1" max="30" id="atr-${a}" data-in="livre:${a}" value="${f.base[a]}">`
    const bon = (r.bonus[a] || 0) + (f.raca === 'half-elf' && f.meio.includes(a) ? 1 : 0)
    return `<label><span class="n">${esc(nm('ab', a))}</span>${ctl}<span class="tot">${A[a]}<small>${sg(md(A[a]))}</small></span>${bon ? `<span class="nota" style="margin:0">${sg(bon)}</span>` : ''}</label>`
  }).join('')}</div>`
  if (f.raca === 'half-elf') h += `<div class="grp-t" style="margin-top:14px"><span>${t('meioElfo')}</span><span class="${f.meio.length === 2 ? 'ok' : 'falta'}">${f.meio.length}/2</span></div><div class="seg">${ATR.filter((a) => a !== 'cha').map((a) => `<button class="${f.meio.includes(a) ? 'on' : ''}" data-a="meio" data-v="${a}">${ab3(a)}</button>`).join('')}</div>`
  h += `<p class="nota"><b>${t('bonusRaca')}:</b> ${esc(nm('ra', f.raca))} ${f.raca === 'half-elf' ? sg(2) + ' ' + ab3('cha') + ' +1 +1' : bonusTxt(r.bonus)}</p>`
  return h
}
// qual posição da lista (padrão/rolado) cada atributo está usando — lida com valores repetidos
function valorIdx(f, a, valores) {
  const usados = new Set()
  for (const b of ATR) {
    const i = valores.findIndex((v, j) => v === f.base[b] && !usados.has(j))
    usados.add(i)
    if (b === a) return i
  }
  return -1
}
function corpoPericias(f) {
  const c = cls(f.classe)
  const fixas = perFixas(f)
  let h = `<div class="grp-t">${t('antecedente')}</div><div class="seg"><button class="${f.bg === 'acolyte' ? 'on' : ''}" data-a="bg" data-v="acolyte">${esc(nm('bg', 'acolyte'))}</button><button class="${f.bg === 'custom' ? 'on' : ''}" data-a="bg" data-v="custom">${t('bgCustom')}</button></div>`
  if (f.bg === 'custom') {
    h += `<div class="campo"><input class="ent" id="c-bgnome" data-in="bgNome" value="${esc(f.bgNome)}" placeholder="${t('bgNome')}"></div>
    <div class="grp-t"><span>${t('doBg')}</span><span class="${f.bgPer.length === 2 ? 'ok' : 'falta'}">${f.bgPer.length}/2</span></div>
    <div class="ops">${R.skills.map((s) => op(f.bgPer.includes(s.id), nm('sk', s.id), '', ab3(s.ab), `data-a="bgPer" data-v="${s.id}"`, true, '', !f.bgPer.includes(s.id) && f.bgPer.length >= 2)).join('')}</div>`
  } else h += `<p class="nota" style="margin-top:0">${t('doBg')}: <b>${esc(nm('sk', 'insight'))}, ${esc(nm('sk', 'religion'))}</b></p>`
  if (f.raca === 'half-elf') {
    h += `<div class="grp-t"><span>${t('daRaca')} · ${esc(nm('ra', 'half-elf'))}</span><span class="${f.racaPer.length === 2 ? 'ok' : 'falta'}">${f.racaPer.length}/2</span></div>
    <div class="ops">${R.skills.map((s) => op(f.racaPer.includes(s.id), nm('sk', s.id), '', ab3(s.ab), `data-a="racaPer" data-v="${s.id}"`, true, '', !f.racaPer.includes(s.id) && f.racaPer.length >= 2)).join('')}</div>`
  } else if (fixas.size && (f.raca === 'half-orc' || rac(f.raca).base === 'elf')) h += `<p class="nota" style="margin-top:0">${t('daRaca')}: <b>${esc(nm('sk', f.raca === 'half-orc' ? 'intimidation' : 'perception'))}</b></p>`
  h += `<div class="grp-t"><span>${t('daClasse')} · ${t('escolhaN', { n: c.sk.n })}</span><span class="${f.per.length === c.sk.n ? 'ok' : 'falta'}">${f.per.length}/${c.sk.n}</span></div>
    <div class="ops">${c.sk.from.map((s) => { const fx = fixas.has(s); return op(f.per.includes(s) || fx, nm('sk', s), fx ? t('doBg') : '', ab3(R.skills.find((x) => x.id === s).ab), `data-a="per" data-v="${s}"`, true, '', fx || (!f.per.includes(s) && f.per.length >= c.sk.n)) }).join('')}</div>`
  return h + corpoEsp(f)
}
function corpoEsp(f) {
  const ne = totalEsp(f)
  if (!ne) return ''
  return `<div class="grp-t"><span>${t('especialista')}</span><span class="${f.esp.length === ne ? 'ok' : 'falta'}">${f.esp.length}/${ne}</span></div>
    <div class="ops">${[...todasPericias(f)].map((s) => op(f.esp.includes(s), nm('sk', s), '', '', `data-a="esp" data-v="${s}" data-n="${ne}"`, true, '', !f.esp.includes(s) && f.esp.length >= ne)).join('')}</div>`
}
// lista de escolha de magias (criação, subir nível e gerenciar)
function corpoMagias(f, gerenciar, filtro = '') {
  const r = regraMagia(f)
  if (!r) return gerenciar ? `<p class="nota" style="margin-top:0">${t('semMagiaClasse')}</p>` : ''
  const q = filtro.toLowerCase()
  const dom = new Set(magiasDominio(f))
  const linha = (s, alvo, n, sel) => op(sel.includes(s[0]) || dom.has(s[0]), nm('sp', s[0]), curto(ds('sp', s[0]), 150), s[1] ? t('nv') + ' ' + s[1] : '', `data-a="mg" data-l="${alvo}" data-v="${s[0]}" data-n="${n}"`, true, '', dom.has(s[0]) || (!sel.includes(s[0]) && sel.length >= n))
  const filtra = (l) => (q ? l.filter((s) => nm('sp', s[0]).toLowerCase().includes(q)) : l)
  let h = gerenciar ? `<input class="ent busca" id="busca-mag" placeholder="${t('buscar')}" data-in="buscaMag" value="${esc(filtro)}">` : ''
  if (r.truques) {
    const cant = R.spells.filter((s) => s[1] === 0 && daClasse(s, f)).sort((a, b) => nm('sp', a[0]).localeCompare(nm('sp', b[0])))
    h += `<div class="grp-t"><span>${t('truques')}</span><span class="${f.mag.c.length === r.truques ? 'ok' : 'falta'}">${f.mag.c.length}/${r.truques}</span></div><div class="ops">${filtra(cant).map((s) => linha(s, 'c', r.truques, f.mag.c)).join('')}</div>`
  }
  if (r.max) {
    const lst = listaClasse(f, r.max).sort((a, b) => a[1] - b[1] || nm('sp', a[0]).localeCompare(nm('sp', b[0])))
    const alvo = r.tipo === 'p' ? 'p' : 'k', sel = f.mag[alvo]
    h += `<div class="grp-t"><span>${r.tipo === 'k' ? t('conhecidas') : r.tipo === 'w' ? t('grimorio') : t('preparadas')}</span><span class="${sel.length === r.n ? 'ok' : 'falta'}">${sel.length}/${r.n}</span></div><div class="ops">${filtra(lst).map((s) => linha(s, alvo, r.n, sel)).join('')}</div>`
    if (r.tipo === 'w' && gerenciar) {
      const book = lst.filter((s) => f.mag.k.includes(s[0]))
      h += `<div class="grp-t"><span>${t('preparadas')}</span><span class="${f.mag.p.length <= r.prep ? 'ok' : 'falta'}">${f.mag.p.length}/${r.prep}</span></div><div class="ops">${filtra(book).map((s) => linha(s, 'p', r.prep, f.mag.p)).join('')}</div>`
    }
  }
  return h
}

// magias inventadas pela pessoa (homebrew)
function corpoMagExtra(f) {
  const l = f.magExtra || []
  return `<div class="grp-t" style="margin-top:16px">✎ ${t('magiasPers')}</div>
    ${l.map((m) => `<div class="it"><span class="nm">${esc(m.nome)}<small>${+m.nv ? t('nivelN', { n: m.nv }) : t('truque')}</small></span><button class="mini" data-a="delMagExtra" data-v="${m.id}" aria-label="${t('remover')}">✕</button></div>`).join('')}
    <div class="pers">
      <div class="campo"><span>${t('nome')}</span><input class="ent" id="mx-nome" placeholder="${t('exMagia')}"></div>
      <div class="campo"><span>${t('nivel')}</span><select class="sel" id="mx-nv">${Array.from({ length: 10 }, (_, i) => `<option value="${i}">${i ? t('nivelN', { n: i }) : t('truque')}</option>`).join('')}</select></div>
      <div class="campo"><span>${t('tempo')} · ${t('alcance')}</span><div style="display:flex;gap:6px"><input class="ent" id="mx-tempo" placeholder="1 ação"><input class="ent" id="mx-alc" placeholder="18 m"></div></div>
      <div class="campo"><span>${t('descricao')}</span><textarea class="ent" id="mx-desc"></textarea></div>
      <button class="bt" style="width:100%" data-a="addMagExtra">+ ${t('adicionar')}</button>
    </div>`
}

// ---------- montagem e controle das janelas
function janela({ passos, i, titulo, dica, corpo, botoes, menu }) {
  return `<div class="veu" data-a="fora"><div class="jan ${menu ? 'menu' : ''}" role="dialog" aria-modal="true" aria-labelledby="jan-t">
    <div class="jan-cab">${passos ? `<div class="passos">${Array.from({ length: passos }, (_, j) => `<i class="${j < i ? 'f' : j === i ? 'a' : ''}"></i>`).join('')}</div>` : ''}
    <h2 id="jan-t">${esc(titulo)}</h2>${dica ? `<p>${esc(dica)}</p>` : ''}</div>
    <div class="jan-corpo">${corpo}</div>${botoes ? `<div class="jan-pe">${botoes}</div>` : ''}</div></div>`
}
function desenhaJanela() {
  const el = document.getElementById('dlg')
  const corpoAntes = el.querySelector('.jan-corpo')
  const rolagem = corpoAntes ? corpoAntes.scrollTop : 0
  const foco = document.activeElement?.id
  const D = ui.dlg, f = atual()
  if (!D || !f) { el.innerHTML = ''; return }
  let h = ''
  if (D.tipo === 'criar') {
    const ps = passosCriar(f)
    if (D.i >= ps.length) D.i = ps.length - 1
    if (D.fim) {
      h = janela({ titulo: t('concluirQ'), corpo: `<div class="resumo"><strong>${esc(f.nome || t('semNome'))}</strong><span>${esc(nm('ra', f.raca))} · ${esc(nm('cl', f.classe))} ${f.nivel}${nomeSub(f) ? ' · ' + esc(nomeSub(f)) : ''}<br>${esc(f.bg === 'acolyte' ? nm('bg', 'acolyte') : f.bgNome || t('bgCustom'))}</span></div>`,
        botoes: `<button class="bt" data-a="cFimVoltar">${t('voltar')}</button><span class="esp"></span><button class="bt pri" data-a="cConcluir">✦ ${t('concluir')}</button>` })
    } else {
      const P = CRIAR[ps[D.i]]
      const ultimo = D.i === ps.length - 1
      h = janela({ passos: ps.length, i: D.i, titulo: t(P.t), dica: t(P.d), corpo: P.corpo(f),
        botoes: `<button class="bt" data-a="cVoltar">${t('voltar')}</button><span class="esp"></span>${ultimo ? '' : `<button class="bt link" data-a="cPular">${t('pular')}</button>`}<button class="bt pri" data-a="cProx">${ultimo ? t('pronto') : t('proximo') + ' →'}</button>` })
    }
  } else if (D.tipo === 'subir') h = janelaSubir(f, D)
  else if (JANELAS[D.tipo]) h = JANELAS[D.tipo](f, D)
  el.innerHTML = h
  if (el._d === D) el.firstElementChild?.classList.add('sem-anim') // só anima quando a janela abre
  el._d = D
  const corpo = el.querySelector('.jan-corpo')
  if (corpo) corpo.scrollTop = rolagem
  if (foco && document.getElementById(foco)) { const e = document.getElementById(foco); e.focus(); if (e.setSelectionRange && e.type === 'text') e.setSelectionRange(e.value.length, e.value.length) }
}

// ---------- subir de nível
function passosSubir(f, D) {
  const c = cls(f.classe), n = f.nivel + 1, ps = ['conf', 'pv']
  if (c.L[n - 1].a !== c.L[n - 2].a) ps.push('asi')
  const g = { ...f, nivel: n, sub: f.sub || (c.subLvl === n ? c.subs[0].id : '') }
  if (c.subLvl === n || opcoesPendentes(g, n, n).length) ps.push('sub')
  if (totalEsp(g) > totalEsp(f)) ps.push('esp')
  const r0 = regraMagia(f), r1 = regraMagia(g)
  if (r1 && ((r1.truques || 0) > (r0?.truques || 0) || (r1.tipo !== 'p' && r1.n > (r0?.n || 0)))) ps.push('mag')
  return ps
}
// editar um valor direto na ficha (vazio = automático)
function janelaEditar(f, D) {
  const k = calcSemOv(f), kk = calc(f), ov = f.ov || {}, key = D.k, [tp, id] = key.split(':')
  const campoNum = (rot, auto, val) => `<div class="campo"><span>${esc(rot)}</span><input class="ent" type="number" inputmode="numeric" id="ed-v" value="${esc(val ?? '')}" placeholder="${esc(String(auto))}"></div>
    <p class="nota" style="margin-top:0">${t('automatico')}: <b>${esc(String(auto))}</b></p>`
  let titulo = '', corpo = ''
  if (['ini', 'ca', 'desl', 'prof', 'pvMax', 'cd', 'atq'].includes(key)) {
    const nomes = { ini: 'iniciativa', ca: 'ca', desl: 'desl', prof: 'prof', pvMax: 'ajusteMaxT', cd: 'cd', atq: 'ataqueMag' }
    const auto = { ini: k.ini, ca: k.ca, desl: k.desl, prof: k.prof, pvMax: k.pvMax, cd: k.mag?.cd, atq: k.mag?.atq }[key]
    titulo = t(nomes[key]); corpo = campoNum(titulo + (key === 'desl' ? ' (ft)' : ''), auto, ov[key])
  } else if (tp === 'atr') {
    titulo = nm('ab', id); corpo = campoNum(t('valor'), k.A[id], ov[key])
  } else if (tp === 'sv' || tp === 'pe') {
    const o = ov[key] || {}
    titulo = tp === 'sv' ? nm('ab', id) + ' · ' + t('salvaguarda') : nm('sk', id)
    const ops = tp === 'sv' ? [['', t('automatico')], ['s', t('proficiente')], ['n', t('nenhuma')]] : [['', t('automatico')], ['n', t('nenhuma')], ['p', t('proficiente')], ['e', t('especialista').split(' (')[0]]]
    const atual = tp === 'sv' ? (o.p || '') : (o.n || '')
    corpo = `<div class="grp-t">${t('proficiencia')}</div><div class="seg">${ops.map(([v, n]) => `<button class="${atual === v ? 'on' : ''}" data-a="edOp" data-v="${v}">${esc(n)}</button>`).join('')}</div>
      <div class="campo"><span>${t('bonusExtra')}</span><input class="ent" type="number" inputmode="numeric" id="ed-b" value="${esc(o.b ?? '')}" placeholder="0"></div>
      <p class="nota" style="margin-top:0">${t('valorFinal')}: <b>${sg(tp === 'sv' ? kk.sv[id].v : kk.pericias.find((s) => s.id === id).v)}</b></p>`
  } else if (tp === 'ak') {
    const o = ov[key] || {}, a0 = k.ataques.find((x) => x.id === id) || {}
    titulo = a0.n || id
    corpo = `<div class="campo"><span>${t('nome')}</span><input class="ent" id="ed-n" value="${esc(o.n || '')}" placeholder="${esc(a0.n || '')}"></div>
      <div class="campo"><span>${t('bonusAtaque')}</span><input class="ent" type="number" inputmode="numeric" id="ed-v" value="${esc(o.bon ?? '')}" placeholder="${sg(a0.bon || 0)}"></div>
      <div class="campo"><span>${t('danoR')} (ex.: 1d8+3)</span><input class="ent" id="ed-d" value="${esc(o.d || '')}" placeholder="${esc(a0.dado ? a0.dado + sg(a0.dmg) : String(a0.dmg ?? ''))}"></div>`
  }
  return janela({ titulo: '✎ ' + titulo, dica: t('editarD'), corpo, botoes: `<button class="bt" data-a="edAuto">${t('automatico')}</button><span class="esp"></span><button class="bt pri" data-a="edSalvar">${t('salvar')}</button>` })
}
function calcSemOv(f) { return calc({ ...f, ov: {} }) }
function janelaSubir(f, D) {
  const c = cls(f.classe), n = f.nivel + 1, ps = D.ps, id = ps[D.i]
  const g = D.g
  const bt = (ult) => `<button class="bt" data-a="${D.i ? 'sVoltar' : 'fechar'}">${D.i ? t('voltar') : t('cancelar')}</button><span class="esp"></span><button class="bt pri" data-a="sProx">${ult ? t('aplicar') : t('proximo') + ' →'}</button>`
  const ult = D.i === ps.length - 1
  if (id === 'conf') {
    const novas = featsAte(g, n).filter((x) => !featsAte(f).includes(x) && !/^ability-score/.test(x)).map((x) => nm('fe', x))
    return janela({ passos: ps.length, i: D.i, titulo: t('subirQ', { n: f.nome || t('semNome') }), corpo: `<div class="ops">${op(true, nm('cl', f.classe) + ' ' + f.nivel + ' → ' + n, '', '', '')}${op(false, 'Multiclasse', t('multiAviso'), '', '', false, '', true)}</div>
      ${novas.length ? `<div class="grp-t">${t('novidades')}</div><p class="nota" style="margin:0">${esc(novas.join(' · '))}</p>` : ''}`, botoes: bt(ult) })
  }
  if (id === 'pv') {
    const k = calc(f), mo = md(atrTotal(g).con), extra = (f.raca === 'hill-dwarf' ? 1 : 0) + (featsAte(g).includes('draconic-resilience') ? 1 : 0)
    const v = D.pv ?? Math.floor(c.hd / 2) + 1
    return janela({ passos: ps.length, i: D.i, titulo: t('pvT'), corpo: `<div class="grande"><div class="dupla"><div><span>${t('atual')}</span><strong>${k.pvMax}</strong></div><div><span>${t('proxNivel')}</span><strong>${k.pvMax + Math.max(1, v + mo) + extra}</strong></div></div></div>
      <div class="grande"><strong style="color:var(--txt)">${v}</strong><span>d${c.hd} ${t('dado')}</span></div>
      <div class="trio"><button class="${D.pvm === 'max' ? 'on' : ''}" data-a="sPv" data-v="max">${t('max')}</button><button class="${(D.pvm || 'media') === 'media' ? 'on' : ''}" data-a="sPv" data-v="media">${t('media')}</button><button class="${D.pvm === 'rolar' ? 'on' : ''}" data-a="sPv" data-v="rolar">🎲 ${t('rolar')}</button></div>
      <p class="nota">${t('modCon')}: <b>${sg(mo)}</b>${extra ? ' · +' + extra : ''}</p>`, botoes: bt(ult) })
  }
  if (id === 'asi') {
    const a = D.asi || { a: {} }
    const sel = Object.keys(a.a || {})
    const A = atrTotal(f)
    return janela({ passos: ps.length, i: D.i, titulo: t('asiT'), dica: t('asiD'), corpo: `<div class="ops">${ATR.map((x) => op(sel.includes(x), nm('ab', x), '', A[x] + ' (' + sg(md(A[x])) + ')' + (sel.includes(x) ? ' → ' + Math.min(20, A[x] + a.a[x]) : ''), `data-a="sAsi" data-v="${x}"`, true, '', A[x] >= 20 || (!sel.includes(x) && sel.length >= 2))).join('')}</div>
      <div class="grp-t">${t('talento')}</div><input class="ent" id="s-talento" data-in="sTalento" placeholder="${t('nomeTalento')}" value="${esc(a.talento || '')}">`, botoes: bt(ult) })
  }
  if (id === 'sub') return janela({ passos: ps.length, i: D.i, titulo: t('cSub'), corpo: corpoSubOpcoes(g, n, n), botoes: bt(ult) })
  if (id === 'esp') return janela({ passos: ps.length, i: D.i, titulo: t('especialista'), corpo: corpoEsp(g), botoes: bt(ult) })
  if (id === 'mag') return janela({ passos: ps.length, i: D.i, titulo: t('novasMagias'), corpo: corpoMagias(g, false), botoes: bt(ult) })
  return ''
}
function aplicarSubir(f, D) {
  const g = D.g
  f.hist = (f.hist || []).slice(-4).concat([JSON.stringify({ ...f, hist: [] })])
  const c = cls(f.classe)
  const mod = D.pvm || 'media'
  f.pvG[f.nivel - 1] = mod === 'max' ? c.hd : mod === 'rolar' ? D.pv : Math.floor(c.hd / 2) + 1
  if (D.ps.includes('asi')) f.asi[f.nivel + 1] = D.asi || { a: {} }
  f.sub = g.sub; f.subNome = g.subNome; f.opc = g.opc; f.esp = g.esp; f.mag = g.mag
  const antes = calc(f).pvMax
  f.nivel += 1
  const depois = calc(f).pvMax
  f.pv.a = Math.min(depois, (f.pv.a ?? antes) + (depois - antes))
}

// ---------- outras janelas
const JANELAS = {
  menu: (f) => NATIVO ? janela({ titulo: '⚙ ' + t('config'), menu: true, corpo: `<div class="grp-t">${t('cfgFicha')} · ${esc(f.nome || t('semNome'))}</div><div class="ops">${[
      ['modoEditar', '✎ ' + t('editar'), t('modoEdD2')], ['export', '⬇ ' + t('exportar')], ['refazer', '↺ ' + t('editarCriacao')], ...(f.hist?.length ? [['desfazer', '↶ ' + t('desfazerNivel')]] : []), ['apagarQ', '🗑 ' + t('apagar')],
    ].map(([a, n, d]) => `<button class="op" data-a="${a}"><span class="nm">${n}${d ? `<small>${d}</small>` : ''}</span></button>`).join('')}</div>
    <div class="grp-t">${t('idioma')}</div><div class="seg seg-idioma">${['auto', ...IDIOMAS].map((l) => `<button class="${(idiomaFixo || 'auto') === l ? 'on' : ''}" data-a="idioma" data-v="${l}">${l === 'auto' ? '⚙ ' + t('idiomaAuto') : NOME_IDIOMA[l]}</button>`).join('')}</div>
    <div class="grp-t">${t('cfgSobre')}</div><div class="ops">${[['sobre', 'ⓘ ' + t('sobreT')], ['avisos', '⚠ ' + t('avisos')], ['termos', '📜 ' + t('termos')]].map(([a, n]) => `<button class="op" data-a="${a}"><span class="nm">${n}</span></button>`).join('')}
    ${APOIO.url ? `<a class="op" href="${esc(APOIO.url)}" target="_blank" rel="noopener"><span class="nm">♥ ${t('apoiar')}${APOIO.nome ? ' · ' + esc(APOIO.nome) : ''}</span></a>` : ''}</div>`,
    botoes: `<span class="esp"></span><button class="bt" data-a="fechar">${t('fechar')}</button>` }) : janela({ titulo: f.nome || t('semNome'), menu: true, corpo: `<div class="ops">${[
    ['subir', t('subirNivel')], ['descanso" data-t="curto', t('descCurto')], ['descanso" data-t="longo', t('descLongo')], ['visual', t('personalizar')], ['export', t('exportar')],
    ...(f.hist?.length ? [['desfazer', t('desfazerNivel')]] : []), ['refazer', t('editarCriacao')], ['nova', t('novaFicha')], ['modoEditar" data-x="', '✎ ' + t('editar')], ...(NATIVO ? [['img', '🖼 ' + t('fotoFundo')], ['sobre', 'ⓘ ' + t('sobreT')]] : []), ['avisos', '⚠ ' + t('avisos')], ['termos', '📜 ' + t('termos')], ['apagarQ', t('apagar')],
  ].map(([a, n]) => `<button class="op" data-a="${a}"><i class="bola"></i><span class="nm">${n}</span></button>`).join('')}
    ${APOIO.url ? `<a class="op" href="${esc(APOIO.url)}" target="_blank" rel="noopener"><i class="bola"></i><span class="nm">♥ ${t('apoiar')}</span></a>` : ''}
    ${!document.documentElement.classList.contains('app-nativo') ? `<a class="op" href="app/ficha-lunar.apk" download><i class="bola"></i><span class="nm">📱 ${t('appAndroid')}<small>${t('appAndroidD')}</small></span></a>` : ''}</div>
    <div class="grp-t">${t('idioma')}</div><div class="seg">${['auto', ...IDIOMAS].map((l) => `<button class="${(idiomaFixo || 'auto') === l ? 'on' : ''}" data-a="idioma" data-v="${l}">${l === 'auto' ? t('idiomaAutoC') : { pt: 'PT', en: 'EN', es: 'ES', ja: '日本', zh: '中文' }[l]}</button>`).join('')}</div>`,
    botoes: `<span class="esp"></span><button class="bt" data-a="fechar">${t('fechar')}</button>` }),
  sobre: () => janela({ titulo: t('sobreT'), corpo: `<img class="logo-sobre" src="logo.png" alt="Ficha Lunar">${UI.faq[LI()].map(([q, r]) => `<details><summary>${esc(q)}</summary><p>${esc(r)}</p></details>`).join('')}
    <p class="rodape">Ficha Lunar · <a href="https://lunarneko.com.br" target="_blank" rel="noopener">Lunar Neko</a> · @lunarnekobr · <a href="mailto:contato@lunarneko.com.br">contato@lunarneko.com.br</a><br>${t('rodape')}</p>`,
    botoes: `${APOIO.url ? `<a class="bt" href="${esc(APOIO.url)}" target="_blank" rel="noopener">♥ ${t('apoiar')}</a>` : ''}<span class="esp"></span><button class="bt" data-a="fechar">${t('fechar')}</button>` }),
  fotos: (f) => janela({ titulo: t('fotosT'), corpo: `<div class="ops">
      <button class="op op-g" data-a="fotoEsc" data-v="retrato"><span class="mini" ${f.visual.retrato ? `style="background-image:url(${f.visual.retrato})"` : ''}>${f.visual.retrato ? '' : '👤'}</span><span class="nm">${t('fotoPerso')}<small>${t('fotoPersoD')}</small></span></button>
      <button class="op op-g" data-a="fotoEsc" data-v="fundo"><span class="mini" ${f.visual.img && f.visual.fundo === 'imagem' ? `style="background-image:url(${f.visual.img})"` : ''}>${f.visual.img && f.visual.fundo === 'imagem' ? '' : '🖼'}</span><span class="nm">${t('fotoFundo')}<small>${t('fotoFundoD')}</small></span></button>
      <button class="op op-g" data-a="visual"><span class="mini">🎨</span><span class="nm">${t('personalizar')}<small>${t('visualD')}</small></span></button>
      ${f.visual.img && f.visual.fundo === 'imagem' ? `<button class="op" data-a="tirarFundo"><span class="nm">✕ ${t('tirarFundo')}</span></button>` : ''}</div>`,
    botoes: `<span class="esp"></span><button class="bt" data-a="fechar">${t('fechar')}</button>` }),
  lista: () => janela({ titulo: t('minhasFichas'), corpo: `${NATIVO ? `<button class="bt pri novo-perso" data-a="nova">＋ ${t('novoPerso')}</button>` : ''}<div class="ops">${fichas.filter((x) => x.criado || x.id === atualId).map((x) => op(x.id === atualId, x.nome || t('semNome'), nm('ra', x.raca, x) + ' · ' + nm('cl', x.classe, x) + ' ' + x.nivel, '', `data-a="abrir" data-v="${x.id}"`, false, x.visual.cor || CORES[x.classe])).join('')}</div>`,
    botoes: `${NATIVO ? '' : `<button class="bt" data-a="nova">+ ${t('novaFicha')}</button>`}<span class="esp"></span><button class="bt" data-a="fechar">${t('fechar')}</button>` }),
  nomeDlg: (f) => janela({ titulo: t('nome'), corpo: `<input class="ent" id="d-nome" data-in="nome" value="${esc(f.nome)}" autocomplete="off" data-enter="fechar">`, botoes: `<span class="esp"></span><button class="bt pri" data-a="fechar">${t('pronto')}</button>` }),
  pvDlg: (f, D) => {
    const k = calc(f)
    return janela({ titulo: t('pvT'), corpo: `<div class="grande"><div class="dupla"><div><span>${t('atual')}</span><strong>${f.pv.a}</strong></div><div><span>${t('maximo')}</span><strong style="color:var(--txt)">${k.pvMax}</strong></div></div>${f.pv.t ? `<span>${t('temp')} +${f.pv.t}</span>` : ''}</div>
      <div class="campo"><span>${t('quanto')}</span><input class="ent" type="number" inputmode="numeric" id="pv-qtd" data-in="pvQtd" value="${D.q || ''}" placeholder="0"></div>
      <div class="danos"><button class="bt d" data-a="pvMudar" data-v="d">− ${t('dano')}</button><button class="bt c" data-a="pvMudar" data-v="c">+ ${t('cura')}</button><button class="bt t" data-a="pvMudar" data-v="t">${t('temp')}</button></div>
      ${f.pv.a <= 0 ? `<div class="grp-t" style="margin-top:14px">${t('salvMorte')}</div><div class="morte"><div>${t('sucesso')} ${bolas('s', 3, 3 - f.morte.s, 'morte')}</div><div>${t('falha')} ${bolas('f', 3, 3 - f.morte.f, 'morte')}</div></div>` : ''}
      <div class="campo" style="margin-top:14px"><span>${t('ajustarMax')}</span><input class="ent" type="number" inputmode="numeric" id="pv-bonus" data-in="pvBonus" value="${f.pvBonus || 0}"></div>`,
      botoes: `<span class="esp"></span><button class="bt pri" data-a="fechar">${t('pronto')}</button>` })
  },
  descanso: (f, D) => {
    const k = calc(f)
    if (D.t === 'longo') return janela({ titulo: t('descLongo'), dica: t('longoD'), corpo: '', botoes: `<button class="bt" data-a="fechar">${t('cancelar')}</button><span class="esp"></span><button class="bt pri" data-a="longo">${t('aplicar')}</button>` })
    return janela({ titulo: t('descCurto'), dica: t('curtoD'), corpo: `<div class="grande"><div class="dupla"><div><span>${t('pv')}</span><strong>${f.pv.a}/${k.pvMax}</strong></div><div><span>${t('dv')}</span><strong style="color:var(--txt)">${f.nivel - f.dvU}</strong></div></div></div>
      <button class="bt" style="width:100%" data-a="gastarDv" ${f.nivel - f.dvU <= 0 || f.pv.a >= k.pvMax ? 'disabled' : ''}>🎲 ${t('gastarDado', { d: 'd' + k.c.hd + sg(k.M.con) })}</button>
      ${D.log ? `<p class="nota">${esc(D.log)}</p>` : ''}`, botoes: `<button class="bt" data-a="fechar">${t('cancelar')}</button><span class="esp"></span><button class="bt pri" data-a="curto">${t('aplicar')}</button>` })
  },
  magia: (f, D) => {
    const s = spl(D.id)
    return janela({ titulo: nm('sp', s[0]), dica: (s[1] ? t('nivelN', { n: s[1] }) : t('truque')) + (s[3] ? ' · ' + nm('sc', s[3]) : ' · ✎') + (s[9] ? ' · ' + t('ritual') : ''), corpo: `<p class="nota" style="margin-top:0"><b>${t('tempo')}:</b> ${esc(trad(s[4]))}<br><b>${t('alcance')}:</b> ${esc(trad(s[5]))}<br><b>${t('comp')}:</b> ${esc(s[6])}<br><b>${t('duracao')}:</b> ${esc(trad(s[7]))}${s[8] ? ' (' + t('conc') + ')' : ''}</p><p>${esc(ds('sp', s[0]))}</p>`,
      botoes: `<span class="esp"></span><button class="bt pri" data-a="fechar">${t('fechar')}</button>` })
  },
  gerMag: (f, D) => janela({ titulo: t('gerenciarMag'), corpo: corpoMagias(f, true, D.q || '') + corpoMagExtra(f), botoes: `<span class="esp"></span><button class="bt pri" data-a="fechar">${t('pronto')}</button>` }),
  visual: (f) => {
    const cores = Object.values(CORES).concat(['#e6e4de'])
    return janela({ titulo: t('personalizar'), corpo: `<div class="grp-t">${t('corDestaque')}</div>
      <div class="cores">${cores.map((c) => `<button class="${corDe(f) === c && f.visual.cor ? 'on' : ''}" style="--c:${c}" data-a="vis" data-k="cor" data-v="${c}" aria-label="${c}"></button>`).join('')}</div>
      <div class="seg" style="margin-top:6px"><button class="${!f.visual.cor ? 'on' : ''}" data-a="vis" data-k="cor" data-v="">${t('corClasse')}</button><label class="bt" style="display:grid;place-items:center;min-height:42px;padding:0">🎨 <input type="color" id="v-cor" data-in="visCor" value="${corDe(f)}" style="position:absolute;opacity:0;width:1px"></label></div>
      <div class="grp-t">${t('tema')}</div><div class="seg">${['lunar', 'pergaminho', 'neon'].map((x) => `<button class="${(f.visual.tema || 'lunar') === x ? 'on' : ''}" data-a="tema" data-v="${x}">${t('tema_' + x)}</button>`).join('')}</div>
      <div class="grp-t">${t('estiloCaixas')}</div><div class="seg"><button class="${f.visual.canto !== 'redondo' ? 'on' : ''}" data-a="vis" data-k="canto" data-v="corte">${t('cortado')}</button><button class="${f.visual.canto === 'redondo' ? 'on' : ''}" data-a="vis" data-k="canto" data-v="redondo">${t('arredondado')}</button></div>
      <div class="grp-t">${t('fundo')}</div><div class="seg">${['grade', 'estrelas', 'liso', 'imagem'].map((x) => `<button class="${(f.visual.fundo || 'grade') === x ? 'on' : ''}" data-a="${x === 'imagem' ? 'img' : 'vis'}" data-k="fundo" data-v="${x}">${t(x)}</button>`).join('')}</div>
      <div class="grp-t">${t('brilho')}</div><div class="seg"><button class="${f.visual.neon !== false ? 'on' : ''}" data-a="vis" data-k="neon" data-v="1">${t('ligado')}</button><button class="${f.visual.neon === false ? 'on' : ''}" data-a="vis" data-k="neon" data-v="0">${t('desligado')}</button></div>
      <p class="nota">⚠ ${esc(t('avisoImg').split('.')[0])}.</p>
      <div class="grp-t">${t('retrato')}</div><div class="seg"><button data-a="retrato">${t('escolherImg')}</button>${f.visual.retrato ? `<button data-a="vis" data-k="retrato" data-v="">${t('tirar')}</button>` : ''}</div>`,
      botoes: `<span class="esp"></span><button class="bt pri" data-a="fechar">${t('pronto')}</button>` })
  },
  export: (f, D) => janela({ titulo: t('exportar'), dica: t('exportD'), corpo: `<textarea class="ent" id="exp-txt" data-in="expTxt" style="min-height:90px;font:12px ui-monospace,monospace">${esc(D.txt ?? JSON.stringify({ ...f, hist: [] }))}</textarea>
      ${D.msg ? `<p class="nota">${esc(D.msg)}</p>` : ''}
      <div class="grp-t">${t('qualPagina')}</div>
      <div class="seg">${[0, 1, 2, ...(calc(f).mag ? [3] : [])].map((p) => `<button class="${(D.pag ?? 0) === p ? 'on' : ''}" data-a="pagina" data-v="${p}">${p ? p + ' · ' + t('pag' + p) : '✦ ' + t('todas')}</button>`).join('')}</div>
      <div class="previa">${D.prev ? `<img src="${D.prev}" alt="">` : ''}</div>
      ${NATIVO ? `<div class="grp-t">${t('destino')}</div><div class="seg">${[['galeria', '🖼 ' + t('galeria')], ['compartilhar', '↗ ' + t('compartilhar')]].map(([v, n]) => `<button class="${destinoApp() === v ? 'on' : ''}" data-a="destino" data-v="${v}">${n}</button>`).join('')}</div>` : ''}
      <div class="grp-t">${t('baixarComo')}</div>
      <div class="seg">${['png', 'jpg', 'gif'].map((x) => `<button data-a="baixarF" data-v="${x}">${x.toUpperCase()}</button>`).join('')}</div>
      <div class="seg"><button data-a="baixarF" data-v="json">JSON · ${t('paraImportar')}</button></div>
      ${D.gerando ? `<p class="nota">${t('gerando')}</p>` : ''}
      <div class="grp-t">${t('ou')}</div>
      <div class="seg"><button data-a="copiar">${t('copiar')}</button></div>
      <div class="seg"><button data-a="importar">${t('importar')}</button><button data-a="abrirJson">${t('abrirArquivo')}</button></div>`,
    botoes: `<span class="esp"></span><button class="bt" data-a="fechar">${t('fechar')}</button>` }),
  editar: (f, D) => janelaEditar(f, D),
  akExtra: (f, D) => {
    const o = (f.ataquesExtra || []).find((x) => x.id === D.id) || {}
    return janela({ titulo: '✎ ' + t('ataquePers'), dica: t('ataquePersD'), corpo: `
      <div class="campo"><span>${t('nome')}</span><input class="ent" id="ax-nome" value="${esc(o.n || '')}" placeholder="${t('exAtaque')}"></div>
      <div class="campo"><span>${t('bonusAtaque')}</span><input class="ent" type="number" inputmode="numeric" id="ax-bon" value="${esc(o.bon ?? '')}" placeholder="+5"></div>
      <div class="campo"><span>${t('danoR')} (ex.: 2d6+3)</span><input class="ent" id="ax-dano" value="${esc(o.d || '')}" placeholder="1d8+3"></div>
      <div class="campo"><span>${t('tipoNota')}</span><input class="ent" id="ax-tipo" value="${esc(o.tipo || '')}" placeholder="${t('exTipo')}"></div>`,
      botoes: `${D.id ? `<button class="bt perigo" data-a="delAkExtra">${t('remover')}</button>` : `<button class="bt" data-a="fechar">${t('cancelar')}</button>`}<span class="esp"></span><button class="bt pri" data-a="salvarAkExtra">${t('salvar')}</button>` })
  },
  termos: () => janela({ titulo: t('termos'), corpo: `<p class="nota" style="margin-top:0">${t('termosData')}</p>` + TERMOS_USO[LI()].map(([a, b]) => `<div class="aviso"><b>${esc(a)}</b><p>${esc(b)}</p></div>`).join(''), botoes: `<span class="esp"></span><button class="bt pri" data-a="fechar">${t('pronto')}</button>` }),
  info: (f, D) => janela({ titulo: INFO[D.id][0][LI()], corpo: `<p style="margin:0">${esc(INFO[D.id][1][LI()])}</p>`, botoes: `<span class="esp"></span><button class="bt pri" data-a="voltarInfo">${t('pronto')}</button>` }),
  avisoImg: (f, D) => janela({ titulo: t('avisoImgT'), corpo: `<p style="margin:0">${esc(t('avisoImg'))}</p>`, botoes: `<button class="bt" data-a="voltarInfo">${t('cancelar')}</button><span class="esp"></span><button class="bt pri" data-a="aceitarImg" data-v="${D.v}">${t('entendi')}</button>` }),
  avisos: () => janela({ titulo: t('avisos'), corpo: UI.avisoLista[LI()].map(([a, b]) => `<div class="aviso"><b>${esc(a)}</b><p>${esc(b)}</p></div>`).join(''), botoes: `<span class="esp"></span><button class="bt pri" data-a="fechar">${t('pronto')}</button>` }),
  apagarQ: (f) => janela({ titulo: t('apagar'), dica: t('apagarQ', { n: f.nome || t('semNome') }), corpo: '', botoes: `<button class="bt" data-a="fechar">${t('cancelar')}</button><span class="esp"></span><button class="bt perigo" data-a="apagar">${t('apagar')}</button>` }),
  refazer: () => janela({ titulo: t('editarCriacao'), dica: t('refazerQ'), corpo: '', botoes: `<button class="bt" data-a="fechar">${t('cancelar')}</button><span class="esp"></span><button class="bt pri" data-a="refazerSim">${t('aplicar')}</button>` }),
}

// ============================================================ rolagens
let ultimaRol = null
function rolar(cfg, modo = '') {
  ultimaRol = cfg
  const a = d(20), b = d(20)
  const nat = modo === 'v' ? Math.max(a, b) : modo === 'd' ? Math.min(a, b) : a
  const total = nat + cfg.bon
  let txt = (modo ? `[${a}, ${b}] → ` : '') + nat + ' ' + sg(cfg.bon) + ' = ' + total
  let dano = ''
  if (cfg.dado) {
    const crit = nat === 20
    const [q, f] = cfg.dado.split('d').map(Number)
    let s = 0; const rs = []
    for (let i = 0; i < q * (crit ? 2 : 1); i++) { const x = d(f); rs.push(x); s += x }
    dano = ` · ${t('danoR')} ${(crit ? q * 2 : q) + 'd' + f}${sg(cfg.dmg)} = ${s + cfg.dmg}`
  } else if (cfg.dmgFixo != null) dano = ` · ${t('danoR')} ${cfg.dmgFixo}`
  document.getElementById('rol').innerHTML = `<div class="rol" role="status"><div class="tt ${nat === 20 ? 'crit' : nat === 1 ? 'fal' : ''}">${total}</div>
    <div class="tx"><b>${esc(cfg.nome)}${nat === 20 ? ' · ' + t('critico') : ''}</b><span>${esc(txt + dano)}</span></div>
    <div class="vd"><button data-a="rolModo" data-v="v">${t('vant')}</button><button data-a="rolModo" data-v="d">${t('desv')}</button></div></div>`
  clearTimeout(rolar.tm); rolar.tm = setTimeout(() => (document.getElementById('rol').innerHTML = ''), 9000)
}
function cfgRol(f, r) {
  const k = calc(f)
  const [tp, id] = r.split(':')
  if (r === 'ini') return { nome: t('iniciativa'), bon: k.ini }
  if (tp === 'at') return { nome: nm('ab', id) + ' · ' + t('teste'), bon: k.M[id] }
  if (tp === 'sv') return { nome: nm('ab', id) + ' · ' + t('salvaguarda'), bon: k.sv[id].v }
  if (tp === 'pe') { const s = k.pericias.find((x) => x.id === id); return { nome: nm('sk', id), bon: s.v } }
  if (tp === 'ak') { const a = k.ataques[+id]; return { nome: a.n + ' · ' + t('ataque'), bon: a.bon, dado: a.dado, dmg: a.dmg, dmgFixo: a.dado ? null : a.dmg } }
}

// ============================================================ ações
const ACOES = {
  fora: (e) => { if (e.target.classList.contains('veu') && ui.dlg?.tipo !== 'criar') fechar() },
  fechar: () => fechar(),
  voltarInfo: () => { ui.dlg = ui.dlg?.antes || null },
  menu: () => abrir({ tipo: 'menu' }), lista: () => abrir({ tipo: 'lista' }), nomeDlg: () => abrir({ tipo: 'nomeDlg' }), pvDlg: () => abrir({ tipo: 'pvDlg' }),
  visual: () => abrir({ tipo: 'visual' }), export: () => { abrir({ tipo: 'export', pag: 0 }); previa() }, apagarQ: () => abrir({ tipo: 'apagarQ' }), refazer: () => abrir({ tipo: 'refazer' }),
  descanso: (e, ds2) => abrir({ tipo: 'descanso', t: ds2.t }),
  gerMag: () => abrir({ tipo: 'gerMag' }), magia: (e, ds2) => abrir({ tipo: 'magia', id: ds2.id }),
  aba: (e, ds2) => { ui.aba = ds2.v; render() },
  tela: (e, ds2) => {
    if (ui.aba === ds2.v) { window.scrollTo({ top: 0, behavior: 'smooth' }); return }
    const ts = telasApp(atual()), de = ts.indexOf(ui.aba), para = ts.indexOf(ds2.v)
    ui.rolagem[ui.aba] = window.scrollY; ui.aba = ds2.v; ui.entra = para > de ? 'd' : 'e'; render(); window.scrollTo(0, ui.rolagem[ui.aba] || 0)
  },
  subTela: (e, ds2) => { ui.sub = ds2.v; ui.entra = ''; render() },
  fotos: () => abrir({ tipo: 'fotos' }),
  fotoEsc: (e, ds2) => { ui.dlg = null; render(); pedirImagem(ds2.v) },
  sobre: () => abrir({ tipo: 'sobre' }),
  insp: (f) => { f.insp = !f.insp },
  rolar: (e, ds2, f) => rolar(cfgRol(f, ds2.r)),
  rolModo: (e, ds2) => ultimaRol && rolar(ultimaRol, ds2.v),
  idioma: (e, ds2) => { idiomaFixo = ds2.v === 'auto' ? '' : ds2.v; trocarIdioma(idiomaFixo || idiomaSistema()) },
  abrir: (e, ds2) => { atualId = ds2.v; fechar() },
  nova: () => { const f = novaFicha(); fichas.push(f); atualId = f.id; ui.dlg = { tipo: 'criar', i: 0 } },
  apagar: (e, ds2, f) => { fichas = fichas.filter((x) => x.id !== f.id); atualId = fichas[0]?.id; if (!atualId) ACOES.nova(); else fechar() },
  refazerSim: (e, ds2, f) => { const n = novaFicha(); n.id = f.id; n.nome = f.nome; n.visual = f.visual; n.notas = f.notas; n.criado = true; Object.assign(f, n); ui.dlg = { tipo: 'criar', i: 0 } },
  desfazer: (e, ds2, f) => { const h = f.hist.pop(); if (h) { const o = JSON.parse(h); o.hist = f.hist; Object.assign(f, o) } fechar() },
  // criação
  set: (e, ds2, f) => { f[ds2.k] = ds2.v; sugerirTudo(f) },
  sub: (e, ds2, f) => { f.sub = ds2.v; if (ds2.v !== '_') f.subNome = ''; if (ui.dlg?.tipo !== 'subir') { sugerirOpcoes(f); sugerirMagias(f) } },
  opc: (e, ds2, f) => { const n = +ds2.n, l = f.opc[ds2.f] || []; f.opc[ds2.f] = n === 1 ? [ds2.v] : l.includes(ds2.v) ? l.filter((x) => x !== ds2.v) : l.concat(ds2.v).slice(0, n) },
  metodo: (e, ds2, f) => { f.metodo = ds2.v; if (ds2.v === 'rolar' && !f.rolados.length) rolarAtrs(f); if (ds2.v === 'padrao' || ds2.v === 'compra') f.base = { ...sugAtr(f) }; if (ds2.v === 'rolar') distribuir(f, f.rolados); afterAtr(f) },
  rolarAtr: (e, ds2, f) => { rolarAtrs(f); distribuir(f, f.rolados); afterAtr(f) },
  pt: (e, ds2, f) => { const custo = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 }; const v = f.base[ds2.k] + +ds2.d; if (v < 8 || v > 15) return; const g = ATR.reduce((s, a) => s + custo[a === ds2.k ? v : f.base[a]], 0); if (g > 27) return; f.base[ds2.k] = v; afterAtr(f) },
  meio: (e, ds2, f) => { f.meio = f.meio.includes(ds2.v) ? f.meio.filter((x) => x !== ds2.v) : f.meio.concat(ds2.v).slice(-2) },
  bg: (e, ds2, f) => { f.bg = ds2.v; sugerirPericias(f); aplicarEquip(f) },
  bgPer: (e, ds2, f) => { f.bgPer = f.bgPer.includes(ds2.v) ? f.bgPer.filter((x) => x !== ds2.v) : f.bgPer.concat(ds2.v).slice(0, 2); f.per = f.per.filter((p) => !perFixas(f).has(p)); sugerirEsp(f) },
  racaPer: (e, ds2, f) => { f.racaPer = f.racaPer.includes(ds2.v) ? f.racaPer.filter((x) => x !== ds2.v) : f.racaPer.concat(ds2.v).slice(0, 2); f.per = f.per.filter((p) => !perFixas(f).has(p)); sugerirEsp(f) },
  per: (e, ds2, f) => { const c = cls(f.classe); f.per = f.per.includes(ds2.v) ? f.per.filter((x) => x !== ds2.v) : f.per.concat(ds2.v).slice(0, c.sk.n); f.esp = f.esp.filter((p) => todasPericias(f).has(p)) },
  esp: (e, ds2, f) => { const n = +ds2.n; f.esp = f.esp.includes(ds2.v) ? f.esp.filter((x) => x !== ds2.v) : f.esp.concat(ds2.v).slice(0, n) },
  eq: (e, ds2, f) => { f.eq.g[ds2.g] = +ds2.v; aplicarEquip(f) },
  mg: (e, ds2, f) => { const l = f.mag[ds2.l], n = +ds2.n; f.mag[ds2.l] = l.includes(ds2.v) ? l.filter((x) => x !== ds2.v) : l.length < n ? l.concat(ds2.v) : l; if (ds2.l === 'k' && f.classe === 'wizard') f.mag.p = f.mag.p.filter((x) => f.mag.k.includes(x)) },
  sortear: (e, ds2, f) => { f.nome = pick(NOMES.a) + pick(NOMES.b) + pick(NOMES.c) },
  cProx: (e, ds2, f) => { const ps = passosCriar(f); if (ui.dlg.i >= ps.length - 1) ui.dlg.fim = true; else ui.dlg.i++ },
  cVoltar: (e, ds2, f) => {
    if (ui.dlg.i > 0) { ui.dlg.i--; return }
    if (f.criado) { ui.dlg = null; return } // refazendo uma ficha que já existia: fecha
    const outra = fichas.find((x) => x.criado && x.id !== f.id)
    if (outra) { fichas = fichas.filter((x) => x.id !== f.id); atualId = outra.id; ui.dlg = null }
  },
  cPular: (e, ds2, f) => { ui.dlg.i = passosCriar(f).length - 1 },
  cFimVoltar: () => { ui.dlg.fim = false },
  cConcluir: (e, ds2, f) => { f.criado = true; f.pv.a = null; ui.aba = NATIVO ? 'ficha' : 'pericias'; fechar() },
  // subir de nível
  subir: (e, ds2, f) => {
    if (!f.criado) return
    if (f.nivel >= 20) return
    const g = JSON.parse(JSON.stringify({ ...f, hist: [] }))
    g.nivel = f.nivel + 1
    const c = cls(f.classe)
    if (c.subLvl === g.nivel && !g.sub) g.sub = c.subs[0].id
    // novas opções sugeridas
    for (const o of opcoesPendentes(g, g.nivel, g.nivel)) {
      const ant = g.opc[o.fid] || []
      const sug = SUG_OPC[o.fid] && o.ops.includes(SUG_OPC[o.fid]) ? [SUG_OPC[o.fid]] : []
      g.opc[o.fid] = ant.concat(sug, o.ops).filter((x, i, a) => a.indexOf(x) === i && o.ops.includes(x)).slice(0, o.n)
    }
    sugerirEsp(g)
    // aumento de atributo pré-escolhido: +2 no principal (ou +1/+1 se ele já estiver em 19)
    const D = { tipo: 'subir', i: 0, g }
    if (c.L[g.nivel - 1].a !== c.L[g.nivel - 2].a) {
      const A = atrTotal(f), ord = Object.entries(sugAtr(f)).sort((a, b) => b[1] - a[1]).map((x) => x[0]).filter((a) => A[a] < 20)
      D.asi = { a: ord.length ? (A[ord[0]] <= 18 ? { [ord[0]]: 2 } : { [ord[0]]: 1, ...(ord[1] ? { [ord[1]]: 1 } : {}) }) : {} }
      g.asi[g.nivel] = D.asi
    }
    completarMagias(g)
    D.ps = passosSubir(f, D)
    ui.dlg = D
  },
  sVoltar: () => { ui.dlg.i-- },
  sProx: (e, ds2, f) => { const D = ui.dlg; if (D.i < D.ps.length - 1) { D.i++; return } aplicarSubir(f, D); ui.dlg = null; avisar(t('subiu', { n: f.nivel })) },
  sPv: (e, ds2, f) => { const D = ui.dlg, c = cls(f.classe); D.pvm = ds2.v; D.pv = ds2.v === 'max' ? c.hd : ds2.v === 'rolar' ? d(c.hd) : Math.floor(c.hd / 2) + 1 },
  sAsi: (e, ds2) => {
    const D = ui.dlg; const a = D.asi || { a: {} }; const sel = Object.keys(a.a)
    if (sel.includes(ds2.v)) delete a.a[ds2.v]; else if (sel.length < 2) a.a[ds2.v] = 1
    const ks = Object.keys(a.a); for (const k of ks) a.a[k] = ks.length === 1 ? 2 : 1
    if (ks.length) delete a.talento
    D.asi = a; D.g.asi[D.g.nivel] = a
  },
  // ficha
  rec: (e, ds2, f) => { const r = calc(f).rec.find((x) => x.id === ds2.id); const u = Math.min(r.max, f.rec[ds2.id] || 0); f.rec[ds2.id] = ds2.d ? Math.max(0, Math.min(r.max, u + +ds2.d)) : alterna(u, r.max, +ds2.i) },
  slot: (e, ds2, f) => { const i = +ds2.id, n = calc(f).mag.slots[i]; f.slotU[i] = alterna(Math.min(n, f.slotU[i] || 0), n, +ds2.i) },
  morte: (e, ds2, f) => { const marcadas = f.morte[ds2.id]; f.morte[ds2.id] = 3 - alterna(3 - marcadas, 3, +ds2.i) },
  pvMudar: (e, ds2, f) => {
    const q = Math.abs(+ui.dlg.q || 0); if (!q) return
    const k = calc(f)
    if (ds2.v === 'd') { let r = q; if (f.pv.t) { const x = Math.min(f.pv.t, r); f.pv.t -= x; r -= x } f.pv.a = Math.max(0, f.pv.a - r) }
    if (ds2.v === 'c') { if (f.pv.a <= 0) f.morte = { s: 0, f: 0 }; f.pv.a = Math.min(k.pvMax, f.pv.a + q) }
    if (ds2.v === 't') f.pv.t = Math.max(f.pv.t, q)
    ui.dlg.q = ''
  },
  gastarDv: (e, ds2, f) => { const k = calc(f); if (f.nivel - f.dvU <= 0) return; const r = d(k.c.hd), g = Math.max(0, r + k.M.con); f.dvU++; f.pv.a = Math.min(k.pvMax, f.pv.a + g); ui.dlg.log = `d${k.c.hd}: ${r} ${sg(k.M.con)} = +${g} ${t('pv')}` },
  curto: (e, ds2, f) => { const k = calc(f); for (const r of k.rec) if (r.curto) f.rec[r.id] = 0; if (f.classe === 'warlock') f.slotU = [0, 0, 0, 0, 0, 0, 0, 0, 0]; fechar(); avisar(t('descansou')) },
  longo: (e, ds2, f) => { const k = calc(f); f.pv.a = k.pvMax; f.pv.t = 0; f.rec = {}; f.slotU = [0, 0, 0, 0, 0, 0, 0, 0, 0]; f.dvU = Math.max(0, f.dvU - Math.max(1, Math.floor(f.nivel / 2))); f.morte = { s: 0, f: 0 }; fechar(); avisar(t('descansou')) },
  escudo: (e, ds2, f) => { f.eq.escudo = !f.eq.escudo },
  qtd: (e, ds2, f) => { const it = f.itens.find((x) => x.id === ds2.id); if (!it) return; it.q += +ds2.d; if (it.q <= 0) { f.itens = f.itens.filter((x) => x !== it); if (it.k === 'a:' + f.eq.armadura) f.eq.armadura = ''; if (it.k === 'a:shield') f.eq.escudo = false } },
  addItem: (e, ds2, f) => { const el = document.getElementById('novoItem'); const v = el?.value.trim(); if (v) { f.itens.push({ n: v, q: 1, id: uid() }); el.value = '' } },
  tirarFundo: (e, ds2, f) => { f.visual.img = ''; f.visual.fundo = { lunar: 'estrelas', pergaminho: 'liso', neon: 'grade' }[f.visual.tema || 'lunar'] },
  tema: (e, ds2, f) => { Object.assign(f.visual, { tema: ds2.v, ...{ lunar: { canto: 'redondo', fundo: 'estrelas' }, pergaminho: { canto: 'redondo', fundo: 'liso' }, neon: { canto: 'corte', fundo: 'grade' } }[ds2.v] }) },
  vis: (e, ds2, f) => { f.visual[ds2.k] = ds2.k === 'neon' ? ds2.v === '1' : ds2.v },
  img: () => pedirImagem('fundo'), retrato: () => pedirImagem('retrato'),
  aceitarImg: (e, ds2) => { try { localStorage.setItem(LS + '.avisoImg', '1') } catch (x) {} avisoImgOk = true; const tipo = ui.dlg?.volta; ui.dlg = ui.dlg?.antes || null; escolherArquivo(ds2.v); render(); return Promise.resolve() },
  rcB: (e, ds2, f) => { const rc = f.racaCustom; const v = Math.max(-4, Math.min(4, (rc.bonus[ds2.k] || 0) + +ds2.d)); if (v) rc.bonus[ds2.k] = v; else delete rc.bonus[ds2.k] },
  ccSet: (e, ds2, f) => {
    const cc = f.classeCustom; cc[ds2.k] = ['hd', 'nPer'].includes(ds2.k) ? +ds2.v : ds2.v; _cc.k = ''
    if (ds2.k === 'nPer') sugerirPericias(f)
    if (ds2.k === 'magia' || ds2.k === 'ab') { if (f.metodo === 'padrao' || f.metodo === 'compra') f.base = { ...sugAtr(f) }; else if (f.metodo === 'rolar' && f.rolados.length) distribuir(f, f.rolados); sugerirMagias(f) }
  },
  ccTog: (e, ds2, f) => { const cc = f.classeCustom, l = cc[ds2.k]; cc[ds2.k] = l.includes(ds2.v) ? l.filter((x) => x !== ds2.v) : ds2.k === 'saves' ? l.concat(ds2.v).slice(-2) : l.concat(ds2.v); _cc.k = '' },
  addMagExtra: (e, ds2, f) => {
    const v = (id) => document.getElementById(id)?.value.trim() || ''
    if (!v('mx-nome')) return
    f.magExtra = (f.magExtra || []).concat({ id: 'x_' + uid(), nome: v('mx-nome'), nv: +v('mx-nv') || 0, tempo: v('mx-tempo'), alcance: v('mx-alc'), desc: v('mx-desc') })
  },
  delMagExtra: (e, ds2, f) => { f.magExtra = (f.magExtra || []).filter((m) => m.id !== ds2.v) },
  akExtra: (e, ds2) => abrir({ tipo: 'akExtra', id: ds2.v || '' }),
  salvarAkExtra: (e, ds2, f) => {
    const v = (id) => document.getElementById(id)?.value.trim() || ''
    if (!v('ax-nome')) { ui.dlg = null; return }
    const o = { id: ui.dlg.id || 'x_' + uid(), n: v('ax-nome'), bon: v('ax-bon'), d: v('ax-dano'), tipo: v('ax-tipo') }
    const l = f.ataquesExtra || []
    f.ataquesExtra = l.some((x) => x.id === o.id) ? l.map((x) => (x.id === o.id ? o : x)) : l.concat(o)
    ui.dlg = null
  },
  delAkExtra: (e, ds2, f) => { f.ataquesExtra = (f.ataquesExtra || []).filter((x) => x.id !== ui.dlg.id); ui.dlg = null },
  modoEditar: () => { ui.editar = !ui.editar; if (ui.dlg?.tipo === 'menu') ui.dlg = null },
  edOp: (e, ds2) => { ui.dlg.op = ds2.v; const b = document.querySelectorAll('.jan .seg button'); b.forEach((x) => x.classList.toggle('on', x.dataset.v === ds2.v)); return Promise.resolve() },
  edAuto: (e, ds2, f) => { f.ov = f.ov || {}; delete f.ov[ui.dlg.k]; ui.dlg = null },
  edSalvar: (e, ds2, f) => {
    f.ov = f.ov || {}
    const key = ui.dlg.k, [tp] = key.split(':'), val = (id) => document.getElementById(id)?.value.trim() ?? ''
    if (tp === 'sv' || tp === 'pe') {
      const o = { ...(f.ov[key] || {}) }
      if (ui.dlg.op !== undefined) o[tp === 'sv' ? 'p' : 'n'] = ui.dlg.op
      o.b = val('ed-b')
      if (!o.p && !o.n && !+o.b) delete f.ov[key]; else f.ov[key] = o
    } else if (tp === 'ak') {
      const o = { n: val('ed-n'), bon: val('ed-v'), d: val('ed-d') }
      if (!o.n && o.bon === '' && !o.d) delete f.ov[key]; else f.ov[key] = o
    } else { const v = val('ed-v'); if (v === '') delete f.ov[key]; else f.ov[key] = v }
    if (key === 'pvMax') f.pv.a = Math.min(f.pv.a, calc(f).pvMax)
    ui.dlg = null
  },
  termos: () => abrir({ tipo: 'termos' }),
  info: (e, ds2) => { e.stopPropagation(); abrir({ tipo: 'info', id: ds2.v, antes: ui.dlg }) },
  avisos: () => abrir({ tipo: 'avisos' }), abrirJson: () => escolherArquivo('json'),
  copiar: async () => { const v = document.getElementById('exp-txt').value; try { await navigator.clipboard.writeText(v); ui.dlg.msg = t('copiado') } catch (x) { document.getElementById('exp-txt').select(); document.execCommand?.('copy'); ui.dlg.msg = t('copiado') } render() },
  pagina: (e, ds2) => { ui.dlg.pag = +ds2.v; previa() },
  destino: (e, ds2) => { try { localStorage.setItem('fichaLunar2.destino', ds2.v) } catch (x) {} },
  baixarF: async (e, ds2) => {
    const D = ui.dlg; D.gerando = true; D.msg = ''; desenhaJanela()
    try { const r = await window.FichaLunar.baixar(ds2.v, D.pag ?? 0); D.msg = r === 'galeria' ? t('salvoGaleria') : r === 'downloads' ? t('salvoDownloads') : t('baixado'); if (r === 'galeria' || r === 'downloads') window.FichaLunar.lanche?.(D.msg, 2600) } catch (x) { D.msg = x?.code === 'declined' ? '' : t('erroBaixar') + (x?.message ? ' (' + x.message + ')' : '') }
    D.gerando = false; if (ui.dlg === D) desenhaJanela()
  },
  baixar: (e, ds2, f) => { try { const b = new Blob([JSON.stringify({ ...f, hist: [] }, null, 1)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = (f.nome || 'ficha').replace(/[^\w\- ]+/g, '') + '.json'; document.body.appendChild(a); a.click(); a.remove() } catch (x) {} },
  importar: () => importarTexto(document.getElementById('exp-txt').value),
}
function afterAtr(f) { sugerirMagias(f) }
// bolinhas: 'usados' de 'max'; tocar numa cheia gasta uma, numa vazia devolve uma
function alterna(usados, max, i) { return i < max - usados ? usados + 1 : Math.max(0, usados - 1) }
function rolarAtrs(f) { f.rolados = Array.from({ length: 6 }, () => { const r = [d(6), d(6), d(6), d(6)].sort((a, b) => a - b); return r[1] + r[2] + r[3] }) }
function importarTexto(txt) {
  try {
    const o = JSON.parse(txt)
    if (!o || !o.classe || !cls(o.classe) || !o.raca || !rac(o.raca)) throw 0
    const base = novaFicha()
    const f = { ...base, ...o, id: uid(), criado: true, visual: { ...base.visual, ...(o.visual || {}) }, notas: { ...base.notas, ...(o.notas || {}) }, mag: { ...base.mag, ...(o.mag || {}) }, eq: { ...base.eq, ...(o.eq || {}) } }
    fichas.push(f); atualId = f.id; fechar(); avisar(t('importOk'))
  } catch (x) { ui.dlg.msg = t('importErro'); render() }
}
let alvoArquivo = ''
let avisoImgOk = false
try { avisoImgOk = !!localStorage.getItem(LS + '.avisoImg') } catch (x) {}
function pedirImagem(tipo) {
  if (avisoImgOk) return escolherArquivo(tipo)
  abrir({ tipo: 'avisoImg', v: tipo, antes: ui.dlg })
}
function escolherArquivo(tipo) { alvoArquivo = tipo; const i = document.getElementById('arquivo'); i.accept = tipo === 'json' ? '.json,application/json' : 'image/*'; i.value = ''; i.click() }
function reduzirImagem(file, lado, cb) {
  const img = new Image(), url = URL.createObjectURL(file)
  img.onload = () => {
    const s = Math.min(1, lado / Math.max(img.width, img.height))
    const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s)
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
    URL.revokeObjectURL(url); cb(c.toDataURL('image/jpeg', 0.82))
  }
  img.src = url
}
function avisar(msg) {
  document.getElementById('rol').innerHTML = `<div class="rol" role="status"><div class="tt">✦</div><div class="tx"><b>${esc(msg)}</b></div></div>`
  clearTimeout(rolar.tm); rolar.tm = setTimeout(() => (document.getElementById('rol').innerHTML = ''), 2600)
}
// miniatura da imagem que vai ser baixada
async function previa() {
  const D = ui.dlg; if (!D || D.tipo !== 'export' || !window.FichaLunar.previa) return
  try { D.prev = await window.FichaLunar.previa(D.pag ?? 0) } catch (x) { D.prev = '' }
  if (ui.dlg === D) desenhaJanela()
}
function abrirEditor(k) { if (k.startsWith('akx:')) abrir({ tipo: 'akExtra', id: k.slice(4) }); else abrir({ tipo: 'editar', k }) }
function abrir(D) { ui.dlg = D; document.getElementById('rol').innerHTML = ''; render() }
function fechar() { ui.dlg = null; render() }
// nomes nunca cortados: se não couber, a letra diminui até caber (cada celular mede diferente)
function caberTextos() {
  for (const el of document.querySelectorAll('.atr h3, .caixa > b, .subir-bt, .chip, .nav-app b, .barra-app h1, .jan-pe .bt, .seg button')) {
    el.style.fontSize = ''
    let tam = parseFloat(getComputedStyle(el).fontSize), n = 0
    const min = el.matches('.bt, .seg button') ? 9.5 : 7
    while (el.scrollWidth > el.clientWidth + 1 && tam > min && n++ < 30) { tam -= 0.5; el.style.fontSize = tam + 'px' }
  }
  // opções que não cabem lado a lado nem com a letra mínima: vão pra 2 colunas
  for (const sg of document.querySelectorAll('.seg:not(.quebra)')) {
    const bts = [...sg.children]
    if (bts.some((b) => b.scrollWidth > b.clientWidth + 1)) { sg.classList.add('quebra'); for (const b of bts) b.style.fontSize = '' }
  }
}
function render() { desenhaFicha(); desenhaJanela(); salvar(); caberTextos() }
{ const dj0 = desenhaJanela; desenhaJanela = function () { dj0(); caberTextos() } }
{
  const df0 = desenhaFicha
  desenhaFicha = function () {
    const app = document.getElementById('app'), a = document.activeElement
    const chave = a && app.contains(a) && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) ? (a.dataset.in ? `[data-in="${CSS.escape(a.dataset.in)}"]` : a.id ? '#' + CSS.escape(a.id) : null) : null
    let sel = null; try { sel = chave && a.selectionStart != null ? [a.selectionStart, a.selectionEnd] : null } catch (x) {}
    const r = df0.apply(this, arguments)
    if (chave) { const e = app.querySelector(chave); if (e && e !== document.activeElement) { e.focus({ preventScroll: true }); if (sel) try { e.setSelectionRange(sel[0], sel[1]) } catch (x) {} } }
    return r
  }
}

// segurar um número = editar direto (sem precisar ligar o modo de edição)
let segura = null, engoleClique = false
document.addEventListener('pointerdown', (e) => {
  engoleClique = false
  const ed = !ui.dlg && e.target.closest('[data-ed]')
  if (!ed || e.target.closest('[data-a=info]') || e.button > 0) return
  const x = e.clientX, y = e.clientY
  segura = { x, y, tm: setTimeout(() => { segura = null; engoleClique = true; window.FichaLunar.vibrar?.('HEAVY'); abrirEditor(ed.dataset.ed) }, 480) }
})
const soltaSegura = () => { if (segura) { clearTimeout(segura.tm); segura = null } }
document.addEventListener('pointermove', (e) => { if (segura && Math.hypot(e.clientX - segura.x, e.clientY - segura.y) > 10) soltaSegura() })
document.addEventListener('pointerup', soltaSegura); document.addEventListener('pointercancel', soltaSegura)
document.addEventListener('contextmenu', (e) => { if (e.target.closest('[data-ed]')) e.preventDefault() })
document.addEventListener('click', (e) => { if (engoleClique) { engoleClique = false; e.stopPropagation(); e.preventDefault() } }, true)
// eventos (delegação)
document.addEventListener('click', (e) => {
  if (ui.editar && !ui.dlg && !e.target.closest('[data-a=info]')) { const ed = e.target.closest('[data-ed]'); if (ed) { abrirEditor(ed.dataset.ed); return } }
  const el = e.target.closest('[data-a]')
  if (!el || el.disabled) return
  const edEl = ui.editar && !ui.dlg && e.target.closest('[data-ed]')
  if (edEl && el.dataset.a !== 'info') { abrirEditor(edEl.dataset.ed); return }
  const a = el.dataset.a, fn = ACOES[a], f = atual()
  if (a === 'fora' && e.target !== el) return
  if (!fn) return
  // na criação e no subir, as mudanças vão para a ficha certa
  const alvo = ui.dlg?.tipo === 'subir' && ['sub', 'opc', 'esp', 'mg'].includes(a) ? ui.dlg.g : f
  const r = fn(e, el.dataset, alvo)
  if (r instanceof Promise) return
  if (['rolar', 'rolModo', 'idioma', 'img', 'retrato', 'abrirJson', 'copiar', 'baixar', 'importar'].includes(a)) return
  render()
})
document.addEventListener('input', (e) => {
  const el = e.target, k = el.dataset.in, f = atual()
  if (!k || !f) return
  const [tp, sub] = k.split(':')
  const v = el.value
  const so = (fn) => { fn(); desenhaFicha(); salvar() }
  if (tp === 'nome') return so(() => (f.nome = v))
  if (tp === 'rc') return so(() => { f.racaCustom[sub] = sub === 'desl' ? +v || 0 : v })
  if (tp === 'cc') return so(() => { f.classeCustom[sub] = v; _cc.k = '' })
  if (tp === 'subNome') return so(() => ((ui.dlg?.tipo === 'subir' ? ui.dlg.g : f).subNome = v))
  if (tp === 'bgNome') return so(() => (f.bgNome = v))
  // notas e moedas só guardam o valor: redesenhar a cada letra tirava o foco e fechava o teclado
  if (tp === 'nota') { f.notas[sub] = v; salvar(); return }
  if (tp === 'moeda') { f.moedas[sub] = +v || 0; salvar(); return }
  if (tp === 'pvQtd') { ui.dlg.q = v; return }
  if (tp === 'pvBonus') return so(() => (f.pvBonus = +v || 0))
  if (tp === 'sTalento') { ui.dlg.asi = v.trim() ? { talento: v, a: {} } : { a: {} }; desenhaJanela(); return }
  if (tp === 'buscaMag') { ui.dlg.q = v; desenhaJanela(); return }
  if (tp === 'expTxt') { ui.dlg.txt = v; return }
  if (tp === 'livre') return so(() => { f.base[sub] = Math.max(1, Math.min(30, +v || 1)); afterAtr(f) })
})
document.addEventListener('change', (e) => {
  const el = e.target, k = el.dataset.in, f = atual()
  if (el.id === 'arquivo') {
    const file = el.files[0]; if (!file || !f) return
    if (alvoArquivo === 'json') { file.text().then(importarTexto); return }
    reduzirImagem(file, alvoArquivo === 'retrato' ? 320 : 1100, (url) => { if (alvoArquivo === 'retrato') f.visual.retrato = url; else { f.visual.img = url; f.visual.fundo = 'imagem' } render() })
    return
  }
  if (!k || !f) return
  const [tp, sub] = k.split(':')
  if (tp === 'troca') {
    const valores = f.metodo === 'padrao' ? [15, 14, 13, 12, 10, 8] : [...f.rolados].sort((a, b) => b - a)
    const i = +el.value, novo = valores[i], antigo = f.base[sub]
    const outro = ATR.find((a) => a !== sub && valorIdx(f, a, valores) === i)
    f.base[sub] = novo; if (outro) f.base[outro] = antigo
    afterAtr(f); render(); return
  }
  if (tp === 'armadura') { f.eq.armadura = el.value; render(); return }
  if (tp === 'alin') { f.alin = el.value; salvar(); return }
  if (tp === 'visCor') { f.visual.cor = el.value; render(); return }
  if (tp === 'addLivro') { if (el.value) { addItem(f, el.value, 1); if (el.value.startsWith('a:') && el.value !== 'a:shield' && !f.eq.armadura) f.eq.armadura = el.value.slice(2) } render(); return }
})
document.addEventListener('keydown', (e) => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('info')) { e.preventDefault(); e.target.click(); return }
  if (e.key === 'Escape' && ui.dlg && ui.dlg.tipo !== 'criar') { fechar(); return }
  if (e.key === 'Enter' && e.target.dataset?.enter) { e.preventDefault(); const a = e.target.dataset.enter; if (a === 'prox') ACOES.cProx(e, {}, atual()); else if (a === 'addItem') ACOES.addItem(e, {}, atual()); else fechar(); render() }
})

// ============================================================ idioma e início
async function carregarTexto(l) {
  const r = await fetch('texto-' + l + '.json'); TX = await r.json()
}
async function trocarIdioma(l) {
  idioma = l; document.documentElement.lang = { pt: 'pt-BR', en: 'en', es: 'es', ja: 'ja', zh: 'zh-CN' }[l]; document.title = t('tituloSite')
  await carregarTexto(l); render()
}
async function iniciar() {
  const salvo = carregarLocal()
  idiomaFixo = IDIOMAS.includes(salvo?.idiomaFixo) ? salvo.idiomaFixo : ''
  idioma = idiomaFixo || idiomaSistema()
  window.addEventListener('languagechange', () => { if (!idiomaFixo && idiomaSistema() !== idioma) trocarIdioma(idiomaSistema()) })
  document.getElementById('prog').textContent = t('carregando')
  const [rr] = await Promise.all([fetch('regras.json').then((r) => r.json()), carregarTexto(idioma)])
  R = rr
  R.spellMap = {}; for (const s of R.spells) R.spellMap[s[0]] = s
  if (salvo?.fichas?.length) {
    fichas = salvo.fichas.filter((f) => f && cls(f.classe) && rac(f.raca))
    atualId = fichas.some((f) => f.id === salvo.atualId) ? salvo.atualId : fichas[0]?.id
    ui.aba = salvo.ui?.aba || 'pericias'
    if (salvo.ui?.dlg && ['criar', 'subir'].includes(salvo.ui.dlg.tipo)) ui.dlg = salvo.ui.dlg
  }
  document.documentElement.lang = { pt: 'pt-BR', en: 'en', es: 'es', ja: 'ja', zh: 'zh-CN' }[idioma]; document.title = t('tituloSite')
  // funciona offline e pode ser instalado como app (só no site publicado)
  if ('serviceWorker' in navigator && /lunarneko\.com\.br$|github\.io$/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {})
  // contador de visitas: só no site publicado, nunca em teste
  if (CONTADOR && /lunarneko\.com\.br$|github\.io$/.test(location.hostname)) {
    const s = document.createElement('script'); s.async = true; s.src = 'https://gc.zgo.at/count.js'
    s.dataset.goatcounter = 'https://' + CONTADOR + '.goatcounter.com/count'; document.head.appendChild(s)
  }
  if (!fichas.length) ACOES.nova()
  const f = atual()
  if (f && !f.criado && !ui.dlg) ui.dlg = { tipo: 'criar', i: f.passo || 0 }
  render()
}
window.FichaLunar = { atual, calc, t, nm, sg, nomeSub, ATR, ab3, nomeItem, trad, spl, idioma: () => idioma,
  // arrastar pro lado: vizinha da aba atual (ou null)
  moedaSig: (m) => moedaSig(m), destino: () => destinoApp(),
  vizinha: (dir) => { if (!NATIVO || ui.dlg || !atual()) return null; const ts = telasApp(atual()); return ts[ts.indexOf(ui.aba) + dir] || null },
  irTela: (v) => ACOES.tela(null, { v }),
  // botão voltar do celular: fecha o que estiver aberto; devolve false se não tinha nada pra fechar
  voltar: () => {
    if (document.getElementById('rol').innerHTML) { document.getElementById('rol').innerHTML = ''; return true }
    if (ui.dlg?.tipo === 'criar') { ACOES.cVoltar(null, {}, atual()); render(); return true }
    if (ui.dlg) { ui.dlg = ui.dlg.antes || null; render(); return true }
    if (ui.editar) { ui.editar = false; render(); return true }
    if (NATIVO && ui.aba !== 'ficha') { ACOES.tela(null, { v: 'ficha' }); return true }
    return false
  },
  idiomasTxt: (f) => (f.raca === 'custom' ? (rac('custom').custom.idiomas || '') : rac(f.raca).langs.map((l) => nm('la', l)).join(', ')) + (f.notas.idiomas ? ', ' + f.notas.idiomas : '') }
iniciar().catch((e) => { document.getElementById('prog').textContent = 'Erro: ' + e.message })
}
