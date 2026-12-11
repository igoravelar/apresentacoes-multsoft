    /* ---- Sistema Web MultBovinos (slide 125): réplica navegável dos dashboards (dados fictícios) ---- */
    (function(){
      const sec = document.querySelector('.slide.wb'); if(!sec) return;
      const tela = sec.querySelector('.wb-tela'), corpo = sec.querySelector('[data-wb-corpo]');
      const $ = s => tela.querySelector(s), $$ = s => [...tela.querySelectorAll(s)];
      const IC = {
        ref: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 0 1-14.3 4.9M4 12A8 8 0 0 1 18.3 7.1"/><path d="M19 3v4.5h-4.5M5 21v-4.5h4.5"/></svg>',
        fil: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 4h18l-7 8.5V20l-4-2v-5.5z"/></svg>',
        men: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
        zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5M8 10.5h5M10.5 8v5"/></svg>',
        dl: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11 3h2v9l3-3 1.4 1.4L12 15.8 6.6 10.4 8 9l3 3zM4 18h16v3H4z"/></svg>',
        gear: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m19.4 13 1.9 1.5-2 3.4-2.3-.9a7 7 0 0 1-1.8 1l-.4 2.5h-4l-.4-2.5a7 7 0 0 1-1.8-1l-2.3.9-2-3.4L6.2 13a7 7 0 0 1 0-2L4.3 9.5l2-3.4 2.3.9a7 7 0 0 1 1.8-1L10.8 3.5h4l.4 2.5a7 7 0 0 1 1.8 1l2.3-.9 2 3.4-1.9 1.5a7 7 0 0 1 0 2zM12.8 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/></svg>',
        fim: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 5l9 7-9 7zM13 5l7 7-7 7zM20 5h2v14h-2z"/></svg>',
        lupa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>',
        cal: '<svg viewBox="0 0 24 24" fill="none" stroke="#4da556" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="1"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>'
      };
      const I = k => '<button type="button" class="wb-i" data-wb="ajuda" data-aj="' + (k || '') + '" aria-label="Ajuda">i</button>';
      const n0 = v => String(Math.round(v));
      const num0 = v => parseFloat(String(v).replace(',', '.')) || 0;
      const nm = v => Math.round(v).toLocaleString('pt-BR');
      const p2 = v => v.toFixed(2);
      const pc = v => v.toFixed(2).replace('.', ',');

      /* ---------------- dados fictícios ---------------- */
      const FAZ = [
        {n: 'FAZENDA BOA FORTUNA', rs: 'AGROPECUÁRIA BOA FORTUNA', doc: '- / 30412875 / -', dono: 'Carlos Brandão', k: 1},
        {n: 'FAZENDA GADO MANSO', rs: '', doc: '7310452209185 / - / -', dono: 'Carlos Brandão', k: .62},
        {n: 'FAZENDA SANTA LUZIA', rs: 'SANTA LUZIA PECUÁRIA', doc: '- / 58219034 / 21.478.903/0001-55', dono: 'Agropecuária Modelo Ltda', k: 1.38},
        {n: 'FAZENDA RIO VERDE', rs: 'RIO VERDE AGROPASTORIL', doc: '- / 47120956 / -', dono: 'Agropecuária Modelo Ltda', k: .85},
        {n: 'FAZENDA TRÊS BARRAS', rs: '', doc: '- / - / -', dono: 'Rafael Moura', k: .47}];
      const EMS = {'EM 25/26': {per: 'De 01/10/2025 até 31/03/2026', dgf: '(De 01/10/2025 Até 31/03/2026)', f: 1}, 'EM 24/25': {per: 'De 01/10/2024 até 31/03/2025', dgf: '(De 01/10/2024 Até 31/03/2025)', f: .93},
                   'EM 23/24': {per: 'De 01/10/2023 até 31/03/2024', dgf: '(De 01/10/2023 Até 31/03/2024)', f: .88}};
      const st = {faz: 0, escopo: 'esta', aba: 'reprodutivo', pag: 'dash', em: 'EM 25/26', fil: {}, carregando: false, boxCarregando: '', atu: {}};
      const RF = box => st.atu[box] || 1;   /* fator aplicado pelo botão Atualizar do box */
      const K = () => (st.escopo === 'todas' ? FAZ.reduce((a, f) => a + f.k, 0) : FAZ[st.faz].k) * (EMS[st.em].f);
      const KF = box => { const f = st.fil[box] || {}; return (f.raca && f.raca !== 'Todas' ? .78 : 1) * (f.mult || 1) * RF(box); };
      const TOUROS = ['SERRA ALTA 0870', 'VALE VERDE 1145', 'RIO CLARO 0932', 'BOA VISTA 1201', 'MONTE ALEGRE 0788'];
      const LOTES = ['LOTE EM 25/26 - 01', 'LOTE EM 25/26 - 02', 'LOTE EM 25/26 - 03', 'LOTE REPASSE 01'];
      const PASTOS = ['PASTO A', 'PASTO B', 'PASTO MORRO', 'RETIRO SÃO JOÃO', 'MÓDULO A1', 'BEIRA RIO'];

      /* ---------------- moldura dos boxes ---------------- */
      const ferr = (box, dias, tools) => '<div class="wb-ferr">' + (dias ? '<span>' + (st.atu[box] ? dias.replace(/^[\d.,]+/, '0') : dias) + '</span>' : '') + tools.map(t => '<button type="button" data-wb="' + t + '" data-box="' + box + '" title="' + ({ref: 'Atualizar', fil: 'Filtro', men: 'Opções', zoom: 'Detalhar', dl: 'Exportar', gear: 'Configurar', fim: 'Avançar'})[t] + '">' + IC[t] + '</button>').join('') + '</div>';
      const box = (key, cls, titulo, sub, dias, tools, conteudo, aj) => '<div class="wb-box ' + cls + '" data-box="' + key + '">' + ferr(key, dias, tools)
        + '<h4>' + titulo + (aj === false ? '' : ' ' + I(aj || key)) + '</h4><p class="wb-sub">' + (sub || '&nbsp;') + '</p>'
        + (st.carregando || st.boxCarregando === key ? '<div class="wb-car"><i></i><i></i><i></i></div>' : conteudo) + '</div>';
      const lk = (txt, drill, seta, val) => '<button type="button" class="wb-lk' + (seta ? ' wb-seta' : '') + '" data-wb="' + (seta ? 'pop' : 'lista') + '" data-drill="' + drill + '"' + (val != null ? ' data-n="' + val + '"' : '') + '>' + txt + '</button>';
      const it = (txt, drill, seta, aj, val) => '<span class="wb-it">' + lk(txt, drill, seta, val) + (aj === false ? '' : I(aj || drill)) + '</span>';
      const c = (v, t) => '<span class="wb-c' + (t ? ' wb-c--' + t : '') + '">' + v + '</span>';

      /* ---------------- dashboard Reprodutivo ---------------- */
      const D = () => { const k = K() * KF('resumo'); const r = x => Math.round(x * k);
        const fem = r(412), ins = r(468), pren = r(301), diag = Math.max(1, Math.round(pren / .8575));
        return {k, fem, ins, pren, diag, tx: 100 * pren / Math.max(1, Math.round(fem * .9998 - r(37) + 0)), conc: 100 * pren / Math.max(1, ins), semres: r(37), perdas: r(9)}; };
      const bxResumo = () => { const d = D(), k = d.k, em = EMS[st.em];
        const L = [['Fêmeas Inseminadas', 'femeas', 1, nm(6480 * k).replace(/\./g, ''), d.fem], ['Nº de Inseminações', 'insem', 0, n0(7520 * k), d.ins], ['Fêmeas Prenhez', 'femprenhez', 1, n0(5930 * k), d.pren],
          ['Taxa de Prenhez', 'taxaprenhez', 1, '85%', p2(Math.min(99.9, 100 * d.pren / Math.max(1, d.fem - d.semres))) + '%'], ['Taxa de Concepção IA Média', 'concepcao', 0, '45%', p2(Math.min(99.9, d.conc + 6)) + '%'],
          ['Sem Resultados', 'semres', 0, '', d.semres], ['Perdas Gestacionais', 'perdas', 0, '10%', d.perdas]];
        return box('resumo', '', 'Estação Monta', em.per, '16 d', ['ref', 'fil', 'men'],
          '<table class="wb-tab"><thead><tr><th>Itens</th><th style="width:20%">Previsão</th><th style="width:20%">Realizado</th></tr></thead><tbody>'
          + L.map((l, i) => '<tr><td>' + it(l[0], l[1], l[2], l[1], l[4]) + '</td><td>' + (l[3] ? c(l[3], i === 6 ? 'a' : 'p') : '') + '</td><td>' + c(l[4], i === 6 ? 'A' : i >= 3 && i <= 4 ? 'v2' : '') + '</td></tr>').join('')
          + '</tbody></table><div class="wb-botoes"><button type="button" class="wb-pill" data-wb="prenhez60">Prenhez 60 Dias</button><button type="button" class="wb-pill" data-wb="pagina" data-pg="resumoEM">Resumo Estação de Monta</button></div>', false); };
      const bxAptas = () => { const k = K() * KF('aptas'), ins = Math.round(5912 * k), ains = Math.round(214 * k), tot = Math.round(5730 * k / Math.pow(RF('aptas'), .6)), p = (ins + ains) / Math.max(1, tot);
        const ang = Math.PI * (1 - Math.min(p, 1)), cx = 100, cy = 104, px = cx + 74 * Math.cos(ang), py = cy - 74 * Math.sin(ang);
        const arc = (a1, a2, cor) => { const P = a => [cx + 80 * Math.cos(Math.PI * (1 - a)), cy - 80 * Math.sin(Math.PI * (1 - a))], Q = a => [cx + 40 * Math.cos(Math.PI * (1 - a)), cy - 40 * Math.sin(Math.PI * (1 - a))];
          const [x1, y1] = P(a1), [x2, y2] = P(a2), [x3, y3] = Q(a2), [x4, y4] = Q(a1); return '<path d="M' + x1 + ' ' + y1 + 'A80 80 0 0 1 ' + x2 + ' ' + y2 + 'L' + x3 + ' ' + y3 + 'A40 40 0 0 0 ' + x4 + ' ' + y4 + 'Z" fill="' + cor + '"/>'; };
        const tick = a => { const x1 = cx + 82 * Math.cos(Math.PI * (1 - a)), y1 = cy - 82 * Math.sin(Math.PI * (1 - a)), x2 = cx + 72 * Math.cos(Math.PI * (1 - a)), y2 = cy - 72 * Math.sin(Math.PI * (1 - a)); return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#2f6b5c" stroke-width="1.4"/>'; };
        const g = '<svg class="wb-gauge" viewBox="0 -14 200 150">' + arc(0, .25, '#4bf9dd') + arc(.25, .75, '#20dbbe') + arc(.75, 1, '#0fbc9e') + [0, .25, .5, .75, 1].map(tick).join('')
          + '<text x="100" y="-4" text-anchor="middle" font-size="10.5" fill="#333">50%</text><text x="34" y="34" text-anchor="middle" font-size="10.5" fill="#333">25%</text><text x="166" y="34" text-anchor="middle" font-size="10.5" fill="#333">75%</text>'
          + '<text x="8" y="107" font-size="10.5" fill="#333">0%</text><text x="176" y="107" font-size="10.5" fill="#333">100%</text>'
          + '<polygon points="' + (cx + 3 * Math.sin(ang)) + ',' + (cy + 3 * Math.cos(ang)) + ' ' + (cx - 3 * Math.sin(ang)) + ',' + (cy - 3 * Math.cos(ang)) + ' ' + px + ',' + py + '" fill="#1f5f55"/><circle cx="' + cx + '" cy="' + cy + '" r="3.2" fill="#4bf9dd" stroke="#1f5f55" stroke-width="1.5"/>'
          + '<text x="100" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#222">' + p2(100 * p) + ' %</text></svg>';
        return box('aptas', '', 'Aptas', '', '1253 d', ['ref', 'fil', 'zoom'], g + '<div class="wb-aptas"><div>' + lk('Inseminadas', 'aptinsem', 0, ins) + '<b>' + nm(ins) + '</b></div><div>' + lk('A Inseminar', 'ainseminar', 0, ains) + '<b>' + nm(ains) + '</b></div><div>Total de Aptas<b>' + nm(tot) + '</b></div></div>'); };
      const bxDias = () => { const k = K() * RF('dias'); const G = [['Fêmeas Descanso', 'descanso', 37, 812, 'Nº de Fêmeas Descanso'], ['Descanso > 40 dias', 'descanso40', 8, 2604, 'Nº de Fêmeas Descanso > 40 dias'], ['Dg > 30 dias', 'dg30', 3, 1098, 'Nº de Diagnósticos > 30 dias']];
        return box('dias', '', 'Dias Perdidos', '', '1253 d', ['ref'], '<table class="wb-tab"><thead><tr><th>Itens</th><th style="width:22%">Quantidade</th></tr></thead></table><div class="wb-dias">'
          + G.map(g => '<div class="wb-g">' + lk(g[0], g[1], 0, Math.round(g[3] * k)) + '</div><div class="wb-s">Média de Dias Perdidos por Vacas</div>' + c(g[2]) + '<div class="wb-s">' + g[4] + '</div>' + c(Math.round(g[3] * k), 'v')).join('') + '</div>'); };
      const linhasIA = () => { const k = K() * KF('ia'); const B = [[412, 0, 61, 351, 301, 2, 3, 48, 364, 4, 297, 297, 4], [56, 0, 9, 47, 38, 0, 1, 7, 49, 1, 37, 37, 1], [11, 0, 2, 9, 7, 0, 0, 2, 9, 0, 7, 7, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]];
        return B.map(r => r.map(x => Math.round(x * k))); };
      const bxIA = () => { const em = EMS[st.em], L = linhasIA(), T = L[0].map((_, j) => L.reduce((a, r) => a + r[j], 0));
        const td = (v, d, seta, txt) => '<td>' + lk(txt != null ? txt : v, d, seta, v) + '</td>';
        const row = (r, nome, tot) => { const tx = r[3] ? p2(100 * r[4] / r[3]) : '0.00', ci = r[8] ? p2(100 * r[10] / r[8]) : '0.00', gt = r[0] ? p2(100 * r[11] / r[0]) : '0.00';
          if(tot) return '<tr class="wb-total"><td>TOTAL</td><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td><td>' + r[4] + '</td><td>' + tx + '</td><td>' + r[5] + '</td><td>' + r[6] + '</td><td>' + r[7] + '</td><td>' + r[8] + '</td><td>' + r[9] + ' (' + (r[11] ? p2(100 * r[9] / r[11]).replace(/\.?0+$/, '') : 0) + '%)</td><td>' + r[10] + ' (' + ci + ')</td><td>' + r[11] + ' (' + gt + ')</td><td>' + r[12] + '</td></tr>';
          return '<tr><td>' + nome + '</td>' + td(r[0], 'insem', 1) + td(r[1], 'perdas') + td(r[2], 'semres') + td(r[3], 'diagini', 1) + td(r[4], 'gestini', 1) + '<td>' + tx + '</td>' + td(r[5], 'descarte', 1) + td(r[6], 'perdas', 1)
            + td(r[7], 'semres') + td(r[8], 'diag', 1) + td(r[9], 'perdasdg', 1, r[9] + ' (' + (r[11] ? (100 * r[9] / r[11]).toFixed(0) : 0) + '%)') + td(r[10], 'conceppop', 1, r[10] + ' (' + ci + ')') + td(r[11], 'prenhez', 1, r[11] + ' (' + gt + ')') + td(r[12], 'perdasfim', 1) + '</tr>'; };
        return box('ia', 'wb-box--2', 'Estação Monta', em.per, '16 d', ['ref', 'fil', 'zoom'],
          '<table class="wb-tab wb-tab--grade"><thead><tr><th rowspan="2" style="text-align:center">Serviços<br>' + I('servicos') + '</th><th rowspan="2">Insem ' + I('insem') + '</th><th rowspan="2">Perdas<br>' + I('perdas') + '</th><th colspan="6">DG Inicial ' + I('dgini') + '</th><th colspan="5">DG Final<br><span style="font-weight:400">' + em.dgf + '</span> ' + I('dgfim') + '</th><th rowspan="2">Perdas<br>Final ' + I('perdas') + '</th></tr>'
          + '<tr class="wb-sub2"><th>S/DG</th><th>Diag</th><th>Gest</th><th>Tx Concep</th><th>Descarte</th><th>Perdas</th><th>S/DG</th><th>Diag</th><th>Perdas</th><th>Concep IA</th><th>Gest Total</th></tr></thead><tbody>'
          + L.map((r, i) => row(r, (i + 1) + ' ª IA')).join('') + row(T, '', 1) + '</tbody></table>', 'estacao'); };
      const bxPartos = () => { const k = K() * KF('partos'), P = Math.round(3874 * k), N = Math.round(3921 * k), Pe = Math.round(702 * k), M = Math.round(21 * k);
        const L = [['Partos', 'partospop', 1, P, ''], ['Bezerros Nascidos', 'nascidospop', 1, N, '100,00'], ['Bezerros a Nascer', 'anascer', 0, 0, '0,00'], ['Previsão Total Nascimentos', 'nascidos', 0, N, ''], ['Perdas Gestacionais', 'perdas', 0, Pe, pc(100 * Pe / Math.max(1, P + Pe))], ['Morte de Gestante', 'morte', 0, M, pc(100 * M / Math.max(1, P))]];
        return box('partos', '', 'Partos', 'De 08/2024 até 05/2025 ' + I('partosper'), '1253 d', ['ref', 'fil', 'zoom'],
          '<table class="wb-tab"><thead><tr><th>Itens</th><th style="width:22%">Quantidade</th><th style="width:22%">%</th></tr></thead><tbody>'
          + L.map((l, i) => '<tr><td>' + it(l[0], l[1], l[2], l[1], l[3]) + '</td><td>' + c(l[3], i > 3 ? 'a' : '') + '</td><td>' + (l[4] ? c(l[4], i > 3 ? 'a' : '') : '') + '</td></tr>').join('')
          + '</tbody></table><div class="wb-botoes"><button type="button" class="wb-pill" data-wb="lista" data-drill="aparir" data-n="' + Math.round(64 * k) + '">Fêmeas a Parir</button></div>', false); };
      const ESTQ = [['Novilha precoce', [0, 0, 0, 0, 0, 0]], ['Novilha', [2286, 1391, 1046, 522, 162, 2871]], ['Primípara', [131, 7, 41, 4, 9, 2]], ['Secundípara', [64, 2, 18, 1, 3, 0]], ['Multípara', [212, 9, 77, 5, 14, 3]]];
      const bxEstoque = () => { const k = K() * KF('estoque'), rows = ESTQ.map(([n, v]) => [n, v.map(x => Math.round(x * k))]);
        const linha = (n, v, tot) => { const t = [v[0] + v[2] + v[4], v[1] + v[3] + v[5]], cel = x => tot ? '<td>' + lk(x, 'estoque', 0, x) + '</td>' : '<td>' + lk(x, 'estoque', 0, x) + '</td>';
          return '<tr' + (tot ? ' class="wb-total"' : '') + '><td>' + n + (tot ? '' : ' ' + I('categoria')) + '</td>' + [v[0], v[1], v[0] + v[1], v[2], v[3], v[2] + v[3], v[4], v[5], v[4] + v[5], t[0], t[1], t[0] + t[1]].map(cel).join('') + '</tr>'; };
        const T = [0, 1, 2, 3, 4, 5].map(j => rows.reduce((a, r) => a + r[1][j], 0));
        return box('estoque', 'wb-box--2', 'Estoque Atual de Reprodutores', '', '297 d', ['ref', 'fil', 'zoom'],
          '<table class="wb-tab wb-tab--linhas"><thead><tr><th rowspan="2" style="vertical-align:bottom">Total</th><th colspan="3">Prenha ' + I('prenha') + '</th><th colspan="3">Servida ' + I('servida') + '</th><th colspan="3">Vazia ' + I('vazia') + '</th><th colspan="3">Total</th></tr>'
          + '<tr class="wb-sub2"><th>Parida ' + I('parida') + '</th><th>Solteira ' + I('solteira') + '</th><th>Total</th><th>Parida ' + I('parida') + '</th><th>Solteira ' + I('solteira') + '</th><th>Total</th><th>Parida ' + I('parida') + '</th><th>Solteira ' + I('solteira') + '</th><th>Total</th><th>Parida</th><th>Solteira</th><th>Total geral</th></tr></thead><tbody>'
          + rows.map(r => linha(r[0], r[1])).join('') + linha('Total', T, 1) + '</tbody></table>'); };
      const bxDescarte = () => { const k = K() * RF('descarte'), L = [['0 a 3 Meses', 4, 6, 431.5], ['4 a 6 Meses', 2, 3, 452.2], ['7 a 9 Meses', 0, 0, 0], ['10 a 12 Meses', 0, 1, 468], ['Acima de 12 Meses', 34, 39, 968.4]].map(l => [l[0], Math.round(l[1] * k), Math.round(l[2] * k), l[3]]);
        const tp = L.reduce((a, l) => a + l[1], 0), ts = L.reduce((a, l) => a + l[2], 0);
        return box('descarte', '', 'Estoque de Descartadas', 'Hoje', '752 d', ['ref'], '<table class="wb-tab wb-tab--linhas"><thead><tr><th>Tempo Pós Descarte</th><th>Paridas</th><th>Solteiras</th><th>Total</th><th>Peso médio (Kg) ' + I('pesomedio') + '</th></tr></thead><tbody>'
          + L.map(l => '<tr><td>' + lk(l[0], 'descarte', 0, l[1] + l[2]) + '</td><td>' + l[1] + '</td><td>' + l[2] + '</td><td>' + (l[1] + l[2]) + '</td><td>' + pc(l[1] + l[2] ? l[3] : 0) + '</td></tr>').join('')
          + '<tr class="wb-total"><td>' + lk('Total', 'descarte', 0, tp + ts) + '</td><td>' + tp + '</td><td>' + ts + '</td><td>' + (tp + ts) + '</td><td>' + pc(921.36) + '</td></tr></tbody></table>'); };
      const bxDesmame = () => { const k = K() * KF('desmame'), m = Math.round(18 * k), f = Math.round(131 * k), mm = Math.round(2 * k), mf = Math.round(1 * k);
        const L = [['Bezerros Desmamados', 'desmamepop', 1, m, f, m + f, ''], ['Bezerros a Desmamar', 'adesmamar', 0, 0, 0, 0, ''], ['Previsão Total', '', 0, m, f, m + f, 'n'], ['Idade Média', 'desmame', 0, 7, 7, 7, ''], ['Peso médio', 'desmame', 0, '198.40', '186.20', '187.67', ''], ['Ganho de Peso Diário', 'desmame', 0, '0.712', '0.668', '0.673', ''], ['Mortes na Maternidade', 'morte', 0, mm, mf, mm + mf, 'a']];
        return box('desmame', '', 'Desmame', 'De 02/2025 até 10/2025 (de 08/2024 até 01/2025) ' + I('desmameper'), '235 d', ['ref', 'fil', 'men', 'zoom'],
          '<table class="wb-tab"><thead><tr><th>Itens</th><th style="width:20%">Macho</th><th style="width:20%">Fêmea</th><th style="width:20%">Total</th></tr></thead><tbody>'
          + L.map(l => '<tr><td>' + (l[1] ? it(l[0], l[1], l[2], l[1], l[5]) : '<span class="wb-it">' + l[0] + ' ' + I('previsao') + '</span>') + '</td><td>' + c(l[3], l[6] === 'a' ? 'a' : 'b') + '</td><td>' + c(l[4], l[6] === 'a' ? 'a' : 'b') + '</td><td>' + c(l[5], l[6] === 'a' ? 'A' : '') + '</td></tr>').join('') + '</tbody></table>', false); };
      const bxMonit = () => { const k = K() * RF('monit'); const L = [['Coberturas sem Comunicação', 'cobpop', Math.round(31 * k)], ['Nascimentos Realizados sem Comunicação', 'nascpop', 0], ['Registros Pendentes', 'regpop', Math.round(2 * k)]];
        return box('monit', '', 'Monitoramento de Registros de Animais', 'Hoje', '235 d', ['ref'], '<table class="wb-tab"><thead><tr><th>Itens</th><th style="width:22%">Quantidade</th></tr></thead><tbody>'
          + L.map(l => '<tr><td>' + it(l[0], l[1], 1, l[1], l[2]) + '</td><td>' + c(l[2]) + '</td></tr>').join('') + '</tbody></table>'); };
      const bxAtiv = () => { const f = st.fil.ativ || {}, k = K() * (f.mult || 1) * RF('ativ'), per = f.per || 'De 07/03/2025 até 28/11/2026';
        const L = [['Entrada de animais', 5102], ['Entrada em Lote EM', 44], ['Aplicação de Protocolo', 51], ['Score', 21], ['Inseminação Artificial', 412], ['Repasse', 6], ['Diagnóstico de gestação', 351]];
        return box('ativ', '', 'Resumo de Atividades', per, '235 d', ['ref', 'fil'], '<table class="wb-tab"><thead><tr><th>Itens</th><th style="width:22%">Quantidade</th></tr></thead><tbody>'
          + L.map(l => '<tr><td><span class="wb-it">' + l[0] + ' ' + I('ativ') + '</span></td><td>' + c(Math.round(l[1] * k)) + '</td></tr>').join('') + '</tbody></table>'); };

      /* ---------------- dashboard Produção ---------------- */
      /* ---------------- páginas internas ---------------- */
      const pgResumoEM = () => '<span class="wb-form-aba">Informações Gerais</span><div class="wb-form">'
        + '<label>Estação de Monta * ' + I('estacao') + '</label><div class="wb-campo" style="justify-content:space-between">' + st.em.replace('EM ', 'EM - ').replace('/', '/') + '<span>▾</span></div>'
        + '<label>Propriedades *</label><div class="wb-campo wb-campo--alto"><span class="wb-tag">' + FAZ[st.faz].n + ' ×</span></div>'
        + '<label>Lote Estação de Monta IA (Atual) ' + I('lote') + '</label><div class="wb-campo" style="justify-content:flex-end">▾</div>'
        + '<label>Raça Matriz</label><div class="wb-campo"></div><label>Raça Touro</label><div class="wb-campo"></div><label>Inseminador</label><div class="wb-campo"></div>'
        + '<label>Layout ' + I('layout') + '</label><div class="wb-radios" data-grupo="layout"><button type="button" class="is-sel" data-wb="radio"><i></i>Sem o Lote IA</button><button type="button" data-wb="radio"><i></i>Com o Lote IA</button><button type="button" data-wb="radio"><i></i>Somente o Lote IA</button></div>'
        + '<label style="display:flex;align-items:center;gap:.5cqw;margin-top:1cqw"><input type="checkbox" checked style="accent-color:#2e7d32;width:.8cqw;height:.8cqw"> Exibir legendas ' + I('legendas') + '</label><hr style="border:0;border-top:1px solid #e6e6e6;margin:1cqw 0">'
        + '<label>Formato do envio do relatório ' + I('formato') + '</label><div class="wb-radios"><button type="button" class="is-sel"><i></i>Arquivo PDF</button></div>'
        + '<button type="button" class="wb-gerar" data-wb="gerarrel">Gerar Relatório</button></div>';
      const graf = (titulo, series, cats, cores, alto) => { const W = 900, H = alto || 210, mx = Math.max(1, ...series.flatMap(s => s.v)), gw = (W - 70) / cats.length, bw = Math.min(30, (gw - 16) / series.length);
        let s = '<svg class="wb-graf" viewBox="0 0 ' + W + ' ' + (H + 34) + '">';
        for(let g = 0; g <= 4; g++){ const y = 12 + (H - 24) * g / 4; s += '<line x1="50" x2="' + (W - 10) + '" y1="' + y + '" y2="' + y + '" stroke="#e6e6e6"/><text x="44" y="' + (y + 3) + '" font-size="12" text-anchor="end" fill="#666">' + Math.round(mx * (1 - g / 4)) + '</text>'; }
        cats.forEach((cat, i) => { const x0 = 60 + i * gw + (gw - bw * series.length) / 2;
          series.forEach((se, j) => { const v = se.v[i], h = (H - 24) * v / mx; s += '<rect x="' + (x0 + j * bw) + '" y="' + (H - 12 - h) + '" width="' + (bw - 3) + '" height="' + h + '" fill="' + cores[j] + '"/>' + (v ? '<text x="' + (x0 + j * bw + bw / 2 - 1.5) + '" y="' + (H - 15 - h) + '" font-size="11" text-anchor="middle" fill="#333">' + v + '</text>' : ''); });
          s += '<text x="' + (60 + i * gw + gw / 2) + '" y="' + (H + 6) + '" font-size="12" text-anchor="middle" fill="#444">' + cat + '</text>'; });
        return s + '</svg><div class="wb-leg">' + series.map((se, j) => '<span><i style="background:' + cores[j] + '"></i>' + se.n + '</span>').join('') + '</div>'; };
      const pgPartos = () => { const k = K(), meses = ['08/2024', '09/2024', '10/2024', '11/2024', '12/2024', '01/2025', '02/2025', '03/2025', '04/2025', '05/2025'], r = a => a.map(x => Math.round(x * k));
        const prev = r([42, 186, 512, 921, 1104, 688, 312, 96, 41, 19]), real = r([38, 179, 498, 902, 1089, 671, 301, 88, 38, 17]);
        const racas = ['NELORE', 'ANGUS', 'BRANGUS', 'TABAPUÃ', 'SENEPOL'], pr = r([2410, 612, 498, 288, 113]), rr = r([2366, 598, 487, 279, 107]);
        const cx = t => '<div class="wb-caixa" style="margin-bottom:1.2cqw"><div class="wb-ferr"><button type="button" data-wb="toast" data-msg="Atualizado">' + IC.ref + '</button><button type="button" data-wb="toast" data-msg="Filtro aplicado">' + IC.fil + '</button></div>' + t + '</div>';
        return cx('<h5>Nascimentos - Previstos e Realizados ' + I('partos') + '</h5>' + graf('', [{n: 'Previstos', v: prev}, {n: 'Realizados', v: real}], meses, ['#a5d6a7', '#1b5e20']))
          + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2cqw">' + cx('<h5>Partos Previstos por Raça ' + I('partos') + '</h5>' + graf('', [{n: 'Previstos', v: pr}], racas, ['#66bb6a'], 180))
          + cx('<h5>Partos Realizados por Raça ' + I('partos') + '</h5>' + graf('', [{n: 'Realizados', v: rr}], racas, ['#2e7d32'], 180)) + '</div>'
          + cx('<h5>Resultado da Parição ' + I('partos') + '</h5><table class="wb-tab wb-tab--linhas wb-tab--grade"><thead><tr><th>Categoria</th><th>Prenhes</th><th>Partos</th><th>Perdas</th><th>Taxa de Parição</th><th>Machos</th><th>Fêmeas</th></tr></thead><tbody>'
            + [['Novilha', 1180, 1094], ['Primípara', 932, 871], ['Secundípara', 598, 561], ['Multípara', 1366, 1348]].map(l => { const a = Math.round(l[1] * k), b = Math.round(l[2] * k); return '<tr><td>' + l[0] + '</td><td>' + a + '</td><td>' + b + '</td><td>' + (a - b) + '</td><td>' + pc(100 * b / Math.max(1, a)) + '%</td><td>' + Math.round(b * .51) + '</td><td>' + (b - Math.round(b * .51)) + '</td></tr>'; }).join('') + '</tbody></table>'); };

      /* ---------------- dashboard Confinamento (subabas Fabricação, Fornecimento, Estoque) ---------------- */
      st.sub = 'fab';
      const CDATA = '27/11/2026', CPER = 'De 23/11/2026 até 27/11/2026';
      const semente = s => { let h = 2166136261; for(const ch of String(s)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return i => { const x = Math.sin(h % 9973 + i * 12.9898) * 43758.5453; return x - Math.floor(x); }; };
      const dataF = k => ((st.fil[k] || {}).data || CDATA);
      const varia = (arr, k, sinal) => { const d = dataF(k); if(d === CDATA && !st.faz) return arr; const r = semente(d + '|' + st.faz);
        return arr.map((v, i) => { const m = .35 + 1.3 * r(i); return sinal && r(i + 40) > .8 ? -v * m : v * m; }); };
      const br = (v, n) => v.toLocaleString('pt-BR', {minimumFractionDigits: n, maximumFractionDigits: n});
      const COR = {lar: '#ff7a1a', lar2: '#e8650c', roxo: '#c86af4', tq: '#20c9b0', verde: '#4da556'};
      /* gráfico de barras com eixo negativo (SVG) */
      const grafB = o => { const W = 1500, H = o.alt || 240, L = 78, R = o.dir ? W - 70 : W - 30, T = 14, B = H - (o.rot ? 92 : 46);
        const y = v => T + (o.ymax - v) / (o.ymax - o.ymin) * (B - T), n = o.cats.length, cw = (R - L) / n, cx = i => L + cw * (i + .5);
        let s = '<svg class="wb-graf2" viewBox="0 0 ' + W + ' ' + H + '">';
        const tk = o.ticks || (() => { const a = []; for(let v = o.ymin; v <= o.ymax + 1e-9; v += o.passo) a.push(v); return a; })();
        tk.forEach(v => { const yy = y(v); s += '<line x1="' + L + '" x2="' + R + '" y1="' + yy + '" y2="' + yy + '" stroke="#bbb" stroke-dasharray="2 3"/>'
          + '<text x="' + (L - 8) + '" y="' + (yy + 4) + '" font-size="14" text-anchor="end" fill="#333">' + o.fy(v) + '</text>' + (o.dir ? '<text x="' + (R + 8) + '" y="' + (yy + 4) + '" font-size="14" fill="#333">' + o.fy(v) + '</text>' : ''); });
        (o.linhas || []).forEach(l => { s += '<line x1="' + L + '" x2="' + R + '" y1="' + y(l.v) + '" y2="' + y(l.v) + '" stroke="' + l.cor + '" stroke-width="2"/>'; });
        o.vals.forEach((v, i) => { const mk = o.marca(cx(i), y(0), y(v), v, i, cw); s += o.tip ? '<g class="wb-tg"' + tipA(o.tip(v, i), o.tipCls) + '>' + mk + '</g>' : mk; });
        o.cats.forEach((c, i) => { s += o.rot ? '<text transform="translate(' + (cx(i) + 4) + ',' + (B + 10) + ') rotate(-62)" font-size="14" text-anchor="end" fill="#333">' + c + '</text>'
          : '<text x="' + cx(i) + '" y="' + (B + 18) + '" font-size="14" text-anchor="middle" fill="#333">' + c + '</text>'; });
        s += '<text x="' + ((L + R) / 2) + '" y="' + (H - 6) + '" font-size="15" font-weight="700" text-anchor="middle" fill="#222">' + o.ex + '</text>';
        if(o.ey) s += '<text transform="translate(22,' + ((T + B) / 2) + ') rotate(-90)" font-size="14" font-weight="700" text-anchor="middle" fill="#222">' + o.ey + '</text>';
        return s + '</svg>'; };
      const barra = cor => (x, y0, yv, v, i, cw) => { const w = Math.min(60, cw * .42); return '<rect x="' + (x - w / 2) + '" y="' + Math.min(y0, yv) + '" width="' + w + '" height="' + Math.max(1.5, Math.abs(yv - y0)) + '" fill="' + cor(v) + '"/>'; };
      const legC = itens => '<div class="wb-leg wb-leg--c">' + itens.map(([c, t]) => '<span><svg viewBox="0 0 10 10"><rect x="0" y="4" width="2.4" height="6" fill="' + c + '"/><rect x="3.6" y="0" width="2.4" height="10" fill="' + c + '"/><rect x="7.2" y="2.5" width="2.4" height="7.5" fill="' + c + '"/></svg>' + t + '</span>').join('') + '</div>';
      const kpis = itens => '<div class="wb-kpis">' + itens.map(it => '<div>' + (it ? it[0] + ' <b>' + it[1] + '</b>' : '') + '</div>').join('') + '</div>';
      const subabas = () => '<nav class="wb-subabas">' + [['fab', 'Fabricação'], ['forn', 'Fornecimento'], ['est', 'Estoque']].map(([k, t]) => '<button type="button" data-wb="subaba" data-sub="' + k + '"' + (st.sub === k ? ' class="is-ativa"' : '') + '>' + t + '</button>').join('') + '</nav>';

      /* Fabricação */
      const INGR = ['SILAGEM DE MILHO', 'MILHO MOÍDO', 'NÚCLEO ENGORDA', 'UREIA PECUÁRIA', 'FARELO DE SOJA', 'CAROÇO DE ALGODÃO', 'DDG'];
      const DIETAS = [['ENGORDA 11/2026', 58597.95, 56183.00, .6931, .6973], ['ADAPTAÇÃO', 9320.00, 9102.50, .7230, .7230], ['TERMINAÇÃO', 24810.00, 25106.40, .7412, .7448]];
      const bxCInc = () => { const f = st.fil.cinc || {}, lim = 2, v = varia([-1.1, -4.08, 2.67, .62, .35, -.48, 1.84].map(x => x), 'cinc', 1).map(x => +x.toFixed(2));
        const so = f.dieta ? 1 : 0, vals = v.map((x, i) => so && i > 4 ? 0 : x), mx = Math.max(4, Math.ceil(Math.max(...vals.map(Math.abs)) / 2) * 2);
        const g = grafB({cats: INGR, vals, ymin: -mx - 2, ymax: mx, passo: 2, fy: x => x + '%', ex: 'Ingredientes', alt: 210, tip: (v, i) => tipIngr(i, v),
          marca: (x, y0, yv, val) => { const t = String(val).replace(/\.0+$/, '') + '%';
            if(Math.abs(val) >= lim) return '<rect x="' + (x - 30) + '" y="' + Math.min(y0, yv) + '" width="60" height="' + Math.abs(yv - y0) + '" fill="' + COR.lar + '"/><rect x="' + (x - 24) + '" y="' + ((y0 + yv) / 2 - 10) + '" width="48" height="20" rx="2" fill="#fff"/><text x="' + x + '" y="' + ((y0 + yv) / 2 + 5) + '" font-size="14" text-anchor="middle" fill="#222">' + t + '</text>';
            const c = val > 0 ? COR.tq : val < 0 ? COR.lar : '#f0a060'; return '<rect x="' + (x - 34) + '" y="' + (yv - 5) + '" width="10" height="10" fill="' + c + '"/><rect x="' + (x + 24) + '" y="' + (yv - 5) + '" width="10" height="10" fill="' + c + '"/><text x="' + x + '" y="' + (yv + 4) + '" font-size="14" text-anchor="middle" fill="#222">' + t + '</text>'; }});
        const tf = .6931, tp = tf * (1 + (.61 + .5 * v.reduce((a, b) => a + b, 0) + .18 * .5) / 100);
        return box('cinc', 'wb-box--3', 'Inconformidade na Fabricação do Dia', dataF('cinc'), '46 d', ['ref', 'fil', 'men'],
          kpis([['Total Fórmula por KG:', 'R$ ' + br(tf, 4)], ['Total Produção por KG:', 'R$ ' + br(tp, 4)], ['% Var. Custo Por Kg', br(100 * (tp - tf) / tf, 2) + ' %']]) + g
          + legC([[COR.lar, 'INCONFORME'], [COR.tq, 'ACIMA DO PREVISTO'], [COR.roxo, 'ABAIXO DO PREVISTO']]), 'cinc:db'); };
      const linhasDieta = () => { const k = K(), r = semente(dataF('cinc') + st.faz), f = st.fil.cinc || {};
        return DIETAS.filter(d => !f.dieta || d[0].toLowerCase().includes(f.dieta.toLowerCase())).map((d, i) => { const ok = dataF('cinc') === CDATA && !st.faz, m = ok ? 1 : .5 + r(i);
          const pv = d[1] * k * m, rl = (ok ? d[2] * k : pv * (.93 + .1 * r(i + 9))), sf = pv * d[3], sb = rl * (ok ? d[4] : d[3] * (.99 + .03 * r(i + 3)));
          return {n: d[0], pv, rl, dif: 100 * (rl - pv) / pv, sf, kf: d[3], sb, kb: sb / rl}; }); };
      const bxCRes = () => { const L = linhasDieta(), T = L.reduce((a, l) => ({pv: a.pv + l.pv, rl: a.rl + l.rl, sf: a.sf + l.sf, sb: a.sb + l.sb}), {pv: 0, rl: 0, sf: 0, sb: 0});
        const lin = (l, tot) => { const kf = tot ? T.sf / T.pv : l.kf, kb = tot ? T.sb / T.rl : l.kb, pv = tot ? T.pv : l.pv, rl = tot ? T.rl : l.rl;
          return '<tr' + (tot ? ' class="wb-total"' : '') + '><td>' + (tot ? 'TOTAL' : '<button type="button" class="wb-lk" data-wb="dieta" data-i="' + l.i + '">' + l.n + '</button>') + '</td><td>' + br(pv, 2) + '</td><td>' + br(rl, 2) + '</td><td>' + br(100 * (rl - pv) / pv, 2) + '</td><td>' + br(tot ? T.sf : l.sf, 2) + '</td><td>' + br(kf, 4) + '</td><td>' + br(tot ? T.sb : l.sb, 2) + '</td><td>' + br(kb, 4) + '</td><td>' + br(100 * (kb - kf) / kf, 2) + ' %</td></tr>'; };
        L.forEach((l, i) => l.i = i);
        return box('cres', 'wb-box--3', 'Resumo da Fabricação no Dia', dataF('cinc'), '0 m', ['ref', 'men'],
          '<table class="wb-tab wb-tab--linhas wb-tab--grade wb-tab--fab"><thead><tr><th rowspan="2" style="width:25%">Dieta ' + I('cres:dieta') + '</th><th colspan="3">Qtde. Fabricação Previsto x Realizado ' + I('cres:qtde') + '</th><th colspan="2">Custo fórmula ' + I('cres:formula') + '</th><th colspan="2">Custo fabricação ' + I('cres:fabricacao') + '</th><th rowspan="2">% Var. Custo Por Kg ' + I('cres:var') + '</th></tr>'
          + '<tr class="wb-sub2"><th>Prev. (Kg)</th><th>Realiz. (Kg)</th><th>% Diferença</th><th>Soma (R$)</th><th>Por Kg (R$)</th><th>Soma (R$)</th><th>Por Kg (R$)</th></tr></thead><tbody>'
          + (L.length ? L.map(l => lin(l)).join('') + lin(null, 1) : '<tr><td colspan="9" style="text-align:center;padding:2cqw">Sem dados para exibir</td></tr>') + '</tbody></table><div style="height:5cqw"></div>', 'cres:db'); };
      const DIAS = ['23/11', '24/11', '25/11', '26/11', '27/11'];
      const bxCVar = (key, tit, base, leg, aj) => { const k = K(), v = varia(base.map(x => x * k), key, 0).map(Math.round), mx = Math.max(...v.map(Math.abs)), p = mx > 6000 ? 2000 : mx > 3000 ? 1000 : 500;
        const ymax = Math.ceil(Math.max(...v) / p + .3) * p, ymin = Math.min(-p * 2, Math.floor(Math.min(...v) / p - .3) * p);
        return box(key, 'wb-box--3', tit, (st.fil[key] || {}).per || CPER, '0 m', ['ref', 'fil'],
          grafB({cats: DIAS, vals: v, ymin, ymax, passo: p, fy: x => x === 0 ? '0' : (x / 1000) + 'K', ex: 'Período', ey: 'Diferença (Kg)', alt: 230, tip: (v, i) => tipVar(key, i, v), marca: barra(x => x >= 0 ? COR.lar : COR.roxo)})
          + legC([[COR.lar, 'ACIMA DO ' + leg], [COR.roxo, 'ABAIXO DO ' + leg]]), aj); };

      /* Fornecimento */
      const CURRAIS = ['CURRAL A - 01', 'CURRAL A - 05', 'CURRAL A - 06', 'CURRAL A - 09', 'CURRAL B - 02', 'CURRAL B - 07', 'CURRAL B - 08', 'CURRAL B - 11', 'CURRAL C - 03'];
      const tratos = (key, base, limDef) => { const f = st.fil[key] || {}, lim = +(f.lim || limDef), so = f.so !== false, v = varia(base, key, 0).map(x => +x.toFixed(2));
        const idx = v.map((x, i) => i).filter(i => !so || Math.abs(v[i]) >= lim); return {cats: idx.map(i => CURRAIS[i]), vals: idx.map(i => v[i]), lim, f}; };
      const bxTMS = () => { const d = tratos('tms', [-17.52, -7.9, -6.65, -11.18, -100, -7.78, 6.28, -2.1, 3.4], 5), md = d.vals.length ? d.vals.reduce((a, b) => a + b, 0) / d.vals.length : 0;
        const pills = '<button type="button" class="wb-pill" data-wb="toast" data-msg="Abrindo «Gestão Nutricional»">Gestão Nutricional</button><button type="button" class="wb-pill" data-wb="toast" data-msg="Gerando «Relatório diário de arraçoamento»">Relatório diário de arraçoamento</button>';
        const g = d.vals.length ? grafB({cats: d.cats, vals: d.vals, ymin: -110, ymax: 6, ticks: [0, -20, -40, -60, -80, -100, -110], fy: x => x + '%', ex: 'Currais', rot: 1, dir: 1, alt: 300, tip: (v, i) => tipTrato('tms', d.cats[i], v, 'pct'),
          linhas: [{v: 3, cor: COR.lar}, {v: md, cor: COR.lar}],
          marca: (x, y0, yv, v, i, cw) => barra(() => COR.lar)(x, y0, yv, v, i, cw) + (v <= -60 ? '<rect x="' + (x - 22) + '" y="' + (yv - 26) + '" width="44" height="18" rx="2" fill="#fff"/><text x="' + x + '" y="' + (yv - 13) + '" font-size="14" text-anchor="middle">' + v + '%</text>' : '<text x="' + x + '" y="' + (v < 0 ? yv + 16 : yv + 16) + '" font-size="14" text-anchor="middle">' + v + '%</text>')})
          + legC([[COR.lar, 'INCONFORME']]) : '<div class="wb-vazio" style="min-height:14cqw">Sem dados para exibir</div>';
        return box('tms', 'wb-box--3', 'Tratos - Variação Previsto x Realizado - % MS', dataF('tms'), '46 d', ['ref', 'fil', 'men'], kpis([0, 0, ['% Médio de Variação', br(md, 2) + ' %']]) + g, 'tms:db').replace('<div class="wb-ferr">', '<div class="wb-ferr">' + pills); };
      const bxTKG = () => { const k = K(), d = tratos('tkg', [-228.37, -58.71, -83.47, -171.87, -68.21, -118.59, -75.36, -12.4, 8.1].map(x => x * Math.min(k, 1.4)), 50), md = d.vals.length ? d.vals.reduce((a, b) => a + b, 0) / d.vals.length : 0;
        const mo = d.f.mo, fat = mo ? 2.86 : 1, vals = d.vals.map(x => +(x * fat).toFixed(2)), lo = Math.min(-300, Math.floor(Math.min(...vals, 0) / 100) * 100);
        const g = vals.length ? grafB({cats: d.cats, vals, ymin: lo, ymax: 58.22 * fat, ticks: [58.22 * fat, 0, ...[...Array(Math.round(-lo / 100))].map((_, i) => -100 * (i + 1))], fy: x => (Math.abs(x - 58.22 * fat) < 1 ? br(58.22 * fat, 2).replace(',', '.') : Math.round(x)) + 'KG', ex: 'Currais', rot: 1, dir: 1, alt: 300, tip: (v, i) => tipTrato('tkg', d.cats[i], v, mo ? 'MO' : 'MS'),
          linhas: [{v: 58.22 * fat, cor: COR.lar}, {v: md * fat, cor: COR.lar}],
          marca: (x, y0, yv, v, i, cw) => barra(() => COR.lar)(x, y0, yv, v, i, cw) + '<text x="' + x + '" y="' + (yv + 16) + '" font-size="14" text-anchor="middle">' + v + 'KG</text>'}) + legC([[COR.lar, 'INCONFORME']]) : '<div class="wb-vazio" style="min-height:14cqw">Sem dados para exibir</div>';
        return box('tkg', 'wb-box--3', 'Tratos - Variação Previsto x Realizado - KG de ' + (mo ? 'MO' : 'MS'), dataF('tkg'), '0 m', ['ref', 'fil'], kpis([0, 0, ['KG Médio de Variação', br(md * fat, 2) + ' KG']]) + g, 'tkg:db'); };
      const bxTHor = () => { const L = [['ENGORDA', [[6, 7.2], [10, 10.7], [15.5, 16.4]]], ['TERMINAÇÃO', [[6.4, 7.4], [11, 11.6], [16, 16.8]]], ['ADAPTAÇÃO', [[7, 7.6], [14, 14.6]]]];
        const W = 1000, rowH = 70, top = 46, h0 = 5, h1 = 18, X = t => 140 + (t - h0) / (h1 - h0) * (W - 150);
        let s = '<svg class="wb-graf2" viewBox="0 0 ' + W + ' ' + (top + rowH * L.length + 8) + '"><rect x="0" y="0" width="138" height="' + (top + rowH * L.length) + '" fill="#66bb6a"/><rect x="0" y="0" width="138" height="' + top + '" fill="#4da556"/><text x="6" y="30" font-size="19" font-weight="700" fill="#fff">Dieta</text>'
          + '<rect x="140" y="0" width="' + (W - 150) + '" height="22" fill="#4da556"/><text x="' + (140 + (W - 150) / 2) + '" y="16" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">Horário</text><rect x="140" y="23" width="' + (W - 150) + '" height="22" fill="#66bb6a"/>';
        for(let t = h0 + 1; t < h1; t++) s += '<text x="' + X(t) + '" y="39" font-size="13" font-weight="700" text-anchor="middle" fill="#fff">' + t + 'h</text><line x1="' + X(t) + '" x2="' + X(t) + '" y1="' + top + '" y2="' + (top + rowH * L.length) + '" stroke="#eee"/>';
        L.forEach(([d, tr], r) => { const y0 = top + r * rowH; s += '<text x="6" y="' + (y0 + rowH / 2 + 5) + '" font-size="15" font-weight="700" fill="#fff">' + d + '</text><line x1="140" x2="' + (W - 10) + '" y1="' + (y0 + rowH) + '" y2="' + (y0 + rowH) + '" stroke="#ddd"/>';
          tr.forEach(([a, b], i) => { const c = i === 0 ? '#00a843' : i === tr.length - 1 ? '#c94040' : '#757575'; s += '<text x="' + ((X(a) + X(b)) / 2) + '" y="' + (y0 + 22) + '" font-size="13" text-anchor="middle">Trato ' + (i + 1) + '</text><rect class="wb-tg"' + tipA('<b>' + d + ' · Trato ' + (i + 1) + '</b><br>Início: ' + hh(a) + '<br>Fim: ' + hh(b) + '<br>Fornecido: ' + br((2400 + 900 * ((r + i) % 3)) * K(), 2) + ' Kg', 'claro') + ' x="' + X(a) + '" y="' + (y0 + 28) + '" width="' + (X(b) - X(a)) + '" height="30" fill="' + c + '" stroke="#555" stroke-width=".6"></rect>'; }); });
        s += '</svg><div class="wb-leg"><span><i style="background:#00a843"></i>Primeiro trato</span><span><i style="background:#757575"></i>Tratos intermediários</span><span><i style="background:#c94040"></i>Último trato</span></div>';
        return box('thor', 'wb-box--2', 'Horários de Trato', dataF('thor'), '0 m', ['ref', 'fil'], s, 'thor:db'); };
      const bxTCoc = () => { const P = [['Manutenção', 67.85, '#002e12'], ['Aumento', 5.36, '#4f7d2a'], ['Redução', 26.79, '#3fae55']], cx = 150, cy = 120, R = 74; let a = -Math.PI / 2 + .05, s = '<svg class="wb-graf2 wb-pizza" viewBox="0 0 300 230">';
        P.forEach(([n, v, c]) => { const b = a + 2 * Math.PI * v / 100, g = (b - a) > Math.PI ? 1 : 0, m = (a + b) / 2;
          s += '<path d="M' + cx + ' ' + cy + 'L' + (cx + R * Math.cos(a)) + ' ' + (cy + R * Math.sin(a)) + 'A' + R + ' ' + R + ' 0 ' + g + ' 1 ' + (cx + R * Math.cos(b)) + ' ' + (cy + R * Math.sin(b)) + 'Z" fill="' + c + '" class="wb-fatia"' + tipA(n + '<br>' + br(v, 2), 'escuro') + '></path>';
          const lx = cx + (R + 22) * Math.cos(m), ly = cy + (R + 16) * Math.sin(m); s += '<text x="' + lx + '" y="' + ly + '" font-size="12.5" text-anchor="' + (Math.cos(m) < 0 ? 'end' : 'start') + '" fill="' + (n === 'Redução' ? '#2e9a46' : n === 'Aumento' ? '#4f7d2a' : '#003b16') + '">' + br(v, 2) + '%</text>'; a = b; });
        return box('tcoc', '', 'Leitura de Cocho', 'De 26/11/2026 até 27/11/2026', '0 m', ['ref', 'fil'], s + '</svg><div class="wb-leg">' + P.map(([n, , c]) => '<span><i style="background:' + c + ';border-radius:50%"></i>' + n + '</span>').join('') + '</div>', 'tcoc:db'); };

      /* Estoque */
      const bxEConf = () => { const k = K(), ini = Math.round(1094 * k), e = Math.round(126 * k), s = Math.round(48 * k), m = Math.round(2 * k);
        return box('cest', '', 'Estoque de Confinamento', 'Hoje', '381 d', ['ref', 'fil', 'men', 'zoom'],
          '<table class="wb-tab"><thead><tr><th>Itens</th><th style="width:22%">Quantidade</th></tr></thead><tbody>'
          + [['Inicial', 'estoque', 0, ini], ['Entradas', 'estoque', 0, e], ['Saídas', 'saidapop', 1, s], ['Mortes', 'morte', 0, m]].map(l => '<tr><td>' + lk(l[0], l[1], l[2], l[3]) + '</td><td>' + c(l[3]) + '</td></tr>').join('')
          + '<tr class="wb-total"><td>Saldo</td><td>' + c(ini + e - s - m, 'v2') + '</td></tr></tbody></table><div class="wb-botoes"><button type="button" class="wb-pill" data-wb="toast" data-msg="Abrindo o estoque sintético do confinamento">Sintético</button></div>', 'cest:db'); };
      const bxEMort = (key = 'cmor', tools = ['ref', 'fil'], dias = '', per = 'De 27/10/2026 até 27/11/2026') => { const k = K(), F = [['0 a 4 meses', 0, 0], ['5 a 12 meses', 1, 0], ['13 a 24 meses', 1, 1], ['25 a 36 meses', 0, 0], ['Acima de 36 meses', 0, 0]].map(f => [f[0], Math.round(f[1] * k), Math.round(f[2] * k)]);
        const tm = F.reduce((a, f) => a + f[1], 0), tf = F.reduce((a, f) => a + f[2], 0), T = tm + tf;
        return box(key, '', 'Mortalidade', per, dias, tools,
          '<table class="wb-tab"><thead><tr><th>Faixas</th><th style="width:15%">Machos</th><th style="width:15%">Fêmeas</th><th style="width:15%">Total</th><th style="width:15%">% Part ' + I('cmor:part') + '</th></tr></thead><tbody>'
          + F.map(f => '<tr><td>' + lk(f[0], 'morte', 0, f[1] + f[2]) + '</td><td>' + c(f[1], 'b') + '</td><td>' + c(f[2], 'b') + '</td><td>' + c(f[1] + f[2]) + '</td><td>' + c(br(T ? 100 * (f[1] + f[2]) / T : 0, 2)) + '</td></tr>').join('')
          + '<tr><td>' + lk('Total', 'morte', 0, T) + '</td><td>' + c(tm, 'p') + '</td><td>' + c(tf, 'p') + '</td><td>' + c(T, 'v') + '</td><td>' + c('100,00', 'v') + '</td></tr></tbody></table>', key + ':db'); };
      const SIS = [['Recria', 'rec', [['Pré-Processamento', 'o', 0, 32], ['Recria a Pasto', 'g', 3, 214, 318], ['Recria a Pasto — Sem Tratos', 's', 1, 0], ['RIP', 'a', 1, 46, 362], ['Recria Confinada', 'p', 2, 88, 341]]],
                   ['Engorda / terminação', 'eng', [['Pré-Processamento', 'o', 0, 22], ['Engorda a Pasto', 'g', 2, 140, 448], ['Engorda a Pasto — Sem Tratos', 's', 0, 0], ['TIP', 'a', 1, 64, 471], ['Confinamento', 'p', 7, 1170, 512]]],
                   ['Não classificado', 'nc', [['Não Classificado', 'c', 1, 14, 485]]]];
      const bxESis = () => { const k = K(), r = x => Math.round(x * k);
        const grupos = SIS.map(([nome, cl, L]) => { const rows = L.map(([n, t, loc, cab, kg]) => { const ini = r(cab), comp = t === 'p' ? r(cab * .11) : 0, tr = t === 'g' ? r(cab * .05) : 0, vend = t === 'p' ? r(cab * .04) : 0, mor = t === 'p' ? r(2) : 0;
            return {n, t, loc: t === 'o' ? '-' : loc, kg, ini: t === 's' ? '-' : ini, comp, tr, vend, mor, fin: ini + comp + tr - vend - mor}; });
          const tot = rows.reduce((a, x) => ({loc: a.loc + (+x.loc || 0), ini: a.ini + (+x.ini || 0), comp: a.comp + x.comp, tr: a.tr + x.tr, vend: a.vend + x.vend, mor: a.mor + x.mor, fin: a.fin + x.fin}), {loc: 0, ini: 0, comp: 0, tr: 0, vend: 0, mor: 0, fin: 0});
          return {nome, cl, rows, tot}; });
        const cab = grupos.reduce((a, g) => a + g.tot.fin, 0), locs = grupos.reduce((a, g) => a + g.tot.loc, 0), pm = Math.round(grupos.flatMap(g => g.rows).reduce((a, x) => a + (x.kg || 0) * x.fin, 0) / Math.max(1, cab));
        const head = '<thead><tr><th rowspan="2">Sistema</th><th rowspan="2">Localidades</th><th rowspan="2">Peso (kg) ' + I('csis:peso') + '</th><th rowspan="2">Peso (@) ' + I('csis:peso') + '</th><th rowspan="2">UA/ha ' + I('csis:ua') + '</th><th rowspan="2">Saldo inicial</th><th colspan="4">ENTRADA</th><th colspan="5">SAÍDA</th><th rowspan="2">Saldo final</th></tr>'
          + '<tr class="wb-sub2"><th>Compras</th><th>Out Ent ' + I('csis:out') + '</th><th>Tr Faz +</th><th>Tr Prod +</th><th>Vendas</th><th>Out Saíd ' + I('csis:out') + '</th><th>Tr Faz −</th><th>Tr Prod −</th><th>Mortes</th></tr></thead>';
        const dash = x => x == null ? '-' : x;
        const corpoG = g => '<h5 class="wb-grupo wb-grupo--' + g.cl + '">' + g.nome + ' <small>' + (g.cl === 'nc' ? 'grupo alimentar "não informado" · fase não determinável' : g.tot.fin + ' cabeças · ' + g.tot.loc + ' localidades') + '</small></h5><table class="wb-tab wb-tab--linhas wb-tab--sis">' + head + '<tbody>'
          + g.rows.map(x => { const s = x.t === 's'; return '<tr' + (s ? ' class="wb-sem"' : '') + '><td><i class="wb-dot wb-dot--' + x.t + '"></i>' + (s ? '↳ ' : '') + x.n + '</td><td>' + dash(x.loc) + '</td><td>' + (x.kg && x.fin ? x.kg : '-') + '</td><td>' + (x.kg && x.fin ? br(x.kg / 15, 1) : '-') + '</td><td>' + (x.kg && x.fin ? br(x.fin * x.kg / 450 / Math.max(1, x.loc * 12), 1) : '-') + '</td><td>' + x.ini + '</td>'
            + [x.comp, 0, x.tr, 0, x.vend, 0, 0, 0, x.mor].map(v => '<td>' + (s ? '-' : v) + '</td>').join('') + '<td>' + (s ? 0 : x.fin) + '</td></tr>'; }).join('')
          + '<tr class="wb-total"><td>Total ' + (g.cl === 'rec' ? 'Recria' : g.cl === 'eng' ? 'Terminação' : 'não classificado') + '</td><td>' + g.tot.loc + '</td><td>-</td><td>-</td><td>-</td><td>' + g.tot.ini + '</td><td>' + g.tot.comp + '</td><td>0</td><td>' + g.tot.tr + '</td><td>0</td><td>' + g.tot.vend + '</td><td>0</td><td>0</td><td>0</td><td>' + g.tot.mor + '</td><td>' + g.tot.fin + '</td></tr></tbody></table>';
        const T = grupos.reduce((a, g) => ({ini: a.ini + g.tot.ini, comp: a.comp + g.tot.comp, tr: a.tr + g.tot.tr, vend: a.vend + g.tot.vend, mor: a.mor + g.tot.mor}), {ini: 0, comp: 0, tr: 0, vend: 0, mor: 0});
        return box('csis', 'wb-box--3', 'Estoque por Sistema de Produção', 'De 29/10/2026 até 27/11/2026', '38 d', ['ref', 'fil'],
          '<div class="wb-cards"><div><small>Saldo final de cabeças</small><b>' + nm(cab) + '</b></div><div><small>Peso médio geral ' + I('csis:peso') + '</small><b>' + pm + ' kg</b></div><div><small>Total de localidades</small><b>' + locs + '</b></div><div><small>UA total ' + I('csis:ua') + '</small><b>' + nm(Math.round(cab * pm / 450)) + '</b></div></div>'
          + grupos.map(corpoG).join('') + '<table class="wb-tab wb-tab--linhas wb-tab--sis" style="margin-top:.8cqw"><tbody><tr class="wb-total"><td>Total Geral</td><td>' + locs + '</td><td>' + pm + '</td><td>' + br(pm / 15, 1) + '</td><td>-</td><td>' + T.ini + '</td><td>' + T.comp + '</td><td>0</td><td>' + T.tr + '</td><td>0</td><td>' + T.vend + '</td><td>0</td><td>0</td><td>0</td><td>' + T.mor + '</td><td>' + cab + '</td></tr></tbody></table>', 'csis:db'); };
      const confDash = () => st.sub === 'fab' ? bxCInc() + bxCRes() + bxCVar('cvar', 'Variação na Fabricação Previsto x Realizado', [7300, 1900, 4450, 2250, -2300], 'PREVISTO', 'cvar:db') + bxCVar('cvff', 'Variação de Fabricação x Fornecimento', [5800, 1850, 700, 900, -1050], 'FABRICADO', 'cvff:db')
        : st.sub === 'forn' ? bxTMS() + bxTKG() + bxTHor() + bxTCoc() : bxEConf() + bxEMort() + bxESis();
      /* drill da dieta */
      const OPER = ['JOÃO PEREIRA', 'MARCOS VIANA', 'ANTÔNIO SILVA'];
      const abreDieta = i => { const l = linhasDieta()[i], n = 1 + (i === 0 ? 0 : 1) + (l.pv > 20000 ? 1 : 0), r = semente(l.n + dataF('cinc'));
        const rows = [...Array(n)].map((_, j) => { const mo = l.pv / n, ms = mo * .574, mor = l.rl / n, msr = mor * (.574 + .008 * (r(j) - .3)); return [j + 1, String(3 + j * 4).padStart(2, '0') + ':00', j % 2, OPER[(i + j) % 3], br(mo, 2), br(ms, 2), br(mor, 2), br(msr, 2), br(100 * (msr - ms) / ms, 2), br((mor * l.kb) - (mo * l.kf), 2)]; });
        modal('', '<header>Dieta: ' + l.n + ' | Data: ' + dataF('cinc') + ' ' + I('cres:drill') + '<button type="button" class="wb-x" data-wb="fmodal" aria-label="Fechar">×</button></header><div class="wb-dlg-corpo"><table class="wb-tab wb-tab--lista wb-tab--dieta"><thead><tr>'
          + ['Trato', 'Hora', 'Vagão', 'Operador', 'FABR MO PREV', 'FABR MS PREV', 'FABR MO REAL', 'FABR MS REAL', '%DIFF', 'DIFF (R$)'].map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>'
          + rows.map(x => '<tr>' + x.map(v => '<td>' + v + '</td>').join('') + '</tr>').join('') + '</tbody></table><div class="wb-pag"><button type="button" class="wb-seta-pag">«</button><button type="button" class="wb-seta-pag">‹</button><button type="button" class="is-sel">1</button><button type="button" class="wb-seta-pag">›</button><button type="button" class="wb-seta-pag">»</button></div><p class="wb-pag-n">' + n + ' registros</p></div><footer><button type="button" class="wb-fechar" data-wb="fmodal">FECHAR</button></footer>'); };
      /* filtros e menus dos boxes */
      const tx = (rot, nome, v, cal) => '<label>' + rot + '</label>' + (cal ? '<div style="display:flex;align-items:center;gap:.3cqw"><input type="text" data-f="' + nome + '" value="' + (v || '') + '" style="flex:1">' + IC.cal.replace('<svg', '<svg style="width:.9cqw;height:.9cqw"') + '</div>' : '<input type="text" data-f="' + nome + '" value="' + (v || '') + '">');
      const ck = (rot, nome, v) => '<label class="wb-ck"><input type="checkbox" data-f="' + nome + '"' + (v ? ' checked' : '') + ' style="accent-color:#2e7d32"> ' + rot + '</label>';
      const CONF_FIL = {
        cinc: f => tx('Data produção', 'data', f.data || CDATA, 1) + tx('Dieta', 'dieta', f.dieta) + tx('Responsável', 'resp', f.resp) + tx('Nº Trato', 'trato', f.trato),
        cvar: f => '<div class="wb-duas"><div>' + tx('Período (De)', 'de', f.de || '23/11/2026', 1) + '</div><div>' + tx('Período (Até)', 'ate', f.ate || '27/11/2026', 1) + '</div></div>',
        tms: f => tx('Data Trato', 'data', f.data || CDATA, 1) + tx('Dieta', 'dieta', f.dieta) + tx('Tratador', 'trat', f.trat) + tx('% Inconformidade', 'lim', f.lim || 5) + ck('Exibir somente currais inconformes.', 'so', f.so !== false),
        tkg: f => tx('Data Trato', 'data', f.data || CDATA, 1) + tx('Dieta', 'dieta', f.dieta) + tx('Tratador', 'trat', f.trat) + tx('KG Inconformidade', 'lim', f.lim || 50) + ck('Exibir somente currais inconformes.', 'so', f.so !== false) + ck('Exibir em MO', 'mo', f.mo),
        thor: f => tx('Data Trato', 'data', f.data || CDATA, 1) + tx('Dieta', 'dieta', f.dieta), tcoc: f => '<div class="wb-duas"><div>' + tx('Período (De)', 'de', '26/11/2026', 1) + '</div><div>' + tx('Período (Até)', 'ate', '27/11/2026', 1) + '</div></div>',
        cest: f => tx('Data', 'data', 'Hoje', 1) + tx('Localidade', 'loc', f.loc), cmor: f => '<div class="wb-duas"><div>' + tx('Período (De)', 'de', '27/10/2026', 1) + '</div><div>' + tx('Período (Até)', 'ate', '27/11/2026', 1) + '</div></div>',
        csis: f => '<div class="wb-duas"><div>' + tx('Período (De)', 'de', '29/10/2026', 1) + '</div><div>' + tx('Período (Até)', 'ate', '27/11/2026', 1) + '</div></div>'};
      CONF_FIL.cvff = CONF_FIL.cvar;
      const CONF_MEN = {cinc: ['Produção de Ração', 'Definição Diária de Tratos', 'Fórmulas de Ração', 'Exportar Fabricação (View)'], cres: ['Produção de Ração', 'Sobras de Cocho', 'Exportar Resumo (View)'],
        tms: ['Oferta de Ração', 'Leitura de Cocho', 'Sobras de Cocho', 'Definição Diária de Tratos'], cest: ['Entrada no Confinamento', 'Saída do Confinamento', 'Lotes de Confinamento', 'Exportar Estoque (View)']};
      /* textos da ajuda (painel lateral) */
      const AJC = {
        cinc: [['db', '<h6>DB Inconformidade na Fabricação do Dia</h6>Exibe, para a data de produção filtrada, a variação percentual entre a quantidade prevista e a quantidade realizada de cada ingrediente na fabricação das dietas.<br><br><b>Inconforme:</b> variação acima da tolerância configurada para o ingrediente.<br><b>Acima do previsto / Abaixo do previsto:</b> variação dentro da tolerância, para mais ou para menos.<br><br><b>Total Fórmula por KG:</b> custo por Kg previsto na fórmula.<br><b>Total Produção por KG:</b> custo por Kg efetivamente produzido.<br><b>% Var. Custo Por Kg:</b> diferença percentual entre os dois custos.']],
        cres: [['db', '<h6>DB Resumo da Fabricação no Dia</h6>Este dashboard exibe as produções de ração realizadas no dia conforme filtrado no DB Inconformidade na Fabricação do Dia.'],
          ['dieta', '<h6>Dieta</h6>Nome da ração produzida.'],
          ['qtde', '<h6>Qtde Fabricação</h6>Exibe a comparação entre a quantidade prevista para o dia, o realizado e % diferença.<ul><li>Prev. (Kg): total de previsão de oferta do dia. Vide definição diária de tratos [Menu / Confinamento / Definição Diária de Tratos];</li><li>Realiz. (Kg): total em kg da ração produzida no dia. Vide produção de ração [Menu / Confinamento / Produção de Ração];</li><li>%Diferença: ((Realiz. Kg - Prev Kg) / Prev Kg) * 100</li></ul>'],
          ['formula', '<h6>Custo Fórmula</h6>Exibe o custo da produção total prevista e o custo por Kg previsto conforme fórmula.<ul><li>Soma (R$): custo total previsto = Quantidade total prevista * Total Custo/Kg MO da Ração;</li><li>Por Kg (R$): Total Custo/Kg MO da Ração. Vide [Menu / Confinamento / Ração];</li><li>Total por Kg (R$): cálculo da média ponderada das dietas.</li></ul>'],
          ['fabricacao', '<h6>Custo Fabricação</h6>Exibe o custo da produção total realizada e o custo por Kg realizado.<ul><li>Soma (R$): custo total da produção da ração no dia = Fabricação Realiz. (Kg) * Fabricação Por Kg (R$);</li><li>Por Kg (R$): calculado de acordo com a quantidade utilizada em cada fabricação. Ex.: Custo total produção / Realiz. (Kg);</li><li>Total por Kg (R$): cálculo da média ponderada das dietas.</li></ul>'],
          ['var', '<h6>% Variação Custo por Kg</h6>Relação entre o custo total da produção realizada e o custo total da produção prevista;<br>% Var Custo por Kg = ((Soma Por KG da fabricação - Soma Por KG da fórmula) / Soma Por KG da fórmula) * 100'],
          ['drill', '<h6>Dados do Drill</h6>Ao clicar na ração exibe os dados das fabricações que foram realizadas:<ul><li>Batida: número da produção de ração relativo ao dia;</li><li>Hora: hora em que é iniciada a produção da ração;</li><li>Vagão: número do vagão misturador;</li><li>Operador: responsável pela produção da ração;</li><li>Fabr MO Prev / Fabr MS Prev: quantidade total prevista dos ingredientes em Matéria Original e em Matéria Seca;</li><li>Fabr MO Real / Fabr MS Real: quantidade produzida em MO e em MS;</li><li>% Diff: ((Fabr MS Real - Fabr MS Prev) / Fabr MS Prev) * 100;</li><li>Diff (R$): custo total realizado - custo total previsto.</li></ul>']],
        cvar: [['db', '<h6>DB Variação na Fabricação Previsto x Realizado</h6>Exibe, dia a dia no período filtrado, a diferença em Kg entre a quantidade de ração prevista e a quantidade fabricada.<br><br><b>Acima do previsto:</b> fabricação maior que a prevista.<br><b>Abaixo do previsto:</b> fabricação menor que a prevista.']],
        cvff: [['db', '<h6>DB Variação de Fabricação x Fornecimento</h6>Este dashboard exibe a diferença entre quantidade de dieta fabricada e a quantidade fornecida no dia, mostrando no dia o que foi fabricado acima e abaixo do esperado, e também o que foi ofertado.<br><br><b>Dia:</b> exibe o dia que foi realizada a fabricação da dieta.<br><b>Diferença:</b> Qtde fornecida - qtde fabricada em Kg na data filtrada.<br><b>Qtde Fabricada:</b> total da dieta fabricada em Kg na data filtrada. Vide [Menu / Confinamento / Produção de Ração];<br><b>Qtde Fornecida:</b> total da dieta fornecida em Kg na data filtrada. Vide [Menu / Confinamento / Tratos (Oferta de Ração)];<br><b>Qtde Perdas:</b> total de perdas lançadas em [Menu / Estoque de Materiais / Outras Saídas e Movimentações];<br><b>Ocorrência:</b> descrição de qualquer ocorrência registrada na sobra de cocho [Menu / Confinamento / Sobras de Cocho].']],
        tms: [['db', '<h6>DB Tratos - Variação Previsto x Realizado - % MS</h6>Exibe, por curral, a variação percentual entre a matéria seca prevista e a fornecida nos tratos da data filtrada.<br><br><b>% Médio de Variação:</b> média das variações dos currais exibidos.<br><b>Inconforme:</b> currais com variação acima do % de inconformidade informado no filtro.']],
        tkg: [['db', '<h6>DB Tratos - Variação Previsto x Realizado - KG de MS</h6>Exibe, por curral, a diferença em Kg de matéria seca (ou matéria original, se marcado no filtro) entre o previsto e o fornecido.<br><br><b>KG Médio de Variação:</b> média das diferenças dos currais exibidos.']],
        thor: [['db', '<h6>DB Horários de Trato</h6>Exibe, por dieta, o horário de início e fim de cada trato fornecido na data filtrada: primeiro trato, tratos intermediários e último trato.']],
        tcoc: [['db', '<h6>DB Leitura de Cocho</h6>Distribuição das leituras de cocho do período entre manutenção, aumento e redução da oferta de ração.']],
        cest: [['db', '<h6>DB Estoque de Confinamento</h6>Movimentação dos animais nas localidades de confinamento: saldo inicial, entradas, saídas, mortes e saldo atual.']],
        cmor: [['db', '<h6>DB Mortalidade</h6>Mortes ocorridas no período por faixa etária e sexo.'], ['part', '<h6>% Part</h6>Participação da faixa no total de mortes do período.']],
        csis: [['db', '<h6>DB Estoque por Sistema de Produção</h6>Saldo de animais por fase (Recria, Engorda / terminação) e sistema de produção, com as entradas e saídas do período.'], ['peso', '<h6>Peso</h6>Peso médio dos animais na última pesagem, em Kg e em arrobas (@ = Kg / 15).'],
          ['ua', '<h6>UA</h6>Unidade Animal: peso vivo / 450 Kg.'], ['out', '<h6>Outras entradas / saídas</h6>Movimentações que não são compras, vendas, transferências ou mortes (ajustes de inventário, nascimentos, etc.).']]};
      const ajudaConf = k => { const [b, sec] = k.split(':'), L = AJC[b]; if(!L) return false; const a = $('[data-wb-ajuda]');
        a.querySelector('.wb-ajc').innerHTML = L.map(([id, h]) => '<div' + (id === (sec || 'db') ? ' class="is-destaque"' : '') + '>' + h + '</div>').join('') + '<hr><p class="wb-cp">MultSoft © 2026</p>';
        a.classList.add('is-aberta'); const d = a.querySelector('.is-destaque'); if(d) a.querySelector('.wb-ajc').scrollTop = Math.max(0, d.offsetTop - 20); return true; };

      /* ---------------- tooltips dos gráficos ---------------- */
      const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const tipA = (html, cls) => ' data-tip="' + esc(html) + '"' + (cls ? ' data-tip-cls="' + cls + '"' : '');
      const TIP = document.createElement('div'); TIP.className = 'wb-tip'; tela.appendChild(TIP);
      const DIETA_CURRAL = c => /^CURRAL A/.test(c) ? 'ENGORDA 11/2026' : /^CURRAL B/.test(c) ? 'TERMINAÇÃO' : 'ADAPTAÇÃO';
      const tipTrato = (key, curral, v, un) => { const r = semente(curral + dataF(key) + st.faz), n = 2 + Math.floor(r(1) * 2), fat = un === 'MO' ? 1.67 : 1;
        const P = (1000 + 600 * r(2)) * Math.min(Math.max(K(), .6), 1.5) * fat, R = un === 'pct' ? P * (1 + v / 100) : P + v; let ap = 0, ar = 0;
        const L = [...Array(n)].map((_, j) => { const w = j === n - 1 ? null : (1 / n) * (1 + (r(10 + j) - .5) * .12); const p = w == null ? P - ap : P * w, q = w == null ? R - ar : R * w * (1 + (r(20 + j) - .5) * .06); ap += p; ar += q;
          return '<tr><td>' + (j + 1) + '</td><td>' + DIETA_CURRAL(curral) + '</td><td>' + OPER[(j + Math.floor(r(3) * 3)) % 3] + '</td><td>' + br(p / fat, 2) + '</td><td>' + br(q / fat, 2) + '</td><td>' + br(p / fat / .6, 2) + '</td><td>' + br(q / fat / .6, 2) + '</td></tr>'; }).join('');
        const tit = un === 'pct' ? '% Variação MS: </b>' + br(v, 2) + ' %' : 'KG Variação ' + un + ': </b>' + br(v, 2) + ' KG';
        return '<div class="wb-tip-h"><b>' + tit + '</div><p><b>Total CMS Previsto:</b> ' + br(P / fat, 2) + '</p><p><b>Total CMS Realizado:</b> ' + br(R / fat, 2) + '</p><table><thead><tr><th>Nº Trato</th><th>Dieta</th><th>Responsável</th><th>CMS Previsto</th><th>CMS Realizado</th><th>CMO Previsto</th><th>CMO Realizado</th></tr></thead><tbody>' + L + '</tbody></table>'; };
      const tipIngr = (i, v) => { const prev = [21500, 14800, 3900, 410, 5200, 6100, 6700][i] * K(); return '<b>' + INGR[i] + '</b><br>Previsto: ' + br(prev, 2) + ' Kg<br>Realizado: ' + br(prev * (1 + v / 100), 2) + ' Kg<br>Variação: ' + br(v, 2) + ' %' + (Math.abs(v) >= 2 ? '<br><span style="color:#e8650c;font-weight:700">Inconforme</span>' : ''); };
      const tipVar = (key, i, v) => { const base = (key === 'cvar' ? 52400 : 49800) * K() * (1 + (i % 3) * .04), d = '<b>' + DIAS[i] + '/2026</b><br>';
        if(key === 'cvar') return d + 'Qtde Prevista: ' + br(base, 2) + ' Kg<br>Qtde Fabricada: ' + br(base + v, 2) + ' Kg<br>Diferença: ' + br(v, 2) + ' Kg';
        return d + 'Qtde Fabricada: ' + br(base, 2) + ' Kg<br>Qtde Fornecida: ' + br(base + v, 2) + ' Kg<br>Qtde Perdas: ' + br(Math.abs(v) * .04, 2) + ' Kg<br>Diferença: ' + br(v, 2) + ' Kg<br>Ocorrência: ' + (i === 4 ? 'Sobra de cocho acima do normal no CURRAL B - 02' : '-'); };
      const hh = t => String(Math.floor(t)).padStart(2, '0') + ':' + String(Math.round((t % 1) * 60)).padStart(2, '0');

      /* ---------------- dashboard Produção (dados fictícios) ---------------- */
      const nice = v => { if(v <= 0) return 1; const p = Math.pow(10, Math.floor(Math.log10(v))), m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; };
      const pillPg = (txt, pg) => '<div class="wb-botoes"><button type="button" class="wb-pill" data-wb="pagina" data-pg="' + pg + '">' + txt + '</button></div>';
      const pillP = (txt, msg) => '<div class="wb-botoes"><button type="button" class="wb-pill" data-wb="toast" data-msg="' + msg + '">' + txt + '</button></div>';
      const bxPEst = () => { const f = st.fil.pest || {}, kb = K() * (f.sis && f.sis !== 'Todos' ? .55 : 1), k = kb * (f.mult || 1), ini = Math.round(2335 * kb), e = Math.round(3 * k), s = Math.round(565 * k), m = Math.round(4 * k);
        return box('pest', '', 'Estoque de Animais', (f.per || 'De 01/11/2026 até 27/11/2026') + ' - ' + (f.sis && f.sis !== 'Todos' ? f.sis.toLowerCase() : 'geral'), '7 d', ['ref', 'fil', 'men', 'zoom'],
          '<table class="wb-tab"><thead><tr><th>Itens</th><th style="width:22%">Quantidade</th></tr></thead><tbody>'
          + [['Inicial', 'estoque', 0, ini], ['Entrada', 'entradapop', 1, e], ['Saídas', 'saidapop', 1, s], ['Mortes', 'morte', 0, m]].map(l => '<tr><td>' + lk(l[0], l[1], l[2], l[3]) + '</td><td>' + c(l[3]) + '</td></tr>').join('')
          + '<tr class="wb-total"><td>Saldo</td><td>' + c(ini + e - s - m, 'v2') + '</td></tr></tbody></table>' + pillPg('Demonstrativo de Movimentação de Gado', 'demov'), 'pest:db'); };
      const bxPLot = () => { const f = st.fil.plot || {}, mx = Math.max(.2, parseFloat(String(f.max || '1').replace(',', '.')) || 1), upa = (f.pesos || 'Por UPA') === 'Por UPA';
        const at = +(0.54 * Math.min(1.8, Math.max(.4, K())) * (upa ? 1 : 1.06)).toFixed(2), md = +(at / 1.22).toFixed(2), vr = Math.round(100 * (at - md) / md);
        const cx = 200, cy = 196, R1 = 150, R0 = 76, P = (fr, r) => [cx - r * Math.cos(Math.PI * fr), cy - r * Math.sin(Math.PI * fr)];
        const seg = (a, b, cor) => { const [x1, y1] = P(a, R1), [x2, y2] = P(b, R1), [x3, y3] = P(b, R0), [x4, y4] = P(a, R0); return '<path d="M' + x1 + ' ' + y1 + 'A' + R1 + ' ' + R1 + ' 0 0 1 ' + x2 + ' ' + y2 + 'L' + x3 + ' ' + y3 + 'A' + R0 + ' ' + R0 + ' 0 0 0 ' + x4 + ' ' + y4 + 'Z" fill="' + cor + '"/>'; };
        let s = '<svg class="wb-lotg" viewBox="0 -6 400 214">' + seg(0, .27, '#8af7e2') + seg(.27, .74, '#6be0c9') + seg(.74, 1, '#58c4ae');
        [0, .25, .5, .75, 1].forEach(fr => { const [a1, b1] = P(fr, R1 - 1), [a2, b2] = P(fr, R1 - 25), [lx, ly] = P(fr, R1 + 30), v = mx * fr;
          s += '<line x1="' + a1 + '" y1="' + b1 + '" x2="' + a2 + '" y2="' + b2 + '" stroke="#2e7d6b" stroke-width="3.2" stroke-linecap="round"/><text x="' + lx + '" y="' + (ly + 5) + '" font-size="19" text-anchor="middle" fill="#333">' + (Number.isInteger(v) ? v : v.toFixed(1)) + '</text>'; });
        const p = Math.min(at / mx, 1), [tx, ty] = P(p, R1 - 6), ang = Math.PI * p, px = Math.sin(ang) * 7, py = Math.cos(ang) * 7, [bx, by] = P(p, -12);
        s += '<polygon points="' + tx + ',' + ty + ' ' + (bx - px) + ',' + (by + py) + ' ' + (bx + px) + ',' + (by - py) + '" fill="#2f7a68" stroke="#fff" stroke-width="1.5"' + tipA('Taxa de Lotação atual: ' + at.toFixed(2) + ' UA/ha', 'escuro') + '/><circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#8af7e2"/></svg>';
        return box('plot', '', 'Taxa de Lotação', (f.area || 'Pecuária') + ' (27/11/2026)', '', ['ref', 'gear'], s
          + '<div class="wb-lot"><span>Atual:</span><b>' + at.toFixed(2) + ' UA/ha</b><em class="' + (vr >= 0 ? 'is-sobe' : 'is-desce') + '"><i></i>' + Math.abs(vr) + '%</em></div>'
          + '<div class="wb-lot-pe"><span>Animais sem localidade:</span><b>' + Math.max(0, Math.round(2 * K())) + '</b><span>Média:</span><b>' + br(md, 2) + ' UA/ha</b><i>De ' + (f.ini || '09/11/2025') + '<br>até ' + (f.fim || '27/11/2026') + '</i></div>', 'plot:db'); };
      const bxPCons = () => { const L = consL(); const T = L.reduce((a, l) => [a[0] + l[1], a[1] + l[2]], [0, 0]);
        return box('pcons', '', 'Consumo por Retiro Pasto', 'De 01/01/2026 até 27/11/2026', '38 d', ['ref', 'fil', 'dl', 'men'],
          '<table class="wb-tab wb-tab--linhas wb-tab--grade"><thead><tr><th rowspan="2">Setor</th><th rowspan="2">Qtde animais<br>' + I('pcons:qtde') + '</th><th colspan="3">Oferta nutricional</th><th rowspan="2">UA/ha ' + I('pcons:ua') + '</th></tr><tr class="wb-sub2"><th>Qtde (Kg) ' + I('pcons:kg') + '</th><th>Cab/dia ' + I('pcons:cab') + '</th><th>%Var ' + I('pcons:var') + '</th></tr></thead><tbody>'
          + L.map(l => '<tr><td>' + l[0] + '</td><td>' + l[1] + '</td><td>' + (l[2] ? br(l[2], 2) : '') + '</td><td>' + (l[3] ? br(l[3], 2) : '') + '</td><td>' + (l[4] ? br(l[4], 1) : '') + '</td><td>' + (l[5] ? br(l[5], 2) : '') + '</td></tr>').join('')
          + '<tr class="wb-total"><td>Total</td><td>' + T[0] + '</td><td>' + br(T[1], 2) + '</td><td></td><td></td><td></td></tr></tbody></table>', 'pcons:db'); };
      const FAIXAS = [['Até 180', 45, 49, 304.5], ['180 a 270', 23, 32, 452.0], ['270 a 360', 319, 156, 5145.8], ['360 a 450', 218, 319, 7151.8], ['450 a 540', 83, 116, 3234.4], ['Acima de 540', 94, 259, 8176.0]];
      const bxPFaixa = () => { const f = st.fil.pfaixa || {}, proj = f.data && f.data !== '27/11/2026' ? 1.03 : 1, k = K(), L = FAIXAS.map(x => [x[0], Math.round(x[1] * k), Math.round(x[2] * k), x[3] * k * proj]);
        const T = [1, 2, 3].map(j => L.reduce((a, l) => a + l[j], 0)), arroba = 312;
        return box('pfaixa', '', 'Estoque por Faixa de Peso', (f.data || '27/11/2026') + ' - animais de engorda e reprodução', '7 d', ['ref', 'fil', 'zoom'],
          '<table class="wb-tab wb-tab--linhas wb-tab--grade"><thead><tr><th>Faixas de pesos</th><th>Machos</th><th>Fêmeas</th><th>Total</th><th>Peso @ ' + I('pfaixa:arroba') + '</th><th>Valor estoque ' + I('pfaixa:valor') + '</th></tr></thead><tbody>'
          + L.map(l => '<tr><td>' + l[0] + '</td><td>' + l[1] + '</td><td>' + l[2] + '</td><td>' + (l[1] + l[2]) + '</td><td>' + br(l[3], 1) + '</td><td>' + br(l[3] * arroba, 2) + '</td></tr>').join('')
          + '<tr class="wb-total"><td>Total</td><td>' + T[0] + '</td><td>' + T[1] + '</td><td>' + (T[0] + T[1]) + '</td><td>' + br(T[2], 2) + '</td><td>' + br(T[2] * arroba, 2) + '</td></tr></tbody></table>', 'pfaixa:db'); };
      const BINS = ['0 a 150', '150 a 180', '180 a 210', '210 a 240', '240 a 270', '270 a 300', '300 a 330', '330 a 360', '360 a 390', '390 a 420', '420 a 450', '450 a 480', '480 a 510', '510 a 540', '540 a 570', '570 a 600', '600+'];
      const bxPFaixaG = () => { const f = st.fil.pfaixag || {}, dias = +(f.dias || 0), sh = Math.round(dias * .95 / 30), k = K(), base = [0, 1, 3, 6, 11, 24, 52, 88, 131, 152, 128, 84, 47, 19, 7, 2, 1];
        const v = BINS.map((_, i) => { if(i === BINS.length - 1) return Math.round(base.slice(Math.max(0, i - sh)).reduce((a, b) => a + b, 0) * k); const j = i - sh; return j < 0 ? 0 : Math.round(base[j] * k); });
        const top = nice(Math.max(1, ...v) * 1.08), lo = [0, 150, 180, 210, 240, 270, 300, 330, 360, 390, 420, 450, 480, 510, 540, 570, 600];
        const g = grafB({cats: BINS, vals: v, ymin: 0, ymax: top, passo: top / 5, fy: x => br(x, top < 5 ? 1 : 0), ex: '', ey: 'Quantidade de cabeças', alt: 250,
          tip: (q, i) => 'Qtde animais: ' + q + '<br>Peso médio: ' + (q ? (lo[i] + (i ? 15 : 120) + (i * 7) % 11).toFixed(2) : '0.00'), tipCls: 'claro',
          marca: (x, y0, yv, q, i, cw) => { const w = cw * .8; return '<rect x="' + (x - w / 2) + '" y="' + yv + '" width="' + w + '" height="' + Math.max(0, y0 - yv) + '" fill="#06380f"/><text x="' + x + '" y="' + (q ? yv - 5 : y0 - 6) + '" font-size="14" text-anchor="middle" fill="#222">' + q + '</text>'; }});
        const pill = '<button type="button" class="wb-pill" data-wb="pagina" data-pg="vsetor">Previsão de vendas</button>';
        return box('pfaixag', 'wb-box--2', 'Estoque por Faixa de Peso', '27/11/2026' + (dias ? ' + ' + dias + ' dias (projeção)' : '') + ' - animais de engorda', '', ['ref', 'fim'], g + legC([['#06380f', 'Faixas de pesos']]), 'pfaixag:db').replace('<div class="wb-ferr">', '<div class="wb-ferr">' + pill); };
      const bxPPes = () => { const k = K(), m = Math.round(350 * k), fe = Math.round(1431 * k);
        return box('ppes', '', 'Últimas Pesagens', 'De 01/07/2026 até 27/11/2026', '7 d', ['ref', 'fil', 'men', 'zoom'],
          '<table class="wb-tab"><thead><tr><th>Reprodução</th><th style="width:16%">Machos</th><th style="width:16%">Fêmeas</th></tr></thead><tbody>'
          + '<tr><td><button type="button" class="wb-lk" data-wb="pesados">Animais pesados</button></td><td>' + c('<button type="button" class="wb-lk" data-wb="plista" data-t="entrada" data-n="' + m + '" data-tit="MACHOS PESADOS | TOTAL">' + m + '</button>') + '</td><td>' + c('<button type="button" class="wb-lk" data-wb="plista" data-t="entrada" data-n="' + fe + '" data-tit="FÊMEAS PESADAS | TOTAL">' + fe + '</button>') + '</td></tr>'
          + [['Peso médio', 402.97, 418.83], ['GMD', .85, .39], ['GPD', .95, .55]].map(l => '<tr><td>' + l[0] + '</td><td>' + c(br(l[1], 2)) + '</td><td>' + c(br(l[2], 2)) + '</td></tr>').join('') + '</tbody></table>'
          + pillPg('Estoque e Produção por Localidade', 'eploc'), 'ppes:db'); };
      const CAMPO = {q: 'Quantidade', cp: 'Com peso', pm: 'Peso médio', gmd: 'GMD', gpd: 'GPD'};
      const tabMensal = (rows, campos, tl) => { const k = K(), med = (a, b, cpo) => { const w = a.cp + b.cp; return w ? (a[cpo] * a.cp + b[cpo] * b.cp) / w : (a[cpo] || b[cpo] || 0); };
        const R = rows.map(r => { const g = [r[1], r[2]].map(a => { const o = {}; campos.forEach((cpo, j) => o[cpo] = cpo === 'q' || cpo === 'cp' ? Math.round(a[j] * k) : a[j]); return o; });
          const t = {q: g[0].q + g[1].q, cp: g[0].cp + g[1].cp}; campos.slice(2).forEach(cpo => t[cpo] = med(g[0], g[1], cpo)); g.push(t); return {mes: r[0], g}; });
        const tot = [0, 1, 2].map(gi => { const o = {q: 0, cp: 0}; campos.slice(2).forEach(cpo => o[cpo] = 0); let w = 0; R.forEach(r => { const x = r.g[gi]; o.q += x.q; o.cp += x.cp; campos.slice(2).forEach(cpo => o[cpo] += x[cpo] * x.cp); w += x.cp; }); campos.slice(2).forEach(cpo => o[cpo] = w ? o[cpo] / w : 0); return o; });
        const cel = (x, cpo, gi, mes) => cpo === 'q' || cpo === 'cp' ? '<td><button type="button" class="wb-lk" data-wb="plista" data-t="' + tl + '" data-n="' + x[cpo] + '" data-tit="' + ['MACHOS', 'FÊMEAS', 'TOTAL'][gi] + (cpo === 'cp' ? ' COM PESO' : '') + ' | ' + mes + '">' + x[cpo] + '</button></td>' : '<td>' + br(x[cpo], cpo === 'pm' ? 2 : 4) + '</td>';
        const linha = (r, total) => '<tr' + (total ? ' class="wb-total"' : '') + '><td>' + r.mes + '</td>' + r.g.map((x, gi) => campos.map(cpo => total && !(cpo === 'q' || cpo === 'cp') ? '<td>' + br(x[cpo], cpo === 'pm' ? 2 : 4) + '</td>' : cel(x, cpo, gi, total ? 'TOTAL' : r.mes)).join('')).join('') + '</tr>';
        return '<div class="wb-rolar"><table class="wb-tab wb-tab--linhas wb-tab--grade wb-tab--mes"><thead><tr><th rowspan="2">Meses</th>' + ['Machos', 'Fêmeas', 'Total'].map(t => '<th colspan="' + campos.length + '">' + t + '</th>').join('') + '</tr><tr class="wb-sub2">'
          + [0, 1, 2].map(() => campos.map(cpo => '<th>' + CAMPO[cpo] + (cpo === 'q' || cpo === 'cp' ? '' : ' ' + I(tl + ':' + cpo)) + '</th>').join('')).join('') + '</tr></thead><tbody>'
          + R.map(r => linha(r)).join('') + linha({mes: 'Total', g: tot}, 1) + '</tbody></table></div>'; };
      const bxPVend = () => box('pvend', 'wb-box--2', 'Vendas (Mês a Mês)', 'De 01/01/2026 até 27/11/2026', '7 d', ['ref', 'fil', 'zoom', 'men'], tabMensal([
          ['11/2026', [1, 0, 0, 0, 0], [557, 37, 363.41, .2555, .4054]], ['10/2026', [8, 0, 0, 0, 0], [47, 27, 339.67, .3050, .2917]], ['09/2026', [1, 0, 0, 0, 0], [2, 0, 0, 0, 0]], ['08/2026', [15, 0, 0, 0, 0], [12, 1, 820, -.0541, .2676]],
          ['07/2026', [80, 2, 569, .2059, .8491], [4, 4, 594, .2339, .8245]], ['06/2026', [104, 0, 0, 0, 0], [0, 0, 0, 0, 0]], ['04/2026', [9, 0, 0, 0, 0], [3, 1, 572, 1.8947, 0]], ['02/2026', [22, 22, 498.6, .7120, .8034], [0, 0, 0, 0, 0]], ['01/2026', [6, 6, 512.3, .6890, .7421], [14, 14, 388.2, .5530, .6011]]],
        ['q', 'cp', 'pm', 'gmd', 'gpd'], 'venda'), 'pvend:db');
      const bxPTra = () => box('ptra', 'wb-box--2', 'Transferências (Mês a Mês)', 'De 01/05/2025 até 27/11/2026', '7 d', ['ref', 'fil'], tabMensal([
          ['06/2026', [0, 0, 0, 0], [8, 0, 0, 0]], ['03/2026', [210, 210, 564.68, .9680], [0, 0, 0, 0]], ['12/2025', [149, 0, 0, 0], [0, 0, 0, 0]], ['10/2025', [0, 0, 0, 0], [1, 0, 0, 0]],
          ['07/2025', [30, 18, 196.61, 0], [0, 0, 0, 0]], ['06/2025', [36, 36, 203.86, .2468], [0, 0, 0, 0]], ['05/2025', [0, 0, 0, 0], [58, 58, 234.34, .4301]]], ['q', 'cp', 'pm', 'gpd'], 'transf'), 'ptra:db');
      const bxPEnt = () => box('pent', 'wb-box--2', 'Entradas (Mês a Mês)', 'De 01/01/2025 até 27/11/2026', '7 d', ['ref', 'fil'], tabMensal([
          ['10/2026', [0, 0, 0], [16, 0, 0]], ['09/2026', [0, 0, 0], [5, 0, 0]], ['08/2026', [0, 0, 0], [4, 0, 0]], ['07/2026', [2, 2, 759], [142, 136, 331.35]], ['06/2026', [10, 0, 0], [649, 590, 365.74]],
          ['05/2026', [0, 0, 0], [117, 106, 665.08]], ['04/2026', [0, 0, 0], [2, 0, 0]], ['10/2025', [0, 0, 0], [3, 3, 170.33]], ['08/2025', [2, 0, 0], [11, 10, 373.90]], ['07/2025', [4, 4, 618], [0, 0, 0]], ['06/2025', [2, 2, 306.5], [20, 20, 528.30]], ['01/2025', [0, 0, 0], [1, 1, 335]]],
        ['q', 'cp', 'pm'], 'entrada'), 'pent:db');
      const bxBrinco = (key, tit, forn) => { const k = Math.min(K(), 1.3), L = [['PED 0142', forn[0], 2000, Math.round(1462 * k), 18, 4], ['PED 0157', forn[1], 1000, Math.round(212 * k), 3, 2]];
        return box(key, '', tit, 'Hoje', '7 d', ['ref', 'fil', 'men'], '<table class="wb-tab wb-tab--linhas"><thead><tr><th>Pedido</th><th>Fornecedor</th><th>Adquirido</th><th>Utilizado</th><th>Perdas</th><th>Caixas</th><th>Saldo</th></tr></thead><tbody>'
          + L.map(l => '<tr><td>' + l[0] + '</td><td>' + l[1] + '</td><td>' + nm(l[2]) + '</td><td>' + nm(l[3]) + '</td><td>' + l[4] + '</td><td>' + l[5] + '</td><td>' + nm(l[2] - l[3] - l[4]) + '</td></tr>').join('') + '</tbody></table><div style="min-height:7cqw"></div>', key + ':db'); };
      const prodDash = () => bxPEst() + bxPLot() + bxPCons() + bxPFaixa() + bxPFaixaG() + bxPPes() + bxPVend() + bxEMort('pmor', ['ref', 'fil', 'zoom'], '7 d', 'De 01/11/2026 até 27/11/2026') + bxPTra() + bxPEnt()
        + '<div class="wb-duo">' + bxBrinco('brus', 'Estoque de Brincos Usual', ['IDENTIFICA BRINCOS LTDA', 'AGROTAG COMÉRCIO LTDA']) + bxBrinco('brel', 'Estoque de Brincos Eletrônicos', ['ELETROTAG RASTREIO LTDA', 'RASTRO CAMPO TECNOLOGIA']) + '</div>';
      /* listas (drill) da Produção */
      const DESTINOS = ['FRIGORÍFICO BOM CORTE', 'AGROPECUÁRIA MODELO LTDA', 'JOSÉ ALMEIDA PRADO', 'FRIGORÍFICO VALE DO RIO'];
      const COLSP = {venda: ['ID Usual', 'Raça', 'Tipo', 'Idade ⓘ', 'Categoria ⓘ', 'Situação/Estado ⓘ', 'Fornecedor ⓘ', 'Últ. localidade ⓘ', 'Destino', 'Primeiro peso ⓘ', 'Peso venda'],
        entrada: ['ID Usual', 'Raça', 'Tipo', 'Idade', 'Categoria', 'Situação/Estado', 'Tipo de entrada', 'Data de entrada', 'Data pesagem', 'Peso', 'Fornecedor', 'Documento'],
        transf: ['ID Usual', 'Raça', 'Categoria', 'Data', 'Origem', 'Destino', 'Peso', 'GPD']};
      const linhaP = (tp, i, tit) => { const r = semente(tp + tit)(i), id = 'BF ' + (15200 + Math.floor(r * 2400)), mes = (tit.match(/\d{2}\/\d{4}/) || ['11/2026'])[0], d = String(1 + (i * 3) % 27).padStart(2, '0') + '/' + mes;
        const fem = /FÊMEAS/.test(tit) || (!/MACHOS/.test(tit) && i % 3 !== 0), cat = fem ? (i % 4 ? 'Novilha' : 'Vaca') : (i % 2 ? 'Novilho' : 'Boi'), raca = ['Nelore', 'Nelore', 'Angus', 'Brangus'][i % 4], idade = 14 + (i * 7) % 30;
        const sit = fem ? ['Vazia / Solteira / Reprodução', 'Servida / Solteira / Reprodução', 'Gestante / Solteira / Reprodução'][i % 3] : 'Engorda / Terminação', tipo = fem ? 'Doadora' : 'Engorda', peso = (fem ? 330 : 480) + Math.round(r * 90);
        if(tp === 'venda') return [id, raca, tipo, idade, cat, sit, FAZ[st.faz].n, ['PASTO 17 (PASTAGENS)', 'PASTO 12 (PASTAGENS)', 'CURRAL 3 (CONFINAMENTO)'][i % 3], DESTINOS[i % 4], i % 5 === 4 ? d + ' | ' + br(232 + r * 40, 2) + ' Kg' : '', br(peso, 2) + ' Kg'];
        if(tp === 'transf') return [id, raca, cat, d, FAZ[st.faz].n, FAZ[(st.faz + 1 + i % 2) % FAZ.length].n, br(peso, 2) + ' Kg', br(.4 + r * .6, 4)];
        return [id, raca, tipo, idade, cat, sit, ['Compra', 'Compra', 'Nascimento', 'Transferência'][i % 4], d, d, peso, ['AGROPECUÁRIA MODELO LTDA', FAZ[(st.faz + 2) % FAZ.length].n, 'FAZENDA SÃO BENTO'][i % 3], 'NF ' + (4100 + i * 3)]; };
      const abreListaP = (tp, n, tit) => { const total = Math.max(0, Math.min(n || 0, 400)), m = modal('', '<header>' + tit + '<button type="button" class="wb-exp" data-wb="toast" data-msg="Arquivo Excel gerado">' + IC.dl + ' Exportar</button><button type="button" class="wb-x" data-wb="fmodal" aria-label="Fechar">×</button></header><div class="wb-dlg-corpo"><div class="wb-busca"><input type="text" placeholder="Pesquisa rápida em: Identificação usual" data-wb-busca>' + IC.lupa + '</div><div data-wb-lista></div></div><footer><button type="button" class="wb-fechar" data-wb="fmodal">FECHAR</button></footer>');
        m._dados = {cols: COLSP[tp] || COLSP.entrada, linhas: [...Array(total)].map((_, i) => linhaP(tp, i, tit)), pag: 1, q: ''}; desenhaLista(m); };
      const abrePesados = () => { const k = K(), R = [['13/11/2026', 257, 0, 416.18, .80, .90], ['06/11/2026', 0, 42, 352.67, .65, .80], ['30/10/2026', 1, 227, 413.26, .50, .62], ['23/10/2026', 0, 228, 335.41, .57, .66], ['09/10/2026', 0, 98, 400.35, .39, .60],
          ['02/10/2026', 0, 400, 384.85, .33, .52], ['25/09/2026', 0, 52, 602.36, .51, .70], ['24/07/2026', 80, 0, 313.37, .88, .97], ['10/07/2026', 0, 72, 302.46, 1.06, 1.16], ['03/07/2026', 12, 312, 587.49, -.32, .10]].map(r => [r[0], Math.round(r[1] * k), Math.round(r[2] * k), r[3], r[4], r[5]]);
        const tm = R.reduce((a, r) => a + r[1], 0), tf = R.reduce((a, r) => a + r[2], 0), w = R.reduce((a, r) => a + r[1] + r[2], 0) || 1, md = j => R.reduce((a, r) => a + r[j] * (r[1] + r[2]), 0) / w;
        modal('', '<header>Animais pesados<button type="button" class="wb-x" data-wb="fmodal" aria-label="Fechar">×</button></header><div class="wb-dlg-corpo"><table class="wb-tab wb-tab--lista wb-tab--pesados"><thead><tr><th>Data</th><th>Qtd. Machos</th><th>Qtd. Fêmeas</th><th>Peso médio</th><th>GMD</th><th>GPD</th></tr></thead><tbody>'
          + R.map(r => '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + br(r[3], 2) + '</td><td>' + br(r[4], 2) + '</td><td>' + br(r[5], 2) + '</td></tr>').join('')
          + '<tr class="wb-tot"><td><b>Totais</b></td><td><b>' + tm + '</b></td><td><b>' + tf + '</b></td><td></td><td></td><td></td></tr><tr class="wb-tot"><td><b>Média</b></td><td></td><td></td><td><b>' + br(md(3), 2) + '</b></td><td><b>' + br(md(4), 2) + '</b></td><td><b>' + br(md(5), 2) + '</b></td></tr></tbody></table>'
          + '<div class="wb-pag"><button type="button" class="wb-seta-pag">«</button><button type="button" class="wb-seta-pag">‹</button><button type="button" class="is-sel">1</button><button type="button" class="wb-seta-pag">›</button><button type="button" class="wb-seta-pag">»</button></div><p class="wb-pag-n">' + R.length + ' registros</p></div><footer><button type="button" class="wb-fechar" data-wb="fmodal">FECHAR</button></footer>'); };

      /* ---------------- Produção: telas internas, formulários e relatórios (dados fictícios) ---------------- */
      const SETORES = ['RETIRO SEDE', 'CONFINAMENTO', 'RETIRO SÃO JOÃO'];
      const LOCS = {'RETIRO SEDE': [...Array(12)].map((_, i) => 'RS-' + String(i + 1).padStart(2, '0')), 'CONFINAMENTO': CURRAIS, 'RETIRO SÃO JOÃO': ['SJ-01', 'SJ-02', 'SJ-04', 'SJ-05', 'SJ-07', 'SJ-08', 'SJ-10']};
      const RESP_TRATO = 'RAFAEL MOURA', PRODUTO_TRATO = 'RAÇÃO 1% PV PROTEINADA', HOJE = '27/11/2026';
      const reparte = (tot, pesos) => { const s = pesos.reduce((a, b) => a + b, 0) || 1, b = pesos.map(p => tot * p / s), f = b.map(Math.floor); let r = tot - f.reduce((a, x) => a + x, 0);
        b.map((x, i) => [x - Math.floor(x), i]).sort((a, c) => c[0] - a[0]).forEach(([, i]) => { if(r > 0){ f[i]++; r--; } }); return f; };
      const dd = s => { const [d, m, a] = s.split('/').map(Number); return Date.UTC(a, m - 1, d) / 864e5; };
      const ii = '<i class="wb-ii">i</i>';
      const pcard = (tit, html) => '<section class="wb-pcard"><h5>' + tit + '</h5><div class="wb-pcard-c"><div class="wb-hrol">' + html + '</div></div></section>';
      const z0 = v => v ? v : '';
      /* Vendas no período > Setor > Localidades (previsão de vendas por quinzena) */
      const VSET = [['RETIRO SEDE', [4, 0, 2, 2, 2, 0]], ['CONFINAMENTO', [1117, 529, 405, 431, 468, 432]], ['RETIRO SÃO JOÃO', [44, 1, 0, 0, 0, 1]]], VMES = ['12/2026', '01/2027', '02/2027'];
      const vsetDados = () => { const k = K(); return VSET.map(([s, v]) => [s, v.map(x => Math.round(x * k))]); };
      const tabQ = (rot1, rot2, L, lnk) => { const T = [0, 1, 2, 3, 4, 5].map(j => L.reduce((a, l) => a + l[1][j], 0));
        return '<table class="wb-qtab"><thead><tr><th>' + rot1 + '</th>' + VMES.map(m => '<th colspan="2">' + m + '</th>').join('') + '</tr></thead><tbody><tr class="wb-qsub"><td>' + rot2 + '</td>' + VMES.map(() => '<td>Q1</td><td>Q2</td>').join('') + '</tr>'
          + L.map(l => '<tr><td>' + (lnk ? lnk(l[0]) : l[0]) + '</td>' + l[1].map(v => '<td>' + z0(v) + '</td>').join('') + '</tr>').join('')
          + '<tr class="wb-total"><td>Total</td>' + T.map(v => '<td>' + z0(v) + '</td>').join('') + '</tr></tbody></table>'; };
      const pgVSetor = () => tabQ('Setores', 'Setor', vsetDados().filter(l => { const fs = (st.fil.pg_vsetor || {}).setor; return !fs || fs === 'Todos' || l[0] === fs; }), s => '<button type="button" class="wb-lk2" data-wb="vlocal" data-s="' + s + '">' + s + '</button>');
      const pgVLocal = () => { const D = vsetDados(), S = D.find(l => l[0] === st.vset) || D[1], locs = LOCS[S[0]], r = semente('vl' + S[0]);
        const cols = S[1].map((t, j) => reparte(t, locs.map((_, i) => r(i * 7 + j) ** 2 + .05)));
        return tabQ('Pastos', 'Pasto', locs.map((l, i) => [l, cols.map(c => c[i])])); };
      /* Relatório de Estoque e Produção por Localidade */
      const EPL = [['RS-02', 'BRACHIARIA', 42.5, '23/08/2026', 'F', 231.40, 83, '23/11/2026', 290.13], ['RS-03', 'MOMBAÇA', 38.0, '02/09/2026', 'F', 236.80, 132, '20/11/2026', 293.19], ['RS-04', 'MARANDU', 51.2, '25/08/2026', 'F', 228.50, 148, '13/11/2026', 297.31],
        ['RS-06', 'MOMBAÇA', 27.4, '01/07/2026', 'F , M', 301.20, 57, '16/11/2026', 390.42], ['RS-09', 'BRACHIARIA', 18.0, '23/07/2026', 'F', 210.00, 1, '10/11/2026', 274.00]];
      const PROJ = '27/02/2027';
      const pgEPLoc = () => { const k = Math.min(Math.max(K(), .5), 1.6), L = EPL.map(e => { const q = Math.max(1, Math.round(e[6] * k)), dp = dd(PROJ) - dd(e[3]), pp = e[8] + .8 * (dd(PROJ) - dd(e[7])), gmd = (e[8] - e[5]) / Math.max(1, dd(e[7]) - dd(e[3])), ua = q * pp / 450 / e[2];
          return {p: e[0], v: e[1], a: e[2], ua, ent: e[3] + ' - ' + e[3], sx: e[4], pe: e[5], q, dp, pp, ul: e[7] + ' - ' + e[7], pu: e[8], gmd, pt: dp}; });
        const Q = L.reduce((a, l) => a + l.q, 0), md = c => L.reduce((a, l) => a + l[c] * l.q, 0) / Q, A = L.reduce((a, l) => a + l.a, 0);
        const head = '<thead><tr><th colspan="4" class="is-vz"></th><th colspan="3" class="g">Dados de Entrada</th><th colspan="4" class="g">Estoque em ' + PROJ + '</th><th colspan="4" class="g">Última Pesagem</th><th rowspan="2" class="g">Perm Total ' + ii + '</th></tr>'
          + '<tr><th>Pasto</th><th>Variedade</th><th>Área (Ha)</th><th>Taxa de lotação ' + ii + '</th><th class="g">Período de entrada ' + ii + '</th><th>Sexo ' + ii + '</th><th>Peso ' + ii + '</th><th class="g">Qtd ' + ii + '</th><th>Dias Perm ' + ii + '</th><th>Peso Proj ' + ii + '</th><th>GPD ' + ii + '</th><th class="g">Data ' + ii + '</th><th>Qtd ' + ii + '</th><th>Peso ' + ii + '</th><th>GMD ' + ii + '</th></tr></thead>';
        const lin = l => '<tr><td>' + l.p + '</td><td>' + l.v + '</td><td>' + br(l.a, 2) + '</td><td>' + br(l.ua, 2) + '</td><td class="g">' + l.ent + '</td><td>' + l.sx + '</td><td>' + br(l.pe, 2) + '</td><td class="g wb-cq">' + l.q + '</td><td>' + l.dp + '</td><td>' + br(l.pp, 2) + '</td><td>0,8000</td><td class="g">' + l.ul + '</td><td>' + l.q + '</td><td>' + br(l.pu, 2) + '</td><td>' + br(l.gmd, 4) + '</td><td class="g">' + br(l.pt, 2) + '</td></tr>';
        const tot = '<tr class="wb-total"><td>Total</td><td></td><td>' + br(A, 2) + '</td><td>' + br(Q * md('pp') / 450 / A, 2) + '</td><td class="g">01/07/2026 - 02/09/2026</td><td>F , M</td><td>' + br(md('pe'), 2) + '</td><td class="g">' + Q + '</td><td>' + Math.round(md('dp')) + '</td><td>' + br(md('pp'), 2) + '</td><td>0,8000</td><td class="g">10/11/2026 - 23/11/2026</td><td>' + Q + '</td><td>' + br(md('pu'), 2) + '</td><td>' + br(md('gmd'), 4) + '</td><td class="g">' + br(md('pt'), 2) + '</td></tr>';
        return pcard('RETIRO SEDE', '<table class="wb-rtab">' + head + '<tbody>' + L.map(lin).join('') + tot + '</tbody></table>'); };
      /* Movimentação de estoque por categoria (fecha com o box Estoque de Animais) */
      const CATS = ['0 - 04 MESES', '05 - 12 MESES', '13 - 24 MESES', '25 - 36 MESES', '+36 MESES'], PMC = [128.4, 214.7, 318.2, 402.5, 468.9, 136.2, 231.5, 356.8, 472.3, 538.6];
      const movCat = () => { const f = st.fil.pest || {}, kb = K() * (f.sis && f.sis !== 'Todos' ? .55 : 1), k = kb * (f.mult || 1), ini = Math.round(2335 * kb), e = Math.round(3 * k), s = Math.round(565 * k), m = Math.round(4 * k);
        const ant = reparte(ini, [.06, .07, .10, .08, .21, .06, .07, .14, .15, .06]), sv = Math.round(s * .86), stf = Math.round(s * .1);
        const venda = reparte(sv, [0, 0, 0, 0, .15, 0, 0, 0, .6, .25]), transf = reparte(stf, [0, 0, 0, 0, 0, 0, 0, 1, 0, 0]), div = reparte(s - sv - stf, [0, 0, 0, 0, 1, 0, 0, 0, 0, 0]);
        const morte = reparte(m, [.3, 0, 0, 0, .2, .3, 0, .2, 0, 0]), compras = reparte(e, [0, 0, 0, 0, 0, 0, 0, 1, 0, 0]);
        const tro = ant.map((a, i) => i % 5 === 4 ? 0 : Math.round(a * .035)), tri = tro.map((_, i) => i % 5 === 0 ? 0 : tro[i - 1]);
        return ant.map((a, i) => { const en = [tri[i], 0, 0, compras[i], 0, 0], sa = [tro[i], transf[i], morte[i], venda[i], 0, div[i]];
          return {cat: (i < 5 ? 'FEMEAS ' : 'MACHOS ') + CATS[i % 5], a, en, sa, sd: a + en.reduce((x, y) => x + y, 0) - sa.reduce((x, y) => x + y, 0), pm: PMC[i]}; }); };
      const somaL = (L, cat) => { const o = L.reduce((a, l) => ({cat, a: a.a + l.a, en: a.en.map((x, j) => x + l.en[j]), sa: a.sa.map((x, j) => x + l.sa[j]), sd: a.sd + l.sd, pt: a.pt + l.sd * l.pm}), {cat, a: 0, en: [0, 0, 0, 0, 0, 0], sa: [0, 0, 0, 0, 0, 0], sd: 0, pt: 0}); o.pm = o.sd ? o.pt / o.sd : 0; o.g = 1; return o; };
      const blocoCat = L => { const F = L.slice(0, 5), M = L.slice(5), NI = {cat: 'NÃO IDENTIFICADO', a: 0, en: [0, 0, 0, 0, 0, 0], sa: [0, 0, 0, 0, 0, 0], sd: 0, pm: 0, ni: 1};
        return [somaL(F, 'FÊMEAS'), ...F, somaL(M, 'MACHOS'), ...M, NI, somaL(L, 'TOTAL')]; };
      const clsL = l => l.g ? ' class="wb-mg"' : l.ni ? ' class="wb-mni"' : '';
      const pgMovCat = () => { const R = blocoCat(movCat());
        const head = '<thead><tr><th colspan="2" class="wb-mper">Período: 01/11/2026 até ' + HOJE + '</th><th colspan="6" class="g">Entradas</th><th colspan="6" class="g">Saídas</th><th colspan="3" class="g"></th></tr><tr class="wb-msub"><th>Categoria</th><th>Anterior</th>'
          + ['Tr.Era', 'Transf', 'Nasc.', 'Compras', 'Ajuste', 'Diversos'].map((h, j) => '<th' + (j ? '' : ' class="g"') + '>' + h + '</th>').join('') + ['Tr.Era', 'Transf', 'Morte', 'Venda', 'Ajuste', 'Diversos'].map((h, j) => '<th' + (j ? '' : ' class="g"') + '>' + h + '</th>').join('') + '<th class="g">Saldo</th><th>Peso Médio</th><th>Peso Total</th></tr></thead>';
        return '<table class="wb-mtab">' + head + '<tbody>' + R.map(l => '<tr' + clsL(l) + '><td>' + l.cat + '</td><td>' + l.a + '</td>' + l.en.map((v, j) => '<td' + (j ? '' : ' class="g"') + '>' + v + '</td>').join('') + l.sa.map((v, j) => '<td' + (j ? '' : ' class="g"') + '>' + v + '</td>').join('')
          + '<td class="g">' + l.sd + '</td><td>' + br(l.pm, 2) + '</td><td>' + br(l.sd * l.pm, 2) + '</td></tr>').join('') + '</tbody></table>'; };
      const SEGS = [['RECRIA 2025', .38], ['ENGORDA LOTE 12', .34], ['MATRIZES SEDE', .28]];
      const pgMovSeg = () => { const L = movCat();
        const head = '<thead><tr><th colspan="3" class="wb-mper">Período: 11/2026</th><th colspan="7" class="g">Entradas</th><th colspan="6" class="g">Saídas</th><th class="g"></th></tr><tr class="wb-msub"><th>Segmentos</th><th>Categorias</th><th>Anterior</th>'
          + ['Nasc.', 'Nasc. Retr.', 'Diversos', 'Compras', 'Transf+', 'Transf. Seg.', 'Tr.Era'].map((h, j) => '<th' + (j ? '' : ' class="g"') + '>' + h + ' ' + ii + '</th>').join('') + ['Tr.Era', 'Diversos', 'Morte', 'Transf-', 'Transf. Seg.', 'Venda'].map((h, j) => '<th' + (j ? '' : ' class="g"') + '>' + h + ' ' + ii + '</th>').join('') + '<th class="g">Saldo ' + ii + '</th></tr></thead>';
        const corpoS = SEGS.map(([nome, sh], si) => { const Ls = L.map(l => { const a = Math.round(l.a * sh), en = l.en.map(v => Math.round(v * sh)), sa = l.sa.map(v => Math.round(v * sh)); return {cat: l.cat, a, en, sa, sd: a + en.reduce((x, y) => x + y, 0) - sa.reduce((x, y) => x + y, 0), pm: l.pm}; }), R = blocoCat(Ls);
          return R.map((l, i) => '<tr' + clsL(l) + '>' + (i ? '' : '<td rowspan="' + R.length + '" class="wb-mseg"><span>' + nome + '</span></td>') + '<td>' + l.cat + '</td><td>' + l.a + '</td>' + [l.en[2], 0, l.en[5], l.en[3], l.en[1], 0, l.en[0]].map((v, j) => '<td' + (j ? '' : ' class="g"') + '>' + v + '</td>').join('')
            + [l.sa[0], l.sa[5], l.sa[2], l.sa[1], 0, l.sa[3]].map((v, j) => '<td' + (j ? '' : ' class="g"') + '>' + v + '</td>').join('') + '<td class="g">' + l.sd + '</td></tr>').join(''); }).join('');
        return '<table class="wb-mtab wb-mtab--seg">' + head + '<tbody>' + corpoS + '</tbody></table>'; };
      const pgMovCus = () => { const R = blocoCat(movCat()), vc = l => l.pm / 30 * 312, rs = (q, l) => br(q * vc(l), 2);
        const ent = ['Tr.Era', 'Transf', 'Nasc.', 'Compras', 'Ajuste', 'Diversos'], sai = ['Tr.Era', 'Transf', 'Morte', 'Venda', 'Ajuste', 'Diversos'];
        const head = '<thead><tr><th colspan="3" class="wb-mper"></th><th colspan="12" class="g">Entradas</th><th colspan="12" class="g">Saídas</th><th colspan="2" class="g"></th></tr><tr class="wb-msub"><th>Categoria</th><th>Anterior</th><th>Valor Anterior</th>'
          + ent.map((h, j) => '<th' + (j ? '' : ' class="g"') + '>' + h + '</th><th>Valor ' + h + '</th>').join('') + sai.map((h, j) => '<th' + (j ? '' : ' class="g"') + '>' + h + '</th><th>Valor ' + h + '</th>').join('') + '<th class="g">Saldo</th><th>Valor Saldo</th></tr></thead>';
        return '<div class="wb-hrol"><table class="wb-mtab wb-mtab--cus">' + head + '<tbody>' + R.map(l => '<tr' + clsL(l) + '><td>' + l.cat + '</td><td>' + l.a + '</td><td>' + rs(l.a, l) + '</td>'
          + l.en.map((v, j) => '<td' + (j ? '' : ' class="g"') + '>' + v + '</td><td>' + rs(v, l) + '</td>').join('') + l.sa.map((v, j) => '<td' + (j ? '' : ' class="g"') + '>' + v + '</td><td>' + rs(v, l) + '</td>').join('')
          + '<td class="g">' + l.sd + '</td><td>' + rs(l.sd, l) + '</td></tr>').join('') + '</tbody></table></div>'; };
      /* Monitoramento Diário de Tratos (suplementação a pasto) */
      const mtDados = setor => { const locs = LOCS[setor], r = semente('mt' + setor), k = Math.min(Math.max(K(), .5), 1.5);
        return locs.map((p, i) => { const x = r(i); if(x < .22) return {p}; const cab = Math.round((26 + r(i + 30) * 140) * k), pe = 288 + r(i + 60) * 100, dias = Math.floor(r(i + 90) * 9);
          if(x < .32) return {p, cab, dias, pe};
          const pp = pe + .8 * dias, pcp = pp * .01, qp = cab * pcp, qf = Math.round(qp * (.92 + r(i + 120) * .2) / 5) * 5, pcf = qf / cab, ims = [0, 1, 2].map(j => pcf * .88 / pp * 100 * (.93 + r(i * 3 + j + 150) * .14));
          return {p, cab, dias, pe, pp, qf, pcf, qp, pcp, ims, prod: PRODUTO_TRATO, resp: RESP_TRATO}; }); };
      const pgMTratos = () => ['RETIRO SEDE', 'RETIRO SÃO JOÃO'].filter(s => { const fs = (st.fil.pg_mtratos || {}).setor; return !fs || fs === 'Todos' || s === fs; }).map(s => { const L = mtDados(s), C = L.filter(l => l.cab), T = L.filter(l => l.qf);
          const cab = C.reduce((a, l) => a + l.cab, 0), qf = T.reduce((a, l) => a + l.qf, 0), qp = T.reduce((a, l) => a + l.qp, 0), ct = T.reduce((a, l) => a + l.cab, 0) || 1, mI = j => T.reduce((a, l) => a + l.ims[j], 0) / (T.length || 1);
          const pe = C.reduce((a, l) => a + l.pe * l.cab, 0) / (cab || 1), pp = T.reduce((a, l) => a + l.pp * l.cab, 0) / ct;
          const head = '<thead><tr><th colspan="4">Dados do Pasto</th><th colspan="7" class="g">Produtos Fornecidos</th><th colspan="4" class="g">IMS % PV ' + ii + '</th><th rowspan="2" class="g">Peso entrada ' + ii + '</th><th rowspan="2">Peso previsto ' + ii + '</th><th rowspan="2">GPD ' + ii + '</th><th rowspan="2">Responsável</th></tr>'
            + '<tr><th>Pasto ' + ii + '</th><th>Cabeças ' + ii + '</th><th>Sexo ' + ii + '</th><th>Dias pasto ' + ii + '</th><th class="g">Produto ' + ii + '</th><th>Qtd. fornecida ' + ii + '</th><th>Por cab. ' + ii + '</th><th>Qtd. prevista ' + ii + '</th><th>Por cab. ' + ii + '</th><th>Variação (Kg) ' + ii + '</th><th>Variação (%) ' + ii + '</th><th class="g">26/11</th><th>25/11</th><th>24/11</th><th>Média</th></tr></thead>';
          const lin = l => !l.cab ? '<tr><td>' + l.p + '</td><td></td><td></td><td></td><td class="g" colspan="7"></td><td class="g" colspan="4"></td><td class="g" colspan="4"></td></tr>'
            : !l.qf ? '<tr><td>' + l.p + '</td><td>' + l.cab + '</td><td>Machos</td><td>' + l.dias + '</td><td class="g" colspan="7"></td><td class="g" colspan="4"></td><td class="g">' + br(l.pe, 2) + '</td><td></td><td></td><td></td></tr>'
            : '<tr><td>' + l.p + '</td><td>' + l.cab + '</td><td>Machos</td><td>' + l.dias + '</td><td class="g wb-tl">' + l.prod + '</td><td>' + br(l.qf, 2) + '</td><td>' + br(l.pcf, 2) + '</td><td>' + br(l.qp, 2) + '</td><td>' + br(l.pcp, 2) + '</td><td>' + br(l.qf - l.qp, 2) + '</td><td>' + br(100 * (l.qf / l.qp - 1), 2) + '</td>'
              + l.ims.map((v, j) => '<td' + (j ? '' : ' class="g"') + '>' + br(v, 2) + '</td>').join('') + '<td>' + br((l.ims[0] + l.ims[1] + l.ims[2]) / 3, 2) + '</td><td class="g">' + br(l.pe, 2) + '</td><td>' + br(l.pp, 2) + '</td><td>0,80</td><td>' + l.resp + '</td></tr>';
          const tot = '<tr class="wb-total"><td>Total</td><td>' + cab + '</td><td></td><td>' + Math.round(C.reduce((a, l) => a + l.dias, 0) / (C.length || 1)) + '</td><td class="g"></td><td>' + br(qf, 2) + '</td><td>' + br(qf / ct, 2) + '</td><td>' + br(qp, 2) + '</td><td>' + br(qp / ct, 2) + '</td><td>' + br(qf - qp, 2) + '</td><td>' + br(100 * (qf / (qp || 1) - 1), 2) + '</td>'
            + [0, 1, 2].map(j => '<td' + (j ? '' : ' class="g"') + '>' + br(mI(j), 2) + '</td>').join('') + '<td>' + br((mI(0) + mI(1) + mI(2)) / 3, 2) + '</td><td class="g">' + br(pe, 2) + '</td><td>' + br(pp, 2) + '</td><td>0,80</td><td></td></tr>';
          return pcard(s, '<table class="wb-rtab wb-rtab--trato">' + head + '<tbody>' + L.map(lin).join('') + tot + '</tbody></table>'); }).join('');
      /* Produção e Custos por Pastos */
      const pcDados = setor => { const r = semente('pc' + setor), k = Math.min(Math.max(K(), .5), 1.5);
        return LOCS[setor].map((p, i) => { const q = Math.max(1, Math.round((50 + r(i) * 140) * k)), pe = r(i + 20) < .15 ? 0 : 205 + r(i + 40) * 120, perm = Math.round(28 + r(i + 60) * 90), pd = 2.8 + r(i + 80) * 1.2, tot = q * pd * perm, permF = perm + Math.round(r(i + 100) * 18), totF = tot * (1 + r(i + 120) * .08);
          const ce = 3880 + r(i + 140) * 760, cp = 340 + r(i + 160) * 560; return {p, q, pe, pp: (pe || 230) + .8 * perm * .9, tot, ms: tot * .918, pd, perm, totF, pdF: totF / (q * permF), permF, ce, cp}; }); };
      const pgPCPastos = () => ['RETIRO SEDE', 'RETIRO SÃO JOÃO'].map(s => { const L = pcDados(s), Q = L.reduce((a, l) => a + l.q, 0), md = c => L.reduce((a, l) => a + l[c] * l.q, 0) / Q, sm = c => L.reduce((a, l) => a + l[c], 0);
          const head = '<thead><tr><th class="is-vz"></th><th colspan="4" class="g">Estoque em ' + HOJE + '</th><th colspan="4" class="g">Consumo/Animal - Pasto (Kg) ' + ii + '</th><th colspan="3" class="g">Consumo/Animal - Fazenda (Kg) ' + ii + '</th><th colspan="3" class="g">Custo/Animal - Fazenda ' + ii + '</th></tr>'
            + '<tr><th>Pasto ' + ii + '</th><th class="g">Qtd ' + ii + '</th><th>Peso Entrada</th><th>Peso proj. ' + ii + '</th><th>GPD ' + ii + '</th><th class="g">Total</th><th>Total MS</th><th>Por dia</th><th>Perm.(dias) ' + ii + '</th><th class="g">Total</th><th>Por dia</th><th>Perm.(dias)</th><th class="g">Entrada ' + ii + '</th><th>Produção ' + ii + '</th><th>Total ' + ii + '</th></tr></thead>';
          const lin = l => '<tr><td>' + l.p + '</td><td class="g">' + l.q + '</td><td>' + br(l.pe, 2) + '</td><td>' + br(l.pp, 2) + '</td><td>0,80</td><td class="g">' + br(l.tot, 2) + '</td><td>' + br(l.ms, 2) + '</td><td>' + br(l.pd, 2) + '</td><td>' + l.perm + '</td><td class="g">' + br(l.totF, 2) + '</td><td>' + br(l.pdF, 2) + '</td><td>' + l.permF + '</td><td class="g">' + br(l.ce, 2) + '</td><td class="wb-cprod">' + br(l.cp, 2) + '</td><td>' + br(l.ce + l.cp, 2) + '</td></tr>';
          const tot = '<tr class="wb-total"><td>Total / Média</td><td class="g">' + Q + '</td><td>' + br(md('pe'), 2) + '</td><td>' + br(md('pp'), 2) + '</td><td>0,80</td><td class="g">' + br(sm('tot'), 2) + '</td><td>' + br(sm('ms'), 2) + '</td><td>' + br(md('pd'), 2) + '</td><td>' + Math.round(md('perm')) + '</td><td class="g">' + br(sm('totF'), 2) + '</td><td>' + br(md('pdF'), 2) + '</td><td>' + Math.round(md('permF')) + '</td><td class="g">' + br(md('ce'), 2) + '</td><td class="wb-cprod">' + br(md('cp'), 2) + '</td><td>' + br(md('ce') + md('cp'), 2) + '</td></tr>';
          return pcard(s, '<table class="wb-rtab">' + head + '<tbody>' + L.map(lin).join('') + tot + '</tbody></table>'); }).join('');
      /* formulários dos relatórios */
      const fAt = o => (o && o.f ? ' data-ff="' + o.f + '"' : '');
      const fIn = (rot, v, o) => '<div class="wb-fc' + (o && o.cls ? ' ' + o.cls : '') + '"><label>' + rot + '</label>' + (o && o.cal ? '<div class="wb-fcal"><input type="text" value="' + (v || '') + '"' + fAt(o) + '><span>' + IC.cal + '</span></div>' : '<input type="text" value="' + (v || '') + '"' + fAt(o) + '>') + '</div>';
      const fSel = (rot, ops, v, o) => '<div class="wb-fc' + (o && o.cls ? ' ' + o.cls : '') + '"><label>' + rot + '</label><select' + fAt(o) + '>' + ops.map(x => '<option' + (x === v ? ' selected' : '') + '>' + x + '</option>').join('') + '</select></div>';
      const fRad = (rot, ops, sel, g) => '<div class="wb-fc wb-fc--rad"><label>' + rot + '</label><div class="wb-radios wb-radios--f"' + (g ? ' data-grupo="' + g + '"' : '') + '>' + ops.map((x, i) => '<button type="button" data-wb="radio"' + (i === (sel || 0) ? ' class="is-sel"' : '') + '><i></i>' + x + '</button>').join('') + '</div></div>';
      const fCk = (rot, on, f) => '<label class="wb-fck"><input type="checkbox"' + (on ? ' checked' : '') + (f ? ' data-ff="' + f + '"' : '') + '> ' + rot + '</label>';
      const fSec = t => '<h5 class="wb-fsec">' + t + '</h5>';
      const fRow = (...c) => '<div class="wb-frow">' + c.join('') + '</div>';
      const fFmt = (rel, ops) => '<hr class="wb-fhr">' + fRad('Formato do envio do relatório ' + ii, ops || ['Arquivo PDF', 'Arquivo Excel', 'Enviar para o e-mail do cliente'], 0, 'formato') + '<button type="button" class="wb-gerar" data-wb="gerar" data-rel="' + rel + '">Gerar Relatório</button>';
      const fForm = (aba, html) => (aba ? '<span class="wb-form-aba">' + aba + '</span>' : '') + '<div class="wb-form wb-fm">' + html + '</div>';
      const propSel = () => fSel('Propriedade *', FAZ.map(f => f.n), FAZ[st.faz].n, {cls: 'wb-fc--larga'});
      const LG = {cls: 'wb-fc--larga'};
      const pgDemov = () => fForm('Formulário', fRow(fIn('Período (De) *', '01/11/2026', {cal: 1, f: 'de'}), fIn('Período (Até) *', HOJE, {cal: 1, f: 'ate'})) + fCk('Considerar somente Entradas cadastradas em: ' + ii)
        + fSec('Opções') + fSel('Exibir *', ['Por evento', 'Por categoria', 'Por era'], 'Por evento', {f: 'exibir'}) + fCk('Agrupar por Fazenda', 0, 'agrupa')
        + fSec('Filtros') + fIn('Proprietário', '', LG) + fRow(fSel('Setor', ['', ...SETORES], ''), fSel('Raça', ['', 'NELORE', 'ANGUS', 'BRANGUS'], '')) + fRow(fSel('Grau de sangue', ['', 'PO', 'PC', 'MESTIÇO'], ''), fSel('Rebanho', ['', 'COMERCIAL', 'ELITE'], '')) + fFmt('demov'));
      const pgPCAnimal = () => fForm('', fRad('Selecione uma forma de visualização', ['Somente Animais em Estoque', 'Entradas de Animais', 'Vendas e Outras Saídas'], 0, 'vis') + fIn('Data Estoque', HOJE, {cal: 1, f: 'data'}) + propSel()
        + fRad('Sistema de Produção ' + ii, ['Pasto', 'Confinamento', 'Ambos'], 2, 'sis') + fRad('Considerar Entrada ' + ii, ['Propriedade Inicial', 'Propriedade Atual'], 0)
        + fSec('Filtros Adicionais') + fSel('Sexo', ['AMBOS', 'MACHOS', 'FÊMEAS'], 'AMBOS', {cls: 'wb-fc--larga', f: 'sexo'}) + fRow(fIn('Tipo do Animal'), fIn('Tipo de entrada')) + fRow(fIn('Fornecedor'), fIn('Rebanho')) + fRow(fIn('Localidade', '', {f: 'loc'}), fIn('Lote Finalidade')) + fIn('Proprietário/Cliente')
        + fCk('Exibir somente custos da propriedade selecionada') + fFmt('pcanimal'));
      const pgPlFor = () => fForm('', fIn('Data do Trato', HOJE, {cal: 1, f: 'data'}) + fSel('Setor', ['', 'RETIRO SEDE', 'RETIRO SÃO JOÃO'], '', {cls: 'wb-fc--larga', f: 'setor'}) + fIn('Pasto', '', LG) + propSel() + fFmt('plfor', ['Arquivo PDF', 'Enviar para o e-mail do cliente']));
      const pgAnVend = () => fForm('', propSel() + fRow(fIn('Período de Venda (De)', '01/11/2026', {cal: 1, f: 'de'}), fIn('Período de Venda (Até)', HOJE, {cal: 1, f: 'ate'})) + fIn('Tipo da venda', '', LG) + fIn('Documento da Venda ' + ii, '', LG) + fIn('Cliente / Frigorífico', '', LG)
        + fCk('Desconsiderar vendas com transferência') + fSec('Cálculo de Ganho de Peso ' + ii) + fRad('Considerar Entrada ' + ii, ['Propriedade de Venda', 'Propriedade Inicial'], 0, 'entrada') + fRad('Método de Cálculo de GPD ' + ii, ['Média GPD Individual', 'Média GPD Ponderada'], 0, 'gpd')
        + fSec('Dados dos animais') + fIn('Raça', '', LG) + fSel('Sexo', ['AMBOS', 'MACHOS', 'FÊMEAS'], 'AMBOS', LG) + fIn('Fornecedor', '', LG) + fIn('Localidade', '', LG) + fIn('Lote Avaliação', '', LG) + fIn('Lote Finalidade', '', LG) + fIn('Proprietário/Cliente', '', LG) + fFmt('anvend'));
      const pgRelVend = () => fForm('Informações Gerais', fRow(fIn('Período (De)', '01/11/2026', {cal: 1, f: 'de'}), fIn('Período (Até)', HOJE, {cal: 1, f: 'ate'})) + fRow(fIn('Data Saída (De)', '', {cal: 1}), fIn('Data Saída (Até)', '', {cal: 1}))
        + fRow(fSel('Tipo de venda *', ['VENDA - ABATE', 'VENDA - RECRIA', 'VENDA - REPRODUÇÃO'], 'VENDA - ABATE', {f: 'tipo'}), fRad('Layout ' + ii, ['Sintético', 'Analítico'], 0, 'layout'))
        + fSel('Proprietário/Cliente', ['', FAZ[st.faz].n], '', LG) + fSel('Cliente', ['', ...DESTINOS], '', LG) + fSel('Propriedade de Destino', ['', ...FAZ.map(f => f.n)], '', LG) + fFmt('relvend'));
      const abreAtencao = () => modal('wb-dlg--alerta', '<div class="wb-alerta"><div class="wb-alerta-ic">!</div><h4>Atenção!</h4><p>Selecione ao menos uma localidade. Para todas as localidades, a emissão pode demorar.</p><p class="wb-alerta-q">Continuar assim mesmo?</p>'
        + '<div class="wb-alerta-bt"><button type="button" class="wb-al-nao" data-wb="fmodal">Não</button><button type="button" class="wb-al-sim" data-wb="atencao-sim">Sim</button></div></div>');
      /* relatórios em PDF (visualizador sobre o MB Web) */
      const relData = () => { const h = new Date(), d = n => String(n).padStart(2, '0'); return d(h.getDate()) + '/' + d(h.getMonth() + 1) + '/' + h.getFullYear() + ' ' + d(h.getHours()) + ':' + d(h.getMinutes()); };
      const relPg2 = (o, n, tot) => '<div class="wb-rel-pg wb-rel-pg2"><div class="wb-rel-cab"><div><h3>' + o.tit + '</h3><p>' + o.per + '</p></div><img class="wb-rel-logo" src="assets/reproducao/logo-multbovinos-h.webp?v=1" alt="MultBovinos"></div>'
        + '<div class="wb-rel-prop">' + o.props.map(p => '<div><small>' + p[0] + '</small><b>' + p[1] + '</b></div>').join('') + '<i>Para filtros adicionais,<br>veja o final do relatório.</i></div>' + o.corpo
        + (o.filtros ? '<div class="wb-rel-fil"><h5>' + (o.filTit || 'Filtros') + '</h5><div>' + o.filtros.map(f => '<p><small>' + f[0] + '</small>' + f[1] + '</p>').join('') + '</div></div>' : '')
        + '<div class="wb-rel-rod"><span></span><span>' + n + ' / ' + tot + '</span><span>Relatório gerado em ' + REL_DATA + '</span></div></div>';
      const abrePdf = (nome, pags) => { REL_DATA = relData(); const v = $('[data-wb-pdf]'); v.querySelector('.wb-pdf-pags').innerHTML = pags.map((o, i) => relPg2(o, i + 1, pags.length)).join('');
        v.querySelector('[data-pdf-nome]').textContent = nome; v.querySelector('[data-pdf-tot]').textContent = pags.length; v._zoom = 1; v.style.setProperty('--z', 1); v.querySelector('[data-pdf-z]').textContent = '100%';
        v.querySelector('[data-pdf-pg]').textContent = '1'; v.classList.add('is-aberto'); v.querySelector('.wb-pdf-area').scrollTop = 0; };
      const tr2 = (cab, linhas, tot, grupos, cls) => '<table class="wb-rel-tab' + (cls ? ' ' + cls : '') + '">' + (grupos ? '<thead><tr>' + grupos.map(g => '<th colspan="' + g[1] + '"' + (g[0] ? '' : ' class="is-vz"') + '>' + g[0] + '</th>').join('') + '</tr>' : '<thead>')
        + '<tr>' + cab.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + linhas.map(l => '<tr>' + l.map(v => '<td>' + v + '</td>').join('') + '</tr>').join('') + (tot ? '<tr class="is-tot">' + tot.map(v => '<td>' + v + '</td>').join('') + '</tr>' : '') + '</tbody></table>';
      const consL = () => { const f = st.fil.pcons || {}, k = K(); return [['CONFINAMENTO', 1018, 11198, 11.0, 2.4, 4.85], ['RETIRO SEDE', 1119, 89.5, .08, -1.2, .92]].concat(f.sem ? [['RETIRO SÃO JOÃO', 0, 0, 0, 0, 0], ['RETIRO BEIRA RIO', 0, 0, 0, 0, 0]] : [])
          .map(l => [l[0], Math.round(l[1] * k), l[2] * k, l[3], l[4], l[5] * k]); };
      const VENDAS_REL = {'VENDA - ABATE': [['04/11/2026', '22932', 0, 219, 118495, 55.4], ['12/11/2026', '22943', 0, 466, 263385, 56.1], ['25/11/2026', '22968', 3, 258, 149732, 54.8]],
        'VENDA - RECRIA': [['18/11/2026', '22951', 1, 64, 18560, 0]], 'VENDA - REPRODUÇÃO': [['09/11/2026', '22938', 2, 12, 5940, 0]]};
      const fv = (fm, f) => { const x = fm && fm.querySelector('[data-ff="' + f + '"]'); return x ? (x.type === 'checkbox' ? x.checked : x.value) : ''; };
      const fr = (fm, g) => { const x = fm && fm.querySelector('[data-grupo="' + g + '"] .is-sel'); return x ? x.textContent.trim() : ''; };
      const abrePdfRel = (rel, fm) => { const FZ = FAZ[st.faz].n, de = fv(fm, 'de') || '01/11/2026', ate = fv(fm, 'ate') || HOJE;
        if(rel === 'demov'){ const L = movCat(), F = somaL(L.slice(0, 5), ''), M = somaL(L.slice(5), ''), lin = (ev, m, f, pm) => [ev, m, f, m + f, br(pm, 2), br((m + f) * pm, 2)];
          const ev = [lin('SALDO INICIAL', M.a, F.a, (M.a * 380 + F.a * 340) / Math.max(1, M.a + F.a)), lin('ENTRADA - COMPRA', M.en[3], F.en[3], 352), lin('ENTRADA - NASCIMENTO', 0, 0, 0), lin('ENTRADA - TRANSFERÊNCIA', 0, 0, 0),
            lin('SAÍDA - VENDA', M.sa[3], F.sa[3], 512.4), lin('SAÍDA - TRANSFERÊNCIA', M.sa[1], F.sa[1], 361.2), lin('SAÍDA - OUTRAS', M.sa[5], F.sa[5], 455.0), lin('MORTE', M.sa[2], F.sa[2], 289.5)];
          const fin = lin('SALDO FINAL', M.sd, F.sd, (M.pt + F.pt) / Math.max(1, M.sd + F.sd));
          const cat = blocoCat(L).filter(l => !l.ni).map(l => [l.cat, l.a, l.en.reduce((a, b) => a + b, 0), l.sa.reduce((a, b) => a + b, 0), l.sd]);
          abrePdf('Demonstrativo_Movimentacao_Gado.pdf', [{tit: 'Demonstrativo de Movimentação de Gado', per: 'Período ' + de + ' a ' + ate, props: [['Propriedade', FZ], ['Exibir', (fv(fm, 'exibir') || 'Por evento').toUpperCase()], ['Agrupar por fazenda', fv(fm, 'agrupa') ? 'SIM' : 'NÃO']],
            corpo: '<h5 class="wb-rel-sub">MOVIMENTAÇÃO POR EVENTO</h5>' + tr2(['Evento', 'Machos', 'Fêmeas', 'Total', 'Peso médio (Kg)', 'Peso total (Kg)'], ev, fin)
              + '<h5 class="wb-rel-sub">RESUMO POR CATEGORIA</h5>' + tr2(['Categoria', 'Anterior', 'Entradas', 'Saídas', 'Saldo'], cat.slice(0, -1), cat[cat.length - 1]),
            filtros: [['Proprietário', 'TODOS'], ['Setor', 'TODOS'], ['Raça', 'TODAS'], ['Grau de sangue', 'TODOS'], ['Rebanho', 'TODOS']]}]); return; }
        if(rel === 'consumo'){ const L = consL(), T = L.reduce((a, l) => [a[0] + l[1], a[1] + l[2]], [0, 0]);
          abrePdf('DB_Consumo_por_Retiro.pdf', [{tit: 'DB Consumo por Retiro', per: 'Período 01/01/2026 a ' + HOJE, props: [['Estoque em', HOJE], ['Exibir retiros sem animais', (st.fil.pcons || {}).sem ? 'Sim' : 'Não']],
            corpo: tr2(['Retiro', 'Qtde Animais', 'Qtde (Kg)', 'Cab/dia', '% Variação', 'UA/ha'], L.map(l => [l[0], l[1], l[2] ? br(l[2], 2) : '', l[3] ? br(l[3], 2) : '', l[4] ? br(l[4], 1) : '', l[5] ? br(l[5], 2) : '']), ['Total', T[0], br(T[1], 2), '', '', ''], [['', 2], ['Oferta nutricional', 3], ['', 1]]),
            filTit: 'Filtros adicionais', filtros: [['Produto', 'TODOS']]}]); return; }
        if(rel === 'pcanimal'){ const r = semente('pca' + st.faz), loc = fv(fm, 'loc'), sexo = fv(fm, 'sexo') || 'AMBOS', locs = loc ? [loc.toUpperCase()] : LOCS['RETIRO SEDE'].slice(0, 6);
          const L = [...Array(24)].map((_, i) => { const fem = sexo === 'FÊMEAS' || (sexo === 'AMBOS' && i % 3 === 0), pe = 210 + r(i) * 90, dias = 80 + Math.round(r(i + 30) * 120), gpd = .55 + r(i + 60) * .4, pa = pe + gpd * dias, ce = 3900 + r(i + 90) * 700, cp = dias * (2.4 + r(i + 120) * 1.6);
            return ['BF ' + (15210 + Math.floor(r(i + 150) * 2300)), fem ? 'F' : 'M', ['NELORE', 'NELORE', 'ANGUS', 'BRANGUS'][i % 4], locs[i % locs.length], dias, br(pe, 2), br(pa, 2), br(gpd, 3), br(ce, 2), br(cp, 2), br(ce + cp, 2), br(cp / Math.max(1, (pa - pe) / 30), 2), [ce, cp, pa - pe]]; });
          const S = L.reduce((a, l) => [a[0] + l[12][0], a[1] + l[12][1], a[2] + l[12][2]], [0, 0, 0]), n = L.length;
          abrePdf('Producao_Custos_por_Animal.pdf', [{tit: 'Produção e Custos por Animal', per: 'Estoque em ' + (fv(fm, 'data') || HOJE), props: [['Propriedade', FZ], ['Visualização', (fr(fm, 'vis') || 'Somente Animais em Estoque').toUpperCase()], ['Sistema de produção', (fr(fm, 'sis') || 'Ambos').toUpperCase()]],
            corpo: tr2(['ID Usual', 'Sexo', 'Raça', 'Localidade', 'Dias', 'Peso entrada', 'Peso atual', 'GPD', 'Custo entrada', 'Custo produção', 'Custo total', 'Custo/@ prod.'], L.map(l => l.slice(0, 12)),
              ['Média (' + n + ' animais)', '', '', '', '', '', '', '', br(S[0] / n, 2), br(S[1] / n, 2), br((S[0] + S[1]) / n, 2), br(S[1] / Math.max(1, S[2] / 30), 2)], null, 'wb-rel-tab--min'),
            filTit: 'Filtros adicionais', filtros: [['Sexo', sexo], ['Localidade', loc ? loc.toUpperCase() : 'TODAS'], ['Tipo do animal', 'TODOS'], ['Fornecedor', 'TODOS']]}]); return; }
        if(rel === 'plfor'){ const set = fv(fm, 'setor'), S = set ? [set] : ['RETIRO SEDE', 'RETIRO SÃO JOÃO'], corpo = S.map(s => { const L = mtDados(s).filter(l => l.cab);
            return '<h5 class="wb-rel-sub">' + s + '</h5>' + tr2(['Pasto', 'Cabeças', 'Produto', 'Previsto (Kg)', 'Por cab. (Kg)', 'Fornecido (Kg)', 'Horário', 'Observação'], L.map(l => [l.p, l.cab, l.prod || PRODUTO_TRATO, br(l.qp || l.cab * l.pe * .01, 2), br(l.pcp || l.pe * .01, 2), '<span class="wb-rel-esc"></span>', '<span class="wb-rel-esc"></span>', '<span class="wb-rel-esc wb-rel-esc--g"></span>']), null, null, 'wb-rel-tab--min'); }).join('');
          abrePdf('Planilha_Fornecimento_Trato.pdf', [{tit: 'Planilha de Fornecimento de Trato', per: 'Data do Trato ' + (fv(fm, 'data') || HOJE), props: [['Propriedade', FZ], ['Setor', set || 'TODOS'], ['Responsável', RESP_TRATO]], corpo, filtros: [['Pasto', 'TODOS']]}]); return; }
        if(rel === 'anvend'){ const V = VENDAS_REL['VENDA - ABATE'], L = V.map((v, i) => { const q = v[3], ps = v[4] / q, pe = 296 + i * 21, dias = 132 + i * 17, gpd = (ps - pe) / dias, arr = v[4] * v[5] / 100 / 15, val = arr * 312, cus = q * (4120 + i * 160) + q * dias * 3.1;
            return [v[0], v[1], DESTINOS[v[2]], q, br(pe, 2), br(ps, 2), dias, br(gpd, 3), br(arr, 2), br(val, 2), br(cus, 2), br(val - cus, 2), br((val - cus) / q, 2), [q, arr, val, cus]]; });
          const S = L.reduce((a, l) => a.map((x, j) => x + l[13][j]), [0, 0, 0, 0]);
          abrePdf('Analise_Resultado_Vendas.pdf', [{tit: 'Análise de Resultado de Vendas', per: 'Período ' + de + ' a ' + ate, props: [['Propriedade', FZ], ['Considerar entrada', (fr(fm, 'entrada') || 'Propriedade de Venda').toUpperCase()], ['Cálculo de GPD', (fr(fm, 'gpd') || 'Média GPD Individual').toUpperCase()]],
            corpo: tr2(['Data', 'Documento', 'Cliente/Frigorífico', 'Qtd', 'Peso entrada', 'Peso venda', 'Dias', 'GPD', '@ vendidas', 'Valor venda', 'Custo total', 'Resultado', 'Resultado/cab'], L.map(l => l.slice(0, 13)),
              ['TOTAL', '', '', S[0], '', '', '', '', br(S[1], 2), br(S[2], 2), br(S[3], 2), br(S[2] - S[3], 2), br((S[2] - S[3]) / S[0], 2)], null, 'wb-rel-tab--min')
              + '<div class="wb-rel-kpis"><div><small>Animais vendidos</small><b>' + S[0] + '</b></div><div><small>Receita total</small><b>R$ ' + br(S[2], 2) + '</b></div><div><small>Resultado total</small><b>R$ ' + br(S[2] - S[3], 2) + '</b></div><div><small>Resultado por @</small><b>R$ ' + br((S[2] - S[3]) / S[1], 2) + '</b></div></div>',
            filtros: [['Tipo da venda', 'TODOS'], ['Cliente / Frigorífico', 'TODOS'], ['Sexo', 'AMBOS'], ['Localidade', 'TODAS']]}]); return; }
        if(rel === 'relvend'){ const tipo = fv(fm, 'tipo') || 'VENDA - ABATE', ana = fr(fm, 'layout') === 'Analítico', V = VENDAS_REL[tipo] || [];
          const L = V.map(v => { const q = v[3], carc = v[4] * v[5] / 100, arr = carc / 15, val = v[5] ? arr * 312 : v[4] * 14.2; return [v[0], '', tipo, v[1], DESTINOS[v[2]], q, 'M', br(v[4], 2), v[5] ? br(v[5], 3) : '', br(val, 2), br(val, 2), br(val / q, 2), v[5] ? br(312, 2) : '', [q, v[4], val]]; });
          const S = L.reduce((a, l) => a.map((x, j) => x + l[13][j]), [0, 0, 0]);
          const anal = ana ? L.map((l, i) => { const r = semente('rv' + l[3]); return '<h5 class="wb-rel-sub">' + l[0] + ' · DOC. ' + l[3] + ' · ' + l[4] + '</h5>' + tr2(['ID Usual', 'Raça', 'Categoria', 'Peso saída (Kg)', 'Últ. localidade'], [...Array(6)].map((_, j) => ['BF ' + (15300 + Math.floor(r(j) * 2200)), ['NELORE', 'NELORE', 'ANGUS'][j % 3], j % 2 ? 'BOI' : 'NOVILHO', br(V[i][4] / V[i][3] * (.94 + r(j + 9) * .12), 2), CURRAIS[(i * 3 + j) % CURRAIS.length]]), null, null, 'wb-rel-tab--min') + '<p class="wb-rel-mais">… e mais ' + Math.max(0, l[5] - 6) + ' animais</p>'; }).join('') : '';
          abrePdf('Vendas_de_Animais.pdf', [{tit: 'Vendas de Animais (' + (ana ? 'Analítico' : 'Sintético') + ')', per: 'Período ' + de + ' a ' + ate, props: [['Propriedade', FZ], ['Tipo de venda', tipo], ['Sexo', 'TODOS'], ['Categoria', 'TODOS']],
            corpo: tr2(['Data', 'Data saída', 'Tipo da venda', 'Documento', 'Cliente/Frigorífico', 'Quantidade', 'Sexo', 'Peso Total', '(%) Aprov. Carcaça', 'Valor Total', 'Valor Líquido', 'Valor/Cabeça', 'Valor/@'], L.map(l => l.slice(0, 13)), null, null, 'wb-rel-tab--min')
              + '<div class="wb-rel-totbox">' + tr2(['Tipo da venda', 'Quantidade', 'Fêmeas', 'Machos', 'Peso', 'Valor'], [[tipo, br(S[0], 2), '0,00', br(S[0], 2), br(S[1], 2), 'R$ ' + br(S[2], 2)]], ['TOTAL', br(S[0], 2), '0,00', br(S[0], 2), br(S[1], 2), 'R$ ' + br(S[2], 2)], [['Total', 6]]) + '</div>'
              + anal + '<p class="wb-rel-nreg">Total ' + L.length + ' Registros</p>',
            filtros: [['Cliente', 'TODOS'], ['Propriedade de Destino', 'TODOS'], ['Data de saída (De)', '-'], ['Data de saída (Até)', '-'], ['Proprietário/Cliente', 'TODOS']]}]); return; }
      };
      const PG_PROD = {vsetor: pgVSetor, vlocal: pgVLocal, eploc: pgEPLoc, movcat: pgMovCat, movseg: pgMovSeg, movcus: pgMovCus, mtratos: pgMTratos, pcpastos: pgPCPastos, demov: pgDemov, pcanimal: pgPCAnimal, plfor: pgPlFor, anvend: pgAnVend, relvend: pgRelVend};
      const MIG_PROD = {vsetor: 'Vendas no período<span>&gt;</span>Setor', vlocal: () => 'Vendas no período<span>&gt;</span><button type="button" data-wb="pagina" data-pg="vsetor">Setor</button><span>&gt;</span>Localidades · ' + (st.vset || ''),
        eploc: 'Relatório de Estoque e Produção por Localidade', movcat: 'Movimentação de Estoque por Categoria', movseg: 'Dashboard de estoque por segmentos e categorias', movcus: 'Movimentação de Estoque por Categoria e Custos',
        mtratos: 'Monitoramento Diário de Tratos<span>&gt;</span>' + HOJE, pcpastos: 'Produção e Custos por Pastos', demov: 'Demonstrativo de Movimentação de Gado<span>&gt;</span>Exportar', pcanimal: 'Produção e Custos por Animal',
        plfor: 'Planilha de Fornecimento de Trato', anvend: 'Análise de Resultado de Vendas', relvend: 'Relatório Venda de Animais<span>&gt;</span>Manutenção'};
      const FERR_PROD = {vsetor: 'fa', vlocal: 'fa', eploc: 'fea', movcat: 'fea', movseg: 'fea', movcus: 'fa', mtratos: 'fea', pcpastos: 'dfa'};
      const migProd = () => { const t = FERR_PROD[st.pag]; if(!t) return ''; const bt = (ic, txt, extra) => '<button type="button" class="wb-migtool" ' + extra + '>' + ic + txt + '</button>';
        return '<span class="wb-migesp"></span>' + (t.includes('d') ? '<span class="wb-migd">85 d</span>' : '') + (t.includes('f') ? bt(IC.fil, 'Filtro', 'data-wb="fil" data-box="pg_' + st.pag + '"') : '') + (t.includes('e') ? bt(IC.dl, 'Exportar', 'data-wb="toast" data-msg="Arquivo Excel gerado"') : '')
          + bt('', '? Ajuda', 'data-wb="ajuda" data-aj="pg_' + st.pag + '"'); };
      const MENU_PG = {'Por categoria': 'movcat', 'Por categoria e segmentos': 'movseg', 'Por categoria e custos': 'movcus', 'Monitoramento Diário de Tratos': 'mtratos', 'Produção e Custos por Pastos': 'pcpastos',
        'Produção e Custos Por Animal': 'pcanimal', 'Planilha de Fornecimento de Trato': 'plfor', 'Análise de Resultado de Vendas': 'anvend', 'Relatório Venda de Animais': 'relvend'};
      const AJ_PROD = {pg_vsetor: '<h6>Vendas no período (previsão)</h6>Quantidade de animais com previsão de venda por setor, em cada quinzena (Q1: dias 1 a 15; Q2: dias 16 ao fim do mês), calculada pelo peso projetado e pelo GPD de cada animal. Clique no setor para abrir as localidades.',
        pg_vlocal: '<h6>Vendas no período por localidade</h6>Previsão de vendas por quinzena aberta por pasto ou curral do setor selecionado.',
        pg_eploc: '<h6>Estoque e Produção por Localidade</h6>Por pasto: área, lotação (UA/ha), dados de entrada, estoque projetado para a data informada (peso projetado pelo GPD), última pesagem com GMD e permanência total.',
        pg_movcat: '<h6>Movimentação de Estoque por Categoria</h6>Estoque anterior, entradas (troca de era, transferências, nascimentos, compras, ajustes e diversos), saídas (troca de era, transferências, mortes, vendas, ajustes e diversos) e saldo de cada categoria por sexo e faixa de idade.',
        pg_movseg: '<h6>Estoque por segmentos e categorias</h6>A mesma movimentação por categoria, separada pelos segmentos (lotes de finalidade) cadastrados na fazenda.',
        pg_movcus: '<h6>Movimentação por Categoria e Custos</h6>Movimentação do estoque com o valor de cada evento, calculado pelo peso médio da categoria e pelo valor da arroba.',
        pg_mtratos: '<h6>Monitoramento Diário de Tratos</h6>Suplemento fornecido em cada pasto no dia, comparado ao previsto (kg e %), consumo em % do peso vivo (IMS) nos últimos três dias, pesos de entrada e previsto, GPD e responsável pelo trato.',
        pg_pcpastos: '<h6>Produção e Custos por Pastos</h6>Estoque, consumo por animal no pasto e na fazenda (total, matéria seca, por dia e permanência) e custo por animal (entrada, produção e total).'};
      const FIL_PROD = {pg_vsetor: f => '<label>Período</label><div class="wb-duas">' + dat('De', '01/12/2026') + dat('Até', '28/02/2027') + '</div><label>Setor</label>' + sel('setor', ['Todos', ...SETORES], f.setor),
        pg_mtratos: f => '<label>Data do trato</label><input type="text" value="' + HOJE + '"><label>Setor</label>' + sel('setor', ['Todos', 'RETIRO SEDE', 'RETIRO SÃO JOÃO'], f.setor)};

      /* ---------------- dashboard Zoossanitário (dados fictícios) ---------------- */
      const FX_ID = ['0 a 4 meses', '5 a 12 meses', '13 a 24 meses', '25 a 36 meses', 'Acima de 36 meses'];
      const ZOO = {
        zvac: {tit: 'Controle Zoossanitário', per: ['01/10/2026', '27/11/2026'], col: 'Vacinas e Vermífugos', falta: 'Faltam Vacinar - Resumo por Faixa Etária',
          F: [1, 17, 0, 0, 0], M: [0, 14, 0, 0, 0], fF: [1, 68, 86, 25, 34], fM: [0, 100, 281, 6, 0],
          P: [['BOVILIS POLISTAR', 14, 18, '5,00 UN'], ['BRUCELOSE RB-51', 0, 18, '2,00 ML'], ['DECTOMAX', 14, 18, '4,41 UN'], ['RAIVACEL', 14, 18, '2,00 UN'], ['VISTA ONCE', 14, 18, '5,00 ML']]},
        ztra: {tit: 'Controle de Tratamentos', per: ['01/11/2026', '27/11/2026'], col: 'Tratamentos', falta: 'Faltam Tratamentos - Resumo por Faixa Etária',
          F: [0, 1, 0, 0, 0], M: [0, 6, 1, 0, 0], fF: [2, 84, 86, 25, 34], fM: [0, 108, 280, 6, 0],
          P: [['BANAMINE', 1, 0, '10,00 ML'], ['BANAMINE - BF', 1, 0, '10,00 ML'], ['BANAMINE PEC', 1, 0, '10,00'], ['BIO - BAC PEC', 1, 0, '15,00 BISNAGA'], ['BLO TROL - PEC', 1, 0, '100,00'], ['BORGAL', 0, 1, '10,00 ML'],
            ['BORGAL - PEC', 1, 0, '10,00'], ['DRAXXIN - PEC', 4, 0, '7,00'], ['HEPATOXAN VALLEE', 1, 0, '40,00 ML'], ['PENCILVET - MCB', 1, 0, '10,00 ML'], ['Potenay - PEC', 1, 0, '10,00']]}};
      const zlk = (v, tit) => v ? '<button type="button" class="wb-zl" data-wb="zlista" data-n="' + v + '" data-tit="' + esc(tit) + '">' + v + '</button>' : '<span class="wb-zl">0</span>';
      const bxZoo = key => { const Z = ZOO[key], f = st.fil[key] || {}, de = f.de || Z.per[0], ate = f.ate || Z.per[1], kp = (de !== Z.per[0] || ate !== Z.per[1]) ? .55 + .9 * semente(de + ate)(1) : 1, k = K() * kp;
        const q = String(f.prod || '').trim().toLowerCase(), sF = f.sexo !== 'Macho', sM = f.sexo !== 'Fêmea', sc = (a, on, kk) => a.map(x => on ? Math.round(x * kk) : 0);
        const P = Z.P.filter(p => !q || p[0].toLowerCase().includes(q)).map(p => [p[0], sM ? Math.round(p[1] * k) : 0, sF ? Math.round(p[2] * k) : 0, p[3]]);
        const fr = q ? P.reduce((a, p) => a + p[1] + p[2], 0) / Math.max(1, Z.P.reduce((a, p) => a + p[1] + p[2], 0) * k) : 1;
        const F = sc(Z.F, sF, k * fr), M = sc(Z.M, sM, k * fr), fF = sc(Z.fF, sF, K()), fM = sc(Z.fM, sM, K()), sum = a => a.reduce((x, y) => x + y, 0);
        const faixa = (tit, aj, A, B, ctx) => '<table class="wb-tab wb-tab--zoo"><thead><tr><th colspan="7" class="wb-zt">' + tit.toUpperCase() + ' ' + I(key + ':' + aj) + '</th></tr><tr><th>Sexo</th>' + FX_ID.map(x => '<th>' + x + '</th>').join('') + '<th>Total</th></tr></thead><tbody>'
          + [['Fêmea', A], ['Macho', B]].map(([s, a]) => '<tr><td>' + s + '</td>' + a.map((v, i) => '<td>' + zlk(v, ctx + ' | ' + s + ' | ' + FX_ID[i]) + '</td>').join('') + '<td>' + sum(a) + '</td></tr>').join('')
          + '<tr class="wb-total"><td>Total</td>' + A.map((v, i) => '<td>' + (v + B[i]) + '</td>').join('') + '<td>' + (sum(A) + sum(B)) + '</td></tr></tbody></table>';
        const prod = '<div class="wb-zrolar"><table class="wb-tab wb-tab--zoo wb-tab--zprod"><thead><tr><th>' + Z.col + ' ' + I(key + ':prod') + '</th><th>Macho</th><th>Fêmea</th><th>Total</th><th>Dosagem Média ' + I(key + ':dose') + '</th></tr></thead><tbody>'
          + (P.length ? P.map(p => '<tr><td>' + p[0] + '</td><td>' + zlk(p[1], p[0] + ' | Machos') + '</td><td>' + zlk(p[2], p[0] + ' | Fêmeas') + '</td><td>' + (p[1] + p[2]) + '</td><td>' + p[3] + '</td></tr>').join('') : '<tr><td colspan="5" style="text-align:center;padding:1.2cqw">Sem dados para exibir</td></tr>')
          + '<tr class="wb-total"><td>Total</td><td>' + sum(P.map(p => p[1])) + '</td><td>' + sum(P.map(p => p[2])) + '</td><td>' + sum(P.map(p => p[1] + p[2])) + '</td><td></td></tr></tbody></table></div>';
        return box(key, 'wb-box--zoo', Z.tit, 'De ' + de + ' Até ' + ate, '226 d', ['ref', 'fil'], faixa('Resumo por faixa etária', 'faixa', F, M, Z.tit) + prod + faixa(Z.falta, 'falta', fF, fM, Z.falta.split(' - ')[0]), key + ':db'); };
      const zooDash = () => '<div class="wb-duo">' + bxZoo('zvac') + bxZoo('ztra') + '</div>';
      const abreListaZ = (n, tit) => { const total = Math.max(0, Math.min(n || 0, 400)), prod = tit.split(' | ')[0];
        const linhas = [...Array(total)].map((_, i) => { const r = semente(tit)(i), fem = /Fêmea/.test(tit) || (!/Macho/.test(tit) && i % 2);
          return ['BF ' + (15200 + Math.floor(r * 2400)), ['Nelore', 'Nelore', 'Angus', 'Brangus'][i % 4], fem ? 'Fêmea' : 'Macho', 5 + (i * 7) % 30, fem ? (i % 3 ? 'Novilha' : 'Vaca') : (i % 2 ? 'Garrote' : 'Boi'), PASTOS[i % PASTOS.length], /Faltam/.test(prod) ? '-' : prod, /Faltam/.test(prod) ? '-' : String(1 + (i * 3) % 27).padStart(2, '0') + '/11/2026', OPER[i % 3]]; });
        const m = modal('', '<header>' + tit + '<button type="button" class="wb-exp" data-wb="toast" data-msg="Arquivo Excel gerado">' + IC.dl + ' Exportar</button><button type="button" class="wb-x" data-wb="fmodal" aria-label="Fechar">×</button></header><div class="wb-dlg-corpo"><div class="wb-busca"><input type="text" placeholder="Pesquisa rápida em: Identificação usual" data-wb-busca>' + IC.lupa + '</div><div data-wb-lista></div></div><footer><button type="button" class="wb-fechar" data-wb="fmodal">FECHAR</button></footer>');
        m._dados = {cols: ['ID Usual', 'Raça', 'Sexo', 'Idade (meses)', 'Categoria', 'Localidade', 'Produto', 'Data aplicação', 'Responsável'], linhas, pag: 1, q: ''}; desenhaLista(m); };

      /* página Aptas (lupa do box Aptas) */
      const pgAptas = () => { const k = K() * RF('aptpg'), r = x => Math.round(x * k), base = r(794) || 1, pct = v => p2(100 * v / base) + '%';
        const F = [['Novilhas', r(486), r(372)], ['Paridas', r(170), r(169)], ['Gestantes', r(8), 0], ['Solteiras', r(43), r(44)]];
        const T = [F.reduce((a, l) => a + l[1], 0), F.reduce((a, l) => a + l[2], 0)], desc = [37, 1, 2, 4, 148, 20, 30, 54, 117, 143, 5, 16].reduce((s, x) => s + r(x), 0), fora = Math.max(1, r(1));
        const pil = (v, cls, drill) => '<td><button type="button" class="wb-apil' + (cls ? ' wb-apil--' + cls : '') + '"' + (drill ? ' data-wb="lista" data-drill="' + drill + '" data-n="' + v + '"' : '') + '>' + v + '</button></td>';
        const linha = (nome, a, b, c, cls, aj) => '<tr><td><span class="wb-adot' + (cls === 'cinza' ? ' is-cinza' : '') + '"></span>' + nome + ' ' + I('aptpg:' + aj) + '</td>' + pil(a, cls, 'femeas') + (b === null ? '<td></td>' : pil(b, cls, 'femeas')) + (c === null ? '<td></td>' : pil(c, cls)) + '</tr>';
        const fem = '<table class="wb-tab wb-tab--apt"><thead><tr><th></th><th>Quantidade</th><th>Inseminadas.</th><th>%</th></tr></thead><tbody>'
          + F.map(l => linha(l[0], l[1], l[2], p2(l[1] ? 100 * l[2] / l[1] : 0), '', l[0].toLowerCase())).join('')
          + linha('Total', T[0], T[1], p2(100 * T[1] / Math.max(1, T[0])), 'escuro', 'total') + linha('Descart/Retiradas', desc, null, p2(100 * desc / base), 'cinza', 'retiradas') + linha('Fêmeas Fora da E.M.', fora, null, null, 'cinza', 'fora') + '</tbody></table>';
        const ret = (cols, rows) => { const tot = cols.map((_, j) => rows.reduce((a, l) => a + l[1][j], 0)), soma = v => v.reduce((a, b) => a + b, 0);
          return '<table class="wb-tab wb-tab--linhas wb-tab--aret"><thead><tr><th>Tipo Retirada</th>' + cols.map(c => '<th>' + c + '</th>').join('') + '<th>Total</th><th>% Part</th></tr></thead><tbody>'
            + rows.map(l => '<tr><td>' + lk(l[0], 'descarte', 0, soma(l[1])) + '</td>' + l[1].map(v => '<td>' + v + '</td>').join('') + '<td>' + soma(l[1]) + '</td><td>' + pct(soma(l[1])) + '</td></tr>').join('')
            + '<tr class="wb-total"><td>Total Retiradas</td>' + tot.map(v => '<td>' + v + '</td>').join('') + '<td>' + soma(tot) + '</td><td>' + pct(soma(tot)) + '</td></tr></tbody></table>'; };
        const z = n => [0, 0, 0, 0].slice(0, n);
        const antes = ret(['Novil', 'Gest', 'Solt', 'Parid'], [['Mortes', [r(37), r(1), r(2), r(4)]], ['Descarte (Estoque)', z(4)], ['Descarte/Venda', [r(148), r(20), r(30), r(54)]], ['Venda Matrizes', [r(117), r(143), r(5), r(16)]], ['Transf. Prop', z(4)], ['Outras Saídas', z(4)]]);
        const apos = ret(['Novil', 'Solt', 'Parid'], [['Mortes', [r(4), 0, 0]], ['Descarte (Estoque)', z(3)], ['Descarte/Venda', [r(31), r(6), r(1)]], ['Venda Matrizes', [r(92), 0, 0]], ['Transf. Prop', z(3)], ['Outras Saídas', z(3)]]);
        return '<div class="wb-grade wb-aptpg">' + box('aptpg', '', 'Fêmeas Aptas', 'Período de Partos: 01/2025 Até 12/2025 ' + I('aptpg:periodo'), '642 d', ['ref', 'fil'], fem, 'aptpg:db')
          + box('aptant', '', 'Aptas Retiradas Antes da IA', '', '642 d', [], antes, 'aptpg:antes') + box('aptdep', '', 'Aptas Retiradas Após a IA', '', '642 d', [], apos, 'aptpg:apos') + '</div>'; };
      /* ---------------- páginas Estação Monta (lupa do grid) e lote IATF (gráficos) ---------------- */
      const ICLOTE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18"/><path d="m4 16 5-5 4 3 7-8"/><path d="M16 6h4v4"/></svg>';
      /* lote: [nome, fêmeas insem, insem, perdas, DGi S/DG, DGi diag, DGi prenhe, DGi perdas, DGf S/DG, DGf diag, DGf perdas, prenhe IA, prenhe rep, prenhe desc, perdas final] */
      const LOTES_EM = [['FP-03', 86, 109, 0, 0, 109, 66, 1, 4, 0, 0, 65, 0, 0, 0], ['FP-05', 46, 65, 0, 0, 65, 39, 2, 0, 0, 0, 37, 0, 0, 0], ['FP-07', 61, 87, 0, 0, 87, 48, 5, 10, 0, 0, 43, 0, 0, 0],
        ['FP-16', 67, 146, 30, 0, 116, 35, 2, 0, 0, 0, 33, 0, 0, 0], ['FP-23', 33, 33, 0, 0, 33, 13, 0, 0, 0, 0, 13, 0, 0, 0], ['FP-24', 44, 62, 0, 0, 62, 40, 0, 2, 0, 0, 40, 0, 0, 0],
        ['FP-28', 56, 88, 0, 0, 88, 35, 0, 2, 0, 0, 35, 0, 0, 0], ['FP-29', 181, 351, 57, 0, 294, 111, 8, 1, 0, 0, 103, 0, 0, 0], ['FP-30', 53, 86, 16, 0, 70, 27, 1, 0, 0, 0, 26, 0, 0, 0],
        ['FP-34', 120, 200, 45, 0, 155, 57, 1, 0, 0, 0, 56, 0, 0, 0]];
      /* touro: [id usual, IAs, IAs sem DG, fêmeas prenhas] — soma 1229 IAs */
      const TOUROS_EM = [['BOA VISTA 1201', 2, 0, 2], ['SERRA ALTA 0870', 2, 0, 2], ['MONTE ALEGRE 0788', 5, 3, 2], ['RIO CLARO 0932', 1, 0, 1], ['VALE VERDE 1145', 15, 0, 9], ['PEDRA BRANCA 0611', 30, 7, 13],
        ['SÃO BENTO 0457', 16, 0, 9], ['CAPÃO ALTO 1320', 18, 0, 10], ['ÁGUA LIMPA 0219', 412, 95, 173], ['BELA VISTA 0884', 320, 72, 128], ['SANTA FÉ 1007', 218, 60, 89], ['PRIMAVERA 0563', 190, 45, 60]];
      const INSEM_EM = [['MARCOS VIANA', 256, 256, 126], ['NÃO IDENTIFICADO', 970, 822, 326], ['JOSÉ RIBEIRO', 3, 3, 1]];
      st.lote = 'FP-03'; st.lmodo = 'conc'; st.lsort = {c: 'nome', d: 1}; st.tsort = 1;
      const lotesK = () => { const k = K() * RF('elotes'); return LOTES_EM.map(l => [l[0], ...l.slice(1).map(x => Math.round(x * k))]); };
      /* gráfico combinado: barras Inseminação/Prenhez, linha de % e média tracejada */
      const grafCombo = o => { const W = 900, H = o.alt || 290, L = 64, R = W - 64, T = 26, B = H - (o.rot ? 100 : 52), n = o.cats.length, cw = (R - L) / n;
        const ymax = nice(Math.max(1, ...o.a) * 1.18), y = v => B - (B - T) * v / ymax, yp = p => B - (B - T) * p / 100, bw = Math.min(54, cw * .34);
        const ylab = o.pren ? 'Fêmeas Inseminadas' : 'Inseminações', plab = o.pren ? '% Prenhez' : '% Concepção';
        let s = '<svg class="wb-graf2" viewBox="0 0 ' + W + ' ' + H + '">';
        for(let g = 0; g <= 4; g++){ const yy = T + (B - T) * g / 4; s += '<line x1="' + L + '" x2="' + R + '" y1="' + yy + '" y2="' + yy + '" stroke="#d7dbd7" stroke-dasharray="2 3"/>'
          + '<text x="' + (L - 8) + '" y="' + (yy + 4) + '" font-size="13" text-anchor="end" fill="#444">' + Math.round(ymax * (1 - g / 4)) + '</text><text x="' + (R + 8) + '" y="' + (yy + 4) + '" font-size="13" fill="#444">' + (100 - g * 25) + '%</text>'; }
        s += '<line x1="' + L + '" x2="' + R + '" y1="' + yp(o.media) + '" y2="' + yp(o.media) + '" stroke="#35c15a" stroke-width="1.6" stroke-dasharray="7 5"/>';
        const imax = o.a.indexOf(Math.max(...o.a)), pts = [];
        o.cats.forEach((c, i) => { const cx = L + cw * (i + .5), a = o.a[i], b = o.b[i], p = a ? 100 * b / a : 0; pts.push([cx, yp(p)]);
          s += '<rect x="' + (cx - bw) + '" y="' + y(a) + '" width="' + bw + '" height="' + (B - y(a)) + '" fill="#2fc94a"/><rect x="' + cx + '" y="' + y(b) + '" width="' + bw + '" height="' + (B - y(b)) + '" fill="#0b3b12"/>';
          s += i === imax ? '<rect x="' + (cx - bw / 2 - 15) + '" y="' + (y(a) + 6) + '" width="30" height="20" rx="3" fill="#fff"/><text x="' + (cx - bw / 2) + '" y="' + (y(a) + 21) + '" font-size="13" font-weight="700" text-anchor="middle" fill="#222">' + a + '</text>'
            : '<text x="' + (cx - bw / 2) + '" y="' + (y(a) - 6) + '" font-size="13" text-anchor="middle" fill="#333">' + a + '</text>';
          s += '<text x="' + (cx + bw / 2) + '" y="' + (y(b) - 6) + '" font-size="13" text-anchor="middle" fill="#333">' + b + '</text>';
          s += o.rot ? '<text transform="translate(' + (cx + 4) + ',' + (B + 12) + ') rotate(-55)" font-size="12.5" text-anchor="end" fill="#444">' + (c.length > 14 ? c.slice(0, 13) + '…' : c) + '</text>'
            : '<text x="' + cx + '" y="' + (B + 18) + '" font-size="13" text-anchor="middle" fill="#444">' + (c.length > 18 ? c.slice(0, 17) + '…' : c) + '</text>'; });
        s += '<polyline points="' + pts.map(p => p.join(',')).join(' ') + '" fill="none" stroke="#35c15a" stroke-width="2"/>' + pts.map(p => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#fff" stroke="#35c15a" stroke-width="2"/>').join('');
        o.cats.forEach((c, i) => { const cx = L + cw * (i + .5), a = o.a[i], b = o.b[i], dg = o.dg ? o.dg[i] : a, p = dg ? 100 * b / dg : 0;
          const tip = '<b>' + c + '</b><br>' + (o.pren ? 'Fêmeas Inseminadas: ' + a + '<br>Fêmeas c/ DG: ' + dg + '<br>Fêmeas Prenhas: ' + b + '<br>Tx Prenhez: ' + p2(p) : 'Número IA: ' + a + '<br>IAs c/ DG: ' + dg + '<br>Fêmeas Prenhas: ' + b + '<br>Tx Concepção: ' + p2(p));
          s += '<rect class="wb-tg"' + tipA(tip, 'claro') + ' x="' + (cx - cw / 2) + '" y="' + T + '" width="' + cw + '" height="' + (B - T) + '" fill="#000" fill-opacity="0"/>'; });
        s += '<text transform="translate(18,' + ((T + B) / 2) + ') rotate(-90)" font-size="13" font-weight="700" text-anchor="middle" fill="#333">' + ylab + '</text>'
          + '<text transform="translate(' + (W - 12) + ',' + ((T + B) / 2) + ') rotate(90)" font-size="13" font-weight="700" text-anchor="middle" fill="#333">' + plab + '</text>'
          + (o.eixo ? '<text x="' + ((L + R) / 2) + '" y="' + (H - 6) + '" font-size="13.5" font-weight="700" text-anchor="middle" fill="#333">' + o.eixo + '</text>' : '') + '</svg>';
        return (o.topo || '') + s + '<div class="wb-leg wb-leg--combo"><span><i class="is-b1"></i>Inseminação</span><span><i class="is-b2"></i>Prenhez</span><span><i class="is-ln"></i>' + plab + '</span><span><i class="is-ln is-tr"></i>Média Tx de ' + (o.pren ? 'Prenhez' : 'Concepção') + '</span></div>'; };
      const cleg = (q, p, pren) => '<div class="wb-cleg"><span><i></i>Qtdade de IA: ' + q + '</span>' + (p != null ? '<span><i class="is-esc"></i>% ' + (pren ? 'Prenhez' : 'Concepção') + ': ' + p2(p) + '</span>' : '') + '</div>';
      /* página Dashboard › Estação Monta */
      const pgEstMonta = () => { const em = EMS[st.em], L = lotesK(), S = st.lsort;
        const val = l => S.c === 'tx' ? (l[5] ? l[6] / l[5] : 0) : S.c === 'total' ? l[11] + l[12] + l[13] : l[0];
        L.sort((a, b) => (val(a) > val(b) ? 1 : val(a) < val(b) ? -1 : 0) * S.d);
        const seta = c => '<button type="button" class="wb-sort" data-wb="lsort" data-c="' + c + '">' + (S.c === c ? (S.d > 0 ? '▲' : '▼') : '⇅') + '</button>';
        const lc = (v, d, s2, txt) => '<td>' + lk(txt != null ? txt : v, d, s2, v) + '</td>', pc2 = (v, t) => v + ' (' + p2(t ? 100 * v / t : 0) + ')';
        const linhas = L.map(l => { const tot = l[11] + l[12] + l[13];
          return '<tr><td>' + l[0] + '</td><td><button type="button" class="wb-lgraf" data-wb="lote" data-l="' + l[0] + '" title="Gráficos do lote ' + l[0] + '">' + ICLOTE + '</button></td>' + lc(l[1], 'femeas') + lc(l[2], 'l_insem', 1) + lc(l[3], 'perdas')
            + lc(l[4], 'semres') + lc(l[5], 'l_diag', 1) + lc(l[6], 'l_prenhe', 1) + '<td>' + p2(l[5] ? 100 * l[6] / l[5] : 0) + '</td>' + lc(l[7], 'l_perdas', 1)
            + lc(l[8], 'semres') + lc(l[9], 'l_diagf', 1) + lc(l[10], 'l_perdas', 1) + lc(l[11], 'l_prenheia', 1, pc2(l[11], l[2])) + lc(l[12], 'prenhez', 0, pc2(l[12], l[2])) + lc(l[13], 'prenhez', 0, pc2(l[13], l[2])) + lc(tot, 'prenhez', 0, pc2(tot, l[2]))
            + lc(l[14], 'l_perdasf', 1) + '</tr>'; }).join('');
        const tab = '<div class="wb-elrolar"><table class="wb-tab wb-tab--grade wb-tab--elotes"><thead><tr><th rowspan="2" colspan="2" class="wb-th-lote">Lote IATF ' + seta('nome') + '</th><th rowspan="2">Fêmeas Insem ' + I('elotes:femins') + '</th><th rowspan="2">Insem ' + I('elotes:insem') + '</th><th rowspan="2">Perdas ' + I('elotes:perdas') + '</th>'
          + '<th colspan="5">Diagnóstico Inicial ' + I('elotes:dgini') + '</th><th colspan="7">Diagnóstico Final ' + em.dgf + ' ' + I('elotes:dgfim') + '</th><th rowspan="2">Perdas Final ' + I('elotes:perdasf') + '</th></tr>'
          + '<tr class="wb-sub2"><th>S/DG</th><th>Diag</th><th>Prenhe</th><th>Tx Concep ' + seta('tx') + '</th><th>Perdas</th><th>S/DG</th><th>Diag</th><th>Perdas</th><th>Prenhe IA</th><th>Prenhe Rep</th><th>Prenhe Desc</th><th>Prenhe Total ' + seta('total') + '</th></tr></thead><tbody>' + linhas + '</tbody></table></div>';
        const k = K() * RF('atouro'), TR = TOUROS_EM.map(t => { const ias = Math.round(t[1] * k), sdg = Math.round(t[2] * k), pr = Math.min(ias - sdg, Math.round(t[3] * k)); return [t[0], ias, sdg, ias - sdg, pr, ias - sdg ? 100 * pr / (ias - sdg) : 0]; })
          .sort((a, b) => (b[5] - a[5] || b[1] - a[1]) * st.tsort);
        const totIA = TR.reduce((a, t) => a + t[1], 0), totDG = TR.reduce((a, t) => a + t[3], 0), totPr = TR.reduce((a, t) => a + t[4], 0), med = totDG ? 100 * totPr / totDG : 0;
        const touro = '<div class="wb-elrolar wb-elrolar--b"><table class="wb-tab wb-tab--linhas wb-tab--atouro"><thead><tr><th><button type="button" class="wb-sort" data-wb="tsort">' + (st.tsort > 0 ? '▼' : '▲') + '</button></th><th>Id Usual</th><th>% Concep</th><th>Nº IA\'S</th><th>Nº IA\'S S/ DG</th><th>IAS c/ DG</th><th>Fêmeas Prenhas</th><th>Crias Vivas</th></tr></thead><tbody>'
          + TR.map((t, i) => '<tr><td>' + (i + 1) + '</td><td>' + t[0] + '</td><td>' + p2(t[5]).replace('.', ',') + '%</td><td>' + t[1] + '</td><td>' + t[2] + '</td><td>' + t[3] + '</td><td>' + t[4] + '</td><td>0</td></tr>').join('') + '</tbody></table></div>';
        const ki = K() * RF('ainsem'), IN = INSEM_EM.map(t => [t[0], Math.round(t[1] * ki), Math.round(t[2] * ki), Math.round(t[3] * ki)]);
        const insem = '<table class="wb-tab wb-tab--linhas wb-tab--atouro"><thead><tr><th>▼</th><th>Inseminador</th><th>% Concep</th><th>Nº IAS</th><th>IAS c/ DG</th><th>Fêmeas Prenhas</th></tr></thead><tbody>'
          + IN.map((t, i) => '<tr><td>' + (i + 1) + '</td><td>' + t[0] + '</td><td>' + p2(t[2] ? 100 * t[3] / t[2] : 0) + '%</td><td>' + lk(t[1], 'insem', 0, t[1]) + '</td><td>' + t[2] + '</td><td>' + lk(t[3], 'prenhez', 0, t[3]) + '</td></tr>').join('') + '</tbody></table>';
        const TT = TR.slice().sort((a, b) => b[5] - a[5]);
        const gT = grafCombo({cats: TT.map(t => t[0]), a: TT.map(t => t[1]), b: TT.map(t => t[4]), dg: TT.map(t => t[3]), media: med, rot: 1, alt: 330, topo: cleg(totIA, med)});
        const iT = IN.reduce((a, t) => a + t[1], 0), iDG = IN.reduce((a, t) => a + t[2], 0), iPr = IN.reduce((a, t) => a + t[3], 0);
        const gI = grafCombo({cats: IN.map(t => t[0]), a: IN.map(t => t[1]), b: IN.map(t => t[3]), dg: IN.map(t => t[2]), media: iDG ? 100 * iPr / iDG : 0, rot: 1, alt: 330, topo: cleg(iT, iDG ? 100 * iPr / iDG : 0)});
        const ano = s => s.replace(/^EM /, '').split('/');
        return '<div class="wb-grade2 wb-emp">' + box('elotes', 'wb-box--full', 'Resultados por Lotes ' + ano(st.em).map((a, i) => (i ? '03/' : '10/') + a).join(' - '), em.per, '409 d', ['ref'], tab, 'elotes:db')
          + box('atouro', 'wb-box--mc', 'Análise Touro', '', '398 d', ['ref', 'men', 'zoom'], touro, 'atouro:db') + box('txtouro', 'wb-box--mc', 'Tx. Prenhez por Touro', '', '398 d', ['ref'], gT, 'txtouro:db')
          + box('ainsem', '', 'Análise Inseminador', '', '398 d', ['ref', 'men'], insem, 'ainsem:db') + box('txinsem', 'wb-box--mc', 'Tx. Prenhez por Inseminador', '', '398 d', ['ref'], gI, 'txinsem:db') + '</div>'; };
      /* página do lote IATF (Dashboard › Estação Monta › Fp-03) */
      const LCATS = [['ordem', 'Ordem', ['Novilha', 'Primípara', 'Secundípara'], [.22, .70, .08], [.38, .68, .44]], ['iatf', 'IATF', ['1º IA', '2º IA'], [.79, .21], [.58, .65]],
        ['touro', 'Touro', TOUROS_EM.slice(0, 10).map(t => t[0]), [.05, .01, .01, .01, .01, .53, .05, .05, .05, .23], [1, 1, 1, 1, 1, .62, .6, .6, .6, .5]], ['insem', 'Inseminador', ['MARCOS VIANA', 'NÃO IDENTIFICADO'], [.61, .39], [.65, .51]],
        ['score', 'Score', ['2,75', '3,00', '3,50', '>4,00', 'SEM SCORE'], [.01, .5, .08, .02, .39], [1, .64, .62, 1, .51]], ['ovar', 'Avaliação Ovariana', ['CORPO LÚTEO', 'FOLÍCULO', 'ANESTRO', 'CISTO', 'SEM AVALIAÇÃO'], [.6, .37, .01, .01, .01], [.66, .55, 0, 0, 0]],
        ['prot', 'Protocolo', ['E.M. 25/26 (VACAS C/ CL)', 'E.M. 25/26 (NOVILHAS)', 'PROTOCOLO 3 MANEJOS', 'RESSINCRONIZAÇÃO'], [.6, .38, .01, .01], [.66, .54, 0, 0]], ['mes', 'Mês da IATF', ['11/2025', '12/2025'], [.61, .39], [.65, .51]],
        ['rtouro', 'Raça do Touro', ['NELORE'], [1], [.6]], ['rmatriz', 'Raça da Matriz', ['NELORE'], [1], [.6]]];
      const loteDados = () => { const l = lotesK().find(x => x[0] === st.lote) || lotesK()[0], f = st.fil.lote || {}, r = semente(st.lote + (st.atu.lote || '') + (f.cat || '')), pren = st.lmodo === 'pren';
        const base = pren ? Math.max(1, Math.round(l[1] * (f.cat && f.cat !== 'Todas' ? .4 : 1))) : Math.max(1, Math.round(l[2] * (f.cat && f.cat !== 'Todas' ? .4 : 1)));
        return {l, pren, G: LCATS.map(([k, t, cats, sh, rt], gi) => { let resto = base; const a = cats.map((_, i) => { if(i === cats.length - 1) return Math.max(0, resto); const v = Math.round(base * sh[i]); resto -= v; return v; });
          const b = a.map((x, i) => Math.min(x, Math.round(x * Math.min(1, rt[i] * (pren ? 1.22 : 1) * (.93 + .14 * r(gi * 10 + i)))))); return {k, t, cats, a, b}; })}; };
      const pgLote = () => { const {l, pren, G} = loteDados(), ta = G[0].a.reduce((x, y) => x + y, 0), tb = G[0].b.reduce((x, y) => x + y, 0), med = ta ? 100 * tb / ta : 0; st._lmed = med;
        return '<div class="wb-grade2 wb-lote">' + G.map((g, i) => box('lc' + g.k, 'wb-box--mc', 'Tx. ' + (pren ? 'Prenhez' : 'Concepção') + ' por ' + g.t, '', '', [],
          grafCombo({cats: g.cats, a: g.a, b: g.b, media: med, pren, eixo: g.t, rot: g.cats.length > 3 || g.cats.some(c => c.length > 12), alt: g.cats.length > 3 ? 330 : 290, topo: i === 0 ? cleg(ta, null) : ''}), 'lote:' + g.k)).join('') + '</div>'; };
      const migExtra = () => FERR_PROD[st.pag] ? migProd() : st.pag === 'estmonta' ? '<span class="wb-migesp"></span><button type="button" class="wb-migbt" data-wb="toast" data-msg="Abrindo Análise Avançada da Estação de Monta">' + ICLOTE + ' Análise Avançada</button>'
        : st.pag === 'lote' ? '<span class="wb-mmed">Média Tx de ' + (st.lmodo === 'pren' ? 'Prenhez' : 'Concepção') + ': ' + p2(st._lmed || 0) + '</span><nav class="wb-lmodo"><button type="button" data-wb="lmodo" data-m="conc"' + (st.lmodo === 'conc' ? ' class="is-ativo"' : '') + '>✱ Taxa de Concepção</button><button type="button" data-wb="lmodo" data-m="pren"' + (st.lmodo === 'pren' ? ' class="is-ativo"' : '') + '>⚲ Taxa de Prenhez</button></nav>'
          + '<button type="button" class="wb-migic" data-wb="lref" title="Atualizar">' + IC.ref + '</button><button type="button" class="wb-migic" data-wb="fil" data-box="lote" title="Filtro">' + IC.fil + '</button><button type="button" class="wb-migic" data-wb="ajuda" data-aj="lote:db" title="Ajuda">?</button>' : '';
      const migTexto = () => st.pag === 'lote' ? '<button type="button" data-wb="pagina" data-pg="estmonta">Estação Monta</button><span>&gt;</span>' + st.lote.charAt(0) + st.lote.slice(1).toLowerCase() : MIG_PROD[st.pag] ? (typeof MIG_PROD[st.pag] === 'function' ? MIG_PROD[st.pag]() : MIG_PROD[st.pag]) : MIG[st.pag];
      const abreTouros = () => { const k = K() * RF('atouro'), TR = TOUROS_EM.map(t => { const ias = Math.round(t[1] * k), sdg = Math.round(t[2] * k), pr = Math.min(ias - sdg, Math.round(t[3] * k)); return [t[0], ias, sdg, ias - sdg, pr]; }).sort((a, b) => b[1] - a[1]);
        modal('wb-dlg--medio', '<header>Análise Touro<button type="button" class="wb-exp" data-wb="toast" data-msg="Arquivo Excel gerado">' + IC.dl + ' Exportar Excel</button><button type="button" class="wb-x" data-wb="fmodal" aria-label="Fechar">×</button></header><div class="wb-dlg-corpo"><table class="wb-tab wb-tab--lista"><thead><tr><th>#</th><th>Id Usual</th><th>Raça</th><th>% Concep</th><th>Nº IA\'S</th><th>Nº IA\'S S/ DG</th><th>IAS c/ DG</th><th>Fêmeas Prenhas</th><th>Crias Vivas</th></tr></thead><tbody>'
          + TR.map((t, i) => '<tr><td>' + (i + 1) + '</td><td>' + t[0] + '</td><td>NELORE</td><td>' + p2(t[3] ? 100 * t[4] / t[3] : 0) + '%</td><td>' + t[1] + '</td><td>' + t[2] + '</td><td>' + t[3] + '</td><td>' + t[4] + '</td><td>0</td></tr>').join('') + '</tbody></table><p class="wb-pag-n">' + TR.length + ' registros</p></div><footer><button type="button" class="wb-fechar" data-wb="fmodal">FECHAR</button></footer>'); };
      /* ---------------- relatório Resumo da Estação de Monta (visualizador de PDF sobre o MB Web) ---------------- */
      const RT = (titulo, cab, linhas, tot, grupos) => '<h5 class="wb-rel-sub">' + titulo + '</h5><table class="wb-rel-tab">' + (grupos ? '<thead><tr>' + grupos.map(g => '<th colspan="' + g[1] + '"' + (g[0] ? '' : ' class="is-vz"') + '>' + g[0] + '</th>').join('') + '</tr>' : '<thead>')
        + '<tr>' + cab.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + linhas.map(l => '<tr>' + l.map(v => '<td>' + v + '</td>').join('') + '</tr>').join('')
        + (tot ? '<tr class="is-tot">' + tot.map(v => '<td>' + v + '</td>').join('') + '</tr>' : '') + '</tbody></table>';
      const relPag = (n, faixa, corpo, per) => '<div class="wb-rel-pg"><div class="wb-rel-cab"><div><h3>Resumo da Estação de Monta</h3><p>' + per + '</p></div><img class="wb-rel-logo" src="assets/reproducao/logo-multbovinos-h.webp?v=1" alt="MultBovinos"></div>'
        + '<div class="wb-rel-prop"><div><small>Propriedade</small><b>' + FAZ[st.faz].n + '</b></div><i>Para filtros adicionais,<br>veja o final do relatório.</i></div>'
        + (faixa ? '<div class="wb-rel-faixa"><span>' + faixa[0] + '</span><span>' + (faixa[1] || '') + '</span></div>' : '') + corpo
        + '<div class="wb-rel-rod"><span>' + n + ' / 6</span><span>Relatório gerado em ' + REL_DATA + '</span></div></div>';
      const VACA_SVG = '<svg viewBox="0 0 24 24" fill="#2e7d32"><path d="M4 4c-1.5 0-2.5 1.2-2.5 2.6S2.6 9 4 9h1.2l1.3 4.5c.4 1.4 1.6 2.3 3 2.3h5c1.4 0 2.6-.9 3-2.3L18.8 9H20c1.4 0 2.5-1 2.5-2.4S21.5 4 20 4h-3l-1 2.5H8L7 4z"/></svg>';
      let REL_DATA = '';
      const REL_TOUROS = [['BOA VISTA 1201', 2, 2, 0, 2, 2], ['SERRA ALTA 0870', 2, 2, 0, 2, 2], ['MONTE ALEGRE 0788', 5, 5, 3, 2, 2], ['RIO CLARO 0932', 1, 1, 0, 1, 1], ['VALE VERDE 1145', 13, 15, 0, 15, 9], ['SÃO BENTO 0457', 13, 16, 0, 16, 9],
        ['CAPÃO ALTO 1320', 78, 118, 24, 94, 40], ['PEDRA BRANCA 0611', 66, 79, 3, 76, 38], ['SANTA FÉ 1007', 27, 34, 6, 28, 12], ['ÁGUA LIMPA 0219', 129, 163, 0, 163, 73], ['BELA VISTA 0884', 30, 30, 7, 23, 13], ['PRIMAVERA 0563', 18, 18, 0, 18, 10],
        ['TRÊS BARRAS 0350', 227, 279, 2, 277, 122], ['CERRADO 0741', 2, 2, 0, 2, 1], ['LAGOA SECA 0128', 6, 6, 0, 6, 3], ['BOM JARDIM 0962', 2, 2, 0, 2, 1], ['PORTO ALEGRE 1188', 41, 48, 9, 39, 18], ['SOL NASCENTE 0405', 8, 8, 4, 4, 2],
        ['CACHOEIRA 0699', 2, 2, 0, 2, 1], ['MORRO AZUL 0817', 63, 82, 1, 81, 29], ['SERRA DOURADA 0273', 75, 110, 29, 81, 25], ['ESTRELA 1056', 56, 80, 14, 66, 19], ['VARGEM GRANDE 0534', 26, 26, 3, 23, 8], ['CAMPO BELO 4121', 33, 33, 24, 9, 3],
        ['BURITI 0318', 3, 4, 0, 4, 1], ['JATOBÁ 0776', 14, 15, 4, 11, 3], ['IPÊ ROXO 0642', 31, 43, 10, 33, 6], ['ARAÇÁ 0187', 1, 1, 0, 1, 0], ['PEQUI 0905', 5, 5, 5, 0, 0]];
      const relTx = (l, cols) => { const [f, i, s, d, p] = l; return [f, i, s, d, p, d ? pc(100 * p / d) : '0,00', pc(f ? 100 * p / (cols ? cols : f) : 0)]; };
      const relHtml = () => { const em = EMS[st.em], per = 'Período ' + em.per.replace(/^De /, '').replace(' até ', ' a '), m = (s => s.toLocaleString('pt-BR'));
        const TOT = ['TOTAL', '729', '1.229', '148', '1.081', '453', '41,91', '63,27'];
        const p1 = RT('POR ORDEM', ['ORDEM', 'FÊMEAS', 'INSEM', 'S/DG', 'IA DIAG', 'PRENHES', 'TX. CONCEP', 'FÊMEA DIAG', 'TX. PRENHEZ'], [['Novilha', 512, 925, 100, 717, 264, '36,82', 487, '54,21'], ['Primípara', 146, 204, 0, 204, 124, '60,78', 146, '84,93'], ['Secundípara', 62, 88, 0, 88, 54, '61,36', 62, '87,10'], ['Multípara', 9, 12, 0, 12, 9, '75,00', 9, '100,00']], ['TOTAL', 729, '1.229', 100, '1.021', 451, '44,17', 704, '64,06'])
          + RT('POR IATF', ['IATF', 'INSEM', 'S/DG', 'IA DIAG', 'PRENHES', 'TX. CONCEP', 'FÊMEA DIAG', 'TX. PRENHEZ'], [['1º IA', 729, 22, 704, 305, '43,32', 704, '43,32'], ['2º IA', 395, 46, 317, 146, '46,06', 317, '46,06'], ['3º IA', 105, 32, 0, 0, '0,00', 0, '0,00']], ['TOTAL', '1.229', 100, '1.021', 451, '44,17', 704, '64,06'])
          + RT('POR AVALIAÇÃO OVARIANA', ['IATF', 'INSEM', 'VAZIAS', 'C.Lúteo', '%', 'Em Anestro', '%', 'Folículo', '%', 'S/ Avaliação', '%', 'PRENHAS', 'Normal', '%', 'Reabsorv.', '%', 'Gemelar', '%'],
            [['1º IA', 729, 415, 236, '56,87', 0, '0,00', 72, '17,35', 91, '21,93', 305, 305, '100,00', 0, '0,00', 0, '0,00'], ['2º IA', 395, 171, 0, '0,00', 0, '0,00', 0, '0,00', 171, '100,00', 146, 146, '100,00', 0, '0,00', 0, '0,00'], ['3º IA', 105, 0, 0, '0,00', 0, '0,00', 0, '0,00', 0, '0,00', 0, 0, '0,00', 0, '0,00', 0, '0,00']],
            ['TOTAL', '1.229', 586, 236, '40,27', 0, '0,00', 72, '12,29', 262, '44,71', 451, 451, '100,00', 0, '0,00', 0, '0,00'], [['', 2], ['VAZIAS', 9], ['PRENHES', 7]]);
        const CAB = ['FÊMEAS', 'INSEM', 'S/DG', 'DIAG', 'PRENHES', 'TX. CONCEP', 'TX. PRENHEZ'];
        const p2h = RT('TX. PRENHEZ/CONCEPÇÃO POR ORDEM', ['ORDEM', ...CAB], [['Novilha', 512, 925, 148, 777, 274, '35,26', '54,91'], ['Primípara', 146, 204, 0, 204, 118, '57,84', '80,82'], ['Secundípara', 62, 88, 0, 88, 52, '59,09', '83,87'], ['Multípara', 9, 12, 0, 12, 9, '75,00', '100,00']], TOT)
          + RT('TX. PRENHEZ/CONCEPÇÃO POR ECC', ['ECC', ...CAB], [['2.5', 1, 1, 0, 1, 0, '0,00', '0,00'], ['2.75', 89, 89, 0, 89, 31, '34,83', '34,83'], ['3', 505, 509, 2, 507, 208, '41,03', '41,35'], ['3.5', 35, 35, 12, 23, 13, '56,52', '56,52'], ['3.75', 1, 1, 0, 1, 1, '100,00', '100,00'], ['4', 2, 2, 0, 2, 0, '0,00', '0,00'], ['4.75', 56, 56, 0, 56, 23, '41,07', '41,07'], ['5', 36, 36, 0, 36, 15, '41,67', '41,67'], ['SEM SCORE', 398, 500, 134, 366, 162, '44,26', '46,15']], TOT)
          + RT('TX. PRENHEZ/CONCEPÇÃO POR INSEMINADOR', ['INSEMINADOR', ...CAB], [['NÃO INFORMADO', 600, 970, 148, 822, 326, '39,66', '55,54'], ['MARCOS VIANA', 256, 256, 0, 256, 126, '49,22', '49,22'], ['JOSÉ RIBEIRO', 3, 3, 0, 3, 1, '33,33', '33,33']], TOT);
        const ano = st.em.replace('EM ', '');
        const p3 = RT('TX. PRENHEZ/CONCEPÇÃO POR PROTOCOLO', ['PROTOCOLO', ...CAB], [['ESTAÇÃO DE MONTA ' + ano + ' (VACAS C/ CL) - GnRH', 94, 96, 0, 96, 58, '60,42', '61,70'], ['ESTAÇÃO DE MONTA ' + ano + ' (VACAS C/ CL)', 109, 109, 0, 109, 66, '60,55', '60,55'], ['SEM PROTOCOLO', 6, 6, 1, 5, 3, '60,00', '60,00'],
          ['ESTAÇÃO DE MONTA ' + ano + ' (VACAS S/ CL)', 58, 58, 0, 58, 32, '55,17', '55,17'], ['ESTAÇÃO DE MONTA ' + ano + ' (VACAS S/ CL) - GnRH', 59, 68, 0, 68, 32, '47,06', '54,24'], ['ESTAÇÃO DE MONTA ' + ano + ' (NOVILHAS S/ CL) - GnRH', 237, 330, 60, 270, 94, '34,81', '42,34'],
          ['ESTAÇÃO DE MONTA ' + ano + ' (NOVILHAS C/ CL) - GnRH', 195, 251, 87, 164, 62, '37,80', '39,24'], ['ESTAÇÃO DE MONTA ' + ano + ' (NOVILHAS C/ CL)', 168, 169, 0, 169, 58, '34,32', '34,52'], ['ESTAÇÃO DE MONTA ' + ano + ' (NOVILHAS S/ CL)', 142, 142, 0, 142, 48, '33,80', '33,80']], TOT);
        const p4 = RT('TX. PRENHEZ/CONCEPÇÃO POR TOURO', ['TOURO', ...CAB], REL_TOUROS.map(t => [t[0], t[1], t[2], t[3], t[4], t[5], pc(t[4] ? 100 * t[5] / t[4] : 0), pc(t[1] ? 100 * t[5] / t[1] : 0)]), TOT);
        const p5 = RT('POR IATF', ['IATF', 'INSEM', 'S/DG', 'PERDAS', 'IA DIAG', 'PRENHES', 'FÊMEA DIAG', 'TX. PRENHEZ', 'S/DG', 'IA DIAG', 'PERDAS', 'PRENHES', 'TX. PRENHEZ', 'PERDAS'],
            [['1º IA', 729, 22, 13, 704, 305, 704, '43,32', 12, 0, 16, 293, '0,00', 0], ['2º IA', 395, 46, 44, 317, 146, 317, '46,06', 7, 0, 0, 158, '0,00', 0], ['3º IA', 105, 32, 91, 0, 0, 0, '0,00', 0, 0, 0, 2, '0,00', 0]],
            ['TOTAL', '1.229', 100, 148, '1.021', 451, 704, '64,06', 19, 0, 16, 453, '64,35', 0], [['', 2], ['DG INICIAL', 6], ['DG FINAL', 5], ['PÓS DG FINAL', 1]])
          + '<div class="wb-rel-filtros"><h5>Filtros adicionais</h5><p><b>Propriedade:</b> ' + FAZ[st.faz].n + '</p><p><b>Raça Matriz:</b> -</p><p><b>Raça Touro:</b> -</p><p><b>Inseminador:</b> -</p></div>';
        const p6 = '<div class="wb-rel-leg"><h5>Legendas</h5><h6>RESULTADOS DIAGNÓSTICO INICIAL</h6><p><b>FÊMEAS</b> – Qtde de fêmeas inseminadas.</p><p><b>INSEM</b> – Qtde de inseminações realizadas.</p><p><b>S/DG</b> – Fêmeas com cobertura servida sem realização de DG, perda ou parto, ativas na fazenda.</p>'
          + '<p><b>DIAG</b> – Coberturas diagnosticadas para cálculo da Tx de Concepção: 1) Com DG Inicial; 2) Apenas DG Final; 3) Outros Resultados (morte embrionária, aborto, natimorto, descartado e vivo).</p>'
          + '<p><b>PRENHES</b> – 1) Prenhes de IA; 2) Prenhes de IA Outros; 3) Prenhes de Repasse; 4) Prenhes Desconhecida (cobertura MC com “Touro Desconhecido” sem IA posterior).</p><p><b>TX. CONCEP</b> – Cálculo: PRENHES / IA DIAG.</p><p><b>TX. PRENHEZ</b> – Cálculo: PRENHES / FÊMEA DIAG.</p>'
          + '<h6>TAXA PRENHEZ/TAXA CONCEPÇÃO - PERÍODO TOTAL</h6><p><b>SEM DG</b> – Não houve realização de diagnóstico em momento algum.</p><p><b>DIAG</b> – Coberturas com diagnóstico de prenhez no período (exceção: morte embrionária, abortos e partos, mesmo sem DG).</p>'
          + '<h6>RESULTADOS DIAGNÓSTICO FINAL</h6><p><b>S/DG</b> – Sem diagnóstico no período do DG Final.</p><p><b>PERDAS</b> – DG negativo após DG positivo, aborto, morte embrionária e morte de gestante no período do DG Final.</p><p><b>PRENHES</b> – Diagnóstico positivo no período do DG Final (exceção: parto com vivo, natimorto ou descartado).</p></div>';
        return [relPag(1, ['RESULTADOS DIAGNÓSTICO INICIAL'], p1, per), relPag(2, ['TAXA PRENHEZ/TAXA CONCEPÇÃO', 'PERÍODO TOTAL'], p2h, per), relPag(3, null, p3, per), relPag(4, null, p4, per), relPag(5, ['RESULTADOS DIAGNÓSTICO FINAL'], p5, per), relPag(6, null, p6, per)].join(''); };
      const abreRelatorio = () => { const h = new Date(); REL_DATA = p2d(h.getDate()) + '/' + p2d(h.getMonth() + 1) + '/' + h.getFullYear() + ' ' + p2d(h.getHours()) + ':' + p2d(h.getMinutes());
        const v = $('[data-wb-pdf]'); v.querySelector('.wb-pdf-pags').innerHTML = relHtml(); v.querySelector('[data-pdf-nome]').textContent = 'Resumo_Estacao_Monta.pdf'; v.querySelector('[data-pdf-tot]').textContent = '6'; v._zoom = 1; v.style.setProperty('--z', 1); v.querySelector('[data-pdf-z]').textContent = '100%';
        v.querySelector('[data-pdf-pg]').textContent = '1'; v.classList.add('is-aberto'); v.querySelector('.wb-pdf-area').scrollTop = 0; };
      const p2d = n => String(n).padStart(2, '0');
      const carregaTela = (fn, ms) => { const c = $('[data-wb-load]'); c.classList.add('is-on'); setTimeout(() => { c.classList.remove('is-on'); fn(); }, ms || 800); };
      /* lista INSEMINAÇÕES (link Inseminadas do box Aptas) */
      const VETS = ['PAULO RAMOS', 'MARIA CLARA', 'MARCOS VIANA'];
      const abreInseminacoes = n => { const tot = Math.max(1, n || 729), lotes = ['FP-03', 'FP-24', 'FP-03', 'FP-03', 'FP-05', 'FP-03', 'FP-05', 'FP-05', 'FP-05', 'FP-03'], tr = ['MORRO AZUL 0817', 'PRIMAVERA 0563', 'TRÊS BARRAS 0350', 'TRÊS BARRAS 0350', 'ÁGUA LIMPA 0219', 'TRÊS BARRAS 0350', 'ÁGUA LIMPA 0219', 'TRÊS BARRAS 0350', 'BURITI 0318', 'PRIMAVERA 0563'];
        const linhas = [...Array(Math.min(tot, 400))].map((_, i) => { const r = semente('ins' + i)(1), pos = i % 10 > 1 || r > .5, dt = ['05/12/2025', '06/12/2025', '24/10/2025', '25/10/2025'][i % 4];
          return ['A' + String(4 + i * 4 + (i % 3)).padStart(4, '0'), 'NELORE', 73 + (i % 3 === 0 ? 1 : 0), i % 10 === 7 ? 'DOADORA' : 'REPRODUÇÃO', ['NOVILHA', 'PRIMÍPARA', 'PRIMÍPARA', 'PRIMÍPARA', 'NOVILHA'][i % 5], i % 10 === 4 ? 'PARIDA' : 'SOLTEIRA', lotes[i % 10], dt, tr[i % 10],
            pos ? 'GESTANTE' : 'VAZIA', (i % 10 === 3 ? '25/11/2025' : i % 10 === 5 ? '24/03/2026' : '10/01/2026') + ' - ' + VETS[i % 10 === 3 ? 1 : i % 10 === 5 ? 2 : 0] + ' - ' + (pos ? 'POSITIVO' : 'NEGATIVO')]; });
        const m = modal('', '<header>Inseminações<button type="button" class="wb-x" data-wb="fmodal" aria-label="Fechar">×</button></header><div class="wb-dlg-corpo"><div data-wb-lista></div></div><footer><button type="button" class="wb-fechar" data-wb="fmodal">FECHAR</button></footer>');
        m._dados = {cols: ['ID Usual', 'Raça', 'Idade (Meses)', 'Tipo', 'Ordem', 'Estado', 'Lote EM', 'Data cobertura', 'Touro', 'Resultado', 'Último Exame'], linhas, pag: 1, q: '', total: tot}; desenhaLista(m); };
      /* Prenhez 60 Dias (igual ao vídeo: Novilha, Primípara e Total) */
      const abreP60 = () => { const f = st.fil.p60 || {}, k = K() * RF('p60') * (f.raca && f.raca !== 'Todas' ? .82 : 1) * (f.estado && f.estado !== 'Todos' ? .6 : 1), r = x => Math.round(x * k);
        const L = [['Novilha', r(439), r(108), r(44), r(501)], ['Primípara', r(37), r(37), r(15), r(58)]], T = ['Total', ...[1, 2, 3, 4].map(j => L.reduce((a, l) => a + l[j], 0))];
        const row = (l, tot) => '<tr' + (tot ? ' class="wb-total"' : '') + '><td>' + l[0] + '</td><td>' + l[1] + '</td><td>' + l[2] + '</td><td>' + l[3] + '</td><td>' + pc(100 * l[3] / Math.max(1, l[2])) + '</td><td>' + l[4] + '</td><td>' + l[2] + '</td><td>' + pc(100 * l[3] / Math.max(1, l[2])) + '</td></tr>';
        modal('wb-dlg--medio', '<header>Prenhez 60 Dias<button type="button" class="wb-x" data-wb="fmodal" aria-label="Fechar">×</button></header><div class="wb-dlg-corpo"><div class="wb-caixa wb-p60" data-box="p60">' + ferr('p60', (st.atu.p60 ? '0' : '1137') + ' d', ['ref', 'fil'])
          + '<h5>Prenhas Primeiros Dias por Categoria ' + I('prenhez60') + '</h5><table class="wb-tab wb-tab--cat wb-tab--p60"><thead><tr><th>Categorias</th><th>Quantidade Fêmeas ' + I('q') + '</th><th>Fêmeas Diagnosticadas ' + I('q') + '</th><th>Prenhas ' + I('q') + '</th><th>Taxa de Prenhez ' + I('q') + '</th><th>Serviços ' + I('q') + '</th><th>Serviços com DG ' + I('q') + '</th><th>Taxa de Concepção IA ' + I('q') + '</th></tr></thead><tbody>'
          + L.map(l => row(l)).join('') + row(T, 1) + '</tbody></table></div></div><footer><button type="button" class="wb-fechar" data-wb="fmodal">FECHAR</button></footer>'); };
      /* ---------------- render ---------------- */
      const ABAS_DASH = {reprodutivo: () => bxResumo() + bxAptas() + bxDias() + bxIA() + bxPartos() + bxEstoque() + bxDescarte() + bxDesmame() + bxMonit() + bxAtiv(),
                         confinamento: confDash,
                         producao: prodDash, zoossanitario: zooDash};
      const MIG = {resumoEM: 'Resumo Estação de Monta', partos: 'Partos', aptas: 'Aptas', estmonta: 'Estação Monta'};
      const render = () => {
        $$('[data-wb-aba]').forEach(b => b.classList.toggle('is-ativa', b.dataset.wbAba === st.aba));
        $$('[data-wb-escopo]').forEach(b => b.classList.toggle('is-ativa', b.dataset.wbEscopo === st.escopo));
        $('[data-wb-faz]').textContent = FAZ[st.faz].n;
        tela.classList.toggle('is-pagina', st.pag !== 'dash');
        if(st.pag !== 'dash'){ const PG = {resumoEM: pgResumoEM, aptas: pgAptas, estmonta: pgEstMonta, lote: pgLote, partos: pgPartos, ...PG_PROD};
          const html = st.carregando ? '<div class="wb-car" style="height:30cqw"><i></i><i></i><i></i></div>' : (PG[st.pag] || pgPartos)();
          $('[data-wb-mig]').innerHTML = migTexto(); const mx = $('[data-wb-migx]'); mx.innerHTML = migExtra(); $('.wb-migalha .wb-ajudalink').style.display = mx.innerHTML ? 'none' : '';
          corpo.innerHTML = html; return; }
        const f = ABAS_DASH[st.aba];
        if(!f){ const nome = $('[data-wb-aba="' + st.aba + '"]').textContent;
          corpo.innerHTML = st.carregando ? '<div class="wb-car" style="height:30cqw"><i></i><i></i><i></i></div>' : '<div class="wb-grade">' + ['Indicadores', 'Resumo', 'Movimentação'].map((t, i) => '<div class="wb-box' + (i === 2 ? ' wb-box--3' : '') + '"><div class="wb-ferr">' + IC.ref.replace('<svg', '<svg style="width:.8cqw;height:.8cqw"') + '</div><h4>' + nome + ' — ' + t + '</h4><p class="wb-sub">&nbsp;</p><div class="wb-vazio">Sem dados para exibir</div></div>').join('') + '</div>'; return; }
        corpo.innerHTML = (st.aba === 'confinamento' ? subabas() : '') + '<div class="wb-grade">' + f() + '</div>';
      };
      const carrega = (fn, alvo) => { fecharTudo(); if(fn) fn(); if(alvo) st.boxCarregando = alvo; else st.carregando = true; render();
        setTimeout(() => { st.carregando = false; st.boxCarregando = ''; render(); }, alvo ? 450 : 650); };

      /* ---------------- popovers, modais, toast ---------------- */
      const toast = msg => { const t = $('[data-wb-toast]'); t.textContent = msg; t.classList.add('is-visivel'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('is-visivel'), 2200); };
      const fecharPops = () => $$('.wb-pop').forEach(p => p.remove());
      const fecharTudo = () => { fecharPops(); $$('.wb-menu, .wb-drop').forEach(x => x.classList.remove('is-aberto')); $$('.wb-top > button').forEach(x => x.classList.remove('is-aberto')); };
      const posPop = (pop, ref, alinha) => { tela.appendChild(pop); pop.classList.add('is-aberto'); const T = tela.getBoundingClientRect(), R = ref.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
        let x = alinha === 'esq' ? R.left - T.left : R.right - T.left - w, y = R.bottom - T.top + 4;
        x = Math.max(6, Math.min(x, T.width - w - 6)); if(y + h > T.height - 6) y = Math.max(6, R.top - T.top - h - 4);
        pop.style.left = x + 'px'; pop.style.top = y + 'px'; pop.classList.add('is-aberto'); };
      const sel = (nome, ops, v) => '<select data-f="' + nome + '">' + ops.map(o => '<option' + (o === v ? ' selected' : '') + '>' + o + '</option>').join('') + '</select>';
      const dat = (rot, v) => '<div><label>' + rot + '</label><div style="display:flex;align-items:center;gap:.3cqw"><input type="text" value="' + (v || '') + '" style="flex:1">' + IC.cal.replace('<svg', '<svg style="width:.9cqw;height:.9cqw"') + '</div></div>';
      const FILTROS = {
        resumo: f => '<label>Estação de Monta *</label>' + sel('em', Object.keys(EMS), st.em) + '<label>Propriedades</label>' + sel('prop', ['Desta fazenda', 'Todas as fazendas'], st.escopo === 'todas' ? 'Todas as fazendas' : 'Desta fazenda'),
        ia: f => '<label>Estação de Monta *</label>' + sel('em', Object.keys(EMS), st.em) + '<label>Raça</label>' + sel('raca', ['Todas', 'NELORE', 'ANGUS', 'BRANGUS'], f.raca),
        aptas: f => '<label>Dias de descanso pós-parto</label><input type="text" value="' + (f.descanso || 40) + '" data-f="descanso">' + '<label>Estação de Monta</label>' + sel('em', Object.keys(EMS), st.em),
        partos: f => '<div class="wb-duas">' + dat('Período (De)', '08/2024') + dat('Período (Até)', '05/2025') + '</div><label class="wb-ck"><input type="checkbox" checked style="accent-color:#2e7d32"> Considerar Matrizes de Compra</label>',
        estoque: f => '<label>Propriedades</label><input type="text" value="' + FAZ[st.faz].n + '"><label>Raça</label>' + sel('raca', ['Todas', 'NELORE', 'ANGUS', 'BRANGUS'], f.raca) + '<label>Tipo</label>' + sel('tipo', ['Todos', 'Reprodução', 'Receptora', 'Doadora'], f.tipo)
          + '<label>Novilhas com Idade superior a (meses)</label><input type="text" value="16"><div style="font-weight:700;font-size:.82cqw;margin-top:.6cqw">Novilha precoce</div><div class="wb-duas">' + dat('Nascimento (De)') + dat('Nascimento (Até)') + '</div>'
          + '<label class="wb-ck"><input type="checkbox" checked style="accent-color:#2e7d32"> Considerar Matrizes de Compra</label><div class="wb-duas">' + dat('Compra (De)') + dat('Compra (Até)') + '</div>',
        desmame: f => '<div class="wb-duas">' + dat('Desmame (De)', '02/2025') + dat('Desmame (Até)', '10/2025') + '</div>' + '<label>Raça</label>' + sel('raca', ['Todas', 'NELORE', 'ANGUS', 'BRANGUS'], f.raca),
        ativ: f => '<div class="wb-rapido"><button type="button" data-wb="rapido" data-mult=".004" data-per="Hoje">Hoje</button><button type="button" data-wb="rapido" data-mult=".03" data-per="Últimos 7 dias">7 Dias</button><button type="button" data-wb="rapido" data-mult=".11" data-per="Últimos 30 dias">Mês</button></div><div class="wb-duas">' + dat('Período (De)', '07/03/2025') + dat('Período (Até)', '28/11/2026') + '</div>',
        pest: f => '<div class="wb-duas">' + dat('Período (De)', '28/10/2026') + dat('Período (Até)', '28/11/2026') + '</div>', pcons: f => '<div class="wb-duas">' + dat('Período (De)', '17/04/2025') + dat('Período (Até)', '28/11/2026') + '</div>',
        pfaixa: f => '<label>Data</label><input type="text" value="31/12/2025"><label>Tipo</label>' + sel('tipo', ['Engorda e reprodução', 'Engorda', 'Reprodução'], f.tipo), ppes: f => '<div class="wb-duas">' + dat('Período (De)', '28/11/2026') + dat('Período (Até)', '28/11/2026') + '</div>',
        pvend: f => '<div class="wb-duas">' + dat('Período (De)', '01/01/2026') + dat('Período (Até)', '31/12/2026') + '</div>'};
      const abreFiltro = (bt, key) => { fecharPops(); const f = st.fil[key] || {}, pop = document.createElement('div'); pop.className = 'wb-pop wb-pop--filtro'; pop.dataset.box = key;
        pop.innerHTML = '<header>Filtro</header><div class="wb-pc">' + (FILTROS[key] || CONF_FIL[key] || FIL_PROD[key] || (() => '<label>Período</label><input type="text" value="Últimos 12 meses">'))(f) + '</div><footer><button type="button" class="wb-bt wb-bt--cheio" data-wb="aplicar">Aplicar</button><button type="button" class="wb-bt" data-wb="limpar">Limpar</button><button type="button" class="wb-bt" data-wb="fpop">Fechar</button></footer>';
        posPop(pop, bt); };
      const MENUS = {resumo: ['Lotes E.M', 'Cronograma IATF', 'Manejo de IATF', 'Planejamento da E.M', 'Estoque Sêmen', 'Resumo Produção', 'Configura E.M. – IA', 'Exportar Dados Reprodutivos (View)', 'Estação Monta MC'],
        desmame: ['Lançamento de Desmame', 'Relatório de Desmame', 'Bezerros por Lote', 'Exportar Desmame (View)'], pest: ['Por categoria', 'Por categoria e segmentos', 'Por categoria e custos', 'Por categoria analítico', 'Estoque por fazendas', 'Relatório de Listagem Animal', 'Gerador de Relatórios'],
        pcons: ['Monitoramento Diário de Tratos', 'Produção e Custos por Pastos', 'Produção e Custos Por Animal', 'Planilha de Fornecimento de Trato'], ppes: ['Lançar Pesagem', 'Relatório de Pesagens', 'Curva de Crescimento'], pvend: ['Análise de Resultado de Vendas', 'Relatório Venda de Animais']};
      const abreMenuBox = (bt, key) => { fecharPops(); const pop = document.createElement('div'); pop.className = 'wb-pop wb-pop--menu';
        pop.innerHTML = (MENUS[key] || CONF_MEN[key] || ['Exportar']).map(m => MENU_PG[m] ? '<button type="button" data-wb="pagina" data-pg="' + MENU_PG[m] + '">' + m + '</button>' : '<button type="button" data-wb="toast" data-msg="Abrindo «' + m + '»">' + m + '</button>').join(''); posPop(pop, bt); };
      const POPS = {
        femeas: n => [['IATF', .78], ['IA Convencional', .17], ['Repasse', .05]], prenhez: n => [['Prenhez IA', .86], ['Prenhez Repasse', .14]], taxaprenhez: n => [['Novilhas', .29], ['Primíparas', .23], ['Multíparas', .48]],
        insem: n => [['Inseminadas', 1], ['Protocoladas', null]], diag: n => [['DG Positivo', .86], ['DG Negativo', .14]], descarte: n => [['DG-', .41], ['DG+ | DG-', .59], ['Morte Embrionária', 0], ['Aborto', 0]], diagini: n => [['DG Inicial', 1], ['DG Final', 0], ['Outros Resultados', 0]],
        gestini: n => [['Prenhe IA', .842], ['Prenhe IA Outros', 0], ['Prenhe Repasse', 0], ['Prenhes Desconhecida', .158]],
        perdas: n => [['DG+ | DG-', 1], ['Morte Embrionária', 0], ['Aborto', 0], ['Morte de Gestante', 0]], perdasdg: n => [['DG+ | DG-', .4], ['Morte Embrionária', .3], ['Aborto', .2], ['Morte de Gestante', .1]],
        conceppop: n => [['Prenhe IA', 1], ['Prenhe IA Outros', 0]], perdasfim: n => [['DG+ | DG-', .6], ['Morte Embrionária', .2], ['Aborto', .1], ['Natimorto', 0], ['Descartado', .1], ['Morte de Gestante', 0]],
        l_insem: n => [['Inseminadas', 1], ['Protocoladas', null]], l_diag: n => [['Com DG Inicial', 1], ['Apenas com DG Final', 0], ['Sem DG, Outros Resultados', 0]],
        l_prenhe: n => [['Prenhes IA', 1], ['Prenhes IA Outros', 0], ['Prenhes Repasse', 0], ['Prenhes Desconhecida', 0]], l_perdas: n => [['DG+ | DG-', 1], ['Morte Embrionária', 0], ['Aborto', 0], ['Morte de Gestante', 0]],
        l_diagf: n => [['Apenas com DG Final', 1], ['Sem DG, Outros Resultados', 0]], l_prenheia: n => [['Prenhes IA', 1], ['Prenhes IA Outros', 0]], l_perdasf: n => [['DG+ | DG-', 1], ['Morte Embrionária', 0], ['Aborto', 0], ['Natimorto', 0], ['Descartado', 0], ['Morte de Gestante', 0]],
        femeas: n => { const d = D(); return [['Fêmeas Inseminadas', String(n)], ['Fêmeas Protocoladas', String(Math.round(n * 1.003))], ['IA / Fêmeas', p2(d.ins / Math.max(1, d.fem))]]; },
        femprenhez: n => { const a = Math.round(n * .873), dz = n - a, d60 = Math.min(dz, Math.round(dz * .06)), lin = (t, v) => '<tr><td>' + lk(t, 'femprenhez', 0, v[2]) + '</td>' + v.map((x, i) => '<td>' + c(x, i === 2 ? 'v' : 'b') + '</td>').join('') + '</tr>';
          return '<table class="wb-tab"><thead><tr><th>Itens</th><th>60 Dias</th><th>&gt; 60 Dias</th><th>Total</th></tr></thead><tbody>' + lin('Prenhe IA', [0, a, a]) + lin('Prenhe Repasse', [0, 0, 0]) + lin('Prenhe Touro Desconhecido', [d60, dz - d60, dz])
            + '<tr class="wb-total"><td>' + lk('Total', 'femprenhez', 0, n) + '</td><td>' + c(d60, 'p') + '</td><td>' + c(n - d60, 'p') + '</td><td>' + c(n, 'v2') + '</td></tr></tbody></table>'; },
        taxaprenhez: n => { const d = D(), tx = Math.min(99.9, 100 * d.pren / Math.max(1, d.fem - d.semres)), ia = tx * .873, dz = tx - ia, lin = (t, v) => '<tr><td>' + lk(t, 'taxaprenhez', 0, 0) + '</td>' + v.map((x, i) => '<td>' + c(p2(x), i === 2 ? 'v' : 'b') + '</td>').join('') + '</tr>';
          return '<table class="wb-tab"><thead><tr><th>Itens</th><th>% 60 Dias</th><th>% &gt; 60 Dias</th><th>%</th></tr></thead><tbody>' + lin('Prenhe IA', [0, ia, ia]) + lin('Prenhe Repasse', [0, 0, 0]) + lin('Prenhe Touro Desconhecido', [.44, dz * 1.008, dz])
            + '<tr><td>' + lk('Fêmeas Diagnosticadas', 'diag', 0, d.diag) + '</td><td></td><td></td><td>' + c(d.diag, 'v') + '</td></tr></tbody></table>'; }, partospop: n => [['Parto Normal', .93], ['Parto Puxado', .05], ['Cesariana', .02]], nascidospop: n => [['Machos', .51], ['Fêmeas', .49]],
        desmamepop: n => [['Machos', .12], ['Fêmeas', .88]], cobpop: n => [['IA', .84], ['Repasse', .16]], nascpop: n => [['Partos', 1]], regpop: n => [['Cadastros incompletos', .5], ['Pesagens pendentes', .5]],
        entradapop: n => [['Compras', .6], ['Nascimentos', .2], ['Transferências', .15], ['Outras entradas', .05]], saidapop: n => [['Vendas', .86], ['Transferências', .1], ['Outras saídas', .04]]};
      const abreDrillPop = (bt, chave) => { fecharPops(); const n = +bt.dataset.n || 0, L = (POPS[chave] || POPS.insem)(n), pop = document.createElement('div');
        pop.className = 'wb-pop wb-pop--drill' + (bt.closest('[data-box="elotes"]') ? ' wb-pop--drill2' : '') + (typeof L === 'string' ? ' wb-pop--dtab' : '');
        if(typeof L === 'string'){ pop.innerHTML = L; posPop(pop, bt, 'esq'); return; }
        let resto = n; const ult = L.map(l => typeof l[1] === 'number').lastIndexOf(true);
        pop.innerHTML = L.map((l, i) => { if(l[1] == null) return '<div><span class="wb-pop-txt">' + l[0] + '</span><b>-</b></div>'; if(typeof l[1] === 'string') return '<div>' + lk(l[0], 'lista' + chave, 0, num0(l[1])) + '<b>' + l[1] + '</b></div>';
          const v = i === ult ? resto : Math.round(n * l[1]); resto -= v; return '<div>' + lk(l[0], 'lista' + chave, 0, Math.max(0, v)) + '<b>' + Math.max(0, v) + '</b></div>'; }).join('');
        posPop(pop, bt, 'esq'); };
      const modal = (cls, html) => { const m = $('[data-wb-modal]'); m.innerHTML = '<div class="wb-dlg ' + cls + '">' + html + '</div>'; m.classList.add('is-aberto'); return m; };
      const fecharModal = () => $('[data-wb-modal]').classList.remove('is-aberto');
      /* listas de animais (drill) */
      const RES = ['GESTANTE', 'VAZIA', 'GESTANTE', 'SERVIDA', 'SERVIDA', 'GESTANTE'], OCO = ['REPASSADA - 03/12/2025', 'DG- DE REPASSE', 'DG+ DE REPASSE', '', '', ''];
      const COLS = {
        insem: ['ID Usual ⇅', 'Raça', 'Tipo', 'Data cobertura ⇅', 'Lote E.M.', 'Touro', 'DG Inicial ⓘ', 'DG Final ⓘ', 'Último DG ⓘ', 'Resultado ⓘ', 'Ocorrência ⓘ'],
        partos: ['Id. usual', 'Raça', 'Data da Cob', 'Tipo Cob', 'Touro', 'Data DG', 'Data Prevista', 'Data Parto', 'Gestação', 'Cria', 'Sexo', 'Peso Nasc', 'Sit no Parto', 'Sit da Cria'],
        descanso: ['ID Usual', 'Raça', 'Ordem', 'Último Parto', 'Dias em Descanso', 'Lote', 'Pasto'],
        estoque: ['ID Usual', 'Raça', 'Categoria', 'Situação', 'Estado', 'Nascimento', 'Pasto'], venda: ['ID Usual', 'Sexo', 'Peso (Kg)', 'Data Venda', 'Destino']};
      const TIPO = d => /parto|nascido|anascer|aparir|morte|nasc/.test(d) ? 'partos' : /descanso|dg30|ainseminar/.test(d) ? 'descanso' : /estoque|descarte|pesagem|entrada|saida/.test(d) ? 'estoque' : /venda/.test(d) ? 'venda' : 'insem';
      const TITULOS = {femeas: 'Inseminações', insem: 'Inseminações', prenhez: 'Fêmeas Prenhes', semres: 'Sem Resultados', perdas: 'Perdas Gestacionais', descanso: 'Fêmeas Descanso', descanso40: 'Descanso > 40 dias', dg30: 'Diagnósticos > 30 dias',
        ainseminar: 'Fêmeas a Inseminar', anascer: 'Bezerros a Nascer', nascidos: 'Previsão Total Nascimentos', aparir: 'Fêmeas a Parir', morte: 'Morte de Gestante', estoque: 'Estoque de Reprodutores', descarte: 'Estoque de Descartadas',
        adesmamar: 'Bezerros a Desmamar', desmame: 'Desmame', concepcao: 'Concepção IA', taxaprenhez: 'Taxa de Prenhez', venda: 'Vendas', pesagem: 'Pesagens', diag: 'Diagnósticos', femprenhez: 'Fêmeas Prenhes', perdasfim: 'Perdas Final', l_insem: 'Inseminações', l_diag: 'Diagnósticos', l_prenhe: 'Fêmeas Prenhes', l_perdas: 'Perdas Gestacionais', l_diagf: 'Diagnósticos - DG Final', l_prenheia: 'Prenhes IA', l_perdasf: 'Perdas Final', diagini: 'DG Inicial', gestini: 'Gestantes - DG Inicial', descarte2: 'Descartes'};
      const linha = (tp, i) => { const id = (tp === 'partos' ? 'MB' : 'BF') + String(101 + i).padStart(3, '0'), r = ['NE', 'NE', 'AN', 'NE', 'BR'][i % 5], d2 = String(1 + (i * 7) % 28).padStart(2, '0');
        if(tp === 'insem') return [id, r, 'REPR', '03/' + '11/2025', LOTES[i % 4], TOUROS[i % 5], i % 6 === 0 ? '05/01/2026 - POSITIVO' : i % 6 === 1 ? '-' : '', '', i % 6 === 0 ? '05/01/2026 - POSITIVO' : '', RES[i % 6], OCO[i % 6]];
        if(tp === 'partos') return [id, r, d2 + '/11/2025', i % 4 ? 'IA' : 'MC', TOUROS[i % 5], '05/01/2026', d2 + '/08/2026', '', '', '', '', '', '', ''];
        if(tp === 'descanso') return [id, r, ['Primípara', 'Multípara', 'Secundípara'][i % 3], d2 + '/09/2025', 40 + (i * 13) % 90, LOTES[i % 4], PASTOS[i % 6]];
        if(tp === 'venda') return [id, i % 2 ? 'Fêmea' : 'Macho', pc(480 + (i * 37) % 90), d2 + '/08/2026', 'FRIGORÍFICO MODELO'];
        return [id, r, ['Novilha', 'Primípara', 'Multípara'][i % 3], ['Prenha', 'Servida', 'Vazia'][i % 3], ['Parida', 'Solteira'][i % 2], d2 + '/0' + (1 + i % 9) + '/2022', PASTOS[i % 6]]; };
      const abreLista = (chave, n) => { const base = chave.replace(/^lista/, ''), tp = TIPO(base), cols = COLS[tp], total = Math.max(0, Math.min(n == null || isNaN(n) ? 30 : n, 300)), linhas = [...Array(total)].map((_, i) => linha(tp, i));
        const tit = TITULOS[base] || 'Detalhamento', exp = tp === 'partos' ? '<button type="button" class="wb-exp" data-wb="toast" data-msg="Arquivo Excel gerado">' + IC.dl + ' Exportar Excel</button>' : '';
        const m = modal('', '<header>' + tit + exp + '<button type="button" class="wb-x" data-wb="fmodal" aria-label="Fechar">×</button></header><div class="wb-dlg-corpo"><div class="wb-busca"><input type="text" placeholder="Pesquisa rápida em: ' + (tp === 'partos' ? 'Id. usual' : 'ID Usual') + '" data-wb-busca>' + IC.lupa + '</div><div data-wb-lista></div></div><footer><button type="button" class="wb-fechar" data-wb="fmodal">FECHAR</button></footer>');
        m._dados = {cols, linhas, pag: 1, q: ''}; desenhaLista(m); };
      const desenhaLista = m => { const D = m._dados, L = D.linhas.filter(l => !D.q || l[0].toLowerCase().includes(D.q)), np = Math.max(1, Math.ceil(L.length / 10)); D.pag = Math.min(D.pag, np);
        const pg = L.slice((D.pag - 1) * 10, D.pag * 10);
        m.querySelector('[data-wb-lista]').innerHTML = '<table class="wb-tab wb-tab--lista"><thead><tr>' + D.cols.map(c => '<th>' + c + '</th>').join('') + '</tr></thead><tbody>'
          + (pg.length ? pg.map(l => '<tr>' + l.map(v => '<td>' + v + '</td>').join('') + '</tr>').join('') : '<tr><td colspan="' + D.cols.length + '" style="background:#fff;padding-left:6.5cqw">Não existem dados a serem exibidos</td></tr>') + '</tbody></table>'
          + (L.length ? '<div class="wb-pag"><button type="button" class="wb-seta-pag" data-wb="pg" data-p="1">«</button><button type="button" class="wb-seta-pag" data-wb="pg" data-p="' + Math.max(1, D.pag - 1) + '">‹</button>'
            + [...Array(np)].map((_, i) => i + 1).filter(p => Math.abs(p - D.pag) <= 2).map(p => '<button type="button" data-wb="pg" data-p="' + p + '"' + (p === D.pag ? ' class="is-sel"' : '') + '>' + p + '</button>').join('')
            + '<button type="button" class="wb-seta-pag" data-wb="pg" data-p="' + Math.min(np, D.pag + 1) + '">›</button><button type="button" class="wb-seta-pag" data-wb="pg" data-p="' + np + '">»</button></div><p class="wb-pag-n">' + (D.total && !D.q ? D.total : L.length) + ' registros</p>' : ''); };
      const abrePrenhez60 = () => { const k = K(), L = [['Novilha Precoce', 1053, 1051, 703, 1916, 1588], ['Novilha', 553, 542, 254, 970, 868], ['Primipara', 1025, 926, 688, 1549, 1252], ['Secundipara', 280, 256, 176, 410, 337], ['Multipara', 3163, 2934, 2122, 4684, 3801]]
          .map(l => [l[0], ...l.slice(1).map(x => Math.round(x * k * .96))]);
        const T = [1, 2, 3, 4, 5].map(j => L.reduce((a, l) => a + l[j], 0)), row = (l, tot) => '<tr' + (tot ? ' class="wb-total"' : '') + '><td>' + l[0] + '</td><td>' + l[1] + '</td><td>' + l[2] + '</td><td>' + l[3] + '</td><td>' + pc(100 * l[3] / Math.max(1, l[2])) + '</td><td>' + l[4] + '</td><td>' + l[5] + '</td><td>' + pc(100 * l[3] / Math.max(1, l[5])) + '</td></tr>';
        modal('wb-dlg--medio', '<header>Prenhez 60 Dias<button type="button" class="wb-x" data-wb="fmodal" aria-label="Fechar">×</button></header><div class="wb-dlg-corpo"><div class="wb-caixa"><div class="wb-ferr"><span>1605 d</span>' + IC.ref.replace('<svg', '<svg style="width:.8cqw;height:.8cqw"') + IC.fil.replace('<svg', '<svg style="width:.8cqw;height:.8cqw"') + '</div><h5>Prenhas Primeiros Dias por Categoria ' + I('prenhez60') + '</h5>'
          + '<table class="wb-tab wb-tab--cat"><thead><tr><th>Categorias</th><th>Quantidade Fêmeas ' + I('q') + '</th><th>Fêmeas Diagnosticadas ' + I('q') + '</th><th>Prenhas ' + I('q') + '</th><th>Taxa de Prenhez ' + I('q') + '</th><th>Serviços ' + I('q') + '</th><th>Serviços com DG ' + I('q') + '</th><th>Taxa de Concepção IA ' + I('q') + '</th></tr></thead><tbody>'
          + L.map(l => row(l)).join('') + row(['Total', ...T], 1) + '</tbody></table></div></div><footer><button type="button" class="wb-fechar" data-wb="fmodal">FECHAR</button></footer>'); };
      const abreFazendas = () => { const m = modal('wb-dlg--faz', '<header>Escolha uma fazenda para administrar<button type="button" class="wb-x" data-wb="fmodal" aria-label="Fechar">×</button></header><div class="wb-dlg-corpo" style="background:#fff">'
          + '<div style="display:flex;gap:1.2cqw;align-items:center"><div class="wb-busca" style="flex:1;margin:0"><input type="text" placeholder="Pesquisa rápida em Nome, Razão social, Abreviatura e Exploradores" data-wb-buscafaz>' + IC.lupa + '</div><div style="text-align:center;color:#3e5d36;font-size:.76cqw">' + IC.fil.replace('<svg', '<svg style="width:.6cqw;height:.6cqw"') + ' Filtros avançados<br><small>+ Exibir</small></div></div>'
          + '<table class="wb-tab wb-tab--lista" style="margin-top:.6cqw"><thead><tr><th>Nome</th><th>Razão social</th><th>INCRA / NIRF / CNPJ</th><th>Proprietário/Cliente</th></tr></thead><tbody data-wb-fazlista>'
          + FAZ.map((f, i) => '<tr class="is-clicavel" data-wb="escolhefaz" data-i="' + i + '"><td>' + f.n + '</td><td>' + f.rs + '</td><td>' + f.doc + '</td><td>' + f.dono + '</td></tr>').join('') + '</tbody></table>'
          + '<div class="wb-pag"><button type="button" class="wb-seta-pag">«</button><button type="button" class="wb-seta-pag">‹</button><button type="button" class="is-sel">1</button><button type="button" class="wb-seta-pag">›</button><button type="button" class="wb-seta-pag">»</button></div><p class="wb-pag-n">' + FAZ.length + ' registros</p></div>'); };
      const abreBusca = () => { abreLista('estoque', 30); const m = $('[data-wb-modal]'); m.querySelector('header').firstChild.textContent = 'Busca de Animais'; };
      /* ajuda */
      const AJ = {
        perdas: '<h6>Perdas Gestacionais:</h6>Consideramos como Perdas de IA, Repasse ou MC com “Touro Desconhecido”, as Perdas que ocorreram até a data final do período do DG Final, são elas:<ul><li>DG+ | DG-</li><li>Morte Embrionária</li><li>Aborto</li><li>Morte de Gestante</li></ul><b>• Quantidade:</b> consideramos as situações listadas acima.<br><b>• Previsão:</b> considerando as diversas situações de perdas, % prevista de perdas que podem ocorrer. Valor informado nas configurações da Estação de Monta, aba Projeção.<br><br><b>• Como comparar com o MB Desktop:</b> não comparável com o Desktop. Na Web, M. Emb., Aborto e Morte de Gestante só são contabilizados como Perdas Gestacionais caso ocorram antes da Data Final do período do DG Final.',
        femeas: '<h6>Fêmeas Inseminadas:</h6><b>• Previsão:</b> quantidade de fêmeas previstas para inseminar na estação de monta. Valor informado nas configurações da Estação de Monta, aba Projeção.<br><b>• Quantidade:</b> quantidade de fêmeas que foram inseminadas no período.<br><br><b>• Como comparar com o MB Desktop:</b> selecione o menu Reprodução / Coberturas / Fêmeas Servidas e informe o mesmo período do Dashboard.',
        estacao: '<h6>Estação Monta:</h6>Informações de inseminações e diagnósticos de gestação da estação de monta selecionada, separadas por serviço (1ª a 5ª IA).<br><br><b>DG Inicial:</b> primeiro diagnóstico após o serviço.<br><b>DG Final:</b> diagnóstico realizado no período configurado para o DG final.',
        partos: '<h6>Partos:</h6><b>• Partos:</b> quantidade de fêmeas paridas no período.<br><b>• Bezerros Nascidos:</b> quantidade de crias nascidas, considerando gêmeos.<br><b>• Previsão Total Nascimentos:</b> nascidos + a nascer.<br><br><b>• Como comparar com o MB Desktop:</b> selecione o menu Reprodução / Partos e informe o mesmo período.'};
      Object.assign(AJ, AJ_PROD);
      const abreAjuda = k => { if(ajudaConf(String(k || ''))) return; k = String(k || '').replace(/pop$/, ''); k = {nascidos: 'partos', anascer: 'partos', morte: 'partos', insem: 'femeas', femprenhez: 'femeas', estoque: 'femeas', semres: 'perdas', ia: 'estacao', servicos: 'estacao', dgini: 'estacao', dgfim: 'estacao'}[k] || k; const a = $('[data-wb-ajuda]'), txt = AJ[k] || AJ[k === 'taxaprenhez' || k === 'prenhez' ? 'femeas' : k === 'partosper' ? 'partos' : ''] || '<h6>Ajuda do indicador</h6>Este indicador considera os registros da fazenda selecionada no período exibido no box. Use o filtro para alterar o período e a lupa para ver os animais.';
        a.querySelector('.wb-ajc').innerHTML = '<p><b>Comparação com o MB Desktop</b><br>Este indicador <b>não é comparável</b> com o MB Desktop.</p><p><b>Motivo:</b></p><ul><li><b>Web:</b> considera apenas os serviços de <b>fêmeas ativas na fazenda</b>.</li><li><b>Desktop:</b> considera os serviços de <b>fêmeas ativas e inativas</b>.</li></ul><hr><div class="is-destaque">' + txt + '</div><hr><p class="wb-cp">MultSoft © 2026</p>';
        a.classList.add('is-aberta'); };
      /* menu principal */
      const MENU = {'Gerenciamento de Tarefas': {Principal: ['Tarefas', 'Agenda de Manejos', 'Responsáveis']}, 'Estoque de Animais': {Principal: ['Entrada de Animais', 'Saída de Animais', 'Transferências', 'Inventário'], 'Relatórios e Consultas': ['Estoque Atual', 'Movimentação de Gado', 'Estoque por Localidade']},
        'Reprodução': {Principal: ['Estação de Monta', 'Coberturas', 'Diagnóstico de Gestação', 'Partos', 'Desmame'], 'Relatórios e Consultas': ['Fêmeas Servidas', 'Previsão de Partos', 'Resumo Estação de Monta']},
        'Reprodutivo IATF': {Principal: ['Protocolos', 'Lotes de IATF', 'Cronograma IATF', 'Manejo de IATF'], 'Relatórios e Consultas': ['Resultado por Protocolo', 'Resultado por Inseminador']},
        'Controle Ponderal': {Principal: ['Pesagens', 'Curva de Crescimento'], 'Relatórios e Consultas': ['Ganho de Peso', 'Pesagens por Período']}, 'Zoossanitário': {Principal: ['Vacinações', 'Tratamentos', 'Ocorrências'], 'Relatórios e Consultas': ['Calendário Sanitário']},
        'Taxa de Lotação e Tratos': {Principal: ['Lotação por Pasto', 'Tratos'], 'Relatórios e Consultas': ['Consumo por Retiro']},
        'Melhoramento Genético': {Principal: ['Importação de DEPs', 'Catálogo Animal', 'Selecionar Programa', 'Avaliação', 'Safras'], 'Importações': ['Biblioteca de touros', 'Biblioteca de avaliadores', 'Biblioteca de acasalamentos', 'Animais escolhidos para genotipagem', 'Medições'],
          'Relatórios e Consultas': ['Certificado CEIP', 'Exportação PMG', 'Exportação de Avaliações Genéticas', 'Avaliações Morfológicas - Geral', 'Precocidade de Novilhas - ANCP', 'Avaliações Genéticas'], Outros: ['Ajuste de RGN / RGD']},
        'Lab FIV': {Principal: ['Aspirações', 'Produção de Embriões']}, 'FIV': {Principal: ['OPU', 'Transferências', 'Estoque de Embriões']}, 'Confinamento': {Principal: ['Lotes de Confinamento', 'Fabricação de Ração', 'Fornecimento de Tratos', 'Leitura de Cocho'], 'Relatórios e Consultas': ['Consumo por Lote', 'Desempenho do Lote', 'Custo da Diária']},
        'Planejamento de Vendas': {Principal: ['Previsão de Vendas', 'Escalas de Abate']}, 'Gestão de Vendas': {Principal: ['Vendas', 'Romaneios']}, 'Gerenciamento de Contratos': {Principal: ['Contratos', 'Aditivos']}, 'CRM': {Principal: ['Clientes', 'Oportunidades']},
        'Financeiro': {Principal: ['Contas a Pagar', 'Contas a Receber', 'Fluxo de Caixa', 'Conciliação Bancária'], 'Relatórios e Consultas': ['DRE', 'Extrato por Conta']}, 'Estoque de Materiais': {Principal: ['Entradas', 'Saídas', 'Inventário']}, 'Contabilidade Rural': {Principal: ['Lançamentos', 'LCDPR']},
        'Custos Pecuários': {Principal: ['Rateios', 'Custo por Animal']}, 'Agrícola': {Principal: ['Safras', 'Talhões', 'Aplicações']}, 'Ativo Fixo / Maquinários': {Principal: ['Bens', 'Depreciação']}, 'Manutenção Preventiva': {Principal: ['Ordens de Serviço', 'Planos de Manutenção']},
        'Integração ERP': {Principal: ['Configuração', 'Monitor de Integração']}, 'Tabelas Básicas': {Principal: ['Raças', 'Pelagens', 'Localidades', 'Lotes', 'Responsáveis']}, 'Administração': {Principal: ['Usuários', 'Perfis de Acesso', 'Fazendas']}, 'Curral': {Principal: ['Rotinas de Manejo', 'Sincronização do App']},
        'Gestão por Mapas': {Principal: ['Mapas da Fazenda', 'Pastos']}, 'Comunicação Online ABCZ': {Principal: ['Comunicações', 'Pendências']}, 'Multdados': {Principal: ['Painéis', 'Exportações']}, 'SISBOV': {Principal: ['Identificações', 'Movimentações SISBOV', 'Vistorias']}};
      const desenhaSub = cat => { const s = $('.wb-menu section'), M = MENU[cat] || {};
        s.innerHTML = Object.entries(M).map(([t, its]) => '<div><h6>' + t + '</h6>' + its.map(x => '<button type="button" data-wb="toast" data-msg="Abrindo «' + x + '»">' + x + '</button>').join('') + '</div>').join('');
        $$('.wb-menu nav button').forEach(b => b.classList.toggle('is-sel', b.dataset.cat === cat)); };
      const MENU_CATS = ['Gerenciamento de Tarefas', 'Estoque de Animais', 'Reprodução', 'Controle Ponderal', 'Zoossanitário', 'Taxa de Lotação e Tratos', 'Melhoramento Genético', 'Lab FIV', 'FIV', 'Confinamento', 'Estoque de Materiais', 'Custos Pecuários', 'Tabelas Básicas', 'Administração', 'Curral', 'Comunicação Online ABCZ'];
      const montaMenu = () => { const m = $('.wb-menu'); m.querySelector('nav').innerHTML = '<input type="text" placeholder="Digite uma funcionalidade" data-wb-menubusca>' + MENU_CATS.map(c => '<button type="button" data-cat="' + c + '">' + c + '</button>').join(''); $('.wb-menu section').innerHTML = ''; };

      /* ---------------- filtros, menus e ajuda da Produção ---------------- */
      const rap = (t, m, per) => '<button type="button" data-wb="rapido" data-mult="' + m + '" data-per="' + per + '">' + t + '</button>';
      Object.assign(FILTROS, {
        pest: f => '<div class="wb-rapido">' + rap('Hoje', .05, 'Hoje') + rap('7 Dias', .3, 'Últimos 7 dias') + rap('Mês', 1, 'De 28/10/2026 até 27/11/2026') + '</div><div class="wb-duas">' + dat('Período De', '01/11/2026') + dat('Até', '27/11/2026') + '</div><label>Sistema de produção</label>' + sel('sis', ['Todos', 'Recria a pasto', 'Engorda a pasto', 'Confinamento'], f.sis),
        plot: f => '<label>Taxa de Lotação Máxima Para o Dashboard</label><input type="text" data-f="max" value="' + (f.max || '1') + '"><div style="font-size:.76cqw;margin-top:.7cqw">Período padrão para cálculo da média de UA/ha</div><div class="wb-duas"><div><label>Data Início</label><input type="text" data-f="ini" value="' + (f.ini || '09/11/2025') + '"></div><div><label>Data Fim</label><input type="text" data-f="fim" value="' + (f.fim || '27/11/2026') + '"></div></div>'
          + '<label>Apresentação dos Pesos Projetados</label>' + sel('pesos', ['Por UPA', 'Por Lote Alimentar'], f.pesos) + '<label>Considerar como área útil, áreas do tipo</label>' + sel('area', ['Pecuária', 'Pecuária e Agricultura', 'Integração Lavoura-Pecuária'], f.area),
        pcons: f => '<div class="wb-duas">' + dat('Período De', '01/01/2026') + dat('Até', '27/11/2026') + '</div>' + dat('Estoque em', '27/11/2026') + '<label class="wb-ck"><input type="checkbox" data-f="sem"' + (f.sem ? ' checked' : '') + ' style="accent-color:#2e7d32"> Exibir retiros sem animais</label><label>Insumos nutricionais</label><input type="text" data-f="ins" value="' + (f.ins || '') + '">',
        pfaixa: f => '<label>Data projetada</label><div style="display:flex;align-items:center;gap:.3cqw"><input type="text" data-f="data" value="' + (f.data || '27/11/2026') + '" style="flex:1">' + IC.cal.replace('<svg', '<svg style="width:.9cqw;height:.9cqw"') + '</div>',
        pfaixag: f => '<div class="wb-rapido"><button type="button" data-wb="projdias" data-d="30">+30 Dias</button><button type="button" data-wb="projdias" data-d="60">+60 Dias</button></div><label>Quantidade de dias</label><input type="text" data-f="dias" value="' + (f.dias || '') + '">',
        ppes: f => '<div class="wb-duas">' + dat('Período De', '01/07/2026') + dat('Até', '27/11/2026') + '</div>', pvend: f => '<div class="wb-duas">' + dat('Período De', '01/01/2026') + dat('Até', '27/11/2026') + '</div>',
        ptra: f => '<div class="wb-duas">' + dat('Período De', '01/05/2025') + dat('Até', '27/11/2026') + '</div>', pent: f => '<div class="wb-duas">' + dat('Período De', '01/01/2025') + dat('Até', '27/11/2026') + '</div>',
        pmor: f => '<div class="wb-duas">' + dat('Período De', '01/11/2026') + dat('Até', '27/11/2026') + '</div>', brus: f => '<label>Fornecedor</label><input type="text">', brel: f => '<label>Fornecedor</label><input type="text">'});
      Object.assign(MENUS, {pest: ['Por categoria', 'Por categoria e segmentos', 'Por categoria e custos', 'Por categoria analítico', 'Estoque por fazendas', 'Relatório de Listagem Animal', 'Gerador de Relatórios'],
        pcons: ['Monitoramento Diário de Tratos', 'Produção e Custos por Pastos', 'Produção e Custos Por Animal', 'Planilha de Fornecimento de Trato'],
        ppes: ['Relatório Últimas Pesagens', 'Estoque por animal com Pesagens', 'Relatório de Processamento de Animais'], pvend: ['Análise de Resultado de Vendas', 'Relatório Venda de Animais', 'Vendas por Destino', 'Exportar Vendas (View)'],
        brus: ['Entrada de Brincos', 'Baixa de Brincos', 'Relatório de Brincos'], brel: ['Entrada de Brincos Eletrônicos', 'Baixa de Brincos', 'Relatório de Brincos']});
      Object.assign(AJC, {
        pest: [['db', '<h6>DB Estoque de Animais</h6>Movimentação do rebanho no período filtrado: estoque inicial, entradas (compras, nascimentos, transferências e outras entradas), saídas (vendas, transferências e outras saídas), mortes e o saldo final.']],
        plot: [['db', '<h6>DB Taxa de Lotação</h6>Exibe a lotação atual em UA/ha (Unidade Animal por hectare) das áreas do tipo selecionado no filtro.<ul><li><b>Atual:</b> UA total / área útil na data;</li><li><b>Seta:</b> variação da lotação atual em relação à média do período padrão;</li><li><b>Animais sem localidade:</b> animais sem localidade definida, não considerados no cálculo;</li><li><b>Média:</b> média de UA/ha no período padrão configurado.</li></ul>O valor máximo do mostrador é configurado na engrenagem (Taxa de Lotação Máxima Para o Dashboard).']],
        pcons: [['db', '<h6>DB Consumo por Retiro Pasto</h6>Consumo de insumos nutricionais por setor (retiro), com a quantidade de animais, a oferta nutricional no período e a lotação em UA/ha.'], ['qtde', '<h6>Qtde animais</h6>Quantidade de animais no setor na data do estoque.'], ['kg', '<h6>Qtde (Kg)</h6>Total de insumos ofertados no período.'], ['cab', '<h6>Cab/dia</h6>Consumo médio por cabeça por dia.'], ['var', '<h6>%Var</h6>Variação do consumo em relação ao previsto.'], ['ua', '<h6>UA/ha</h6>Unidade Animal por hectare do setor.']],
        pfaixa: [['db', '<h6>DB Estoque por Faixa de Peso</h6>Quantidade de machos e fêmeas por faixa de peso (última pesagem projetada para a data), peso total em arrobas e valor do estoque.'], ['arroba', '<h6>Peso @</h6>Peso total da faixa em arrobas (Kg / 15).'], ['valor', '<h6>Valor estoque</h6>Peso @ multiplicado pela cotação da arroba cadastrada.']],
        pfaixag: [['db', '<h6>DB Estoque por Faixa de Peso (gráfico)</h6>Distribuição dos animais de engorda por faixa de peso. Use o botão ⏭ para projetar o rebanho em +30, +60 ou N dias, considerando o ganho médio diário. Passe o mouse sobre as barras para ver a quantidade e o peso médio.']],
        ppes: [['db', '<h6>DB Últimas Pesagens</h6>Animais de reprodução pesados no período, com peso médio, GMD (ganho médio diário desde a pesagem anterior) e GPD (ganho por dia de vida).']],
        pvend: [['db', '<h6>DB Vendas (Mês a Mês)</h6>Animais vendidos por mês, separados em machos, fêmeas e total, com a quantidade de animais com peso, peso médio, GMD e GPD.']], ptra: [['db', '<h6>DB Transferências (Mês a Mês)</h6>Animais transferidos entre fazendas por mês.']],
        pent: [['db', '<h6>DB Entradas (Mês a Mês)</h6>Entradas de animais por mês (compras, nascimentos e transferências), com quantidade, animais com peso e peso médio.']],
        brus: [['db', '<h6>DB Estoque de Brincos Usual</h6>Pedidos de brincos visuais: quantidade adquirida, utilizada, perdas, caixas e saldo.']], brel: [['db', '<h6>DB Estoque de Brincos Eletrônicos</h6>Pedidos de brincos eletrônicos: quantidade adquirida, utilizada, perdas, caixas e saldo.']]});
      AJC.pmor = AJC.cmor; ['venda', 'transf', 'entrada'].forEach(t => AJC[t] = [['pm', '<h6>Peso médio</h6>Média do peso dos animais com peso no mês.'], ['gmd', '<h6>GMD</h6>Ganho médio diário entre a penúltima e a última pesagem.'], ['gpd', '<h6>GPD</h6>Ganho de peso por dia de vida.']]);
      /* tooltip que segue o mouse */
      tela.addEventListener('mousemove', e => { const el = e.target.closest ? e.target.closest('[data-tip]') : null; if(!el){ TIP.classList.remove('is-on'); TIP._el = null; return; }
        if(TIP._el !== el){ TIP._el = el; TIP.innerHTML = el.getAttribute('data-tip'); TIP.className = 'wb-tip is-on' + (el.getAttribute('data-tip-cls') ? ' wb-tip--' + el.getAttribute('data-tip-cls') : ''); }
        const T = tela.getBoundingClientRect(), w = TIP.offsetWidth, h = TIP.offsetHeight; let x = e.clientX - T.left + 14, y = e.clientY - T.top + 14;
        if(x + w > T.width - 6) x = e.clientX - T.left - w - 14; if(y + h > T.height - 6) y = e.clientY - T.top - h - 14; TIP.style.left = Math.max(4, x) + 'px'; TIP.style.top = Math.max(4, y) + 'px'; });
      tela.addEventListener('mouseleave', () => { TIP.classList.remove('is-on'); TIP._el = null; });
      corpo.addEventListener('scroll', () => { TIP.classList.remove('is-on'); TIP._el = null; });

      /* ---------------- filtros e ajuda do Zoossanitário ---------------- */
      const zIn = (rot, nome, v, extra) => '<div' + (extra || '') + '><label>' + rot + '</label><input type="text" data-f="' + nome + '" value="' + (v || '') + '"></div>';
      const zDis = rot => '<div><label>' + rot + ' ' + I('') + '</label><input type="text" disabled style="background:#e9ecef"></div>';
      const zDat = (rot, nome, v) => '<div><label>' + rot + '</label><div style="display:flex;align-items:center;gap:.3cqw"><input type="text" data-f="' + nome + '" value="' + v + '" style="flex:1">' + IC.cal.replace('<svg', '<svg style="width:.9cqw;height:.9cqw"') + '</div></div>';
      const zSexo = f => '<div><label>Sexo</label>' + sel('sexo', ['', 'Fêmea', 'Macho'], f.sexo || '') + '</div>';
      const zIdade = '<div class="wb-fgrid2">' + '<div><label>Idade (De)</label><input type="text"></div><div><label>Idade (Até)</label><input type="text"></div></div>';
      Object.assign(FILTROS, {
        zvac: f => '<div class="wb-fgrid"><div class="wb-fgrid2">' + zDat('Período (De)', 'de', f.de || ZOO.zvac.per[0]) + zDat('Período (Até)', 'ate', f.ate || ZOO.zvac.per[1]) + '</div>' + zIn('Vacinas e Vermífugos', 'prod', f.prod)
          + zIn('Categoria Reprodutiva', 'cat', f.cat) + zIn('Raça', 'raca', f.raca) + zSexo(f) + zDis('Estado Fêmea') + zIn('Localidade', 'loc', f.loc) + zDis('Situação Fêmea') + zIdade + zIn('Fornecedor', 'forn', f.forn)
          + '<div><label>Situação atual</label><div class="wb-ztag"><span>Vivo ×</span></div></div></div>',
        ztra: f => '<div class="wb-fgrid"><div class="wb-fgrid2">' + zDat('Período (De)', 'de', f.de || ZOO.ztra.per[0]) + zDat('Período (Até)', 'ate', f.ate || ZOO.ztra.per[1]) + '</div>' + zIn('Tratamento', 'prod', f.prod)
          + zIn('Protocolo', 'prot', f.prot) + zIn('Raça', 'raca', f.raca) + zSexo(f) + zDis('Estado Fêmea') + zIn('Localidade', 'loc', f.loc) + zDis('Situação Fêmea') + zIn('Categoria Reprodutiva', 'cat', f.cat) + zIdade + zIn('Fornecedor', 'forn', f.forn)
          + '<div></div><div><label>Situação atual</label><div class="wb-ztag"></div></div></div>'});
      const zDose = '<h6>Dosagem Média</h6>Representa a dosagem média do tratamento aplicado nos animais no período filtrado.<br>É calculado somando o total de doses aplicadas nos animais e dividindo pela quantidade total de Machos e Fêmeas que receberam o tratamento.<br><b>Ex.: <u>Dosagem total:</u></b> 25 | <b><u>Fêmeas:</u></b> 8 | <b><u>Machos:</u></b> 2<br><i style="padding-left:1.2cqw;display:block">Dosagem Média = Total Aplicado / (Qtd Fêmeas + Qtd Machos)<br>Dosagem Média = 25 / (8 + 2)<br>Dosagem Média = 2,5</i>';
      const zFiltros = '<h6 style="font-size:1cqw">Filtros do DB</h6><b>Período:</b> datas de aplicação consideradas.<br><b>Produto:</b> restringe aos tratamentos informados.<br><b>Sexo, Raça, Categoria Reprodutiva, Localidade, Idade e Fornecedor:</b> restringem os animais considerados.<br><b>Estado / Situação Fêmea:</b> habilitados quando o sexo Fêmea é selecionado.<br><b>Situação atual:</b> por padrão somente animais vivos.';
      const zComum = '<br>Somente animais presentes propriedade na data atual são considerados (ativos ou inativos).<br>Caso o animal receba o mesmo tratamento mais de uma vez no período ele será contabilizado apenas uma vez.<br>Obs: Animais com origem de parto, com a opção informar mas não constar em estoque não são considerados no DB.';
      Object.assign(AJC, {
        zvac: [['db', '<h6>DB Controle Zoossanitário</h6>Esse DashBoard exibe aplicações de tratamentos do subgrupo "Vacinas/Vermífugos".' + zComum],
          ['faixa', '<h6>Resumo por faixa etária</h6>Quantidade de animais por faixa de idade que receberam tratamentos do subgrupo "Vacinas/Vermífugos" conforme filtros.'],
          ['prod', '<h6>Vacinas e Vermífugos</h6>Tratamentos do subgrupo "Vacinas/Vermífugos" utilizados no período filtrado e quantidade Machos e Fêmeas que receberam o tratamento.'], ['dose', zDose],
          ['falta', '<h6>Faltam Vacinar - Resumo por Faixa Etária</h6>Quantidade de animais por faixa de idade ativos na propriedade atual até a data do último dia filtrado e que ainda não receberam os tratamentos do subgrupo "Vacinas/Vermífugos" conforme filtro.<br>Importante: Caso o animal receber uma vacina entre as filtradas no período (se não informado vacina no filtro considerará todas cadastrada no sistema), ele não constará em "Faltam Vacinar".'], ['filtros', zFiltros]],
        ztra: [['db', '<h6>DB Controle de Tratamentos</h6>Esse DashBoard exibe aplicações de tratamentos e protocolos, exceto do subgrupo "Vacinas/Vermífugos" e protocolos que sejam reprodutivos.' + zComum],
          ['faixa', '<h6>Resumo por faixa etária</h6>Quantidade de animais por faixa de idade que receberam tratamentos exceto do subgrupo "Vacinas/Vermífugos" e tratamentos conforme filtros.'],
          ['prod', '<h6>Tratamentos</h6>Tratamentos exceto do subgrupo "Vacinas/Vermífugos" e protocolos utilizados no período filtrado e quantidade Machos e Fêmeas que receberam o tratamento.'], ['dose', zDose],
          ['falta', '<h6>Faltam Tratamento - Resumo por Faixa Etária</h6>Quantidade de animais por faixa de idade ativos na propriedade atual até a data do último dia filtrado e que ainda não receberam os tratamentos exceto do subgrupo "Vacinas/Vermífugos" e protocolos conforme filtro.<br>Importante: Caso o animal receber um tratamento entre os filtrados no período (se não informado tratamento no filtro considerará todos cadastrado no sistema), ele não constará em "Faltam Vacinar".'], ['filtros', zFiltros]]});

      AJC.aptpg = [['db', '<h6>DB Fêmeas Aptas</h6>Fêmeas aptas à reprodução na estação de monta, por categoria, com a quantidade de inseminadas e o percentual de aproveitamento (Inseminadas / Quantidade).'],
        ['periodo', '<h6>Período de Partos</h6>Fêmeas paridas neste período são consideradas aptas para a estação de monta, respeitado o descanso pós-parto configurado.'],
        ['novilhas', '<h6>Novilhas</h6>Fêmeas nulíparas que atingiram a idade mínima de reprodução configurada.'], ['paridas', '<h6>Paridas</h6>Fêmeas paridas no período de partos, aptas após o descanso.'],
        ['gestantes', '<h6>Gestantes</h6>Fêmeas que já estavam gestantes no início da estação.'], ['solteiras', '<h6>Solteiras</h6>Fêmeas vazias sem parto no período.'],
        ['total', '<h6>Total</h6>Soma das categorias aptas.'], ['retiradas', '<h6>Descart/Retiradas</h6>Fêmeas aptas que saíram do rebanho (mortes, descartes, vendas e transferências) antes ou após a IA.'],
        ['fora', '<h6>Fêmeas Fora da E.M.</h6>Fêmeas aptas que não foram incluídas em nenhum lote da estação de monta.'],
        ['antes', '<h6>Aptas Retiradas Antes da IA</h6>Fêmeas aptas retiradas do rebanho antes de receberem a primeira inseminação, por tipo de saída e categoria.'],
        ['apos', '<h6>Aptas Retiradas Após a IA</h6>Fêmeas aptas retiradas do rebanho depois de inseminadas, por tipo de saída e categoria.']];
      /* ---------------- filtros, menus e ajuda das páginas Estação Monta / lote ---------------- */
      Object.assign(FILTROS, {lote: f => '<label>Lote IATF</label>' + sel('lote', LOTES_EM.map(l => l[0]), st.lote) + '<label>Categoria</label>' + sel('cat', ['Todas', 'Novilha', 'Primípara', 'Secundípara'], f.cat) + '<label>Estação de Monta</label>' + sel('em', Object.keys(EMS), st.em)});
      Object.assign(FILTROS, {p60: f => '<label>Estado</label>' + sel('estado', ['Todos', 'Parida', 'Solteira'], f.estado) + '<label>Raça Touro</label>' + sel('raca', ['Todas', 'NELORE', 'ANGUS', 'BRANGUS'], f.raca)});
      Object.assign(MENUS, {atouro: ['Exportar PDF', 'Exportar XLS'], ainsem: ['Exportar PDF', 'Exportar XLS']});
      Object.assign(AJC, {
        elotes: [['db', '<h6>DB Resultados por Lotes</h6>Resultado da estação de monta por lote de IATF: fêmeas e inseminações, perdas, diagnóstico inicial e diagnóstico final (período configurado), com as prenhezes por IA, repasse e touro desconhecido. Clique no ícone de gráfico do lote para ver as taxas por ordem, touro, inseminador, score, protocolo e raça.'],
          ['femins', '<h6>Fêmeas Insem</h6>Quantidade de fêmeas inseminadas no lote.'], ['insem', '<h6>Insem</h6>Quantidade de inseminações realizadas no lote (uma fêmea pode ter mais de uma IA).'], ['perdas', '<h6>Perdas</h6>Inseminações sem diagnóstico por saída da fêmea antes do DG.'],
          ['dgini', '<h6>Diagnóstico Inicial</h6>Primeiro diagnóstico de gestação após a inseminação: S/DG, diagnosticadas, prenhes, taxa de concepção (Prenhe / Diag) e perdas.'],
          ['dgfim', '<h6>Diagnóstico Final</h6>Diagnóstico realizado no período configurado para o DG final, com prenhes por IA, repasse e touro desconhecido.'], ['perdasf', '<h6>Perdas Final</h6>Perdas gestacionais ocorridas até a data final do período do DG final.']],
        atouro: [['db', '<h6>DB Análise Touro</h6>Resultado das inseminações por touro na estação de monta: % de concepção, número de IAs, IAs sem e com diagnóstico, fêmeas prenhas e crias vivas.']],
        txtouro: [['db', '<h6>DB Tx. Prenhez por Touro</h6>Inseminações e prenhezes por touro, com a % de concepção de cada touro (linha) e a média da estação (tracejado). Passe o mouse sobre as barras para ver os números.']],
        ainsem: [['db', '<h6>DB Análise Inseminador</h6>Resultado das inseminações por inseminador: % de concepção, número de IAs, IAs com diagnóstico e fêmeas prenhas.']],
        txinsem: [['db', '<h6>DB Tx. Prenhez por Inseminador</h6>Inseminações e prenhezes por inseminador, com a % de concepção e a média da estação.']],
        lote: [['db', '<h6>Gráficos do lote IATF</h6>Taxa de concepção (prenhes / inseminações com DG) ou taxa de prenhez (fêmeas prenhas / fêmeas com DG) do lote, abertas por ordem, IATF, touro, inseminador, score, avaliação ovariana, protocolo, mês e raças. Use os botões Taxa de Concepção e Taxa de Prenhez para alternar.'],
          ['ordem', '<h6>Por Ordem</h6>Categoria reprodutiva da fêmea na inseminação.'], ['iatf', '<h6>Por IATF</h6>Número do serviço (1ª, 2ª IA...).'], ['touro', '<h6>Por Touro</h6>Touro utilizado na inseminação.'], ['insem', '<h6>Por Inseminador</h6>Responsável pela inseminação.'],
          ['score', '<h6>Por Score</h6>Escore de condição corporal no protocolo.'], ['ovar', '<h6>Por Avaliação Ovariana</h6>Estrutura ovariana registrada no D0.'], ['prot', '<h6>Por Protocolo</h6>Protocolo hormonal aplicado.'], ['mes', '<h6>Por Mês da IATF</h6>Mês da inseminação.'],
          ['rtouro', '<h6>Por Raça do Touro</h6>Raça do touro utilizado.'], ['rmatriz', '<h6>Por Raça da Matriz</h6>Raça da fêmea inseminada.']]});

      /* ---------------- eventos ---------------- */
      tela.addEventListener('mouseover', e => { const b = e.target.closest('.wb-menu nav button'); if(b) desenhaSub(b.dataset.cat); });
      tela.addEventListener('input', e => {
        if(e.target.matches('[data-wb-busca]')){ const m = $('[data-wb-modal]'); m._dados.q = e.target.value.trim().toLowerCase(); m._dados.pag = 1; desenhaLista(m); }
        if(e.target.matches('[data-wb-buscafaz]')){ const q = e.target.value.trim().toLowerCase(); $$('[data-wb-fazlista] tr').forEach(r => r.style.display = r.textContent.toLowerCase().includes(q) ? '' : 'none'); }
        if(e.target.matches('[data-wb-menubusca]')){ const q = e.target.value.trim().toLowerCase(); $$('.wb-menu nav button').forEach(b => { const ok = !q || b.dataset.cat.toLowerCase().includes(q) || JSON.stringify(MENU[b.dataset.cat]).toLowerCase().includes(q); b.classList.toggle('is-oculto', !ok); }); }
      });
      tela.addEventListener('keydown', e => e.stopPropagation());
      corpo.addEventListener('scroll', fecharPops);
      $('[data-wb-pdf] .wb-pdf-area').addEventListener('scroll', e => { const ar = e.target, pg = [...ar.querySelectorAll('.wb-rel-pg')]; let n = 1; pg.forEach((p, i) => { if(p.offsetTop - ar.scrollTop < ar.clientHeight * .45) n = i + 1; }); $('[data-pdf-pg]').textContent = n; });
      tela.addEventListener('click', e => {
        const ab = e.target.closest('[data-wb-aba]'); if(ab){ carrega(() => { st.aba = ab.dataset.wbAba; st.pag = 'dash'; }); return; }
        const es = e.target.closest('[data-wb-escopo]'); if(es){ carrega(() => { st.escopo = es.dataset.wbEscopo; }); return; }
        const b = e.target.closest('[data-wb]');
        if(!e.target.closest('.wb-pop') && !(b && ['fil', 'men', 'pop'].includes(b.dataset.wb))) fecharPops();
        if(!e.target.closest('.wb-menu') && !(b && b.dataset.wb === 'menu')) { $('.wb-menu').classList.remove('is-aberto'); $('[data-wb="menu"]').classList.remove('is-aberto'); }
        if(!e.target.closest('.wb-drop') && !(b && ['user', 'sino'].includes(b.dataset.wb))) $$('.wb-drop').forEach(d => d.classList.remove('is-aberto'));
        if(e.target === $('[data-wb-modal]')){ fecharModal(); return; }
        if(!b) return; const a = b.dataset.wb, key = b.dataset.box;
        if(a === 'ref' && key === 'p60'){ st.atu.p60 = .86 + Math.random() * .28; carregaTela(abreP60, 450); return; }
        if(a === 'ref'){ const ant = st.atu[key] || 1; let nv; do { nv = .86 + Math.random() * .28; } while(Math.abs(nv - ant) < .05); st.atu[key] = nv; b.classList.remove('is-girando'); void b.offsetWidth; b.classList.add('is-girando'); carrega(null, key); return; }
        if(a === 'fil'){ const ab2 = $('.wb-pop--filtro'); if(ab2 && ab2.dataset.box === key){ fecharPops(); return; } abreFiltro(b, key); return; }
        if(a === 'men'){ abreMenuBox(b, key); return; }
        if(a === 'zoom' && key === 'ia'){ carrega(() => { st.pag = 'estmonta'; }); return; }
        if(a === 'zoom' && key === 'atouro'){ abreTouros(); return; }
        if(a === 'lote'){ carrega(() => { st.lote = b.dataset.l; st.pag = 'lote'; st.lmodo = 'conc'; }); return; }
        if(a === 'lsort'){ const cc = b.dataset.c; st.lsort = {c: cc, d: st.lsort.c === cc ? -st.lsort.d : (cc === 'nome' ? 1 : -1)}; render(); return; }
        if(a === 'tsort'){ st.tsort = -st.tsort; render(); return; }
        if(a === 'lmodo'){ carrega(() => { st.lmodo = b.dataset.m; }); return; }
        if(a === 'lref'){ b.classList.remove('is-girando'); void b.offsetWidth; b.classList.add('is-girando'); st.atu.lote = .86 + Math.random() * .28; carrega(); return; }
        if(a === 'zoom' && key === 'aptas'){ carrega(() => { st.pag = 'aptas'; }); return; }
        if(a === 'zoom'){ abreLista({aptas: 'femeas', ia: 'insem', partos: 'nascidos', estoque: 'estoque', desmame: 'desmame', pest: 'estoque', pfaixa: 'estoque', ppes: 'pesagem', pvend: 'venda', pmor: 'morte', cest: 'estoque'}[key] || 'insem', 30); if(key === 'partos'){ fecharModal(); carrega(() => { st.pag = 'partos'; }); } return; }
        if(a === 'pop'){ abreDrillPop(b, b.dataset.drill); return; }
        if(a === 'lista' && b.dataset.drill === 'aptinsem'){ fecharPops(); const nn = +b.dataset.n; carregaTela(() => abreInseminacoes(nn), 900); return; }
        if(a === 'lista'){ fecharPops(); abreLista(b.dataset.drill, b.dataset.n != null ? +b.dataset.n : 30); return; }
        if(a === 'pg'){ const m = $('[data-wb-modal]'); m._dados.pag = +b.dataset.p; desenhaLista(m); return; }
        if(a === 'fmodal'){ fecharModal(); return; }
        if(a === 'prenhez60'){ carregaTela(abreP60, 650); return; }
        if(a === 'gerarrel'){ carregaTela(abreRelatorio, 1400); return; }
        if(a === 'pdf-x'){ $('[data-wb-pdf]').classList.remove('is-aberto'); return; }
        if(a === 'pdf-z'){ const v = $('[data-wb-pdf]'); v._zoom = Math.min(1.6, Math.max(.6, Math.round(((v._zoom || 1) + +b.dataset.d) * 10) / 10)); v.style.setProperty('--z', v._zoom); v.querySelector('[data-pdf-z]').textContent = Math.round(v._zoom * 100) + '%'; return; }
        if(a === 'pagina'){ carrega(() => { st.pag = b.dataset.pg; corpo.scrollTop = 0; }); return; }
        if(a === 'vlocal'){ carrega(() => { st.vset = b.dataset.s; st.pag = 'vlocal'; corpo.scrollTop = 0; }); return; }
        if(a === 'gerar'){ const fm = b.closest('.wb-fm'), fmt = fr(fm, 'formato'), rel = b.dataset.rel;
          if(/Excel/.test(fmt)){ carregaTela(() => toast('Arquivo Excel gerado'), 900); return; }
          if(/e-mail/.test(fmt)){ carregaTela(() => toast('Relatório enviado para o e-mail do cliente'), 900); return; }
          if(rel === 'pcanimal' && !fv(fm, 'loc').trim()){ st._fmAt = fm; abreAtencao(); return; }
          carregaTela(() => abrePdfRel(rel, fm), 1300); return; }
        if(a === 'atencao-sim'){ fecharModal(); const fm = st._fmAt; carregaTela(() => abrePdfRel('pcanimal', fm), 1600); return; }
        if(a === 'dash'){ carrega(() => { st.pag = 'dash'; }); return; }
        if(a === 'ajuda'){ abreAjuda(b.dataset.aj); return; }
        if(a === 'fajuda'){ $('[data-wb-ajuda]').classList.remove('is-aberta'); return; }
        if(a === 'rapido'){ b.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('is-sel', x === b)); b.closest('.wb-pop')._rapido = {mult: +b.dataset.mult, per: b.dataset.per}; return; }
        if(a === 'aplicar'){ const pop = b.closest('.wb-pop'), k2 = pop.dataset.box, f = st.fil[k2] = st.fil[k2] || {};
          pop.querySelectorAll('[data-f]').forEach(x => { if(x.dataset.f === 'em') st.em = x.value; else if(x.dataset.f === 'prop') st.escopo = x.value === 'Todas as fazendas' ? 'todas' : 'esta'; else f[x.dataset.f] = x.type === 'checkbox' ? x.checked : x.value; });
          if(k2 === 'p60'){ fecharPops(); carregaTela(abreP60, 450); return; }
          if(k2 === 'lote' && f.lote) st.lote = f.lote;
          if(['cinc', 'tms', 'tkg', 'thor', 'lote'].includes(k2) || k2.startsWith('pg_')){ carrega(); return; }
          if(pop._rapido){ f.mult = pop._rapido.mult; f.per = pop._rapido.per; }
          carrega(null, ['resumo', 'ia', 'aptas'].includes(k2) && pop.querySelector('[data-f="em"]') ? '' : k2); if(pop.querySelector('[data-f="em"]') || pop.querySelector('[data-f="prop"]')) carrega(); return; }
        if(a === 'limpar'){ const k2 = b.closest('.wb-pop').dataset.box; delete st.fil[k2]; if(k2.startsWith('pg_')) carrega(); else carrega(null, k2); return; }
        if(a === 'fpop'){ fecharPops(); return; }
        if(a === 'dl' && key === 'pcons'){ carregaTela(() => abrePdfRel('consumo'), 1100); return; }
        if(a === 'dl'){ toast('Arquivo Excel gerado'); return; }
        if(a === 'gear' || a === 'fim'){ const ab5 = $('.wb-pop--filtro'); if(ab5 && ab5.dataset.box === key){ fecharPops(); return; } abreFiltro(b, key); return; }
        if(a === 'plista'){ fecharPops(); abreListaP(b.dataset.t, +b.dataset.n, b.dataset.tit); return; }
        if(a === 'zlista'){ abreListaZ(+b.dataset.n, b.dataset.tit); return; }
        if(a === 'pesados'){ abrePesados(); return; }
        if(a === 'projdias'){ const pop = b.closest('.wb-pop'); pop.querySelector('[data-f="dias"]').value = b.dataset.d; b.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('is-sel', x === b)); return; }
        if(a === 'subaba'){ carrega(() => { st.sub = b.dataset.sub; }); return; }
        if(a === 'dieta'){ abreDieta(+b.dataset.i); return; }
        if(a === 'menu'){ const m = $('.wb-menu'), ab3 = !m.classList.contains('is-aberto'); fecharTudo(); if(ab3){ m.classList.add('is-aberto'); b.classList.add('is-aberto'); m.querySelector('input').value = ''; $('.wb-menu section').innerHTML = ''; $$('.wb-menu nav button').forEach(x => x.classList.remove('is-sel')); $$('.wb-menu nav button').forEach(x => x.classList.remove('is-oculto')); } return; }
        if(a === 'faz'){ fecharTudo(); abreFazendas(); return; }
        if(a === 'escolhefaz'){ fecharModal(); carrega(() => { st.faz = +b.dataset.i; st.escopo = 'esta'; st.pag = 'dash'; }); return; }
        if(a === 'user' || a === 'sino'){ const d = $('[data-wb-drop="' + a + '"]'), ab4 = !d.classList.contains('is-aberto'); $$('.wb-drop').forEach(x => x.classList.remove('is-aberto')); if(ab4) d.classList.add('is-aberto'); return; }
        if(a === 'busca'){ fecharTudo(); abreBusca(); return; }
        if(a === 'radio'){ b.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('is-sel', x === b)); return; }
        if(a === 'toast'){ fecharPops(); $$('.wb-menu, .wb-drop').forEach(x => x.classList.remove('is-aberto')); toast(b.dataset.msg); return; }
      });
      window.abreWebMB = aba => { st.aba = aba; st.pag = 'dash'; st.sub = 'fab'; fecharTudo(); fecharModal(); $('[data-wb-ajuda]').classList.remove('is-aberta'); st.carregando = true; render(); goToSlide(125);
        setTimeout(() => { st.carregando = false; render(); }, 700); };
      montaMenu(); render();
    })();
