  // Anti-cópia
  document.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('copy', e => e.preventDefault());
  document.addEventListener('cut', e => e.preventDefault());
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && ['c','x','u','s','a','p'].includes(e.key.toLowerCase())) e.preventDefault();
    if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && e.key === 'I')) e.preventDefault();
  });
  document.addEventListener('dragstart', e => e.preventDefault());

// =============================================
// DADOS — LGPD
// =============================================
const perguntasQuiz = [
  {
    texto: "Quais são as bases legais que autorizam o tratamento de dados pessoais, conforme o Art. 7º da LGPD?",
    opcoes: [
      "Apenas consentimento e contrato",
      "Consentimento, obrigação legal, execução de contrato, interesse legítimo e outras hipóteses previstas em lei",
      "Somente decisão judicial ou administrativa",
      "Exclusivamente interesse público"
    ],
    correta: 1,
    explicacao: "O Art. 7º lista 10 hipóteses, incluindo consentimento, cumprimento de obrigação legal, execução de contrato, tutela da saúde, interesse legítimo do controlador e proteção do crédito, entre outras."
  },
  {
    texto: "O que é considerado 'dado pessoal sensível' pela LGPD, conforme o Art. 5º, inciso II?",
    opcoes: [
      "Qualquer dado que identifique uma pessoa",
      "Dados sobre origem racial, religião, opinião política, saúde, vida sexual, dado genético ou biométrico",
      "Dados financeiros e bancários",
      "Qualquer dado armazenado em formato digital"
    ],
    correta: 1,
    explicacao: "O Art. 5º, II, define dados pessoais sensíveis como aqueles sobre origem racial ou étnica, convicção religiosa, opinião política, saúde, vida sexual, dado genético ou biométrico vinculado a pessoa natural."
  },
  {
    texto: "Segundo o Art. 18 da LGPD, qual NÃO é um direito do titular dos dados?",
    opcoes: [
      "Confirmação da existência de tratamento",
      "Revogação do consentimento",
      "Bloqueio de publicações nas redes sociais do controlador",
      "Portabilidade dos dados a outro fornecedor"
    ],
    correta: 2,
    explicacao: "O Art. 18 garante ao titular: confirmação do tratamento, acesso, correção, anonimização, portabilidade, eliminação, informação sobre compartilhamento e revogação do consentimento. Bloqueio de publicações em redes sociais não é um direito previsto nesse artigo."
  },
  {
    texto: "De acordo com o Art. 6º, qual princípio determina que o tratamento deve ser limitado ao mínimo necessário para atingir a finalidade?",
    opcoes: ["Finalidade", "Adequação", "Necessidade", "Transparência"],
    correta: 2,
    explicacao: "O princípio da necessidade (Art. 6º, III) determina a limitação do tratamento ao mínimo necessário para a realização de suas finalidades, com abrangência dos dados pertinentes e proporcionais."
  },
  {
    texto: "O tratamento de dados pessoais de crianças exige, conforme o Art. 14, §1º:",
    opcoes: [
      "Apenas notificação à ANPD",
      "Consentimento específico e em destaque de pelo menos um dos pais ou responsável legal",
      "Autorização judicial prévia",
      "Declaração da própria criança"
    ],
    correta: 1,
    explicacao: "O Art. 14, §1º, determina que o tratamento de dados pessoais de crianças deve ser realizado com consentimento específico e em destaque dado por pelo menos um dos pais ou pelo responsável legal."
  },
  {
    texto: "Qual é a multa máxima por infração prevista no Art. 52 da LGPD?",
    opcoes: [
      "R$ 5 milhões por infração",
      "10% do faturamento global da empresa",
      "2% do faturamento no Brasil, limitado a R$ 50 milhões por infração",
      "R$ 100 milhões por infração"
    ],
    correta: 2,
    explicacao: "O Art. 52, II, prevê multa simples de até 2% do faturamento da pessoa jurídica no Brasil, no último exercício, excluídos os tributos, limitada a R$ 50.000.000,00 por infração."
  },
  {
    texto: "Segundo o Art. 5º, quem é o 'controlador' na LGPD?",
    opcoes: [
      "A pessoa que utiliza os dados para consumo próprio",
      "O profissional indicado para atuar como canal de comunicação com a ANPD",
      "A pessoa natural ou jurídica a quem competem as decisões referentes ao tratamento de dados",
      "O órgão público responsável pela fiscalização da lei"
    ],
    correta: 2,
    explicacao: "O Art. 5º, VI, define controlador como a pessoa natural ou jurídica, de direito público ou privado, a quem competem as decisões referentes ao tratamento de dados pessoais."
  },
  {
    texto: "O consentimento de tratamento de dados pessoais sensíveis pode ser genérico, sem indicação de finalidade específica.",
    opcoes: [
      "Verdadeiro",
      "Falso"
    ],
    correta: 1,
    explicacao: "FALSO. O Art. 11, I, exige que o consentimento para tratamento de dados sensíveis seja específico e destacado, para finalidades específicas, sendo vedadas autorizações genéricas."
  },
  {
    texto: "O que é 'anonimização' segundo o Art. 5º, XI, da LGPD?",
    opcoes: [
      "Exclusão permanente dos dados do banco de dados",
      "Utilização de meios técnicos pelos quais um dado perde a possibilidade de associação a um indivíduo",
      "Transferência dos dados para outro controlador",
      "Bloqueio temporário do acesso aos dados"
    ],
    correta: 1,
    explicacao: "O Art. 5º, XI, define anonimização como a utilização de meios técnicos razoáveis e disponíveis por meio dos quais um dado perde a possibilidade de associação, direta ou indireta, a um indivíduo."
  },
  {
    texto: "Conforme o Art. 48, quando ocorre um incidente de segurança, o controlador deve comunicar:",
    opcoes: [
      "Somente à ANPD, mantendo sigilo do titular",
      "Apenas ao titular dos dados afetados",
      "À ANPD e ao titular, quando o incidente puder acarretar risco ou dano relevante",
      "Somente ao Ministério Público"
    ],
    correta: 2,
    explicacao: "O Art. 48 determina que o controlador deverá comunicar à autoridade nacional (ANPD) e ao titular a ocorrência de incidente de segurança que possa acarretar risco ou dano relevante aos titulares."
  }
];

const afirmacoesVF = [
  {
    texto: "O consentimento é a única base legal que autoriza o tratamento de dados pessoais pela LGPD.",
    correto: false,
    art: "Art. 7º",
    explicacao: "FALSO. O Art. 7º prevê 10 hipóteses de tratamento legítimo, incluindo cumprimento de obrigação legal, execução de contrato, interesse legítimo, tutela da saúde, entre outras."
  },
  {
    texto: "O titular pode revogar seu consentimento a qualquer momento, de forma gratuita e facilitada.",
    correto: true,
    art: "Art. 8º, §5º",
    explicacao: "VERDADEIRO. O Art. 8º, §5º, estabelece que o consentimento pode ser revogado a qualquer momento por procedimento gratuito e facilitado, ratificados os tratamentos realizados anteriormente."
  },
  {
    texto: "Dados anonimizados são sempre considerados dados pessoais pela LGPD.",
    correto: false,
    art: "Art. 12",
    explicacao: "FALSO. O Art. 12 estabelece que dados anonimizados NÃO serão considerados dados pessoais, salvo quando o processo de anonimização puder ser revertido."
  },
  {
    texto: "O encarregado (DPO) é responsável por aceitar reclamações dos titulares e orientar funcionários sobre proteção de dados.",
    correto: true,
    art: "Art. 41, §2º",
    explicacao: "VERDADEIRO. O Art. 41, §2º, lista entre as atividades do encarregado: aceitar reclamações dos titulares, receber comunicações da ANPD e orientar funcionários sobre boas práticas de proteção de dados."
  },
  {
    texto: "A LGPD aplica-se somente a empresas brasileiras com sede no território nacional.",
    correto: false,
    art: "Art. 3º",
    explicacao: "FALSO. O Art. 3º determina que a LGPD se aplica a qualquer operação de tratamento realizada no território nacional, mesmo que por empresa estrangeira, desde que ofereça bens/serviços a indivíduos no Brasil."
  },
  {
    texto: "Autorizações genéricas para tratamento de dados pessoais são consideradas nulas pela LGPD.",
    correto: true,
    art: "Art. 8º, §4º",
    explicacao: "VERDADEIRO. O Art. 8º, §4º, estabelece que o consentimento deve referir-se a finalidades determinadas e que autorizações genéricas para o tratamento de dados pessoais serão nulas."
  },
  {
    texto: "Dados pessoais devem ser eliminados imediatamente após o término do tratamento, sem exceções.",
    correto: false,
    art: "Art. 16",
    explicacao: "FALSO. O Art. 16 permite a conservação dos dados mesmo após o término do tratamento para: cumprimento de obrigação legal, estudos por órgão de pesquisa, transferência a terceiros ou uso exclusivo do controlador com dados anonimizados."
  },
  {
    texto: "O titular tem direito de solicitar revisão de decisões tomadas unicamente com base em tratamento automatizado de dados.",
    correto: true,
    art: "Art. 20",
    explicacao: "VERDADEIRO. O Art. 20 garante ao titular o direito de solicitar revisão de decisões automatizadas que afetem seus interesses, incluindo definição de perfil pessoal, profissional, de consumo ou de crédito."
  },
  {
    texto: "A LGPD permite que o Poder Público transfira dados pessoais a entidades privadas sem qualquer restrição.",
    correto: false,
    art: "Art. 26, §1º",
    explicacao: "FALSO. O Art. 26, §1º, veda ao Poder Público transferir dados a entidades privadas, exceto em casos específicos como execução descentralizada de atividade pública, dados de acesso público ou previsão legal."
  },
  {
    texto: "O tratamento de dados pessoais sensíveis referentes à saúde para obter vantagem econômica entre controladores é expressamente proibido.",
    correto: true,
    art: "Art. 11, §4º",
    explicacao: "VERDADEIRO. O Art. 11, §4º, veda a comunicação ou uso compartilhado entre controladores de dados sensíveis de saúde com objetivo de obter vantagem econômica, com exceções restritas."
  },
  {
    texto: "O consentimento para tratamento de dados pessoais sensíveis pode ser genérico, sem indicação de finalidade específica.",
    correto: false,
    art: "Art. 11, I",
    explicacao: "FALSO. O Art. 11, I, exige que o consentimento para tratamento de dados sensíveis seja específico e destacado, para finalidades específicas, sendo vedadas autorizações genéricas."
  },
  {
    texto: "A ANPD tem competência exclusiva para aplicar as sanções previstas na LGPD.",
    correto: true,
    art: "Art. 55-K",
    explicacao: "VERDADEIRO. O Art. 55-K estabelece que a aplicação das sanções previstas na LGPD compete exclusivamente à ANPD, cujas competências prevalecerão sobre as de outras entidades no que se refere à proteção de dados pessoais."
  }
];

const paresMemoria = [
  { conceito: "👤", termo: "TITULAR",       definicao: "Pessoa natural a quem se referem os dados pessoais objeto do tratamento" },
  { conceito: "🏢", termo: "CONTROLADOR",   definicao: "Quem decide sobre as finalidades e meios do tratamento de dados pessoais" },
  { conceito: "⚙️", termo: "OPERADOR",      definicao: "Quem realiza o tratamento de dados em nome do controlador" },
  { conceito: "📬", termo: "ENCARREGADO",   definicao: "Canal de comunicação entre controlador, titulares e a ANPD (DPO)" },
  { conceito: "✅", termo: "CONSENTIMENTO", definicao: "Manifestação livre, informada e inequívoca para tratamento com finalidade determinada" },
  { conceito: "🎭", termo: "ANONIMIZAÇÃO",  definicao: "Processo pelo qual o dado perde a possibilidade de associação a um indivíduo" },
  { conceito: "🔐", termo: "BLOQUEIO",      definicao: "Suspensão temporária de qualquer operação de tratamento do dado pessoal" },
  { conceito: "🏛️", termo: "ANPD",          definicao: "Autoridade nacional responsável por zelar e fiscalizar o cumprimento da LGPD" }
];

const palavrasCaca = ['TITULAR','CONTROLADOR','CONSENTIMENTO','TRATAMENTO','ANPD','OPERADOR','PRIVACIDADE','BLOQUEIO'];

// =============================================
// STORAGE
// =============================================
let progresso = { quiz: null, vf: null, memoria: null, caca: null };

async function carregarProgresso() {
  try {
    const r = await window.storage.get('lgpd-jogos-progresso');
    if (r && r.value) progresso = JSON.parse(r.value);
  } catch(e) { progresso = { quiz: null, vf: null, memoria: null, caca: null }; }
  renderBadges();
}

async function salvarProgresso() {
  try { await window.storage.set('lgpd-jogos-progresso', JSON.stringify(progresso)); } catch(e) {}
}

function renderBadges() {
  const configs = [
    { key: 'quiz',    id: 'badge-quiz',    card: 'card-quiz',
      label: d => d.concluido ? `🏆 ${d.pontos}/100 pts` : `▶ Em progresso: Q${d.idx+1}/10` },
    { key: 'vf',      id: 'badge-vf',      card: 'card-vf',
      label: d => d.concluido ? `🏆 ${d.pontos}/12 acertos` : `▶ Em progresso: ${d.idx+1}/12` },
    { key: 'memoria', id: 'badge-memoria', card: 'card-memoria',
      label: d => d.concluido ? `🏆 Concluído em ${d.tentativas} tent.` : `▶ ${d.pares}/8 pares` },
    { key: 'caca',    id: 'badge-caca',    card: 'card-caca',
      label: d => d.concluido ? `🏆 Todas as palavras!` : `▶ ${d.encontradas}/8 palavras` },
  ];

  configs.forEach(({ key, id, card, label }) => {
    const badge = document.getElementById(id);
    const cardEl = document.getElementById(card);
    const d = progresso[key];
    if (!badge || !cardEl) return;
    if (!d) {
      badge.textContent = 'Não jogado';
      badge.className = 'progresso-badge zerado';
      cardEl.classList.remove('concluido');
    } else {
      badge.textContent = label(d);
      badge.className = 'progresso-badge';
      if (d.concluido) cardEl.classList.add('concluido');
      else cardEl.classList.remove('concluido');
    }
  });
}

// =============================================
// TELAS
// =============================================
function mostrarTela(id) {
  document.querySelectorAll('.tela, #tela-inicio').forEach(t => {
    t.style.display = 'none';
    t.classList.remove('ativa');
  });
  const el = document.getElementById(id);
  el.style.display = 'block';
  el.classList.add('ativa');
  window.scrollTo(0, 0);
}

function voltarInicio() { renderBadges(); mostrarTela('tela-inicio'); }

// =============================================
// QUIZ
// =============================================
let qIdx = 0, qPontos = 0;

function iniciarQuiz() {
  qIdx = 0; qPontos = 0;
  progresso.quiz = { idx: 0, pontos: 0, concluido: false };
  salvarProgresso();
  mostrarTela('tela-quiz');
  renderPergunta();
}

function renderPergunta() {
  const p = perguntasQuiz[qIdx];
  document.getElementById('q-atual').textContent = qIdx + 1;
  document.getElementById('q-pontos').textContent = qPontos;
  document.getElementById('q-num').textContent = `QUESTÃO ${String(qIdx+1).padStart(2,'0')}`;
  document.getElementById('q-texto').textContent = p.texto;
  document.getElementById('q-barra').style.width = (qIdx/10*100)+'%';

  const opcDiv = document.getElementById('q-opcoes');
  opcDiv.innerHTML = '';
  p.opcoes.forEach((op, i) => {
    const btn = document.createElement('button');
    btn.className = 'opcao-btn';
    btn.textContent = String.fromCharCode(65+i) + ') ' + op;
    btn.onclick = () => responderQuiz(i, btn);
    opcDiv.appendChild(btn);
  });

  document.getElementById('q-feedback').className = 'feedback';
  document.getElementById('btn-prox').classList.remove('show');
}

function responderQuiz(idx, btnClicado) {
  const p = perguntasQuiz[qIdx];
  document.querySelectorAll('.opcao-btn').forEach(b => b.disabled = true);
  const fb = document.getElementById('q-feedback');

  if (idx === p.correta) {
    btnClicado.classList.add('correta');
    qPontos += 10;
    document.getElementById('q-pontos').textContent = qPontos;
    fb.className = 'feedback ok show';
    fb.textContent = '✓ Correto! ' + p.explicacao;
  } else {
    btnClicado.classList.add('errada');
    document.querySelectorAll('.opcao-btn')[p.correta].classList.add('correta');
    fb.className = 'feedback err show';
    fb.textContent = '✗ Incorreto. ' + p.explicacao;
  }

  progresso.quiz = { idx: qIdx, pontos: qPontos, concluido: false };
  salvarProgresso();
  document.getElementById('btn-prox').classList.add('show');
  document.getElementById('btn-prox').textContent = qIdx < 9 ? 'Próxima →' : 'Ver Resultado →';
}

function proximaPergunta() {
  qIdx++;
  if (qIdx >= perguntasQuiz.length) {
    progresso.quiz = { idx: 9, pontos: qPontos, concluido: true };
    salvarProgresso();
    mostrarResultado('quiz', qPontos, 100);
    if (qPontos === 100) checkPerfeito();
  } else {
    progresso.quiz = { idx: qIdx, pontos: qPontos, concluido: false };
    salvarProgresso();
    renderPergunta();
  }
}

// =============================================
// VERDADEIRO OU FALSO
// =============================================
let vfIdx = 0, vfPontos = 0, vfOrdem = [];

function iniciarVF() {
  vfIdx = 0; vfPontos = 0;
  vfOrdem = [...afirmacoesVF].sort(() => Math.random() - 0.5);
  progresso.vf = { idx: 0, pontos: 0, concluido: false };
  salvarProgresso();
  mostrarTela('tela-vf');
  renderVF();
}

function renderVF() {
  const a = vfOrdem[vfIdx];
  document.getElementById('vf-atual').textContent = vfIdx + 1;
  document.getElementById('vf-pontos').textContent = vfPontos;
  document.getElementById('vf-barra').style.width = (vfIdx/12*100)+'%';

  const card = document.getElementById('vf-afirmacao');
  card.textContent = a.texto;
  card.setAttribute('data-art', a.art);

  document.getElementById('btn-v').className = 'vf-btn verdadeiro';
  document.getElementById('btn-f').className = 'vf-btn falso';
  document.getElementById('btn-v').disabled = false;
  document.getElementById('btn-f').disabled = false;
  document.getElementById('vf-feedback').className = 'feedback';
  document.getElementById('btn-vf-prox').classList.remove('show');
}

function responderVF(resposta) {
  const a = vfOrdem[vfIdx];
  const btnV = document.getElementById('btn-v');
  const btnF = document.getElementById('btn-f');
  const fb = document.getElementById('vf-feedback');

  btnV.disabled = true;
  btnF.disabled = true;

  if (resposta === a.correto) {
    vfPontos++;
    document.getElementById('vf-pontos').textContent = vfPontos;
    if (resposta) {
      btnV.classList.add('acertou');
      fb.className = 'feedback ok show';
    } else {
      btnF.classList.add('acertou');
      fb.className = 'feedback ok show';
    }
    fb.textContent = '✓ Correto! ' + a.explicacao;
  } else {
    if (resposta) {
      btnV.classList.add('errou');
      btnF.classList.add('acertou');
    } else {
      btnF.classList.add('errou');
      btnV.classList.add('acertou');
    }
    fb.className = 'feedback err show';
    fb.textContent = '✗ Incorreto. ' + a.explicacao;
  }

  progresso.vf = { idx: vfIdx, pontos: vfPontos, concluido: false };
  salvarProgresso();
  document.getElementById('btn-vf-prox').classList.add('show');
  document.getElementById('btn-vf-prox').textContent = vfIdx < 11 ? 'Próxima →' : 'Ver Resultado →';
}

function proximaVF() {
  vfIdx++;
  if (vfIdx >= vfOrdem.length) {
    progresso.vf = { idx: 11, pontos: vfPontos, concluido: true };
    salvarProgresso();
    mostrarResultado('vf', vfPontos, 12);
  } else {
    progresso.vf = { idx: vfIdx, pontos: vfPontos, concluido: false };
    salvarProgresso();
    renderVF();
  }
}

// =============================================
// MEMÓRIA
// =============================================
let memCartas = [], memViradas = [], memPares = 0, memTentativas = 0;

function iniciarMemoria() {
  memCartas = [];
  memViradas = [];
  memPares = 0;
  memTentativas = 0;
  progresso.memoria = { pares: 0, tentativas: 0, concluido: false };
  salvarProgresso();

  const grid = document.getElementById('memoria-grid');
  grid.innerHTML = '';

  const cartas = [];
  paresMemoria.forEach(p => {
    // Mostrar o termo (nome) nos cards de conceito em vez de um emoji
    cartas.push({ termo: p.termo, conteudo: p.termo, tipo: 'conceito' });
    cartas.push({ termo: p.termo, conteudo: p.definicao, tipo: 'definicao' });
  });
  cartas.sort(() => Math.random() - 0.5);

  cartas.forEach((c, i) => {
    const card = document.createElement('div');
    card.className = 'mem-card';
    card.innerHTML = `
      <div class="mem-frente">🃏</div>
      <div class="mem-verso ${c.termo === 'CONSENTIMENTO' ? 'rosa' : ''}">${c.conteudo}</div>
    `;
    card.onclick = () => virarCarta(card, i);
    grid.appendChild(card);
    memCartas.push({ ...c, el: card });
  });

  mostrarTela('tela-memoria');
  renderMemoria();
}

function renderMemoria() {
  document.getElementById('mem-pares').textContent = memPares;
  document.getElementById('mem-tent').textContent = memTentativas;
  document.getElementById('btn-mem-novo').style.display = memPares === 8 ? 'block' : 'none';
}

function virarCarta(card, idx) {
  if (memViradas.length === 2 || card.classList.contains('virado') || card.classList.contains('par')) return;

  card.classList.add('virado');
  memViradas.push({ idx, card });

  if (memViradas.length === 2) {
    memTentativas++;
    const [c1, c2] = memViradas;
    const p1 = memCartas[c1.idx];
    const p2 = memCartas[c2.idx];

    if (p1.termo === p2.termo) {
      setTimeout(() => {
        c1.card.classList.add('par');
        c2.card.classList.add('par');
        memPares++;
        memViradas = [];
        renderMemoria();
        if (memPares === 8) {
          progresso.memoria = { pares: 8, tentativas: memTentativas, concluido: true };
          salvarProgresso();
        }
      }, 600);
    } else {
      setTimeout(() => {
        c1.card.classList.remove('virado');
        c2.card.classList.remove('virado');
        memViradas = [];
      }, 1000);
    }
  }

  progresso.memoria = { pares: memPares, tentativas: memTentativas, concluido: false };
  salvarProgresso();
  renderMemoria();
}

// =============================================
// CAÇA-PALAVRAS
// =============================================
let cacaGrid = [], cacaEncontradas = [], cacaSelecionadas = [];
let isDraggingCaca = false;
let startCellCaca = null;

function iniciarCaca() {
  cacaEncontradas = [];
  cacaSelecionadas = [];
  isDraggingCaca = false;
  startCellCaca = null;
  progresso.caca = { encontradas: 0, concluido: false };
  salvarProgresso();

  const gridEl = document.getElementById('caca-grid');
  const listaEl = document.getElementById('palavras-lista');
  gridEl.innerHTML = '';
  listaEl.innerHTML = '';

  // Gerar grid 15x15 para acomodar palavras longas (CONSENTIMENTO tem 13 letras)
  cacaGrid = Array(15).fill().map(() => Array(15).fill(''));
  palavrasCaca.forEach(palavra => {
    let placed = false;
    let attempts = 0;
    while (!placed && attempts < 200) {
      const dir = Math.random() < 0.5 ? 'h' : 'v';
      const row = Math.floor(Math.random() * 15);
      const col = Math.floor(Math.random() * 15);
      if (podeColocar(palavra, row, col, dir)) {
        colocarPalavra(palavra, row, col, dir);
        placed = true;
      }
      attempts++;
    }
  });

  // Preencher vazios
  for (let r = 0; r < 15; r++) {
    for (let c = 0; c < 15; c++) {
      if (!cacaGrid[r][c]) cacaGrid[r][c] = String.fromCharCode(65 + Math.floor(Math.random() * 26));
    }
  }

  // Render grid
  gridEl.style.gridTemplateColumns = 'repeat(15, 1fr)';
  for (let r = 0; r < 15; r++) {
    for (let c = 0; c < 15; c++) {
      const cell = document.createElement('div');
      cell.className = 'caca-cell';
      cell.textContent = cacaGrid[r][c];
      
      // Eventos Mouse
      cell.onmousedown = (e) => startDrag(cell, r, c, e);
      cell.onmouseenter = (e) => dragEnter(cell, r, c, e);
      cell.onmouseup = () => endDrag();
      
      // Eventos Touch (Mobile)
      cell.addEventListener('touchstart', (e) => {
        e.preventDefault();
        startDrag(cell, r, c, e);
      }, {passive: false});
      
      gridEl.appendChild(cell);
    }
  }
  
  // Evento touchmove na grade toda para não perder o rastreio do dedo
  gridEl.addEventListener('touchmove', e => {
    if (!isDraggingCaca) return;
    e.preventDefault();
    const touch = e.touches[0];
    const elem = document.elementFromPoint(touch.clientX, touch.clientY);
    if (elem && elem.classList.contains('caca-cell')) {
      const allCells = Array.from(gridEl.children);
      const index = allCells.indexOf(elem);
      if (index !== -1) {
        const r = Math.floor(index / 15);
        const c = index % 15;
        dragEnter(elem, r, c, e);
      }
    }
  }, {passive: false});
  
  gridEl.addEventListener('touchend', () => endDrag());

  // Interromper drag se o mouse sair da tela ou clicar fora
  document.addEventListener('mouseup', endDragMudaFora);

  // Render lista
  palavrasCaca.forEach(p => {
    const tag = document.createElement('div');
    tag.className = 'palavra-tag';
    tag.textContent = p;
    listaEl.appendChild(tag);
  });

  mostrarTela('tela-caca');
  renderCaca();
}

function endDragMudaFora() {
  if (isDraggingCaca) endDrag();
}

function podeColocar(palavra, row, col, dir) {
  for (let i = 0; i < palavra.length; i++) {
    const r = dir === 'v' ? row + i : row;
    const c = dir === 'h' ? col + i : col;
    if (r >= 15 || c >= 15) return false;
    if (cacaGrid[r][c] && cacaGrid[r][c] !== palavra[i]) return false; // Permite o cruzamento de palavras na mesma letra
  }
  return true;
}

function colocarPalavra(palavra, row, col, dir) {
  for (let i = 0; i < palavra.length; i++) {
    const r = dir === 'v' ? row + i : row;
    const c = dir === 'h' ? col + i : col;
    cacaGrid[r][c] = palavra[i];
  }
}

function startDrag(cell, r, c, e) {
  if (e && e.type === 'mousedown' && e.button !== 0) return; // apenas click esquerdo
  isDraggingCaca = true;
  startCellCaca = { r, c, cell };
  limparSelecao();
  cacaSelecionadas.push({ r, c, cell });
  cell.classList.add('selecionada');
}

function dragEnter(cell, r, c, e) {
  if (!isDraggingCaca || !startCellCaca) return;
  
  const r0 = startCellCaca.r;
  const c0 = startCellCaca.c;
  
  // Limpar a seleção anterior enquanto arrasta
  cacaSelecionadas.forEach(s => s.cell.classList.remove('selecionada'));
  cacaSelecionadas = [];
  
  const dr = r - r0;
  const dc = c - c0;
  
  const steps = Math.max(Math.abs(dr), Math.abs(dc));
  if (steps === 0) {
    cacaSelecionadas.push(startCellCaca);
    startCellCaca.cell.classList.add('selecionada');
    return;
  }
  
  // Apenas retas perfeitas (horizontal, vertical, diagonal)
  if (Math.abs(dr) !== Math.abs(dc) && dr !== 0 && dc !== 0) {
    cacaSelecionadas.push(startCellCaca);
    startCellCaca.cell.classList.add('selecionada');
    return;
  }
  
  const stepR = dr / steps;
  const stepC = dc / steps;
  
  const gridCells = document.getElementById('caca-grid').children;
  
  for (let i = 0; i <= steps; i++) {
    const curR = r0 + i * stepR;
    const curC = c0 + i * stepC;
    const curCell = gridCells[curR * 15 + curC];
    
    if (curCell) {
      cacaSelecionadas.push({ r: curR, c: curC, cell: curCell });
      curCell.classList.add('selecionada');
    }
  }
}

function endDrag() {
  if (!isDraggingCaca) return;
  isDraggingCaca = false;
  
  if (cacaSelecionadas.length === 0) return;

  const palavra = cacaSelecionadas.map(s => cacaGrid[s.r][s.c]).join('');
  const palavraRev = palavra.split('').reverse().join('');

  if (palavrasCaca.includes(palavra) || palavrasCaca.includes(palavraRev)) {
    const encontrada = palavrasCaca.includes(palavra) ? palavra : palavraRev;
    if (!cacaEncontradas.includes(encontrada)) {
      cacaEncontradas.push(encontrada);
      cacaSelecionadas.forEach(s => s.cell.classList.add('encontrada'));
      atualizarLista();
    }
  }
  
  limparSelecao();
}

function limparSelecao() {
  cacaSelecionadas.forEach(s => s.cell.classList.remove('selecionada'));
  cacaSelecionadas = [];
}

function atualizarLista() {
  const tags = document.querySelectorAll('.palavra-tag');
  tags.forEach(tag => {
    if (cacaEncontradas.includes(tag.textContent)) {
      tag.classList.add('achada');
    }
  });
  renderCaca();
}

function renderCaca() {
  document.getElementById('caca-count').textContent = cacaEncontradas.length + '/8';
  if (cacaEncontradas.length === 8) {
    progresso.caca = { encontradas: 8, concluido: true };
    salvarProgresso();
  } else {
    progresso.caca = { encontradas: cacaEncontradas.length, concluido: false };
    salvarProgresso();
  }
}

// =============================================
// RESULTADO
// =============================================
function mostrarResultado(jogo, pontos, max) {
  const nota = Math.round((pontos / max) * 100);
  const estrelas = '⭐'.repeat(Math.ceil(nota / 20));

  document.getElementById('res-estrelas').textContent = estrelas;
  document.getElementById('res-nota').textContent = nota;
  document.getElementById('res-label').textContent = nota >= 80 ? 'Excelente!' : nota >= 60 ? 'Bom!' : 'Precisa melhorar';
  document.getElementById('res-msg').textContent = nota === 100 ? 'Perfeito! Você dominou a LGPD!' : `Você acertou ${pontos} de ${max}. Continue estudando a lei!`;

  mostrarTela('tela-resultado');
}

function reiniciarJogo() {
  progresso = { quiz: null, vf: null, memoria: null, caca: null };
  salvarProgresso();
  renderBadges();
  mostrarTela('tela-inicio');
}

function checkPerfeito() {
  // Placeholder para alguma ação especial
}

// =============================================
// INICIALIZAÇÃO
// =============================================
carregarProgresso();