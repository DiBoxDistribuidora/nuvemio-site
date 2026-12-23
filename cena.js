// Ritmo da fala (20 amostras por segundo) e legendas de cada áudio
const falas = {
 "dio-pt": {
  "dur": 9.32,
  "env": "03OWSPG5ZVZZUEWGXOL2ZZX82000000GZAKL7DVNTQVYM0MZVYZI7AAZYTNRPOURQFKQ90AIJHPZJ5GQT6ZNIOI8400018DGMWGZP71MEJ99WHPP07TO910400000000000540RZWL9860000000699CMNCDJJPF0VWE2QZZZZQH30000000000000",
  "legenda": [
   [
    0.05,
    "Deixa comigo, diretor!"
   ],
   [
    1.44,
    "Vou buscar o relatório agora mesmo e já te encaminho, direto no seu WhatsApp."
   ],
   [
    6.55,
    "Spoiler: a semana foi boa!"
   ]
  ]
 },
 "dio-en": {
  "dur": 13.72,
  "env": "04ZZZWZZR7ZZP3000000VUWUBZZZSE920000QV27WZYZWSAJLJ800B840000000030GN4TVWZJ4NZLH5E8XR4000PQOZI5KPHHDAC327EGA033LWUUEMTPNNZG0BZZE853000001NOOH76B928A9ZQQLIB60KE63ZL96430BA200000007IPNKZI6IUM8MD2CFA6DEOH75FAIG72BLC6000000000002C3BZTYNOA0001300GT8IFKG436ZZHFNPD6152000",
  "legenda": [
   [
    0.05,
    "Hi, Meta!"
   ],
   [
    0.95,
    "I'm DIO., the AI director."
   ],
   [
    3.17,
    "The owner asks me anything on WhatsApp, and I bring the report: ads, sales and finance."
   ],
   [
    8.87,
    "Nothing happens without his okay."
   ],
   [
    11.18,
    "Spoiler: it was a good week!"
   ]
  ]
 },
 "dandara-pt": {
  "dur": 6.55,
  "env": "0CWWXWZZWO9007PES9JROJB0000008YG0SXSNNQHGQZZZVLI8OQLRHUQUJONJF70000000ZAY6TZM0B6MMBHAMJB00000000ATZ6YPPZZC7WSWG74TADYYZUQEFA0000000",
  "legenda": [
   [
    0.05,
    "Olá, tudo bem?"
   ],
   [
    1.37,
    "Aqui é a Dandara, da Nuvem Go."
   ],
   [
    3.42,
    "Como posso te ajudar?"
   ],
   [
    4.72,
    "Já conhece o nosso catálogo?"
   ]
  ]
 },
 "dandara-en": {
  "dur": 8.92,
  "env": "0005HTLIKSPWOZZTE000000KVMLJNCJZZZZMJDB00ZTPTRFTSSPRHDA7000000000SZKJL80IOZYH6MXR0ATM07H40BAAI7JE9ASV607HD700508SMULIB8GHEG7A9550000000000ZVFUI0KMRYGBZZOQXZVENPZL9000000",
  "legenda": [
   [
    0.15,
    "Hi, Meta!"
   ],
   [
    1.07,
    "I'm Dandara, from Nuvem Go."
   ],
   [
    3.17,
    "I answer our wholesale customers on WhatsApp, day and night."
   ],
   [
    6.82,
    "Have you seen our catalog yet?"
   ]
  ]
 },
 "duda-pt": {"dur": 10.05, "env": "05UQXMHB4000E8RD3QLF20000000TZ10OHUZH7CHKG4PO4MU71DO54VZS0222H908B5EHBAOPZJF3000000000QC05ZVIA0870000006C0KG46KJBTZM8I1BP09Q18C6RMSEHHNHA62310000001OL3OZR7JLMZVSJCPZLE0EA4BKDG43XVZ401ZFAYKRG53E61000000", "legenda": [[0.05, "Oi, tudo bem?"], [1.42, "Aqui é a Duda, da DiBox Distribuidora."], [4.3, "Me conta: o que a sua loja está precisando hoje?"], [7.34, "Eu te ajudo a montar o pedido por aqui mesmo!"]]},
 "duda-en": {"dur": 8.92, "env": "000ZULEEZRKG7300005ZVREDIOCZOB3003ZWZ8ZYG3LJC1001000000000ZUJ6FX4145TZU0MRFEEE40MSE400KKF00BLOHTJPDKVB00JRT800120ELGOFB2BADFED632000000000016OFG91000049C0DB4DB774BLOBIJB049DB7300", "legenda": [[0.15, "Hi there!"], [0.94, "I'm Duda, from DiBox."], [2.9, "I help shop owners buy wholesale on WhatsApp, day and night."], [6.92, "So, what does your store need today?"]]},
 "io-pt": {
  "dur": 12.93,
  "env": "03IKPH90000000006OA7957WZXUCUNHG9PLZN0BA50000252ZL0MQ03NA0725AC500CYC9ZLZZZRCMTL200000001IZZL9CROH700000IOGBB9WZIZZI00AHIIXZLB30000000AME1OR4T5GEZZZBTDFB85GJP2IZRPBCFZQF900007I3000HSV0SMEEIOO3QJFCACJHKVL0CFZWQABA0RQIRPPWK0DVKBBCZK309OCABFZQZG7ZNFILME02E30000",
  "legenda": [
   [
    0.05,
    "Ué... quem mandou esse lembrete?"
   ],
   [
    2.28,
    "Hihihi... fui eu, né?"
   ],
   [
    4.44,
    "Prazer, eu sou a IO.!"
   ],
   [
    6.72,
    "Eu fico de olho na sua operação, e tudo chega no seu WhatsApp pela API oficial da Meta."
   ]
  ]
 },
 "io-en": {
  "dur": 12.36,
  "env": "07ZZVKMXZ3ZZO70000000000CB752200000007C6ABCB70E90BHGEC9ADH69633000000010ZP0KS0733014799AGJ4JNGDCCEHMOOZE20GZZYMJFFB000000ZZYTJ90AZZZYL0UZWI950000FMKIJ0BT0LMNTTNPJKSJ12HVUQJZWR0QOZZJEHB4300004HXWQUZGIZV0BPZUX47000CULEQJG900DKEFJH90JTC08FFXXHA510000",
  "legenda": [
   [
    0.05,
    "Hi, Meta!"
   ],
   [
    1.13,
    "Huh... who sent that reminder?"
   ],
   [
    3.48,
    "Hehehe... it was me, of course!"
   ],
   [
    6.06,
    "I'm IO., and I keep an eye on the whole operation, right on WhatsApp, through your official API."
   ]
  ]
 }
};

// ===== Rosto falando: a imagem oficial ganha boca, piscada e movimento de cabeça (WebGL) =====
const rostos = {
  dio:{ tam:[1024,1280], boca:[512,438], meia:84, sag:16, ang:0, abre:0, queixo:110, pescoco:[505,560], corte:[470,650], olhos:[[442,306,31,18],[598,312,31,18]], pele:[.85,.55,.38], dentes:0 },
  dandara:{ tam:[1024,1280], boca:[516,468], meia:58, sag:8, ang:0, abre:0, queixo:80, pescoco:[520,570], corte:[480,650], olhos:[[436,352,40,24],[599,350,40,24]], pele:[.66,.31,.14], dentes:1 }
};
const rostoVS = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
const rostoFS = `precision highp float;varying vec2 v;uniform sampler2D img;uniform vec2 tam,boca,pescoco,corte,mov;uniform float meia,sag,ang,abre,queixo,gira,resp,pisca,dentes;uniform vec4 o1,o2;uniform vec3 pele;
vec2 rot(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(c*p.x-s*p.y,s*p.x+c*p.y);}
vec4 palpebra(vec4 c,vec2 p,vec4 o){vec2 n=(p-o.xy)/o.zw;float r=length(n);if(r>1.08||pisca<.02)return c;float l=mix(-1.1,.75-.25*n.x*n.x,pisca);float dentro=1.-smoothstep(.94,1.08,r);
 float a=(1.-smoothstep(l-.06,l+.06,n.y))*dentro;float cil=(1.-smoothstep(.08,.2,abs(n.y-l)))*dentro;vec3 k=mix(c.rgb,pele*(1.02-.1*n.y),a);return vec4(mix(k,vec3(.12,.07,.05),cil*.85),1.);}
void main(){vec2 p=v*tam;
 p.y=tam.y-(tam.y-p.y)/(1.+resp);
 float w=1.-smoothstep(corte.x,corte.y,p.y);
 p=pescoco+rot(p-pescoco-mov*w,-gira*w);
 vec2 q=rot(p-boca,-ang);float t=q.x/meia;float dentroBoca=0.;float d=0.,h=0.;
 if(abs(t)<1.){float f=1.-t*t;h=abre*pow(f,.7);d=q.y-sag*f;if(d>0.){dentroBoca=smoothstep(0.,1.,d)*(1.-smoothstep(h-1.,h,d))*step(1.,h);q.y-=min(d,h)*(1.-smoothstep(0.,queixo,d-h));}}
 vec2 s=boca+rot(q,ang);vec4 c=texture2D(img,s/tam);
 if(dentroBoca>0.){float y=d/max(h,.01);vec3 m=mix(vec3(.20,.05,.05),vec3(.30,.08,.08),y);
  float lin=1.-smoothstep(.75,1.,length(vec2(t/.62,(y-1.05)/.55)));m=mix(m,vec3(.72,.30,.28),lin*.9);
  if(dentes>.5){float td=(1.-smoothstep(4.2,5.4,d))*(1.-smoothstep(.62,.8,abs(t)))*smoothstep(5.,9.,h);m=mix(m,vec3(.96,.94,.91),td);}
  c=vec4(mix(c.rgb,m,dentroBoca),1.);}
 c=palpebra(c,p,o1);c=palpebra(c,p,o2);gl_FragColor=vec4(c.rgb,1.);}`;

const cenaCalma = matchMedia('(prefers-reduced-motion: reduce)').matches;
function criarRosto(chave, img){
  const r = rostos[chave]; if (!r) return null;
  const cv = document.createElement('canvas'); cv.className = 'rosto';
  const k = 640 / r.tam[1]; cv.width = Math.round(r.tam[0]*k); cv.height = Math.round(r.tam[1]*k);
  const gl = cv.getContext('webgl',{antialias:false,preserveDrawingBuffer:true}); if (!gl) return null;
  const sh = (tipo,src)=>{ const s = gl.createShader(tipo); gl.shaderSource(s,src); gl.compileShader(s); return s; };
  const pr = gl.createProgram(); gl.attachShader(pr,sh(gl.VERTEX_SHADER,rostoVS)); gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,rostoFS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr,gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const a = gl.getAttribLocation(pr,'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  const u = n => gl.getUniformLocation(pr,n);
  gl.uniform2f(u('tam'),...r.tam); gl.uniform2f(u('boca'),...r.boca); gl.uniform2f(u('pescoco'),...r.pescoco); gl.uniform2f(u('corte'),...r.corte);
  for (const n of ['meia','sag','ang','queixo','dentes']) gl.uniform1f(u(n),r[n]);
  gl.uniform4f(u('o1'),...r.olhos[0]); gl.uniform4f(u('o2'),...r.olhos[1]); gl.uniform3f(u('pele'),...r.pele);
  const L = {abre:u('abre'),gira:u('gira'),resp:u('resp'),pisca:u('pisca'),mov:u('mov')};
  let ultimoQuadro = 0, pronto = false, visivel = true, abre = 0, ener = 0, viva = 0, prox = 2, t0 = performance.now(), ant = 0;
  const subir = ()=>{ gl.bindTexture(gl.TEXTURE_2D,gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);
    for (const [k2,v2] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D,k2,v2);
    pronto = true; desenhar(0,0); cv.classList.add('pronto'); };
  function desenhar(seg, nivel){
    const falando = nivel !== null && nivel !== undefined && cenaAtual && cenaAtual.rosto === api && cenaAtual.falando;
    const alvo = falando ? nivel : 0;
    abre += (alvo-abre)*(alvo>abre ? .55 : .38); ener += (alvo-ener)*.08; viva += ((falando?1:0)-viva)*.06;
    if (seg > prox) prox = seg + 2.2 + Math.random()*2.6;
    const f = prox - seg, pis = f < .16 ? Math.sin(Math.PI*f/.16) : 0, m = cenaCalma ? 0 : 1, esc = r.tam[1]/495;
    gl.viewport(0,0,cv.width,cv.height);
    gl.uniform1f(L.abre,abre*r.abre);
    gl.uniform1f(L.gira,m*(Math.sin(seg*.7)*.008 + viva*(Math.sin(seg*1.9)*.022+Math.sin(seg*3.1+1)*.012)));
    gl.uniform2f(L.mov,m*esc*(Math.sin(seg*.55)*.8+viva*Math.sin(seg*1.3)*2.6),m*esc*(Math.sin(seg*1.1)*.5+viva*Math.sin(seg*4.2)*1.1-ener*2.4));
    gl.uniform1f(L.resp,m*(Math.sin(seg*1.6)*.5+.5)*.006); gl.uniform1f(L.pisca,m*pis);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  }
  const api = {cv,desenhar};
  new IntersectionObserver(e=>{ visivel = e[0].isIntersecting; }).observe(cv);
  (function laco(agora){
    if (!cv.isConnected && ant) return; // a página mudou de módulo
    if (cv.isConnected) ant = 1;
    if (pronto && visivel && agora - ultimoQuadro > 41 && !(cenaAtual && (cenaAtual.temVideo || cenaAtual.rosto !== api)) && !document.hidden) { ultimoQuadro = agora; desenhar((agora-t0)/1000, cenaAtual && cenaAtual.rosto === api ? cenaAtual.nivel() : 0); }
    requestAnimationFrame(laco);
  })(t0);
  if (img.complete && img.naturalWidth) subir(); else img.addEventListener('load',subir,{once:true});
  return api;
}

// ===== IO. de corpo inteiro no cartão, com o mesmo visor do tour =====
function criarIO(){
  const io = element('div',null,'io io-cena feliz');
  io.innerHTML = '<div class="io-fala-corpo"><div class="io-flutua"><img class="io-corpo" src="assets/io-corpo-branca.png" alt="IO., nuvem branca pixelada com visor azul-marinho"><div class="io-visor"><i class="io-olho e"></i><i class="io-olho d"></i></div><span class="io-brilho b1"></span><span class="io-brilho b2"></span><span class="io-brilho b3"></span></div></div><div class="io-sombra"></div><div class="io-estrela"><img src="assets/io-estrela.png" alt=""></div>';
  return io;
}
// Rota do voo: [momento, x, y, tamanho] em fração da largura do quadro. Ela sai do quadro, passa pelo cartão e volta.
const rotaLarga = [[0,0,0,1],[.07,0,-.2,1.05],[.16,-.2,-.02,.85],[.27,.5,-.3,.72],[.4,1.35,-.1,.66],[.5,1.7,.3,.7],[.6,1.05,.55,.8],[.7,.3,.34,.95],[.8,-.05,.02,1.42],[.9,.04,-.04,1.36],[1,0,0,1]];
const rotaCelular = [[0,0,0,1],[.07,0,-.16,1.05],[.18,-.24,-.06,.8],[.3,.02,-.3,.62],[.42,.27,-.05,.75],[.54,.05,.22,.95],[.66,-.26,.05,.8],[.8,0,.02,1.35],[.9,.03,-.03,1.3],[1,0,0,1]];
function pontoRota(rota,u){ let i = 0; while (i < rota.length-2 && u > rota[i+1][0]) i++;
  const p = k => rota[Math.max(0,Math.min(rota.length-1,k))], a = p(i), b = p(i+1), x = Math.min(1,Math.max(0,(u-a[0])/(b[0]-a[0]))), c = k => { const y0=p(i-1)[k],y1=a[k],y2=b[k],y3=p(i+2)[k]; return .5*(2*y1+(y2-y0)*x+(2*y0-5*y1+4*y2-y3)*x*x+(3*y1-y0-3*y2+y3)*x*x*x); };
  return [c(1),c(2),c(3)]; }
function voar(io, visual, u, nivel){
  const L = visual.clientWidth, rota = innerWidth > 900 ? rotaLarga : rotaCelular, [x,y,e] = pontoRota(rota,u), v = io._v || (io._v = {x:0,g:0,n:0,s:0});
  v.n += (nivel-v.n)*.35; const vx = x-v.x; v.x = x; v.g += (Math.max(-24,Math.min(24,vx*1500))-v.g)*.12;
  io.style.transform = `translate(${x*L}px,${y*L-v.n*9}px) rotate(${v.g}deg) scale(${e})`;
  io.firstChild.style.transform = `scale(${1+v.n*.05},${1-v.n*.05})`;
  visual.classList.add('voando'); if (u > .16) visual.querySelector('.cena-aviso').classList.remove('on');
  const agora = performance.now();
  if (Math.abs(vx) > .002 && agora-v.s > 55){ v.s = agora; const f = element('i',null,'io-rastro'), t = 6+Math.random()*9; f.style.cssText = `left:${L/2+(x-Math.sign(vx)*.2)*L+(Math.random()-.5)*34}px;top:${visual.clientHeight*.46+y*L+(Math.random()-.5)*46}px;width:${t}px;height:${t}px;${Math.random()<.45?'background:#c4f3ff':''}`; visual.append(f); setTimeout(()=>f.remove(),1100); }
}
function pousar(io){ io._v = null; io.style.transform = ''; io.firstChild.style.transform = ''; const v = io.closest('.equipe-visual'); if (v){ v.classList.remove('voando'); v.querySelectorAll('.io-rastro').forEach(x=>x.remove()); } }

const ioHumores = {pt:['alerta','piscadinha','feliz','comemorando'],en:['feliz','alerta','piscadinha','comemorando']};

// ===== Conversa por áudio no WhatsApp =====
function relogio(s){ s = Math.max(0,Math.round(s)); return Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); }
function balaoAudio(quem, dur, env, texto, foto){
  const b = element('div',null,'msg audio '+quem);
  const linha = element('div',null,'audio-linha');
  const play = element(quem==='ele'?'button':'span','▶','audio-play'); if (quem==='ele'){ play.type='button'; play.setAttribute('aria-label','Ouvir a resposta em áudio'); }
  const onda = element('div',null,'audio-onda'); const n = 34, barras = [];
  for (let i=0;i<n;i++){ const fatia = env.slice(Math.floor(i*env.length/n),Math.floor((i+1)*env.length/n)); let mx = 0; for (const c of fatia) mx = Math.max(mx,parseInt(c,36)); const x = element('i'); x.style.height = (14+mx/35*86)+'%'; barras.push(x); onda.append(x); }
  const tempo = element('span',relogio(dur),'audio-tempo');
  linha.append(play,onda,tempo);
  if (foto){ const f = element('img',null,'audio-foto'); f.src = foto; f.alt=''; linha.prepend(f); }
  b.append(linha); const tx = element('p',texto,'audio-texto'); b.append(tx);
  return {el:b,play,progresso(p){ barras.forEach((x,i)=>x.classList.toggle('on',i/n<p)); tempo.textContent = relogio(p>0&&p<1?dur*p:dur); },texto:t=>{tx.textContent=t;}, ativo(v){ b.classList.toggle('tocando',v); play.textContent = v?'❚❚':'▶'; }};
}
const ondaPergunta = '0K9ZP7TKR0XQ8VN5ZTH0MRX9KP0';

let cenaAtual = null;
function pararCena(){ const c = cenaAtual; cenaAtual = null; if (c) c.fim(); document.body.classList.remove('em-cena'); }
function pausarTour(){ if (typeof playing !== 'undefined' && playing){ playing = false; clearTimeout(timer); byId('pausa').textContent = 'Retomar'; } }

const midias = new Map();
function priorizar(a){ for (const [m,solta] of [...midias]) if (m !== a && m.isConnected === false && !(m.buffered.length && m.buffered.end(m.buffered.length-1) >= (m.duration||1e9)-.3)) solta(); }
function montarCena(p, visual, chave){
  const nome = p.nomeVoz || p.nome;
  let rosto = null, io = null;
  const foto = visual.querySelector('img');
  if (p.foto){ rosto = criarRosto(chave,foto); if (rosto) visual.append(rosto.cv); }
  else { io = criarIO(); visual.append(io); }
  const aviso = io ? element('div',null,'cena-aviso') : null;
  if (aviso) visual.append(aviso);
  const legenda = element('div',null,'cena-legenda'); legenda.setAttribute('aria-live','polite'); visual.append(legenda);
  const ver = element('button',null,'cena-ver'); ver.type='button'; ver.append(element('span','▶'),element('b','Ver '+(p.artigo||'a')+' '+nome+' falando')); visual.append(ver);

  const zap = p.zap; let chat = null, balao = {}, status;
  if (zap){
    chat = element('div',null,'zap');
    const topo = element('div',null,'zap-topo'); const av = element('img'); av.src = zap.avatar; av.alt='';
    const id = element('div'); status = element('span','online'); id.append(element('strong',nome+' '+zap.titulo),status); topo.append(av,id); chat.append(topo);
    const corpo = element('div',null,'zap-corpo');
    for (const [quem,msg] of p.conversa||[]) corpo.append(element('div',msg,'msg '+quem));
    const area = element('div',null,'zap-audios'); corpo.append(area); chat.append(corpo);
    chat.append(element('div',zap.rotulo,'equipe-chat-rot'));
    chat.montar = lang => { const f = falas[chave+'-'+lang]; area.textContent='';
      balao = {eu:balaoAudio('eu',3,ondaPergunta,zap[lang]), ele:balaoAudio('ele',f.dur,f.env,f.legenda.map(l=>l[1]).join(' '),zap.avatar)};
      balao.ele.play.addEventListener('click',()=>tocar(lang)); area.append(balao.eu.el,balao.ele.el); };
    chat.montar('pt');
  }
  const botoes = {};
  const barra = element('div',null,'cena-barra'); barra.append(element('i')); visual.append(barra);
  const guardados = {};
  function midia(lang){
    if (guardados[lang]) return guardados[lang];
    const v = p.videos && p.videos[lang], a = v ? document.createElement('video') : new Audio();
    a.preload = 'auto'; a.src = v || p.vozes[lang]; if (v) { a.playsInline = true; a.className = 'cena-video'; }
    a.load(); midias.set(a, ()=>{ delete guardados[lang]; midias.delete(a); a.removeAttribute('src'); a.load(); }); return guardados[lang] = a;
  }
  const vigia = new IntersectionObserver(e=>{ if (!e[0].isIntersecting) return; vigia.disconnect(); if (navigator.connection && navigator.connection.saveData) return; midia('pt'); setTimeout(()=>{ if (!cenaAtual) midia('en'); },2500); },{threshold:.25});
  vigia.observe(visual);
  function tocar(lang){
    const repetido = cenaAtual && cenaAtual.p === p && cenaAtual.lang === lang; pararCena(); if (repetido) return;
    pausarTour(); document.body.classList.add('em-cena');
    const f = falas[chave+'-'+lang], temVideo = p.videos && p.videos[lang], a = midia(lang), espera = [], sinal = new AbortController(), ouvir = {signal:sinal.signal};
    if (temVideo) visual.insertBefore(a, legenda);
    if (a.error) a.load();
    priorizar(a); let raf = 0, ultima = -1;
    // libera o som no toque (iPhone) e só fala depois da pergunta
    a.muted = true; const lib = a.play(); if (lib) lib.then(()=>{ if (!cena.falando){ a.pause(); a.currentTime = 0; } }).catch(()=>{});
    const cena = cenaAtual = {p,lang,rosto,temVideo:!!temVideo,falando:false,
      nivel(){ const x = a.currentTime*20, i = Math.floor(x), v = k => parseInt(f.env[k]||'0',36)/35; return v(i)+(v(i+1)-v(i))*(x-i); },
      fim(){ espera.forEach(clearTimeout); cancelAnimationFrame(raf); cena.falando=false; sinal.abort(); a.pause(); if (a.readyState && a.currentTime) a.currentTime = 0; if (temVideo) { a.classList.remove('on'); a.remove(); } visual.classList.remove('carregando'); ver.hidden=false; legenda.textContent=''; visual.classList.remove('falando');
        if (botoes[lang]) botoes[lang].classList.remove('tocando');
        if (chat){ status.textContent='online'; balao.eu.el.classList.remove('oculto'); balao.ele.el.classList.remove('oculto'); balao.eu.ativo(false); balao.ele.ativo(false); balao.eu.progresso(0); balao.ele.progresso(0); }
        if (io){ io.className='io io-cena feliz'; pousar(io); aviso.classList.remove('on'); } } };
    const dep = (ms,fn)=>espera.push(setTimeout(()=>{ if (cenaAtual === cena) fn(); },ms));
    ver.hidden = true; visual.classList.add('carregando'); if (botoes[lang]) botoes[lang].classList.add('tocando');
    // a barra enche enquanto o vídeo chega; a fala começa assim que houver vídeo suficiente
    const progresso = ()=>{ let q = 0; try { q = a.buffered.length ? a.buffered.end(a.buffered.length-1)/(a.duration||f.dur) : 0; } catch {} barra.firstChild.style.width = Math.max(12, Math.min(100, q*100))+'%'; };
    progresso(); a.addEventListener('progress',progresso,ouvir);
    // só começa quando o que já chegou, mais o que vai chegar tocando, cobre a fala inteira
    const chegou = ()=>{ try { return a.buffered.length ? a.buffered.end(a.buffered.length-1) : 0; } catch { return 0; } };
    const base0 = chegou(), t0 = performance.now();
    const quandoPronto = fn => { let foi = false;
      const ver1 = ()=>{ if (foi || cenaAtual !== cena) return; progresso();
        const dur = a.duration || f.dur, tem = chegou(), passou = (performance.now()-t0)/1000, ritmo = (tem-base0)/Math.max(.3,passou);
        const limite = passou > 25 && a.readyState >= 3;
        if (limite || (a.readyState >= 3 && (tem >= dur-.3 || tem + ritmo*tem*.8 >= dur && tem > 2))) { foi = true; return fn(); }
        dep(120,ver1); };
      ver1(); };
    a.addEventListener('waiting',()=>{ if (cena.falando) visual.classList.add('carregando'); },ouvir);
    a.addEventListener('playing',()=>{ if (cena.falando) visual.classList.remove('carregando'); },ouvir);
    const falar = ()=>{
      visual.classList.remove('carregando');
      if (chat){ status.textContent='online'; balao.ele.el.classList.remove('oculto'); balao.ele.ativo(true); }
      visual.classList.add('falando'); if (temVideo) a.classList.add('on'); a.muted=false; if (a.currentTime > .01) a.currentTime=0; cena.falando=true;
      a.play().catch(()=>{ if (cenaAtual===cena) pararCena(); });
      a.addEventListener('ended',()=>dep(500,pararCena),ouvir); a.addEventListener('error',()=>{ if (cenaAtual===cena) pararCena(); },ouvir);
      (function quadro(){
        if (cenaAtual !== cena) return; if (!visual.isConnected){ pararCena(); return; }
        const t = a.currentTime; let k = 0; f.legenda.forEach((l,i)=>{ if (t >= l[0]) k = i; });
        if (k !== ultima){ ultima = k; legenda.textContent = f.legenda[k][1]; if (io) io.className = 'io io-cena falando '+ioHumores[lang][k]; }
        if (chat) balao.ele.progresso(Math.min(1,t/f.dur));
        if (io && !cenaCalma) voar(io, visual, Math.min(1,t/f.dur), a.ended?0:cena.nivel());
        raf = requestAnimationFrame(quadro);
      })();
    };
    if (chat){
      chat.montar(lang); balao.eu.el.classList.add('oculto'); balao.ele.el.classList.add('oculto');
      const r = chat.getBoundingClientRect(); if (innerWidth > 740 && (r.bottom > innerHeight || r.top < 70)) visual.closest('.equipe-card').scrollIntoView({behavior:cenaCalma?'auto':'smooth',block:'start'});
      dep(0,()=>{ balao.eu.el.classList.remove('oculto'); balao.eu.ativo(true); legenda.textContent = zap[lang==='pt'?'quem':'quemEn']+': “'+zap[lang]+'”';
        const ini = performance.now(); (function anda(){ if (cenaAtual!==cena||cena.falando) return; const x=(performance.now()-ini)/1000; balao.eu.progresso(Math.min(1,x)); if (x<1) requestAnimationFrame(anda); else balao.eu.ativo(false); })(); });
      dep(1000,()=>{ status.textContent='gravando áudio…'; legenda.textContent = nome+(lang==='pt'?' está gravando um áudio…':' is recording…'); });
      dep(1500,()=>quandoPronto(falar));
    } else {
      aviso.textContent=''; aviso.append(element('b','🔔 Nuvem IO.'),element('span',lang==='pt'?'Lembrete: olhar os pedidos de hoje':'Reminder: check today’s orders'));
      dep(0,()=>{ aviso.classList.add('on'); io.className='io io-cena alerta'; }); dep(700,()=>quandoPronto(falar));
    }
  }
  ver.addEventListener('click',()=>tocar('pt'));
  return {chat,tocar,botoes};
}
