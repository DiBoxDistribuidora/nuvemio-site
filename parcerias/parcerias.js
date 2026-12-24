{
const $ = (s, r=document) => r.querySelector(s), $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => '&#'+c.charCodeAt()+';');
const guarda = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
const noAr = /(^|\.)nuvemio\.com\.br$/.test(location.hostname);
const SITE = 'https://www.nuvemio.com.br/', ROTAS = ['visao-geral','arquitetura','resultados'], ASSETS = '../assets/';
const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
const idiomaDoLink = (new URLSearchParams(location.search).get('lang') || '').toLowerCase();
let lang = [idiomaDoLink, guarda('nio-idioma'), 'en'].find(l => Object.hasOwn(TEXTOS, l || '')), etapa = 0, rota, rascunho = {};

// Regra da família Nuvem: última letra e ponto em laranja
const marca = s => esc(s).replace(/(Nuvem I|Nuvem G|\bI)(O\.|o\.)/g, '$1<span class="marca">$2</span>');
const assina = s => (s = s.replace(/\.$/,''), esc(s.slice(0,-1)) + `<span class="marca">${esc(s.slice(-1))}.</span>`);
const assinaMarca = s => /[.]$/.test(s) ? marca(s) : assina(s);
const io = () => `<div class="io" aria-hidden="true"><div class="io-voo"><img class="io-corpo" src="${ASSETS}io-corpo-branca.png" alt="" width="414" height="283"><div class="io-visor"><i></i><i></i></div><img class="io-estrela" src="${ASSETS}io-estrela.png" alt="" width="160" height="162"></div></div>`;

function ciclo(g) {
  const pos = [[260,46],[432,172],[372,378],[148,378],[88,172]];
  const nos = pos.map(([x,y],i) => `<g class="${i===4?'r':''}"><rect x="${x-70}" y="${y-25}" width="140" height="50" rx="14" fill="${i===4?'#fe7f1d':'#14223a'}" stroke="${i===4?'#fe7f1d':'#ffffff55'}"/><text x="${x}" y="${y+7}">${esc(g.ciclo[i])}</text></g>`).join('');
  const anel = 'M260 46A176 176 0 0 1 372 378L148 378A176 176 0 0 1 260 46';
  return `<div class="ciclo"><svg viewBox="0 0 520 420" role="img" aria-label="${esc(g.cicloAlt)}"><path d="${anel}" fill="none" stroke="#ffffff40" stroke-width="2"/><path d="M148 378A176 176 0 0 1 260 46" fill="none" stroke="#fe7f1d" stroke-width="3" stroke-dasharray="7 7"/>${calmo?'':`<circle r="7" fill="#ffb37a"><animateMotion dur="9s" repeatCount="indefinite" path="${anel}"/></circle>`}${nos}</svg>${io()}</div>`;
}
// Vozes: só tocam com clique, uma de cada vez, e param ao trocar de tela ou de etapa
const pedido = (new URLSearchParams(location.search).get('partner') || '').toLowerCase();
const parceiro = Object.hasOwn(AUDIOS, pedido) ? pedido : /^\/meta(\/|$)/.test(location.pathname) ? 'meta' : 'geral', comVideo = parceiro !== 'google', vozes = {}, existe = {};
// Versão Google: a esteira segue o mesmo padrão dos cards do Google (Resultados)
if (parceiro === 'google') for (const [l, gestor, financeiro, retorno] of [
  ['pt','Cria, sobe e ajusta as campanhas dentro da esteira, via Google Ads API.','Pedido liberado para a Expedição e conversão devolvida ao Google.','Conversão real de volta à mídia'],
  ['en','Creates, launches and adjusts campaigns inside the pipeline, through the Google Ads API.','Order released to Shipping and conversion sent back to Google.','Real conversion back to the media'],
]) { const q = TEXTOS[l].arq; q.etapas[1][2] = gestor; q.etapas[3][6] = financeiro; q.retorno = retorno; }
const pilula = id => `<button class="voz" type="button" data-voz="${id}"${AUDIOS[parceiro].conferir && !existe[id] && !(comVideo && PERSONAGENS[id]) ? ' hidden' : ''}><i aria-hidden="true"></i><span>${esc(TEXTOS[lang].voz[id])}</span></button>`;
function pintaVoz(id) {
  const a = vozes[id]?.isConnected === false ? null : vozes[id], toca = !!a && !a.paused && !a.ended;
  $$(`[data-voz="${id}"]`).forEach(b => { b.classList.toggle('tocando', toca); b.style.setProperty('--p', a && a.duration ? a.currentTime / a.duration : 0);
    b.lastElementChild.textContent = a?.error ? TEXTOS[lang].voz.erro : toca ? TEXTOS[lang].voz.pausar : TEXTOS[lang].voz[id]; b.disabled = !!a?.error; });
}
const calaVozes = (menos) => { for (const id in vozes) if (id !== menos && !vozes[id].paused) vozes[id].pause(); };
function tocaVoz(id) {
  const tela = $(`video[data-cena="${id}"]`);   // etapa com vídeo: o som vem dele
  let a = vozes[id];
  if (tela ? a !== tela : !a) { a?.pause(); a = vozes[id] = tela || new Audio(ASSETS + AUDIOS[parceiro][id]); if (tela) tela.src = ASSETS + PERSONAGENS[id].video; for (const e of ['play','pause','ended','timeupdate','error']) a.addEventListener(e, () => { if (e === 'ended') a.currentTime = 0; pintaVoz(id); }); }
  if (!a.paused) return a.pause();
  calaVozes(id); a.play().catch(() => pintaVoz(id));
}
if (AUDIOS[parceiro].conferir) for (const id of comVideo ? ['io'] : ['io','diretor','comercial']) fetch(ASSETS + AUDIOS[parceiro][id], {method:'HEAD'}).then(r => {
  if (r.ok) { existe[id] = true; $$(`[data-voz="${id}"]`).forEach(b => b.hidden = false); } }).catch(() => {});

const rosto = id => `<em class="rosto ${id}"><i><img src="${ASSETS}${PERSONAGENS[id].foto}" alt=""></i>${marca(PERSONAGENS[id].nome)}</em>`;

const telas = [
  T => { const g = T.geral; return `<section class="faixa bloco hero"><div><h1>${assina(g.titulo)}</h1><p class="lead">${marca(g.lead)}</p><div class="ctas"><a class="botao cheio" href="#arquitetura">${g.cta[0]}</a><a class="botao" href="#resultados">${g.cta[1]}</a></div></div><div class="orbita">${ciclo(g)}${pilula('io')}</div></section>
    <section class="faixa bloco"><div class="pilares">${g.pilares.map(p => `<article class="vidro"><h3>${esc(p[0])}</h3><p>${marca(p[1])}</p></article>`).join('')}</div>
    <aside class="fundador"><img src="${ASSETS}io-estrela.png" alt="" width="160" height="162"><div><h2>${esc(g.fundador.titulo)}</h2><p>${esc(g.fundador.texto)}</p><p class="assina">${marca(g.fundador.assinatura)}</p>
    <div class="credenciais"><h3>${esc(g.fundador.credRotulo)}</h3><p class="resumo">${esc(g.fundador.credResumo)}</p><p>${esc(g.fundador.credFrase)}</p>
    <details><summary>${esc(g.fundador.credVer)}</summary><ul>${SELOS.map(([nome,link]) => `<li>${link ? `<a href="${esc(link)}" target="_blank" rel="noopener noreferrer">${esc(nome)}</a>` : esc(nome)}</li>`).join('')}</ul></details></div></div></aside></section>`; },
  T => { const a = T.arq; return `<section class="faixa bloco"><h1>${assina(a.titulo)}</h1><p class="lead">${marca(a.lead)}</p>
    <div class="esteira" role="tablist" aria-label="${esc(a.titulo)}">${io()}${a.etapas.map((e,i) => `<button class="no vidro" type="button" role="tab" id="no-${i}" aria-controls="explica" style="order:${i*2}"><strong>${esc(e[0])}</strong><span>${esc(e[1])}</span>${PERSONAGENS[AUDIO_ETAPAS[i]] ? rosto(AUDIO_ETAPAS[i]) : ''}</button>`).join('')}
    <div class="retorno" role="presentation"><p>${esc(a.retorno)}</p></div><div class="explica vidro" id="explica" role="tabpanel" aria-live="polite"></div></div></section>
    <section class="faixa"><div class="ctas"><a class="botao cheio" href="#resultados">${a.cta}</a></div></section>`; },
  T => { const r = T.res, f = r.form; return `<section class="faixa bloco"><h1>${assina(r.titulo)}</h1><p class="lead">${marca(r.lead)}</p></section>
    <section class="faixa"><h2>${assinaMarca(r.h2)}</h2><table><thead><tr>${r.cab.map(c => `<th scope="col">${marca(c)}</th>`).join('')}</tr></thead><tbody>${r.linhas.map(([k,t,m,n,ph,rot]) => {
      const v = METRICAS[k]; return `<tr><th scope="row">${esc(t)}</th><td data-l="${esc(r.cab[1])}">${esc(m)}</td><td class="nossa" data-l="${esc(r.cab[2])}">${esc(n)}</td><td class="num" data-l="${esc(rot)}">${v || noAr ? `<strong>${esc(v || r.medicao)}</strong>` : `<input id="m-${k}" aria-label="${esc(rot)}" placeholder="${ph}" maxlength="14" value="${esc(guarda('nio-m-'+k) || '')}">`}</td></tr>`; }).join('')}</tbody></table>
      <p class="nota">${noAr ? r.notaNo : r.notaEd}</p></section>
    <section class="faixa bloco"><h2>${assina(r.teseT)}</h2><p class="lead">${marca(r.teseL)}</p><div class="teses${parceiro === 'geral' ? ' geral' : ''}">${r.teses.filter(t => parceiro === 'geral' ? t[3] === 'geral' : !t[3] && t[0] === (parceiro === 'google' ? 'googleads' : 'meta')).map(t => `<article class="vidro"><header><img src="${ASSETS}marcas/${t[0]}.png" alt=""><h3>${marca(t[1])}</h3></header><p>${marca(t[2])}</p></article>`).join('')}</div></section>
    <section class="faixa bloco conversa"><div><h2>${assina(r.contatoT)}</h2><div class="ctas"><a class="botao" href="https://nuvemio.com.br" target="_blank" rel="noopener noreferrer">${r.demo}</a></div>${io()}</div>
    <form class="vidro" id="contato"><label>${f.nome}<input id="f-nome" required autocomplete="name"></label><label>${f.empresa}<input id="f-empresa" required autocomplete="organization"></label><label class="toda">${f.email}<input id="f-email" type="email" required autocomplete="email"></label>
    <label class="toda">${f.assunto}<select id="f-assunto">${f.opcoes.map((o,i) => `<option value="${i}"${(parceiro === 'geral' ? i === f.opcoes.length-1 : o.toLowerCase() === parceiro) ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select></label><label class="toda">${f.msg}<textarea id="f-msg"></textarea></label>
    <div class="ctas toda"><button class="botao cheio" type="submit">${f.enviar}</button><button class="botao" type="button" id="copiar">${f.copiar}</button></div><p id="retorno-form" class="toda" role="status"></p><p class="nota toda" style="margin:0">${f.nota}</p></form></section>`; }
];

function voa() {
  const box = $('.esteira'), no = $('#no-'+etapa), ioE = $('.esteira>.io'); if (!box) return;
  const b = box.getBoundingClientRect(), n = no.getBoundingClientRect(), i = ioE.offsetWidth, movel = innerWidth <= 900;
  const x = movel ? n.width - i - 16 : n.left - b.left + n.width/2 - i/2, y = n.top - b.top + (movel ? (n.height - i*.68)/2 : -96);
  ioE.style.transform = `translate(${x}px,${y}px)`;
}
function mostra(i, foco) {
  if (i !== etapa) calaVozes();
  const T = TEXTOS[lang], a = T.arq, e = a.etapas[etapa = i];
  $$('.no').forEach((n,k) => { n.setAttribute('aria-selected', k===i); n.tabIndex = k===i ? 0 : -1; });
  const p = $('#explica'); p.style.order = i*2+1; p.setAttribute('aria-labelledby','no-'+i);
  const quem = AUDIO_ETAPAS[i], per = PERSONAGENS[quem];
  p.innerHTML = `<div class="explica-topo"><h2>${assina(e[0])}</h2></div><p>${esc(e[2])}</p>${per ? `<div class="persona"><div class="janela ${quem}"${comVideo ? ` data-toca="${quem}"` : ''}>${comVideo
    ? `<video data-cena="${quem}" poster="${ASSETS}${per.foto}" preload="none" playsinline aria-label="${esc(per.nome)}"></video>`
    : `<img src="${ASSETS}${per.foto}" alt="${esc(per.nome)}">`}</div><div class="quem"><strong>${marca(per.nome)}</strong>${pilula(quem)}</div></div>` : ''}<dl class="tres">${a.rotulos.map((r,k) => `<div><dt>${r}</dt><dd>${esc(e[4+k])}</dd></div>`).join('')}</dl><div class="passos"><button class="botao discreto" type="button" data-ir="${(i+4)%5}">${a.nav[0]}</button><button class="botao discreto" type="button" data-ir="${(i+1)%5}">${a.nav[1]}</button></div>`;
  if (foco) $('#no-'+i).focus({preventScroll:innerWidth>900});
  voa();
}
function mensagem() {
  const f = TEXTOS[lang].res.form, v = id => $('#f-'+id).value.trim();
  return {assunto:`${f.titulo} · ${v('empresa')}`, corpo:`${f.nome}: ${v('nome')}\n${f.empresa}: ${v('empresa')}\n${f.email}: ${v('email')}\n${f.assunto}: ${f.opcoes[v('assunto')]}\n\n${v('msg')}`};
}
function desenha(foco) {
  const T = TEXTOS[lang], nova = Math.max(0, ROTAS.indexOf(location.hash.slice(1)));
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  $('#paginas').innerHTML = T.menu.map((m,i) => `<a href="#${ROTAS[i]}"${i===nova?' aria-current="page"':''}>${m}</a>`).join('');
  document.title = T.aba; $('.pular').textContent = T.pular; $('#marca-de').innerHTML = marca(T.marcaDe);
  $('#paginas').setAttribute('aria-label', T.paginas); $('#legais').setAttribute('aria-label', T.institucional); $('#idioma').setAttribute('aria-label', T.idioma);
  $$('#idioma button').forEach(b => b.setAttribute('aria-pressed', b.dataset.idioma === lang));
  $('#painel').textContent = T.painel; $('#aviso-marcas').innerHTML = marca(T.aviso);
  $('#legais').innerHTML = ['privacidade','termos','exclusao-de-dados'].map((p,i) => `<a href="${SITE}${p}.html">${T.legais[i]}</a>`).join('');
  if (nova !== rota) calaVozes();
  const main = $('#conteudo'); main.innerHTML = `<div class="tela">${telas[nova](T)}</div>`;
  if (nova === 1) mostra(etapa);
  for (const id in vozes) pintaVoz(id);
  if (nova === 2) for (const k in rascunho) { const c = document.getElementById(k); if (c) c.value = rascunho[k]; }
  if (rota !== undefined && rota !== nova) { scrollTo(0,0); if (foco) main.focus({preventScroll:true}); }
  rota = nova;
}
addEventListener('hashchange', () => { if (location.hash !== '#conteudo') desenha(true); });
addEventListener('resize', voa); document.fonts?.ready.then(voa);
document.addEventListener('click', async ev => {
  const n = ev.target.closest('.no'), ir = ev.target.closest('[data-ir]');
  const voz = ev.target.closest('[data-voz]');
  const outro = ev.target.closest('[data-idioma]');
  const janela = ev.target.closest('[data-toca]');
  if (janela) tocaVoz(janela.dataset.toca);
  else if (outro) { if (outro.dataset.idioma !== lang) { calaVozes(); guarda('nio-idioma', lang = outro.dataset.idioma); desenha(); } }
  else if (voz) tocaVoz(voz.dataset.voz); else if (n) mostra(+n.id.slice(3)); else if (ir) mostra(+ir.dataset.ir, true);
  else if (ev.target.id === 'copiar') { const f = TEXTOS[lang].res.form, m = mensagem(); if (!$('#contato').reportValidity()) return;
    try { await navigator.clipboard.writeText(m.assunto+'\n\n'+m.corpo); $('#retorno-form').textContent = f.copiado; } catch { $('#retorno-form').textContent = f.falhou; } }
});
document.addEventListener('keydown', ev => { if (!ev.target.closest('.no')) return;
  const d = {ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[ev.key]; if (d) { ev.preventDefault(); mostra((etapa+d+5)%5, true); } });
document.addEventListener('input', ev => { const id = ev.target.id; if (id.startsWith('m-')) guarda('nio-'+id, ev.target.value); else if (id.startsWith('f-')) rascunho[id] = ev.target.value; });
document.addEventListener('submit', ev => { ev.preventDefault(); const m = mensagem(); $('#retorno-form').textContent = TEXTOS[lang].res.form.pronto;
  location.href = `mailto:contato@nuvemio.com.br?subject=${encodeURIComponent(m.assunto)}&body=${encodeURIComponent(m.corpo)}`; });
desenha();
}
