{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const estado = { perfil: null, r: {}, culto: null, nota: null };

// Escolha de perfil
$("#perfis").innerHTML = GRUPO.map(p => `<button type="button" class="perfil" data-p="${p}" aria-pressed="false"><strong>${PERFIS[p].card || PERFIS[p].nome}</strong><span>${PERFIS[p].desc}</span></button>`).join("");
$("#perfis").addEventListener("click", e => {
  const b = e.target.closest(".perfil"); if (!b) return;
  estado.perfil = b.dataset.p; estado.r = {};
  document.querySelectorAll(".perfil").forEach(x => x.setAttribute("aria-pressed", x === b));
  render();
  $("#form").hidden = false;
  $("#form").scrollIntoView({ behavior: "smooth", block: "start" });
});

const notaHTML = (id, na) => `<div class="notas" data-id="${id}">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-v="${n}" aria-pressed="false" aria-label="Nota ${n}">${n}</button>`).join("")}</div>
  <div class="escala"><span>Ruim</span><span>Excelente</span></div>${na ? `<button type="button" class="na" data-id="${id}" aria-pressed="false">Não usei / não se aplica</button>` : ""}`;
const chipsHTML = (id, op) => `<div class="chips" data-id="${id}">${op.map(o => `<button type="button" data-v="${esc(o)}" aria-pressed="false">${esc(o)}</button>`).join("")}</div>`;

function render() {
  const p = estado.perfil;
  const qs = PERGUNTAS[p];
  let h = "";
  if (CFG.cultos.length) h += `<div class="q"><h3>Qual culto?</h3>${chipsHTML("__culto", CFG.cultos)}</div>`;
  h += `<div class="q"><h3>De 1 a 5, como foi o culto de hoje?</h3><small>Obrigatória</small>${notaHTML("__geral")}</div>`;
  h += qs.map(q => `<div class="q" data-q="${q.id}" ${q.se ? "hidden" : ""}><h3>${esc(q.t)}</h3>${q.tipo === "nota" ? notaHTML(q.id, q.na) : q.tipo === "escolha" ? chipsHTML(q.id, q.op) : `<textarea data-id="${q.id}" maxlength="600" aria-label="${esc(q.t)}"></textarea>`}</div>`).join("");
  const rot = { visitante: "Quer deixar algum comentário?", membro: "O que podemos melhorar?", voluntario: "Alguma sugestão para a sua equipe?", lider: "Mais alguma observação?" }[p];
  h += `<div class="q"><h3>${rot}</h3><small>Opcional</small><textarea id="coment" maxlength="1500" aria-label="${rot}"></textarea></div>`;
  if (p === "visitante") h += `<div class="contato"><h3>Quer que alguém da C3 fale com você?</h3><small>Opcional. Se preferir, deixe em branco e sua avaliação fica anônima.</small>
    <input type="text" id="cNome" placeholder="Seu nome" maxlength="120" autocomplete="name">
    <input type="tel" id="cZap" placeholder="WhatsApp com DDD" maxlength="40" autocomplete="tel">
    <label><input type="checkbox" id="cOk"> Autorizo a C3 São Bernardo a usar meu nome e WhatsApp só para entrar em contato comigo.</label></div>`;
  $("#perguntas").innerHTML = h;
  $("#erro").textContent = "";
}

function mostraCondicionais() {
  PERGUNTAS[estado.perfil].filter(q => q.se).forEach(q => {
    const vis = estado.r[q.se[0]] === q.se[1];
    $(`[data-q="${q.id}"]`).hidden = !vis;
    if (!vis) delete estado.r[q.id];
  });
}

$("#perguntas").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.classList.contains("na")) {
    const id = b.dataset.id, on = b.getAttribute("aria-pressed") !== "true";
    b.setAttribute("aria-pressed", on);
    document.querySelectorAll(`.notas[data-id="${id}"] button`).forEach(x => x.setAttribute("aria-pressed", "false"));
    if (on) estado.r[id] = "N/A"; else delete estado.r[id];
    return;
  }
  const g = b.parentElement; const id = g.dataset.id; if (!id) return;
  g.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
  const v = g.classList.contains("notas") ? +b.dataset.v : b.dataset.v;
  if (id === "__geral") estado.nota = v;
  else if (id === "__culto") estado.culto = v;
  else {
    estado.r[id] = v;
    const na = document.querySelector(`.na[data-id="${id}"]`); if (na) na.setAttribute("aria-pressed", "false");
  }
  mostraCondicionais();
});
$("#perguntas").addEventListener("input", e => {
  const t = e.target; if (t.tagName === "TEXTAREA" && t.dataset.id) { const v = t.value.trim(); if (v) estado.r[t.dataset.id] = v; else delete estado.r[t.dataset.id]; }
});

$("#form").addEventListener("submit", async e => {
  e.preventDefault();
  const erro = $("#erro"); erro.textContent = "";
  if ($("#hp").value) return;
  if (!estado.nota) { erro.textContent = "Dê uma nota de 1 a 5 para o culto de hoje."; return; }
  const corpo = { perfil: estado.perfil, nota_geral: estado.nota, culto: estado.culto, respostas: estado.r, comentario: ($("#coment").value || "").trim() || null };
  if (estado.perfil === "visitante") {
    const n = $("#cNome").value.trim(), z = $("#cZap").value.trim();
    if ((n || z) && !$("#cOk").checked) { erro.textContent = "Para deixar seu contato, marque a autorização."; return; }
    if (n || z) { corpo.contato_nome = n || null; corpo.contato_whatsapp = z || null; }
  }
  const btn = $(".enviar"); btn.disabled = true; btn.textContent = "Enviando…";
  try {
    const res = await fetch(CFG.supabaseUrl + "/rest/v1/rpc/culto_enviar", {
      method: "POST", headers: { apikey: CFG.supabaseKey, "Content-Type": "application/json" }, body: JSON.stringify({ p: corpo })
    });
    if (!res.ok) throw new Error(res.status);
    $("#form").hidden = true; $("#perfis").hidden = true; $("#obrigado").hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (err) {
    erro.textContent = "Não conseguimos enviar agora. Confira sua internet e tente de novo.";
    btn.disabled = false; btn.textContent = "Enviar avaliação";
  }
});
}
