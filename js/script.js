const WHATSAPP_NUMBER = "5534996980050";

/* ---------------- TEMA (claro/escuro) ---------------- */
(function initTheme(){
  const saved = localStorage.getItem("monetaria-theme") || "dark";
  applyTheme(saved);
  const toggle = document.getElementById("themeToggle");
  if(toggle){
    toggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
      applyTheme(current === "light" ? "dark" : "light");
    });
  }
  function applyTheme(theme){
    if(theme === "light"){
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    localStorage.setItem("monetaria-theme", theme);
    const btn = document.getElementById("themeToggle");
    if(btn) btn.textContent = theme === "light" ? "☀️" : "🌙";
  }
})();

/* ---------------- MODALIDADES ---------------- */
const A_CONFIRMAR = "A confirmar — chama no WhatsApp";

const modalidades = [
  { nome: "Peteca", icon: "🏸",
    resumo: "A peteca reúne pessoas de todos os níveis, desde quem nunca jogou até quem quer representar a Monetária nas quadras.",
    conquistas: [["🥈", "Atual Vice-Campeão Masculino — CIA"]],
    equipe: [["Treinador", "Carlos Muzzi"], ["Coordenador", "Lucas"]],
    horarios: ["Sexta • 20h", "Sábado • 11h"] },

  { nome: "Judô", icon: "🥋",
    resumo: "No judô, ninguém precisa chegar sabendo. Aqui a gente aprende junto, evolui junto e cria laços que vão muito além do tatame. A disciplina transforma esforço em evolução.",
    conquistas: [["🥇", "Atual Campeão Feminino — Olimpíada UFU"], ["🥈", "Atual Vice-Campeão Masculino — Olimpíada UFU"]],
    equipe: [["Sensei", "Pablo"], ["Coordenadora", "Mafê"]],
    horarios: ["Quinta • 21h", "Sábado • 16h"],
    obs: "Treinos alternados semanalmente." },

  { nome: "Handebol", icon: "🤾",
    resumo: "O handebol é para quem gosta de jogo intenso, resenha no G8 depois do jogo e uma equipe que joga junto dentro e fora da quadra. Se você quer fazer parte disso, seu lugar é aqui.",
    conquistas: [["🥈", "Atual Vice-Campeão Masculino — Olimpíada UFU"], ["🥉", "Atual Terceiro Lugar Feminino — CIA e Olimpíadas UFU"]],
    equipe: [["Treinador", "Schubert"], ["Coordenador", "Luiz"]],
    horarios: ["Masculino • Domingo 11h", "Feminino • Domingo 10h"] },

  { nome: "Basquete", icon: "🏀",
    resumo: "No basquete você encontra uma equipe que joga unida, evolui a cada treino e faz qualquer novo integrante se sentir parte do time desde o primeiro dia.",
    conquistas: [["🥉", "Atual Terceiro Lugar Feminino — CIA"]],
    equipe: [["Treinador", "Bruno"], ["Coordenador", "Lorenzo"]],
    horarios: ["Masculino • Sábado 13h", "Feminino • Sábado 15h"] },

  { nome: "Atletismo", icon: "🏃",
    resumo: "No atletismo não importa se você já compete ou quer começar agora. Seja na pista ou na rua, aqui você tem uma equipe pronta para treinar e evoluir.",
    conquistas: [["🥇", "Atual Campeão Masculino — Olimpíadas UFU"], ["🥉", "Atual Terceiro Feminino — Olimpíadas UFU"]],
    equipe: [["Treinador", "Du"], ["Coordenador", "Naoki"]],
    horarios: ["Quarta • 20h", "Sábado • 10h"] },

  { nome: "Natação", icon: "🏊",
    resumo: "Nunca nadou? Não importa. Aqui você aprende no seu ritmo, evolui a cada treino e faz parte de uma família dentro e fora da piscina.",
    conquistas: [["🥉", "Atual Terceiro Lugar Feminino — Olimpíadas UFU"]],
    equipe: [["Treinadora", "Tiene"], ["Coordenador", "Luiz"]],
    horarios: ["Terça • 21h", "Sábado • 10h"] },

  { nome: "Jiu-Jitsu", icon: "🥋",
    resumo: "O respeito vem antes da força. Aqui você encontra uma equipe que acolhe, ensina e incentiva cada integrante a evoluir no seu próprio ritmo.",
    conquistas: [["🥉", "Atual Terceiro Lugar Feminino — CIA"]],
    equipe: [["Sensei", "João Marchini"], ["Coordenadora", "Mafê"]],
    horarios: ["Quinta • 21h", "Sábado • 15h"],
    obs: "Treinos alternados semanalmente." },

  { nome: "Xadrez", icon: "♟️",
    resumo: "Se você já joga xadrez e tem vontade de representar a Monetária nas competições universitárias, entre em contato com a gente. Estamos em busca de novos enxadristas para fortalecer nosso time.",
    equipe: [["Coordenador", "Lucas"]] },

  { nome: "Tênis de Mesa", icon: "🏓",
    resumo: "Se você tem reflexos rápidos, ou simplesmente vontade de aprender, o tênis de mesa da Monetária é o lugar certo. Venha treinar, evoluir e fazer parte da nossa família.",
    conquistas: [["🥈", "Atual Vice-Campeão Feminino — Olimpíadas UFU"]],
    equipe: [["Coordenador", "Lucas"]],
    horarios: ["Quarta • 19h"] },

  { nome: "Tênis de Campo", icon: "🎾",
    resumo: "Não importa se você nunca pegou em uma raquete ou já joga há anos. O importante é ter vontade de aprender, evoluir e fazer parte da nossa família.",
    conquistas: [["🥈", "Atual Vice-Campeão — Olimpíadas UFU"]],
    equipe: [["Coordenador", "Naoki"]] },

  { nome: "Futsal", icon: "🥅",
    resumo: "No futsal, teu escudo é minha honra e o meu amor. Nós jogamos por quem está ao nosso lado e por todos que cantam na arquibancada.",
    equipe: [["Técnico", "Raphael"], ["Coordenador", "Gordo"]],
    horarios: ["Masculino • Quarta 21h", "Masculino • Sábado 11h", "Feminino • Sábado 14h", "Feminino • Domingo 10h"] },

  { nome: "Futebol de Campo", icon: "⚽",
    resumo: "Sozinho ninguém vence um jogo. Aqui cada passe começa com a confiança no companheiro e termina com uma equipe comemorando junta.",
    generos: ["m"],
    equipe: [["Coordenador", "Gordo"]] },

  { nome: "Vôlei", icon: "🏐",
    resumo: "O vôlei é mais do que treinos e jogos. É um time que cresce junto, se apoia dentro de quadra e transforma cada treino em uma oportunidade de evoluir e fazer novas amizades.",
    conquistas: [["🥈", "Atual Vice-Campeão Masculino — Olimpíadas UFU"]],
    equipe: [["Treinador", "Sérgio"], ["Coordenador", "Lorenzo"]],
    horarios: ["Masculino • Quinta 21h", "Masculino • Sábado 12h", "Feminino • Sábado 10h", "Feminino • Sábado 12h"] },

  { nome: "FIFA", icon: "🎮",
    resumo: "Se você manda bem no FIFA e tem vontade de representar a Monetária nas competições universitárias, entre em contato com a gente. Estamos em busca de novos craques.",
    conquistas: [["🥇", "Atual Campeão Feminino — Olimpíadas UFU"]],
    equipe: [["Coordenador", "Ivan"]] },
];

const grid = document.getElementById("modalidadesGrid");
if(grid){
  modalidades.forEach(m => {
    const card = document.createElement("div");
    card.className = "modalidade-card";
    const gens = m.generos || ["m", "f"];
    const partes = [];
    if(gens.includes("m")) partes.push('<span class="g-m">&#9794; Masculino</span>');
    if(gens.includes("f")) partes.push('<span class="g-f">&#9792; Feminino</span>');
    const generoHTML = partes.join('<span class="g-sep">&bull;</span>');

    card.innerHTML = `
      <div class="modalidade-icon">${m.icon}</div>
      <h3>${m.nome}</h3>
      <div class="modalidade-genero">${generoHTML}</div>
      <span class="ver-treinos">Ver treinos &rarr;</span>`;
    card.addEventListener("click", () => openModalidade(m));
    grid.appendChild(card);
  });
}

const modalOverlay = document.getElementById("modalOverlay");
function openModalidade(m){
  document.getElementById("modalIcon").textContent = m.icon;
  document.getElementById("modalTitle").textContent = m.nome;
  document.getElementById("modalResumo").textContent = m.resumo;

  // Conquistas (só aparece quando a modalidade tem)
  const conqBloco = document.getElementById("modalConquistasBloco");
  const conqLista = document.getElementById("modalConquistas");
  conqLista.textContent = "";
  if(m.conquistas && m.conquistas.length){
    m.conquistas.forEach(([medalha, texto]) => {
      const li = document.createElement("li");
      const med = document.createElement("span");
      med.className = "medalha";
      med.textContent = medalha;
      li.append(med, document.createTextNode(texto));
      conqLista.appendChild(li);
    });
    conqBloco.hidden = false;
  } else {
    conqBloco.hidden = true;
  }

  // Equipe (treinador / coordenador)
  const eqBloco = document.getElementById("modalEquipeBloco");
  const eqLista = document.getElementById("modalEquipe");
  eqLista.textContent = "";
  if(m.equipe && m.equipe.length){
    m.equipe.forEach(([cargo, nome]) => {
      const item = document.createElement("div");
      item.className = "equipe-item";
      const c = document.createElement("span");
      c.textContent = cargo;
      const n = document.createElement("strong");
      n.textContent = nome;
      item.append(c, n);
      eqLista.appendChild(item);
    });
    eqBloco.hidden = false;
  } else {
    eqBloco.hidden = true;
  }

  // Horários
  const hor = document.getElementById("modalHorarios");
  hor.textContent = "";
  if(m.horarios && m.horarios.length){
    m.horarios.forEach(h => {
      const chip = document.createElement("span");
      chip.className = "horario-chip";
      if(/^Masculino/.test(h)) chip.classList.add("horario-m");
      else if(/^Feminino/.test(h)) chip.classList.add("horario-f");
      chip.textContent = h;
      hor.appendChild(chip);
    });
    if(m.obs){
      const obs = document.createElement("p");
      obs.className = "horario-obs";
      obs.textContent = m.obs;
      hor.appendChild(obs);
    }
  } else {
    const vazio = document.createElement("p");
    vazio.className = "horario-obs";
    vazio.textContent = A_CONFIRMAR;
    hor.appendChild(vazio);
  }

  const texto = encodeURIComponent(`Olá! Tenho interesse na modalidade de ${m.nome} da Monetária 🔵🔴`);
  document.getElementById("modalWhatsapp").href = `https://wa.me/${WHATSAPP_NUMBER}?text=${texto}`;
  openOverlay(modalOverlay);
}

/* ---------------- GESTÃO ---------------- */
const diretorias = [
  { nome: "Presidência", icon: "👑", foto: "imagens/diretorias/presidencia.JPG.jpeg", desc: "Direção geral da atlética e representação institucional junto à universidade, parceiros e outras atléticas." },
  { nome: "Administrativo", icon: "📋", foto: "imagens/diretorias/administrativo.JPG.jpeg", desc: "Organização interna da gestão: reuniões, documentos, processos e o funcionamento do dia a dia da atlética." },
  { nome: "Esportivo", icon: "🏅", foto: "imagens/diretorias/esportivo.JPEG", desc: "Coordenação de todas as modalidades, treinos, atletas e a participação da Monetária nas competições." },
  { nome: "Eventos", icon: "🎉", foto: "imagens/diretorias/eventos.PNG", desc: "Organização das festas, bailes e ações que agitam a atlética durante o ano todo." },
  { nome: "Financeiro", icon: "💰", foto: "imagens/diretorias/financeiro.JPG.jpeg", desc: "Gestão de mensalidades de sócios, patrocínios, orçamentos e todo o caixa da atlética." },
  { nome: "Marketing", icon: "📣", foto: "imagens/diretorias/marketing.JPG.jpeg", desc: "Redes sociais, identidade visual, criação de conteúdo e divulgação de tudo que a Monetária faz." },
  { nome: "Patrimônio", icon: "📦", foto: "imagens/diretorias/patrimonio.JPEG", desc: "Cuidado com os materiais, uniformes, equipamentos e todo o patrimônio da atlética." },
  { nome: "Produtos", icon: "👕", foto: "imagens/diretorias/produtos.JPG.jpeg", desc: "Criação e venda dos produtos da Monetária: camisas, moletons, uniformes e coleções." },
  { nome: "Social", icon: "🤝", foto: "imagens/diretorias/social.JPG.jpeg", desc: "Integração da galera, ações sociais e o relacionamento da atlética com sócios e a comunidade acadêmica." },
];

const diretoriasGrid = document.getElementById("diretoriasGrid");
if(diretoriasGrid){
  diretorias.forEach(d => {
    const card = document.createElement("div");
    card.className = "diretoria-card";
    card.innerHTML = `
      <div class="diretoria-icon">${d.icon}</div>
      <h4>${d.nome}</h4>
      <p>${d.desc}</p>
      <span class="ver-foto">📸 Ver a diretoria</span>`;
    card.addEventListener("click", () => openGestao(d));
    diretoriasGrid.appendChild(card);
  });
}

const gestaoOverlay = document.getElementById("gestaoOverlay");
function openGestao(d){
  const foto = document.getElementById("gestaoFoto");
  // Placeholder: enquanto não houver foto real, mostra a logo.
  foto.src = d.foto || "imagens/logo-web.png";
  foto.classList.toggle("is-placeholder", !d.foto);
  document.getElementById("gestaoFotoNote").textContent = d.foto
    ? "" : "📷 Foto ilustrativa — em breve a foto real da diretoria aqui.";
  document.getElementById("gestaoTitle").textContent = d.nome;
  openOverlay(gestaoOverlay);
}

/* ---------------- OVERLAYS (abrir/fechar) ---------------- */
function openOverlay(overlay){
  if(!overlay) return;
  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
}
function closeOverlays(){
  document.querySelectorAll(".modal-overlay.active").forEach(o => o.classList.remove("active"));
  document.body.style.overflow = "";
}
document.querySelectorAll(".modal-overlay").forEach(overlay => {
  overlay.addEventListener("click", (e) => { if(e.target === overlay) closeOverlays(); });
});
document.querySelectorAll("[data-close]").forEach(btn => btn.addEventListener("click", closeOverlays));
document.addEventListener("keydown", (e) => { if(e.key === "Escape") closeOverlays(); });

/* ---------------- NAV MOBILE ---------------- */
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
if(navToggle && navLinks){
  navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));
}

/* ---------------- FORMULÁRIOS (Formspree) ---------------- */
/* Vale para o formulário de contato e o de inscrição do processo seletivo. */
document.querySelectorAll("form.contato-form").forEach(form => {
  const formNote = form.querySelector(".form-note");
  const submitBtn = form.querySelector('button[type="submit"]');
  const okMsg = form.dataset.okMsg || "✅ Mensagem enviada! Logo a gente responde.";

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if(formNote){ formNote.className = "form-note"; formNote.textContent = "Enviando..."; }
    if(submitBtn) submitBtn.disabled = true;

    try {
      const resposta = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { "Accept": "application/json" }
      });

      if(resposta.ok){
        form.reset();
        if(formNote){ formNote.classList.add("form-ok"); formNote.textContent = okMsg; }
      } else {
        const dados = await resposta.json().catch(() => ({}));
        const msg = dados.errors ? dados.errors.map(x => x.message).join(" ") : "";
        if(formNote){ formNote.classList.add("form-erro"); formNote.textContent = "❌ Não deu pra enviar" + (msg ? ": " + msg : ". Tente de novo ou chame no WhatsApp."); }
      }
    } catch(err){
      if(formNote){ formNote.classList.add("form-erro"); formNote.textContent = "❌ Sem conexão. Tente de novo ou chame a gente no WhatsApp."; }
    } finally {
      if(submitBtn) submitBtn.disabled = false;
    }
  });
});

/* ---------------- CAMPEÃ GERAL: fogos de artifício e confete ----------------
   Só roda onde existe <canvas id="fogos"> (olimpiadas.html).
   - Ao entrar: chuva de confete + uma sequência de fogos com um final mais forte.
   - Botão #maisFogos solta outra sequência; clicar no hero solta um fogo ali.
   - Quem pediu "menos movimento" no sistema não recebe a sequência automática.
   - O desenho para sozinho quando não sobra nenhuma faísca (não gasta bateria). */
(function initFogos(){
  const canvas = document.getElementById("fogos");
  if(!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");
  const reduzir = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const coresFogo = ["#f7c948", "#fff3b0", "#d62828", "#ff6b6b", "#7aa2f0", "#ffffff"];
  const coresConfete = ["#f7c948", "#fff3b0", "#d62828", "#2952a3", "#ffffff"];
  const rand = (a, b) => a + Math.random() * (b - a);
  const sorteia = lista => lista[Math.floor(Math.random() * lista.length)];

  let W = 0, H = 0;
  let foguetes = [], faiscas = [], confetes = [];
  let rodando = false, ultimo = 0, tempo = 0;

  function ajusta(){
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  ajusta();
  window.addEventListener("resize", ajusta);
  const celular = () => W < 600;

  function lancar(x, alvoY){
    foguetes.push({
      x: (typeof x === "number") ? x : rand(W * 0.15, W * 0.85),
      y: H + 10,
      vx: rand(-0.7, 0.7),
      vy: -rand(H * 0.016, H * 0.021) - 6,
      alvoY: (typeof alvoY === "number") ? alvoY : rand(H * 0.12, H * 0.45),
      cor: sorteia(coresFogo)
    });
    inicia();
  }

  function explode(fx, fy, cor){
    const n = celular() ? 46 : 78;
    for(let i = 0; i < n; i++){
      const ang = (Math.PI * 2 * i) / n + rand(-0.06, 0.06);
      const vel = rand(1.6, celular() ? 4.6 : 6.2);
      faiscas.push({
        x: fx, y: fy, px: fx, py: fy,
        vx: Math.cos(ang) * vel,
        vy: Math.sin(ang) * vel,
        vida: 1,
        decai: rand(0.011, 0.02),
        cor: Math.random() < 0.75 ? cor : sorteia(coresFogo)
      });
    }
  }

  function chuvaDeConfete(qtd){
    for(let i = 0; i < qtd; i++){
      confetes.push({
        x: rand(0, W), y: rand(-H * 0.4, -10),
        vx: rand(-0.8, 0.8), vy: rand(1.6, 3.4),
        rot: rand(0, Math.PI), vrot: rand(-0.12, 0.12),
        w: rand(6, 10), h: rand(10, 16),
        fase: rand(0, Math.PI * 2),
        cor: sorteia(coresConfete)
      });
    }
    inicia();
  }

  function sequencia(qtd){
    for(let i = 0; i < qtd; i++){
      setTimeout(() => lancar(), i * 380 + rand(0, 220));
    }
    // final: vários juntos
    setTimeout(() => {
      for(let k = 0; k < 4; k++) setTimeout(() => lancar(), k * 110);
    }, qtd * 380 + 350);
  }

  function inicia(){
    if(rodando) return;
    rodando = true;
    ultimo = performance.now();
    requestAnimationFrame(quadro);
  }

  function quadro(agora){
    const f = Math.min((agora - ultimo) / 16.67, 3); // normaliza para 60 quadros/s
    ultimo = agora;
    tempo += f;
    ctx.clearRect(0, 0, W, H);

    // confete (cor sólida)
    ctx.globalCompositeOperation = "source-over";
    for(let i = confetes.length - 1; i >= 0; i--){
      const c = confetes[i];
      c.x += (c.vx + Math.sin(tempo * 0.05 + c.fase) * 0.7) * f;
      c.y += c.vy * f;
      c.rot += c.vrot * f;
      if(c.y > H + 20){ confetes.splice(i, 1); continue; }
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.fillStyle = c.cor;
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h * Math.abs(Math.cos(c.rot))); // "gira" no ar
      ctx.restore();
    }

    // fogos (cores somam e brilham)
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";
    for(let i = foguetes.length - 1; i >= 0; i--){
      const r = foguetes[i];
      const ox = r.x, oy = r.y;
      r.x += r.vx * f;
      r.y += r.vy * f;
      r.vy += 0.12 * f;
      ctx.strokeStyle = r.cor;
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(ox, oy + 8); ctx.lineTo(r.x, r.y); ctx.stroke();
      if(r.y <= r.alvoY || r.vy >= -1){
        explode(r.x, r.y, r.cor);
        foguetes.splice(i, 1);
      }
    }
    for(let i = faiscas.length - 1; i >= 0; i--){
      const s = faiscas[i];
      s.px = s.x; s.py = s.y;
      s.vx *= Math.pow(0.985, f);
      s.vy = s.vy * Math.pow(0.985, f) + 0.055 * f; // gravidade
      s.x += s.vx * f;
      s.y += s.vy * f;
      s.vida -= s.decai * f;
      if(s.vida <= 0){ faiscas.splice(i, 1); continue; }
      ctx.globalAlpha = Math.max(s.vida, 0);
      ctx.strokeStyle = s.cor;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(s.px, s.py); ctx.lineTo(s.x, s.y); ctx.stroke();
    }
    ctx.globalAlpha = 1;

    if(foguetes.length || faiscas.length || confetes.length){
      requestAnimationFrame(quadro);
    } else {
      rodando = false;
      ctx.clearRect(0, 0, W, H);
    }
  }

  // ao entrar na página
  if(!reduzir){
    setTimeout(() => {
      chuvaDeConfete(celular() ? 70 : 130);
      sequencia(celular() ? 7 : 10);
    }, 450);
  }

  // botão "Soltar mais fogos" (funciona sempre: a pessoa pediu)
  const botao = document.getElementById("maisFogos");
  if(botao){
    botao.addEventListener("click", e => {
      e.stopPropagation();
      chuvaDeConfete(celular() ? 40 : 70);
      sequencia(celular() ? 5 : 7);
    });
  }

  // clicar no hero solta um fogo naquele ponto
  const hero = document.querySelector(".camp-hero");
  if(hero){
    hero.addEventListener("click", e => {
      if(e.target.closest("a, button")) return;
      lancar(e.clientX, e.clientY);
    });
  }
})();

/* ---------------- CAMPEÃ GERAL: arte inclina acompanhando o mouse ---------------- */
(function initInclinaArte(){
  const wrap = document.querySelector(".camp-poster-wrap");
  if(!wrap) return;
  const arte = wrap.querySelector(".camp-poster");
  const temMouse = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduzir = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!arte || !temMouse || reduzir) return;
  wrap.addEventListener("mousemove", e => {
    const r = wrap.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    arte.style.setProperty("--ry", (x * 14).toFixed(2) + "deg");
    arte.style.setProperty("--rx", (-y * 14).toFixed(2) + "deg");
  });
  wrap.addEventListener("mouseleave", () => {
    arte.style.setProperty("--ry", "0deg");
    arte.style.setProperty("--rx", "0deg");
  });
})();

/* ---------------- Números que contam ao aparecer na tela ----------------
   <strong data-conta="16">16</strong>: o HTML já traz o número final
   (é o que fica se o JS não rodar); ao aparecer, ele conta de 0 até lá. */
(function initContadores(){
  const els = document.querySelectorAll("[data-conta]");
  if(!els.length || !("IntersectionObserver" in window)) return;
  const reduzir = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduzir) return;
  const anima = el => {
    const alvo = parseInt(el.getAttribute("data-conta"), 10);
    if(isNaN(alvo)) return;
    const inicio = performance.now(), duracao = 1500;
    const passo = agora => {
      const p = Math.min((agora - inicio) / duracao, 1);
      const suave = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(alvo * suave));
      if(p < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  };
  const obs = new IntersectionObserver(entradas => {
    entradas.forEach(en => {
      if(en.isIntersecting){ anima(en.target); obs.unobserve(en.target); }
    });
  }, { threshold: 0.6 });
  els.forEach(el => obs.observe(el));
})();

/* ---------------- CONTAGEM REGRESSIVA (qualquer evento) ----------------
   A data fica só no HTML (sempre com o fuso de Brasília, -03:00):
   - Contagem completa:
       <div class="ps-countdown" data-countdown="2026-10-30T00:00:00-03:00"
            data-aviso="idDoTextoDeBaixo" data-fim="Texto quando acabar" hidden>
         ... [data-d] [data-h] [data-m] [data-s] ...
       </div>
   - Só os dias (ex.: card da página inicial):
       <strong data-dias-ate="2026-10-30T00:00:00-03:00" data-fim="Começou!">em breve</strong>
*/
function prazoEmMs(texto){
  let t = new Date(texto).getTime();
  if(!isNaN(t)) return t;
  // navegadores antigos: lê "AAAA-MM-DDTHH:MM(:SS)-03:00" na mão
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?(?:([+-])(\d{2}):?(\d{2}))?/.exec(texto || "");
  if(!m) return NaN;
  t = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0));
  if(m[7]){
    const fuso = (+m[8] * 60 + +m[9]) * 60000;
    t += (m[7] === "-" ? fuso : -fuso);
  }
  return t;
}

(function initCountdowns(){
  const dois = n => (n < 10 ? "0" : "") + n;

  // contagem completa (dias, horas, min, seg)
  const caixas = document.querySelectorAll("[data-countdown]");
  for(let k = 0; k < caixas.length; k++){
    const box = caixas[k];
    const alvo = prazoEmMs(box.getAttribute("data-countdown"));
    if(isNaN(alvo)) continue; // data inválida: continua escondida
    const campos = [
      box.querySelector("[data-d]"),
      box.querySelector("[data-h]"),
      box.querySelector("[data-m]"),
      box.querySelector("[data-s]")
    ];
    const aviso = document.getElementById(box.getAttribute("data-aviso") || "");
    const fim = box.getAttribute("data-fim");
    let timer = null;

    const mostrar = valores => {
      for(let i = 0; i < campos.length; i++){
        if(campos[i]) campos[i].textContent = valores[i];
      }
    };

    const tick = () => {
      let diff = Math.floor((alvo - Date.now()) / 1000);
      if(diff <= 0){
        box.classList.add("encerrado");
        mostrar(["00", "00", "00", "00"]);
        if(aviso && fim) aviso.textContent = fim;
        if(timer) clearInterval(timer);
        return false;
      }
      const d = Math.floor(diff / 86400); diff -= d * 86400;
      const h = Math.floor(diff / 3600);  diff -= h * 3600;
      const m = Math.floor(diff / 60);
      const s = diff - m * 60;
      mostrar([dois(d), dois(h), dois(m), dois(s)]);
      return true;
    };

    const continua = tick();
    box.hidden = false; // só aparece depois de ter os números certos
    if(continua) timer = setInterval(tick, 1000);
  }

  // só os dias que faltam
  const dias = document.querySelectorAll("[data-dias-ate]");
  for(let k = 0; k < dias.length; k++){
    const el = dias[k];
    const alvo = prazoEmMs(el.getAttribute("data-dias-ate"));
    if(isNaN(alvo)) continue;
    const fim = el.getAttribute("data-fim") || "Já começou!";
    let timer = null;
    const atualiza = () => {
      const ms = alvo - Date.now();
      if(ms <= 0){
        el.textContent = fim;
        if(timer) clearInterval(timer);
        return false;
      }
      // mesmo arredondamento da contagem completa (dias inteiros que faltam)
      const n = Math.floor(ms / 86400000);
      el.textContent = n === 0 ? "É amanhã!" : (n === 1 ? "1 dia" : n + " dias");
      return true;
    };
    if(atualiza()) timer = setInterval(atualiza, 60000);
  }
})();
