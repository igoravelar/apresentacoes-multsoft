    /* ---- Protótipo App MS Task (slide 94): agenda, trato, movimentação, manutenção, sincronização (dados fictícios)
       Gerado por ferramentas/aplica_mstask.py — não editar à mão. */
    (function(){
      const app = document.querySelector('[data-mt-app]'); if(!app) return;
      const D = JSON.parse(app.querySelector('[data-mt-dados]').textContent);
      const $ = s => app.querySelector(s), $$ = s => [...app.querySelectorAll(s)];
      const MESES = ['JANEIRO', 'FEVEREIRO', 'MARÇO', 'ABRIL', 'MAIO', 'JUNHO', 'JULHO', 'AGOSTO', 'SETEMBRO', 'OUTUBRO', 'NOVEMBRO', 'DEZEMBRO'];
      const p2 = n => String(n).padStart(2, '0');
      const chave = d => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
      const br = d => p2(d.getDate()) + '/' + p2(d.getMonth() + 1) + '/' + d.getFullYear();
      const daChave = k => { const [a, m, d] = k.split('-').map(Number); return new Date(a, m - 1, d); };
      const HOJE = new Date(D.hoje[0], D.hoje[1], D.hoje[2]);
      const num = v => parseFloat(String(v || '').replace(/\./g, '').replace(',', '.')) || 0;
      const fmt = (v, c) => v.toLocaleString('pt-BR', {minimumFractionDigits: c, maximumFractionDigits: c});
      const agoraHora = () => { const h = new Date(); return p2(h.getHours()) + ':' + p2(h.getMinutes()); };
      const st = {sel: new Date(HOJE), mes: new Date(HOJE.getFullYear(), HOJE.getMonth(), 1), semana: false, filtro: 'todas', badge: 2, hist: [], pag: 'cal',
                  setTrato: [], setMov: [], feito: {}, ori: null, dest: null, peso: 0, dias: [], mesesDias: 1, unid: 'HORAS', det: null};
      const L = {}; Object.entries(D.setores).forEach(([s, ls]) => ls.forEach(([n, ua, an]) => L[n] = {n, s, ua, an}));

      /* ---------- utilidades de tela ---------- */
      const toast = msg => { const t = $('[data-mt-toast]'); t.textContent = msg; t.classList.add('is-on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('is-on'), 2300); };
      const modal = (tit, txt, bts) => { const m = $('[data-mt-modal]');
        m.innerHTML = '<div class="mt-dlg"><h6>' + tit + '</h6><p>' + txt + '</p><footer>' + bts.map((b, i) => '<button type="button" data-i="' + i + '">' + b.t + '</button>').join('') + '</footer></div>';
        m._bts = bts; m.classList.add('is-aberto'); };
      const alerta = txt => modal('Alerta', txt, [{t: 'OK'}]);
      const confirma = (txt, sim) => modal('Confirmação', txt, [{t: 'Não'}, {t: 'Sim', fn: sim}]);
      const carregando = (msg, ms, fim) => { const m = $('[data-mt-modal]'); m.innerHTML = '<div class="mt-car"><i></i>' + msg + '</div>'; m._bts = null; m.classList.add('is-aberto');
        setTimeout(() => { m.classList.remove('is-aberto'); fim && fim(); }, ms); };
      const badge = () => { $('[data-mt-badge]').textContent = st.badge ? st.badge : ''; };
      const datas = () => $$('[data-mt-data]').forEach(x => x.textContent = br(st.sel));
      const irPag = (nome, volta) => { if(nome === st.pag) return;
        const a = $('[data-mt-pag="' + st.pag + '"]'), b = $('[data-mt-pag="' + nome + '"]'); if(!b) return;
        if(!volta) st.hist.push(st.pag);
        a.classList.remove('is-ativa', 'is-entra-dir', 'is-entra-esq'); b.classList.remove('is-entra-dir', 'is-entra-esq'); void b.offsetWidth;
        b.classList.add('is-ativa', volta ? 'is-entra-esq' : 'is-entra-dir'); st.pag = nome; datas(); fechaPop();
        const r = b.querySelector('.mt-rolar'); if(r && !volta) r.scrollTop = 0;
        if(nome === 'cal') desenhaCal(); if(nome === 'pend') desenhaPend(); };
      const voltar = () => irPag(st.hist.pop() || 'cal', true);
      const fechaPop = () => $('[data-mt-pop]').classList.remove('is-aberto');
      const pop = html => { const p = $('[data-mt-pop]'); p.innerHTML = html; p.classList.add('is-aberto'); };

      /* ---------- campos ---------- */
      const campo = n => $('[data-mt-campo="' + n + '"]');
      const setCampo = (n, v) => { const c = campo(n); if(!c) return; c.textContent = v || c.dataset.ph; c.classList.toggle('is-vazio', !v); c.dataset.v = v || ''; };
      const val = n => { const c = campo(n); if(c) return c.dataset.v || ''; const i = $('[data-mt-in="' + n + '"]'); return i ? i.value.trim() : ''; };
      const setIn = (n, v) => { const i = $('[data-mt-in="' + n + '"]'); if(i) i.value = v; };
      const listaResp = n => $('[data-mt-lista="' + n + '"]');
      const resps = n => [...listaResp(n).querySelectorAll('div')].map(d => d.dataset.v);
      const desenhaLista = (n, itens) => { const l = listaResp(n); l.innerHTML = itens.length ? itens.map(v => '<div data-v="' + v + '">' + v + '<button type="button" data-mt="tira" aria-label="Remover"></button></div>').join('') : '<p>Sem registros.</p>'; };
      const addLista = (n, v) => { const it = resps(n); if(!it.includes(v)) it.push(v); desenhaLista(n, it); };
      $$('[data-mt-lista]').forEach(l => desenhaLista(l.dataset.mtLista, l.hasAttribute('data-padrao') ? [D.resp] : []));

      /* ---------- calendário ---------- */
      const doDia = k => D.agenda.filter(a => a.d === k && (st.filtro === 'todas' || (st.filtro === 'pend' ? !a.feita : a.feita)));
      const desenhaCal = () => {
        $('[data-mt-mes]').textContent = MESES[st.mes.getMonth()] + ' ' + st.mes.getFullYear();
        const ini = new Date(st.mes); ini.setDate(1 - ini.getDay()); let h = '';
        const comEv = new Set(D.agenda.map(a => a.d));
        for(let s = 0; s < 6; s++){ let tem = false, r = '';
          for(let d = 0; d < 7; d++){ const x = new Date(ini); x.setDate(ini.getDate() + s * 7 + d); const k = chave(x);
            const cls = [x.getMonth() !== st.mes.getMonth() ? 'is-fora' : '', k === chave(HOJE) ? 'is-hoje' : '', k === chave(st.sel) ? 'is-sel' : '', comEv.has(k) ? 'is-ev' : ''].join(' ');
            if(k === chave(st.sel)) tem = true; r += '<td class="' + cls + '" data-mt="dia" data-k="' + k + '">' + x.getDate() + '</td>'; }
          h += '<tr' + (tem ? '' : ' class="is-oculta"') + '>' + r + '</tr>'; }
        $('[data-mt-grade] tbody').innerHTML = h; $('[data-mt-grade]').classList.toggle('is-semana', st.semana);
        $('[data-mt="semana"]').classList.toggle('is-sel', st.semana); $('[data-mt="filtro"]').classList.toggle('is-sel', st.filtro !== 'todas');
        const cards = doDia(chave(st.sel));
        $('[data-mt-cards]').innerHTML = cards.length ? cards.map(a => { const i = D.agenda.indexOf(a);
          return '<div class="mt-card' + (a.feita ? ' is-feita' : '') + '" data-mt="card" data-i="' + i + '"><dl><dt>Responsável:</dt><dd>' + a.resp + '</dd><dt>Atividade:</dt><dd>' + a.tipo + '</dd><dt>Produto:</dt><dd>' + (a.prod || '-') + '</dd><dt>Duração:</dt><dd>' + dur(a) + '</dd></dl>'
            + '<input class="mt-cx" type="checkbox" data-mt="feita" data-i="' + i + '"' + (a.feita ? ' checked' : '') + ' aria-label="Concluída"><button class="mt-lapis" type="button" data-mt="card" data-i="' + i + '" aria-label="Editar"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 17.3V21h3.7L17.8 9.9l-3.7-3.7zM20.7 7a1 1 0 0 0 0-1.4l-2.3-2.3a1 1 0 0 0-1.4 0l-1.8 1.8 3.7 3.7z"/></svg></button></div>'; }).join('')
          : '<p>Sem Eventos</p>';
      };
      const dur = a => { const [h, m] = a.ini.split(':').map(Number), t = h * 60 + m + Math.round((a.min ? a.dur : a.dur * 60)); return a.ini + ' - ' + p2(Math.floor(t / 60) % 24) + ':' + p2(t % 60); };
      const mudaMes = n => { st.mes = new Date(st.mes.getFullYear(), st.mes.getMonth() + n, 1); desenhaCal(); };
      /* arrastar o calendário para os lados troca o mês */
      (() => { const g = $('[data-mt-grade]'); let x0 = null;
        g.addEventListener('pointerdown', e => { x0 = e.clientX; });
        g.addEventListener('pointerup', e => { if(x0 === null) return; const dx = e.clientX - x0; x0 = null; if(Math.abs(dx) > 40){ g._arrastou = true; mudaMes(dx < 0 ? 1 : -1); setTimeout(() => g._arrastou = false, 50); } }); })();

      /* ---------- detalhe e pendências ---------- */
      const desenhaDet = () => { const a = D.agenda[st.det], c = $('[data-mt-det]');
        c.innerHTML = '<div class="mt-det-h">Atividade</div><div class="mt-det-c"><dl><dt>Responsável:</dt><dd>' + a.resp + '</dd><dt>Atividade:</dt><dd>' + a.ativ + '</dd><dt>Tipo:</dt><dd>' + a.tipo + '</dd>'
          + (a.setor ? '<dt>Setor:</dt><dd>' + a.setor + '</dd>' : '') + '<dt>Produto:</dt><dd>' + (a.prod || '-') + '</dd><dt>Data:</dt><dd>' + br(daChave(a.d)) + '</dd><dt>Duração:</dt><dd>' + dur(a) + '</dd><dt>Concluída:</dt><dd>' + (a.feita ? 'Sim' : 'Não') + '</dd></dl>'
          + '<input type="checkbox" data-mt="feita" data-i="' + st.det + '"' + (a.feita ? ' checked' : '') + ' aria-label="Concluída"></div>'
          + '<div class="mt-det-h">Apontamentos<button type="button" data-mt="det-mais">+ Detalhes</button></div>'
          + (a.apont.length ? a.apont.map(p => '<div class="mt-det-c"><dl><dt>Início:</dt><dd>' + p.ini + '</dd><dt>Localidade:</dt><dd>' + p.loc + '</dd><dt>Produto:</dt><dd>' + p.prod + '</dd><dt>Quantidade:</dt><dd>' + p.qtd + '</dd>'
              + '<dt class="mt-dmais" hidden>Responsável:</dt><dd class="mt-dmais" hidden>' + (p.resp || a.resp) + '</dd><dt class="mt-dmais" hidden>Origem:</dt><dd class="mt-dmais" hidden>App MS Task (tablet)</dd></dl></div>').join('')
            : '<p class="mt-det-vazio">Nenhum apontamento realizado para esta atividade.</p>');
        $('[data-mt="reabrir"]').textContent = a.feita ? 'Reabrir' : 'Concluir'; };
      const desenhaPend = () => { const p = D.agenda.filter(a => !a.feita).sort((x, y) => x.d < y.d ? -1 : 1);
        $('[data-mt-pend]').innerHTML = '<div class="mt-pend is-env"><b>Registros aguardando envio: ' + st.badge + '</b>' + (st.badge ? 'Use “Enviar Dados” no menu para sincronizar com o MS Task Web.' : 'Todos os registros foram enviados.') + '</div>'
          + (p.length ? p.map(a => '<div class="mt-pend" data-mt="card" data-i="' + D.agenda.indexOf(a) + '"><b>' + a.ativ + '</b>' + br(daChave(a.d)) + ' · ' + dur(a) + ' · ' + a.resp + '</div>').join('') : '<p class="mt-det-vazio">Nenhuma atividade pendente.</p>'); };

      /* ---------- seletor (lista em tela cheia) ---------- */
      const OPC = {
        'setor-trato': () => Object.keys(D.setores), 'setor-mov': () => Object.keys(D.setores), 'setor-ativ': () => Object.keys(D.setores),
        'loc-trato': () => (st.setTrato.length ? st.setTrato : Object.keys(D.setores)).flatMap(s => D.setores[s].map(l => l[0])),
        'prod-trato': () => D.produtos.map(p => [p, 'KG']), 'prod-ativ': () => D.produtos.map(p => [p, 'KG']),
        'resp-trato': () => D.pessoas, 'resp-mov': () => D.pessoas, 'resp-manut': () => D.pessoas, 'resp-ativ': () => D.pessoas,
        'tipo-mov': () => ['Total', 'Parcial'], 'ori': () => st.setMov.flatMap(s => D.setores[s].map(l => l[0])).filter(n => L[n].an > 0),
        'dest': () => st.setMov.flatMap(s => D.setores[s].map(l => l[0])).filter(n => n !== st.ori),
        'maq': () => D.maquinas, 'peca': () => D.pecas, 'ativ': () => D.atividades, 'prop': () => [$('.mt-bar b').textContent]};
      const abreSel = alvo => {
        if((alvo === 'ori' || alvo === 'dest') && !st.setMov.length){ alerta('Selecione pelo menos um setor para continuar'); return; }
        if(alvo === 'dest' && !st.ori){ alerta('Selecione a origem antes do destino.'); return; }
        const s = $('[data-mt-sel]'); s._alvo = alvo; s._itens = OPC[alvo]();
        const f = s.querySelector('[data-mt-filtro]'); f.value = ''; desenhaSel(''); s.classList.add('is-aberto'); };
      const rotulo = it => Array.isArray(it) ? (it[1] === 'KG' || it[1] === 'UN' || it[1] === 'LT' ? '<b>Nome:</b> ' + it[0] + '<small><b>Unidade de medida:</b> ' + it[1] + '</small>' : it[0] + '<small>' + it[1] + '</small>') : it;
      const desenhaSel = q => { const s = $('[data-mt-sel]'), qq = q.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
        const its = s._itens.map((it, i) => [it, i]).filter(([it]) => !qq || (Array.isArray(it) ? it.join(' ') : it).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().includes(qq));
        s.querySelector('[data-mt-sel-lista]').innerHTML = its.length ? its.map(([it, i]) => '<button type="button" data-mt="escolhe" data-i="' + i + '">' + rotulo(it) + '</button>').join('') : '<p>Nenhum registro encontrado.</p>'; };
      const escolhe = i => { const s = $('[data-mt-sel]'), it = s._itens[i], v = Array.isArray(it) ? it[0] : it, a = s._alvo; s.classList.remove('is-aberto');
        if(a.startsWith('resp-')) return addLista(a, v);
        if(a === 'setor-trato'){ if(!st.setTrato.includes(v)) st.setTrato.push(v); return desenhaLocs(); }
        if(a === 'setor-mov'){ if(!st.setMov.includes(v)) st.setMov.push(v); desenhaLista('setor-mov', st.setMov); return desenhaGraf(); }
        setCampo(a, v);
        if(a === 'loc-trato'){ $('[data-mt="sel"][data-alvo="prod-trato"]').disabled = false; return atualizaBal(); }
        if(a === 'prod-trato'){ $('[data-mt-bal]').classList.add('is-on'); return atualizaBal(); }
        if(a === 'ori'){ st.ori = v; if(st.dest === v){ st.dest = null; setCampo('dest', ''); } return calcMov(true); }
        if(a === 'dest'){ st.dest = v; return calcMov(); }
        if(a === 'tipo-mov') return calcMov(true);
        if(a === 'peca'){ $('[data-mt-un]').textContent = ' - ' + it[1]; return; }
        if(a === 'ativ') return tipoAtiv(it[1]); };

      /* ---------- trato: setores, localidades e balança ---------- */
      const tile = (n, extra, trato) => { const l = L[n], f = trato && st.feito[n]; return '<button type="button" class="mt-tile' + (l.an ? '' : ' is-zero') + (f ? ' is-feito' : '') + (extra || '') + '" data-mt="tile" data-n="' + n + '"><b>' + n + '</b><div><span>' + fmt(l.ua, 2).replace(',', '.') + '<small>UA</small></span><span>' + l.an + '<small>Animais</small></span></div>' + (f ? '<em>✓ Trato: ' + fmt(f.kg, 2) + ' KG (' + f.n + 'x)</em>' : '') + '</button>'; };
      const chips = (lista, onde) => lista.length ? lista.map(s => '<div class="mt-chip"><button type="button" data-mt="tira-setor" data-onde="' + onde + '" data-s="' + s + '" aria-label="Remover setor"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 3h6l1 1.5h4V7H4V4.5h4zM5.5 8.5h13l-1 12.5h-11z"/></svg></button><span>' + s + '</span></div>').join('') : '<p>Selecione pelo menos um setor</p>';
      const desenhaLocs = () => { const loc = val('loc-trato');
        $('[data-mt-locs]').innerHTML = '<div class="mt-chips">' + chips(st.setTrato, 'trato') + '</div><div class="mt-tiles">' + st.setTrato.flatMap(s => D.setores[s].map(l => tile(l[0], l[0] === loc ? ' is-sel' : '', true))).join('') + '</div>'; };
      const rec = () => { const l = L[val('loc-trato')]; return l ? Math.max(20, Math.round(l.an * 1.6)) : 0; };
      const atualizaBal = () => { const r = rec(); $('[data-mt-peso]').textContent = fmt(st.peso, 2).replace('.', '').replace(',', '.'); $('[data-mt-rec]').textContent = r + 'KG';
        $('[data-mt-nivel]').style.height = (r ? Math.min(100, 100 * st.peso / r) : 0) + '%';
        const f = st.feito[val('loc-trato')]; $('[data-mt-feito]').innerHTML = f ? 'Já fornecido hoje nesta localidade: <b>' + fmt(f.kg, 2) + ' KG</b> em ' + f.n + ' trato(s)' : ''; };
      const abaSel = (pag, aba) => { const p = $('[data-mt-pag="' + pag + '"]'); p.querySelectorAll('[data-mt="aba"]').forEach(b => b.classList.toggle('is-sel', b.dataset.aba === aba)); p.querySelectorAll('.mt-aba').forEach(a => a.classList.toggle('is-sel', a.dataset.aba === aba)); };

      /* ---------- movimentação ---------- */
      const calcMov = reset => { const o = L[st.ori], d = L[st.dest], total = val('tipo-mov') === 'Total';
        setIn('qtd-ani', o ? o.an : ''); const q = $('[data-mt-in="qtd-mov"]');
        if(o && (reset || total)) q.value = o.an; q.readOnly = total; q.classList.toggle('is-ro', total);
        const n = num(q.value);
        setIn('tx', d ? fmt(d.ua, 2) : ''); setIn('qtd-apos', d && o ? d.an + n : '');
        setIn('tx-apos', d && o ? fmt(d.ua + (o.an ? o.ua * n / o.an : 0), 2) : ''); desenhaGraf(); };
      const desenhaGraf = () => { const g = $('[data-mt-graf]'), nomes = st.setMov.flatMap(s => D.setores[s].map(l => l[0]));
        const cab = (t, n) => '<div><h6>' + t + '</h6>' + (n ? '<div class="mt-chip" style="justify-content:center"><span style="width:80%">' + n + '</span></div><p style="text-align:center;margin:.6cqw 0 0"><a style="color:#2342d8;text-decoration:underline;font-size:1.9cqw;cursor:pointer" data-mt="tile-det" data-n="' + n + '">Detalhe</a></p>' : '<p style="text-align:center;font-size:1.9cqw;color:#888;margin:0">Toque em uma localidade</p>') + '</div>';
        g.innerHTML = '<div class="mt-graf">' + cab('Origem', st.ori) + cab('Destino', st.dest) + '</div><div class="mt-chips" style="margin-top:1.6cqw">' + chips(st.setMov, 'mov') + '</div>'
          + '<div class="mt-tiles">' + nomes.map(n => tile(n, n === st.ori ? ' is-ori' : n === st.dest ? ' is-sel' : '')).join('') + '</div>'; };

      /* ---------- nova atividade ---------- */
      const tipoAtiv = tipo => { $('[data-mt-se="setor"]').style.display = /Tratos|Movimenta/.test(tipo || '') ? '' : 'none'; $('[data-mt-se="prod"]').style.display = /Tratos/.test(tipo || '') ? '' : 'none'; };
      const limpaAtiv = () => { ['ativ', 'setor-ativ', 'prod-ativ'].forEach(n => setCampo(n, '')); setCampo('prop', $('.mt-bar b').textContent); setIn('ini', '08:00'); setIn('dur', ''); setIn('qtd-dias', '');
        $('[data-mt-rep]').classList.remove('is-on'); st.dias = []; st.mesesDias = 1; $('[data-mt-dias-txt]').classList.remove('is-on'); desenhaLista('resp-ativ', []);
        $('[data-mt-pag="ativ"] [data-mt-obs]').value = ''; tipoAtiv(''); };
      const desenhaDias = () => { const box = $('[data-mt-meses]'); let h = '';
        for(let k = 0; k < st.mesesDias; k++){ const m = new Date(st.sel.getFullYear(), st.sel.getMonth() + k, 1), ult = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
          h += '<div class="mt-mes"><h6>' + MESES[m.getMonth()] + '/' + m.getFullYear() + '<i>i</i></h6><div class="mt-mes-sem">' + ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(x => '<span>' + x + '</span>').join('') + '</div><div class="mt-mes-g">'
            + '<span></span>'.repeat(m.getDay());
          for(let d = 1; d <= ult; d++){ const x = new Date(m.getFullYear(), m.getMonth(), d), kk = chave(x);
            h += '<button type="button" data-mt="dia-rep" data-k="' + kk + '"' + (x < st.sel ? ' disabled' : '') + (st.dias.includes(kk) ? ' class="is-sel"' : '') + '>' + d + '</button>'; }
          h += '</div></div>'; }
        box.innerHTML = h; $('[data-mt-dias-n]').textContent = st.dias.length; };
      const aplicaDias = () => { st.dias.sort(); setIn('qtd-dias', st.dias.length); $('[data-mt-dias]').classList.remove('is-aberto');
        const t = $('[data-mt-dias-txt]'); t.style.color = '#1f6f8c'; t.textContent = 'Dias: ' + st.dias.map(k => k.slice(8) + '/' + k.slice(5, 7)).join(', '); t.classList.add('is-on'); };

      /* ---------- salvar ---------- */
      const novoApont = (tipo, ativ, prod, ap, setor) => { const k = chave(HOJE);
        let a = D.agenda.find(x => x.d === k && x.tipo === tipo && !x.feita);
        if(!a){ a = {d: k, resp: ap.resp, ativ, tipo, prod, setor: setor || '', ini: agoraHora(), dur: 1, feita: true, apont: []}; D.agenda.push(a); }
        a.apont.push(ap); a.feita = true; st.badge++; badge(); };
      const salvarTrato = () => { const loc = val('loc-trato'), prod = val('prod-trato'), rs = resps('resp-trato');
        if(!loc || !prod) return alerta('Informe a localidade e o produto do trato.');
        if(!st.peso) return alerta('Informe a quantidade fornecida na balança.');
        if(!rs.length) return alerta('Adicione pelo menos um responsável.');
        carregando('Salvando aguarde...', 900, () => { toast('Apontamento realizado com sucesso!');
          const fz = st.feito[loc] = st.feito[loc] || {kg: 0, n: 0}; fz.kg += st.peso; fz.n++;
          novoApont('Tratos nutricionais', '*TRATOS NUTRICIONAIS', prod, {ini: br(HOJE) + ' ' + agoraHora(), loc, prod, qtd: fmt(st.peso, 2) + ' KG', resp: rs.join(', ')}, L[loc].s);
          st.peso = 0; setCampo('prod-trato', ''); $('[data-mt-bal]').classList.remove('is-on'); setCampo('loc-trato', ''); $('[data-mt="sel"][data-alvo="prod-trato"]').disabled = true;
          $('[data-mt-pag="trato"] [data-mt-obs]').value = ''; atualizaBal(); desenhaLocs(); abaSel('trato', 'loc'); }); };
      const salvarMov = () => { const rs = resps('resp-mov'), n = num(val('qtd-mov')), o = L[st.ori], d = L[st.dest];
        if(!st.setMov.length) return alerta('Selecione pelo menos um setor para continuar');
        if(!o || !d) return alerta('Informe a origem e o destino da movimentação.');
        if(!n) return alerta('Informe a quantidade de animais a movimentar.');
        if(n > o.an) return alerta('A quantidade a movimentar (' + n + ') é maior que a quantidade de animais da origem (' + o.an + ').');
        if(!rs.length) return alerta('Adicione pelo menos um responsável.');
        carregando('Salvando aguarde...', 1000, () => { toast('Apontamento realizado com sucesso!');
          const ua = o.an ? o.ua * n / o.an : 0; o.ua = Math.max(0, o.ua - ua); o.an -= n; d.ua += ua; d.an += n;
          novoApont('Movimentação Pasto', 'MOVIMENTAR ANIMAIS', '', {ini: br(HOJE) + ' ' + agoraHora(), loc: o.n + ' → ' + d.n, prod: '-', qtd: n + ' cab.', resp: rs.join(', ')}, o.s);
          st.ori = null; st.dest = null; ['ori', 'dest'].forEach(x => setCampo(x, '')); ['qtd-ani', 'qtd-mov', 'tx', 'qtd-apos', 'tx-apos'].forEach(x => setIn(x, ''));
          $('[data-mt-pag="mov"] [data-mt-obs]').value = ''; desenhaGraf(); desenhaLocs(); abaSel('mov', 'graf'); }); };
      const salvarManut = () => { const maq = val('maq'), hi = num(val('h-ini')), hf = num(val('h-fim')), pc = val('peca'), q = num(val('qtd-peca')), rs = resps('resp-manut');
        if(!maq) return alerta('Selecione o maquinário.');
        if(!val('h-ini') || !val('h-fim')) return alerta('Informe o horímetro/hodômetro inicial e final.');
        if(hf < hi) return alerta('O horímetro final deve ser maior ou igual ao inicial.');
        if(!pc || !q) return alerta('Informe o produto e a quantidade utilizada.');
        if(!rs.length) return alerta('Adicione pelo menos um responsável.');
        carregando('Salvando aguarde...', 900, () => { toast('Apontamento realizado com sucesso!'); const un = (D.pecas.find(p => p[0] === pc) || ['', 'UN'])[1];
          novoApont('Manutenção de Maquinários', 'MANUTENÇÃO DE MAQUINÁRIO', pc, {ini: br(HOJE) + ' ' + agoraHora(), loc: maq, prod: pc, qtd: fmt(q, 2) + ' ' + un + ' · ' + fmt(hf - hi, 1) + ' h', resp: rs.join(', ')});
          ['maq', 'peca'].forEach(x => setCampo(x, '')); ['h-ini', 'h-fim', 'qtd-peca'].forEach(x => setIn(x, '')); $('[data-mt-un]').textContent = ''; $('[data-mt-pag="manut"] [data-mt-obs]').value = ''; }); };
      const salvarAtiv = () => { const ativ = val('ativ'), dd = num(val('dur')), rs = resps('resp-ativ'), ini = val('ini'), rep = $('[data-mt-rep]').classList.contains('is-on');
        if(!val('prop')) return alerta('Selecione a propriedade.');
        if(!ativ || !dd || !rs.length || !/^\d{1,2}:\d{2}$/.test(ini)) return alerta('Preencha os campos obrigatórios: Atividade, Início Previsto, Duração Prevista e Responsáveis.');
        let ds = [chave(st.sel)];
        if(rep){ const q = num(val('qtd-dias')); if(!q) return alerta('Informe a quantidade de dias.');
          if(st.dias.length) ds = st.dias.slice(); else { ds = []; for(let i = 0; i < q; i++){ const x = new Date(st.sel); x.setDate(x.getDate() + i); ds.push(chave(x)); } } }
        const it = D.atividades.find(a => a[0] === ativ) || [ativ, 'Genérica'];
        carregando('Salvando aguarde...', 900, () => { toast('Agendamento realizado com sucesso!');
          ds.forEach(k => D.agenda.push({d: k, resp: rs.join(', '), ativ, tipo: it[1], prod: val('prod-ativ'), setor: val('setor-ativ'), ini: ini.length === 4 ? '0' + ini : ini, dur: dd, min: st.unid !== 'HORAS', feita: false, apont: []}));
          st.badge++; badge(); limpaAtiv(); st.hist = []; irPag('cal', true); }); };

      /* ---------- cliques ---------- */
      app.addEventListener('click', e => {
        const m = $('[data-mt-modal]'); if(m.classList.contains('is-aberto')){ const b = e.target.closest('.mt-dlg footer button'); if(b && m._bts){ m.classList.remove('is-aberto'); const f = m._bts[+b.dataset.i].fn; f && f(); } return; }
        const cpo = e.target.closest('[data-mt-campo]');
        if(cpo){ const bt = cpo.parentElement.querySelector('[data-mt="sel"]'); if(bt && !bt.disabled) abreSel(cpo.dataset.mtCampo); else if(cpo.dataset.mtCampo === 'tipo-mov') abreSel('tipo-mov'); return; }
        const b = e.target.closest('[data-mt]'); if(!e.target.closest('[data-mt-pop]') && !(b && ['filtro', 'sino'].includes(b.dataset.mt))) fechaPop(); if(!b) return;
        const a = b.dataset.mt;
        if(a === 'voltar') return voltar();
        if(a.startsWith('ir:')){ const p = a.slice(3); if(p === 'trato'){ abaSel('trato', 'loc'); desenhaLocs(); } if(p === 'mov'){ abaSel('mov', 'comum'); desenhaGraf(); } return irPag(p); }
        if(a === 'dia'){ if($('[data-mt-grade]')._arrastou) return; const d = daChave(b.dataset.k); st.sel = d; if(d.getMonth() !== st.mes.getMonth() || d.getFullYear() !== st.mes.getFullYear()) st.mes = new Date(d.getFullYear(), d.getMonth(), 1); return desenhaCal(); }
        if(a === 'hoje'){ st.sel = new Date(HOJE); st.mes = new Date(HOJE.getFullYear(), HOJE.getMonth(), 1); return desenhaCal(); }
        if(a === 'semana'){ st.semana = !st.semana; return desenhaCal(); }
        if(a === 'filtro') return pop('<h6>Exibir atividades</h6>' + [['todas', 'Todas'], ['pend', 'Pendentes'], ['feitas', 'Concluídas']].map(([k, t]) => '<button type="button" data-mt="filtra" data-f="' + k + '"' + (st.filtro === k ? ' class="is-sel"' : '') + '>' + t + '</button>').join(''));
        if(a === 'filtra'){ st.filtro = b.dataset.f; fechaPop(); return desenhaCal(); }
        if(a === 'sino') return pop('<h6>Notificações</h6><p><b>Registros aguardando envio</b>' + st.badge + ' registro(s) gravado(s) no tablet.</p><p><b>Última sincronização</b>' + br(HOJE) + ' 06:12 · dados recebidos do MS Task Web</p><p><b>Agenda</b>' + D.agenda.filter(x => !x.feita).length + ' atividade(s) pendente(s).</p>');
        if(a === 'card'){ st.det = +b.dataset.i; desenhaDet(); return irPag('det'); }
        if(a === 'feita'){ e.stopPropagation(); const it = D.agenda[+b.dataset.i]; it.feita = b.checked; st.badge++; badge(); toast(it.feita ? 'Atividade concluída.' : 'Atividade reaberta.'); if(st.pag === 'det') desenhaDet(); return desenhaCal(); }
        if(a === 'reabrir'){ const it = D.agenda[st.det]; const f = () => { it.feita = !it.feita; st.badge++; badge(); desenhaDet(); desenhaCal(); toast(it.feita ? 'Atividade concluída.' : 'Atividade reaberta.'); };
          return it.feita ? confirma('Deseja reabrir esta atividade?', f) : f(); }
        if(a === 'det-mais'){ $$('.mt-dmais').forEach(x => x.hidden = !x.hidden); return; }
        if(a === 'nova'){ limpaAtiv(); return irPag('ativ'); }
        if(a === 'gaveta'){ fechaPop(); return app.classList.add('is-gaveta'); }
        if(a === 'gaveta-fechar') return app.classList.remove('is-gaveta');
        if(a.startsWith('g:')){ const g = a.slice(2); app.classList.remove('is-gaveta');
          if(g === 'cal'){ st.hist = []; return irPag('cal', true); }
          if(g === 'pend') return irPag('pend');
          if(g === 'config') return modal('Configurações', 'Servidor: app.mstask.com.br<br>Usuário: carlos.brandao<br>Propriedade: ' + $('.mt-bar b').textContent + '<br>Versão do aplicativo: 3.8.2', [{t: 'OK'}]);
          if(g === 'enviar') return setTimeout(() => { if(!st.badge) return alerta('Não há dados pendentes de envio.');
            carregando('Enviando Dados...', 1300, () => { st.badge = 0; badge(); toast('Dados enviados com sucesso!'); if(st.pag === 'pend') desenhaPend(); }); }, 380);
          if(g === 'receber') return setTimeout(() => carregando('Recebendo dados aguarde...', 1600, () => { const am = new Date(HOJE); am.setDate(am.getDate() + 1); const k = chave(am);
            if(!D.agenda.some(x => x.d === k && x.ativ === 'SALGA DE COCHO')) D.agenda.push({d: k, resp: 'RAFAEL MOURA', ativ: 'SALGA DE COCHO', tipo: 'Tratos nutricionais', prod: 'SAL PROTEINADO', setor: 'RETIRO SANTA CLARA', ini: '07:30', dur: 2, feita: false, apont: []});
            desenhaCal(); toast('Dados recebidos com sucesso!'); }), 380);
          if(g === 'limpar-dados') return setTimeout(() => confirma('Deseja limpar os dados do aplicativo? Os registros não enviados serão perdidos.', () => st.badge ? alerta('Existem ' + st.badge + ' registro(s) pendente(s) de envio. Envie os dados antes de limpar.') : toast('Dados limpos com sucesso!')), 380);
          if(g === 'sair') return setTimeout(() => confirma('Deseja sair do aplicativo?', () => toast('Sessão encerrada (protótipo).')), 380);
          return; }
        if(a === 'sel') return abreSel(b.dataset.alvo);
        if(a === 'sel-fechar') return $('[data-mt-sel]').classList.remove('is-aberto');
        if(a === 'escolhe') return escolhe(+b.dataset.i);
        if(a === 'tira'){ const l = b.closest('[data-mt-lista]').dataset.mtLista, v = b.parentElement.dataset.v;
          if(l === 'setor-mov'){ st.setMov = st.setMov.filter(x => x !== v); if(st.ori && L[st.ori].s === v){ st.ori = null; setCampo('ori', ''); } if(st.dest && L[st.dest].s === v){ st.dest = null; setCampo('dest', ''); } desenhaLista(l, st.setMov); return calcMov(); }
          return desenhaLista(l, resps(l).filter(x => x !== v)); }
        if(a === 'tira-setor'){ const s = b.dataset.s; if(b.dataset.onde === 'trato'){ st.setTrato = st.setTrato.filter(x => x !== s); return desenhaLocs(); }
          st.setMov = st.setMov.filter(x => x !== s); desenhaLista('setor-mov', st.setMov); if(st.ori && L[st.ori].s === s){ st.ori = null; setCampo('ori', ''); } if(st.dest && L[st.dest].s === s){ st.dest = null; setCampo('dest', ''); } return calcMov(); }
        if(a === 'aba'){ const pg = b.closest('[data-mt-pag]').dataset.mtPag; if(pg === 'mov' && b.dataset.aba === 'graf') desenhaGraf(); return abaSel(pg, b.dataset.aba); }
        if(a === 'tile'){ const n = b.dataset.n;
          if(st.pag === 'trato'){ setCampo('loc-trato', n); $('[data-mt="sel"][data-alvo="prod-trato"]').disabled = false; atualizaBal(); desenhaLocs(); return abaSel('trato', 'trato'); }
          if(!st.ori || st.ori === n){ if(st.ori === n){ st.ori = null; setCampo('ori', ''); return calcMov(); } if(!L[n].an) return alerta('A localidade ' + n + ' não possui animais para movimentar.'); st.ori = n; setCampo('ori', n); return calcMov(true); }
          st.dest = n; setCampo('dest', n); calcMov(); return abaSel('mov', 'comum'); }
        if(a === 'tile-det'){ const l = L[b.dataset.n]; return modal(l.n, 'Setor: ' + l.s + '<br>Animais: ' + l.an + '<br>Lotação: ' + fmt(l.ua, 2) + ' UA/ha', [{t: 'OK'}]); }
        if(a === 'info-mov') return modal('Movimentar Animais', 'Escolha os setores, a origem e o destino. A taxa de lotação do destino após a movimentação é calculada automaticamente. Na aba Gráfico, toque na localidade de origem e depois na de destino.', [{t: 'OK'}]);
        if(a === 'peso'){ const v = +b.dataset.v; st.peso = v ? Math.round((st.peso + v) * 100) / 100 : 0; return atualizaBal(); }
        if(a === 'extra') return b.closest('.mt-rolar').querySelector('.mt-extra').classList.toggle('is-aberto');
        if(a === 'toast') return toast(b.dataset.msg);
        if(a === 'salvar-trato') return salvarTrato();
        if(a === 'salvar-mov') return salvarMov();
        if(a === 'salvar-manut') return salvarManut();
        if(a === 'salvar-ativ') return salvarAtiv();
        if(a === 'limpar') return limpaAtiv();
        if(a === 'unid'){ st.unid = st.unid === 'HORAS' ? 'MINUTOS' : 'HORAS'; b.textContent = st.unid; $('[data-mt-in="dur"]').placeholder = st.unid === 'HORAS' ? 'Horas' : 'Minutos'; return; }
        if(a === 'repetir'){ const r = $('[data-mt-rep]'); r.classList.toggle('is-on'); if(r.classList.contains('is-on')) setTimeout(() => $('[data-mt-in="qtd-dias"]').focus(), 50); return; }
        if(a === 'dias'){ if(!st.dias.length) st.dias = [chave(st.sel)]; desenhaDias(); return $('[data-mt-dias]').classList.add('is-aberto'); }
        if(a === 'dia-rep'){ const k = b.dataset.k; st.dias = st.dias.includes(k) ? st.dias.filter(x => x !== k) : st.dias.concat(k); b.classList.toggle('is-sel'); $('[data-mt-dias-n]').textContent = st.dias.length; return; }
        if(a === 'mais-mes'){ if(st.mesesDias < 3){ st.mesesDias++; desenhaDias(); const mm = $('[data-mt-meses]'); mm.scrollTop = mm.scrollHeight; } else toast('Limite de 3 meses por agendamento.'); return; }
        if(a === 'dias-fechar') return $('[data-mt-dias]').classList.remove('is-aberto');
        if(a === 'dias-aplicar'){ const q = num(val('qtd-dias')); if(!st.dias.length) return alerta('Selecione pelo menos um dia.');
          if(q && st.dias.length > q) return confirma('A quantidade de dias selecionados está maior que o estabelecido. Deseja prosseguir?', aplicaDias);
          return aplicaDias(); }
        if(a === 'prop'){ return; }
      });
      /* lixeiras dos campos fixos: Propriedade e Tipo Movimentação */
      $$('[data-mt="sel"][data-alvo="prop"], [data-mt="sel"][data-alvo="tipo-mov"]').forEach(bt => bt.addEventListener('click', e => { e.stopPropagation(); setCampo(bt.dataset.alvo, ''); if(bt.dataset.alvo === 'tipo-mov') calcMov(); }, true));
      $('[data-mt-campo="prop"]').addEventListener('click', e => { e.stopPropagation(); abreSel('prop'); }, true);
      app.addEventListener('input', e => {
        if(e.target.matches('[data-mt-filtro]')) desenhaSel(e.target.value);
        if(e.target.matches('[data-mt-in="qtd-mov"]')) calcMov();
        if(e.target.matches('[data-mt-in="qtd-dias"]')){ st.dias = []; $('[data-mt-dias-txt]').classList.remove('is-on'); }
      });
      badge(); datas(); desenhaCal(); tipoAtiv('');
    })();
