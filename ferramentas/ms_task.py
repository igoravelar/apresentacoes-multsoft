"""Protótipo navegável do App MS Task (slide 94 do deck de Confinamento), a partir dos vídeos em
arquivos/_videos/MS Task (01 Trato, 02 Movimentação, 03/04 Criação de atividades, 05 Manutenção).
Dados fictícios. Aplicado por aplica_mstask.py entre os marcadores MSTASK:*."""
import os, json

_DIR = os.path.dirname(os.path.abspath(__file__))
CSS = open(os.path.join(_DIR, 'ms_task.css')).read()
JS = open(os.path.join(_DIR, 'ms_task.js')).read()

FAZENDA = 'FAZENDA TAVARES'
RESP = 'CARLOS BRANDÃO'
DADOS = {
  'hoje': [2026, 10, 30],     # ano, mês (0-11), dia
  'resp': RESP,
  'pessoas': ['ANDERSON LIMA', 'BRUNO FARIAS', 'CARLOS BRANDÃO', 'DANIEL ROCHA', 'EDSON PEREIRA', 'FÁBIO MENDES', 'GILSON ALVES', 'HÉLIO SANTOS',
              'JOSÉ RIBEIRO', 'LUCAS MOTA', 'MÁRCIO TEIXEIRA', 'NILTON CAMPOS', 'RAFAEL MOURA', 'SÉRGIO NUNES', 'VALDIR COSTA'],
  'setores': {
    'CONFINAMENTO': [['CURRAL 01', 1.85, 210], ['CURRAL 02', 1.62, 184], ['CURRAL 03', 1.12, 128]],
    'RETIRO SANTA CLARA': [['PASTO SC 01', .92, 150], ['PASTO SC 02', .44, 70]],
    'RETIRO BEIRA RIO': [['PIQUETE 01', .23, 203], ['PIQUETE 02', .18, 79], ['PIQUETE 03', 0, 0], ['SANIDADE 01', 0, 0]]},
  'atividades': [['*TRATOS NUTRICIONAIS', 'Tratos nutricionais'], ['ABASTECIMENTO', 'Manutenção de Maquinários'], ['DIETA ADAPTAÇÃO SP-1', 'Tratos nutricionais'],
                 ['DIETA TERMINAÇÃO SP-1A', 'Tratos nutricionais'], ['MANUTENÇÃO DE MAQUINÁRIO', 'Manutenção de Maquinários'], ['MANUTENÇÕES GERAIS', 'Manutenção de Maquinários'],
                 ['MOVIMENTAÇÃO DE PASTO', 'Movimentação Pasto'], ['MOVIMENTAR ANIMAIS', 'Movimentação Pasto'], ['MOVIMENTAÇÃO DE ANIMAIS', 'Genérica'],
                 ['PROTEINADO SECA', 'Tratos nutricionais'], ['SALGA DE COCHO', 'Tratos nutricionais'], ['TRATO ANIMAIS A PASTO', 'Tratos nutricionais'],
                 ['TRATO TERMINAÇÃO', 'Tratos nutricionais']],
  'produtos': ['CAROÇO DE ALGODÃO', 'FARELO DE SOJA', 'MILHO MOÍDO', 'NÚCLEO MINERAL 60', 'NÚCLEO CRESCIMENTO', 'NÚCLEO TERMINAÇÃO', 'PRÉ-MISTURA 2026',
               'RAÇÃO ADAPTAÇÃO', 'RAÇÃO ENGORDA 2026', 'RAÇÃO TERMINAÇÃO', 'SAL PROTEINADO', 'SILAGEM DE MILHO', 'UREIA PECUÁRIA'],
  'maquinas': ['CAMINHÃO VW 24.280 CRM 6X2', 'CAMINHONETE HILUX 4X4 - SEDE', 'FURADEIRA STIHL BT 45', 'GERADOR DE ENERGIA 150 KVA', 'MOTO HONDA BROS 160',
               'MOTOSSERRA STIHL MS 250', 'PÁ CARREGADEIRA JCB 426', 'RETROESCAVADEIRA JCB 4CX', 'ROÇADEIRA STIHL FS 220', 'TRATOR DE ESTEIRA D6 - SEDE',
               'TRATOR JOHN DEERE 5075E 4X4', 'TRATOR MASSEY FERGUSON 283', 'TRATOR VALTRA A950', 'VAGÃO MISTURADOR 15 M³'],
  'pecas': [['ABRAÇADEIRA 9MM 100PC', 'UN'], ['ABRAÇADEIRA NYLON 300MM', 'UN'], ['ADAPTADOR MJ 5 - MO 5', 'UN'], ['ADESIVO INSTANTÂNEO 20G', 'UN'], ['CORREIA EM V A-42', 'UN'],
            ['FILTRO DE AR', 'UN'], ['FILTRO DE ÓLEO', 'UN'], ['GRAXA DE LÍTIO 1KG', 'UN'], ['LÂMPADA H4 12V', 'UN'], ['ÓLEO HIDRÁULICO 20L', 'LT'], ['ÓLEO MOTOR 15W40', 'LT']],
  'agenda': [
    {'d': '2026-11-30', 'resp': RESP, 'ativ': 'TRATO ANIMAIS A PASTO', 'tipo': 'Tratos nutricionais', 'prod': 'NÚCLEO MINERAL 60', 'setor': 'RETIRO BEIRA RIO', 'ini': '08:00', 'dur': 1, 'feita': False, 'apont': []},
    {'d': '2026-11-28', 'resp': RESP, 'ativ': '*TRATOS NUTRICIONAIS', 'tipo': 'Tratos nutricionais', 'prod': 'NÚCLEO MINERAL 60', 'setor': 'RETIRO BEIRA RIO', 'ini': '08:00', 'dur': 1, 'feita': True,
     'apont': [{'ini': '28/11/2026 08:39', 'loc': 'PIQUETE 02', 'prod': 'NÚCLEO MINERAL 60', 'qtd': '127 KG'}]},
    {'d': '2026-11-26', 'resp': 'RAFAEL MOURA', 'ativ': 'MANUTENÇÃO DE MAQUINÁRIO', 'tipo': 'Manutenção de Maquinários', 'prod': 'FILTRO DE ÓLEO', 'setor': '', 'ini': '13:00', 'dur': 2, 'feita': True,
     'apont': [{'ini': '26/11/2026 13:52', 'loc': 'TRATOR JOHN DEERE 5075E 4X4', 'prod': 'FILTRO DE ÓLEO', 'qtd': '1 UN'}]}],
}

I = {
 'logo': '<svg class="mt-logo" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 9.5A9 9 0 1 1 15 3.6"/><path d="m7.5 11 4 4L22 4.5"/></svg>',
 'sino': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 22a2.4 2.4 0 0 0 2.4-2.4H9.6A2.4 2.4 0 0 0 12 22zm7.2-6V11a7.2 7.2 0 0 0-5.4-7V3.2a1.8 1.8 0 0 0-3.6 0V4a7.2 7.2 0 0 0-5.4 7v5L3 17.8v1h18v-1z"/></svg>',
 'menu': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 6.5h16M4 12h16M4 17.5h16"/></svg>',
 'volta': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H5M11 5l-7 7 7 7"/></svg>',
 'filtro': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 4h18l-7 8.5V20l-4-2v-5.5z"/></svg>',
 'cal': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3.5" y="5" width="17" height="15.5" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
 'calcheio': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 2h2v2h6V2h2v2h2.5A1.5 1.5 0 0 1 21 5.5v14a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19.5v-14A1.5 1.5 0 0 1 4.5 4H7zm-2 7v10h14V9z"/></svg>',
 'chave': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.7 19 13.6 9.9c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/></svg>',
 'troca': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3l3.5 3.5L17 10"/><path d="M3.5 12V10a3.5 3.5 0 0 1 3.5-3.5h13.5M7 21l-3.5-3.5L7 14"/><path d="M20.5 12v2a3.5 3.5 0 0 1-3.5 3.5H3.5"/></svg>',
 'talher': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m8.1 13.34 2.83-2.83L3.91 3.5a4 4 0 0 0 0 5.66zm6.78-1.81c1.53.71 3.68.21 5.27-1.38 1.91-1.91 2.28-4.65.81-6.12-1.46-1.46-4.2-1.1-6.12.81-1.59 1.59-2.09 3.74-1.38 5.27L3.7 19.87l1.41 1.41L12 14.41l6.88 6.88 1.41-1.41L13.41 13z"/></svg>',
 'lixo': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 3h6l1 1.5h4V7H4V4.5h4zM5.5 8.5h13l-1 12.5h-11z"/></svg>',
 'lupa': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>',
 'lapis': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 17.3V21h3.7L17.8 9.9l-3.7-3.7zM20.7 7a1 1 0 0 0 0-1.4l-2.3-2.3a1 1 0 0 0-1.4 0l-1.8 1.8 3.7 3.7z"/></svg>',
 'relogio': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 'engr': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.4 13a7.6 7.6 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.4 7.4 0 0 0-1.7-1L15 3h-4l-.4 2.7a7.4 7.4 0 0 0-1.7 1l-2.5-1-2 3.5L6.5 11a7.6 7.6 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.4 7.4 0 0 0 1.7 1L11 21h4l.4-2.7a7.4 7.4 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"/></svg>',
 'nuvem_up': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.4 10A7.5 7.5 0 0 0 5.1 8 6 6 0 0 0 6 20h13a5 5 0 0 0 .4-10zM14 13v4h-4v-4H7l5-5 5 5z"/></svg>',
 'nuvem_down': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.4 10A7.5 7.5 0 0 0 5.1 8 6 6 0 0 0 6 20h13a5 5 0 0 0 .4-10zM17 13l-5 5-5-5h3V9h4v4z"/></svg>',
 'sair': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M10 4H4v16h6M14 8l4 4-4 4M8 12h10"/></svg>',
}

def sub(titulo, grande=False, info=False):
    return (f'<div class="mt-sub"><button class="mt-volta" type="button" data-mt="voltar" aria-label="Voltar">{I["volta"]}</button>'
            '<h5' + (' class="mt-grande"' if grande else '') + f'>{titulo}</h5>'
            + ('<button class="mt-info" type="button" data-mt="info-mov" aria-label="Informações">i</button>' if info else '') + '</div>')

def lb(txt, obrig=False, extra=''):
    return f'<div class="mt-lb"><span>{txt}{"<i>*</i>" if obrig else ""}</span>{extra}</div>'

def campo_sel(nome, ph='Selecione', valor='', bt='...', desat=False, ic=None):
    cls = 'mt-in' + ('' if valor else ' is-vazio')
    b = I[ic] if ic else bt
    return (f'<div class="mt-cp"><div class="{cls}" data-mt-campo="{nome}" data-ph="{ph}">{valor or ph}</div>'
            f'<button type="button" data-mt="sel" data-alvo="{nome}"{" disabled" if desat else ""} aria-label="Selecionar">{b}</button></div>')

def campo_txt(nome, ph='Digite', valor='', num=False, ro=False, forte=False):
    cls = 'mt-in' + (' is-ro' if ro else '') + (' is-forte' if forte else '')
    return (f'<div class="mt-cp"><input class="{cls}" type="text" data-mt-in="{nome}" placeholder="{ph}" value="{valor}"'
            + (' inputmode="decimal"' if num else '') + (' readonly tabindex="-1"' if ro else '') + ' autocomplete="off"></div>')

def resp_bloco(nome, um=True):
    return (lb('Responsáveis', True, f'<button class="mt-bt mt-bt--mini" type="button" data-mt="sel" data-alvo="{nome}">Adicionar</button>')
            + f'<div class="mt-lista" data-mt-lista="{nome}"{" data-padrao" if um else ""}></div>')

def rodape_comum(salvar='salvar-trato'):
    return (lb('Observação') + '<textarea class="mt-in" placeholder="Digite" data-mt-obs></textarea>'
            '<div class="mt-info2">Informações Adicionais <button type="button" data-mt="extra" aria-label="Adicionar informação">+</button><button type="button" data-mt="toast" data-msg="Informações complementares do apontamento (campos configurados no MS Task Web)." aria-label="Ajuda">i</button></div>'
            '<div class="mt-extra"><div class="mt-linha"><div>' + lb('Ocorrência') + campo_txt('oc', 'Ex.: cocho com sobra') + '</div><div>' + lb('Temperatura (°C)') + campo_txt('temp', 'Digite', num=True) + '</div></div></div>'
            '<label class="mt-ck"><input type="checkbox" checked data-mt-hora> Usar hora atual</label>'
            f'<button class="mt-bt mt-bt--largo" type="button" data-mt="{salvar}">Salvar</button>')

def pag_cal():
    sem = ''.join(f'<th>{d}</th>' for d in ['dom.', 'seg.', 'ter.', 'qua.', 'qui.', 'sex.', 'sáb.'])
    return (f'<div class="mt-pag is-ativa" data-mt-pag="cal">'
            f'<div class="mt-calcab"><h4><span data-mt-mes>NOVEMBRO 2026</span><button type="button" data-mt="toast" data-msg="Toque em um dia para ver as atividades. Arraste o calendário para os lados para trocar de mês." aria-label="Ajuda">i</button></h4>'
            f'<nav><button type="button" class="is-hoje" data-mt="hoje">HOJE</button><button type="button" data-mt="filtro" aria-label="Filtrar">{I["filtro"]}</button><button type="button" data-mt="semana" aria-label="Visualização semanal">{I["cal"]}</button></nav></div>'
            f'<div class="mt-grade" data-mt-grade><table><thead><tr>{sem}</tr></thead><tbody></tbody></table></div>'
            f'<div class="mt-atit"><span>ATIVIDADES <button type="button" data-mt="toast" data-msg="Atividades agendadas para o dia selecionado. Marque a caixa para concluir." aria-label="Ajuda">i</button></span><button class="mt-bt mt-bt--mini" type="button" data-mt="nova">Adicionar</button></div>'
            f'<div class="mt-cards" data-mt-cards></div>'
            f'<div class="mt-fabs"><button class="mt-fab" type="button" data-mt="ir:manut" aria-label="Manutenção">{I["chave"]}</button>'
            f'<button class="mt-fab" type="button" data-mt="ir:mov" aria-label="Movimentar animais">{I["troca"]}</button>'
            f'<button class="mt-fab" type="button" data-mt="ir:trato" aria-label="Tratos nutricionais">{I["talher"]}</button></div></div>')

def pag_trato():
    loc = ('<div class="mt-loccab"><button type="button" data-mt="sel" data-alvo="setor-trato"><i>+</i>Setores</button><span>Localidade</span></div>'
           '<div data-mt-locs></div>')
    bal = ('<div class="mt-bal" data-mt-bal><div class="mt-bal-col"><button type="button" data-mt="peso" data-v="0">Zerar</button><button type="button" data-mt="peso" data-v="0.1">+0.1</button><button type="button" data-mt="peso" data-v="0.25">+0.25</button></div>'
           '<div class="mt-bal-c"><div class="mt-bal-base"></div><div class="mt-bal-prato"></div><div class="mt-bal-balde"><div class="mt-bal-nivel" data-mt-nivel></div><div class="mt-bal-v"><span data-mt-peso>0</span><small>KG</small></div></div>'
           '<div class="mt-bal-rec"><small>Recomendado</small><span data-mt-rec>0KG</span></div></div>'
           '<div class="mt-bal-col"><button type="button" data-mt="peso" data-v="1">+1</button><button type="button" data-mt="peso" data-v="10">+10</button><button type="button" data-mt="peso" data-v="100">+100</button></div></div><p class="mt-bal-feito" data-mt-feito></p>')
    trato = (lb('Localidade', True) + campo_sel('loc-trato') + lb('Produto', True) + campo_sel('prod-trato', desat=True) + bal + resp_bloco('resp-trato') + rodape_comum('salvar-trato'))
    return (f'<div class="mt-pag" data-mt-pag="trato">{sub("Tratos Nutricionais - <span data-mt-data></span>")}'
            '<div class="mt-abas" data-mt-abas><button type="button" class="is-sel" data-mt="aba" data-aba="loc">Localidade</button><button type="button" data-mt="aba" data-aba="trato">Trato</button></div>'
            f'<div class="mt-rolar"><div class="mt-aba is-sel" data-aba="loc">{loc}</div><div class="mt-aba" data-aba="trato">{trato}</div></div></div>')

def pag_mov():
    comum = (lb('Setores', True, '<button class="mt-bt mt-bt--mini" type="button" data-mt="sel" data-alvo="setor-mov">Adicionar</button>')
             + '<div class="mt-lista" data-mt-lista="setor-mov"></div>'
             + lb('Tipo Movimentação') + campo_sel('tipo-mov', valor='Total', ic='lixo') + lb('Origem', True) + campo_sel('ori') + lb('Quantidade de Animais') + campo_txt('qtd-ani', 'Digite', ro=True)
             + lb('Qtd Movimentar', True) + campo_txt('qtd-mov', 'Digite', num=True) + lb('Destino', True) + campo_sel('dest') + lb('Tx Lotação') + campo_txt('tx', '', ro=True)
             + lb('Qtd Após Movimentação') + campo_txt('qtd-apos', '', ro=True) + lb('Tx Lotação Após Movimentação') + campo_txt('tx-apos', '', ro=True) + resp_bloco('resp-mov') + rodape_comum('salvar-mov'))
    graf = '<div data-mt-graf></div>'
    return (f'<div class="mt-pag" data-mt-pag="mov">{sub("Movimentar Animais - <span data-mt-data></span>", info=True)}'
            '<div class="mt-abas" data-mt-abas><button type="button" class="is-sel" data-mt="aba" data-aba="comum">Comum</button><button type="button" data-mt="aba" data-aba="graf">Gráfico</button></div>'
            f'<div class="mt-rolar"><div class="mt-aba is-sel" data-aba="comum">{comum}</div><div class="mt-aba" data-aba="graf">{graf}</div></div></div>')

def pag_manut():
    corpo = (lb('Maquinário', True) + campo_sel('maq')
             + '<div class="mt-lb" style="margin-bottom:0">Horímetro/Hodômetro:</div><div class="mt-linha"><div>' + lb('Inicial', True) + campo_txt('h-ini', 'Digite', num=True)
             + '</div><div>' + lb('Final', True) + campo_txt('h-fim', 'Digite', num=True) + '</div></div>'
             + lb('Produto', True) + campo_sel('peca') + lb('Quantidade<span data-mt-un></span>', True) + campo_txt('qtd-peca', 'Digite', num=True)
             + resp_bloco('resp-manut') + lb('Observação') + '<textarea class="mt-in" placeholder="Digite" data-mt-obs></textarea>'
             + '<label class="mt-ck"><input type="checkbox" checked data-mt-hora> Usar hora atual</label><button class="mt-bt mt-bt--largo" type="button" data-mt="salvar-manut">Salvar</button>')
    return f'<div class="mt-pag" data-mt-pag="manut">{sub("Manutenção - <span data-mt-data></span>")}<div class="mt-rolar">{corpo}</div></div>'

def pag_ativ():
    corpo = (lb('Propriedade', True) + campo_sel('prop', valor=FAZENDA, ic='lixo') + lb('Atividade', True) + campo_sel('ativ', ic='lupa')
             + '<div data-mt-se="setor">' + lb('Setor') + campo_sel('setor-ativ', ic='lupa') + '</div>'
             + '<div data-mt-se="prod">' + lb('Produto') + campo_sel('prod-ativ') + '</div>'
             + '<div class="mt-linha"><div>' + lb('Início Previsto', True) + campo_txt('ini', '08:00', '08:00', forte=True) + '</div><div>' + lb('Duração Prevista', True)
             + '<div class="mt-cp"><input class="mt-in" type="text" data-mt-in="dur" placeholder="Horas" inputmode="numeric" autocomplete="off"><button type="button" class="mt-txtbt" data-mt="unid">HORAS</button></div></div></div>'
             + '<div class="mt-rep" data-mt-rep><div class="mt-tg" data-mt="repetir">Repetir p/ os próximos dias? <span class="mt-sw"></span></div>'
             + '<div class="mt-dias">' + lb('Quantidade de dias', True) + f'<div class="mt-cp"><input class="mt-in" type="text" data-mt-in="qtd-dias" placeholder="Digite" inputmode="numeric" autocomplete="off"><button type="button" data-mt="dias" aria-label="Selecionar dias">{I["calcheio"]}</button></div>'
             + '<p class="mt-hint" data-mt-dias-txt></p></div></div>'
             + resp_bloco('resp-ativ', um=False) + lb('Observação') + '<textarea class="mt-in" placeholder="Digite" data-mt-obs></textarea>'
             + '<div class="mt-duas"><button class="mt-bt" type="button" data-mt="limpar">Limpar</button><button class="mt-bt" type="button" data-mt="salvar-ativ">Salvar</button></div>')
    return f'<div class="mt-pag" data-mt-pag="ativ">{sub("Atividade - <span data-mt-data></span>", grande=True)}<div class="mt-rolar">{corpo}</div></div>'

def pag_det():
    return (f'<div class="mt-pag" data-mt-pag="det">{sub("Detalhes da Atividade")}<div class="mt-rolar" data-mt-det></div>'
            '<div class="mt-pag-rodape"><button class="mt-bt" type="button" data-mt="reabrir">Reabrir</button></div></div>')

def pag_pend():
    return f'<div class="mt-pag" data-mt-pag="pend">{sub("Pendências")}<div class="mt-rolar" data-mt-pend></div></div>'

def tela():
    gav = [('cal', 'Calendário', 'cal'), ('pend', 'Pendências', 'relogio'), ('config', 'Configurações', 'engr'), ('enviar', 'Enviar Dados', 'nuvem_up'),
           ('receber', 'Receber Dados', 'nuvem_down'), ('limpar-dados', 'Limpar Dados', 'lixo'), ('sair', 'Sair', 'sair')]
    gaveta = '<nav class="mt-gaveta">' + ''.join(f'<button type="button" data-mt="g:{k}">{I[ic]}{t}</button>' for k, t, ic in gav) + '</nav>'
    return (f'<div class="mt-app" data-mt-app><script type="application/json" data-mt-dados>{json.dumps(DADOS, ensure_ascii=False)}</script>'
            '<div class="mt-vista">'
            f'<div class="mt-bar">{I["logo"]}<b>{FAZENDA}</b><div class="mt-bar-ic"><button type="button" class="mt-sino" data-mt="sino" aria-label="Notificações">{I["sino"]}<em data-mt-badge></em></button>'
            f'<button type="button" data-mt="gaveta" aria-label="Menu">{I["menu"]}</button></div></div>'
            + pag_cal() + pag_trato() + pag_mov() + pag_manut() + pag_ativ() + pag_det() + pag_pend()
            + '<div class="mt-sel" data-mt-sel><div class="mt-sel-busca">' + I['lupa'] + '<input type="text" placeholder="Digite para filtrar" data-mt-filtro autocomplete="off"></div>'
              '<div class="mt-sel-lista" data-mt-sel-lista></div><footer><button class="mt-bt" type="button" data-mt="sel-fechar">Fechar</button></footer></div>'
            + '<div class="mt-dias-pag" data-mt-dias><div class="mt-dias-cab">Selecione os dias<em data-mt-dias-n>0</em></div><div class="mt-dias-meses" data-mt-meses></div>'
              '<button class="mt-dias-mais" type="button" data-mt="mais-mes" aria-label="Adicionar mês">+</button>'
              '<footer><button class="mt-bt" type="button" data-mt="dias-fechar">Fechar</button><button class="mt-bt" type="button" data-mt="dias-aplicar">Aplicar</button></footer></div>'
            + '<div class="mt-pop" data-mt-pop></div>'
            + '<div class="mt-modal" data-mt-modal></div><div class="mt-toast" data-mt-toast></div>'
            + '</div><button class="mt-fecha-gaveta" type="button" data-mt="gaveta-fechar" aria-label="Fechar menu"></button>' + gaveta + '</div>')

def html(n=94, menu=2):
    camadas = ''.join(f'<div class="tb-camada" style="transform:translateZ(-{k*0.14:.2f}cqw)"></div>' for k in range(1, 11))
    return f'''      <!-- ===================== SLIDE {n} — Protótipo App MS Task (tablet 3D navegável) ===================== -->
      <section class="slide tb tb--proto mt" data-slide="{n}" data-screen-label="{n}" aria-label="Slide {n} — Protótipo App MS Task: gestão de tarefas no campo">
        <img class="slide__bg" src="assets/erp-senior/fundo-claro-topo.webp?v=1" alt="" aria-hidden="true">
        <img class="tb-faixa" src="assets/erp-senior/faixa-topo.webp?v=1" alt="" aria-hidden="true">
        <h2 class="tb-topo" style="--d:.04s"><img src="assets/erp-senior/icone-mb.webp?v=1" alt="" aria-hidden="true">Protótipo App MS Task</h2>
        <div class="tb-pbloco is-ativo" data-texto="padrao">
          <h3 class="tb-ptit" style="--d:.12s">Gestão de Tarefas<br>no Campo</h3>
          <div class="tb-ppil" style="--d:.24s"></div>
          <p class="tb-ptexto" style="--d:.28s">Agenda de atividades e<br>apontamentos de trato,<br>movimentação de animais<br>e manutenção, mesmo<br>sem internet.</p>
        </div>

        <div class="tb-palco" style="--d:.18s">
          <div class="tb-giro">
          <div class="tb-tablet">
            {camadas}
            <img class="tb-moldura" src="assets/confinamento/tablet-moldura.webp?v=1" alt="" aria-hidden="true">
            <div class="tb-tela">
              {tela()}
            </div>
          </div>
          </div>
        </div>

        <button class="ms-nav" type="button" style="top:2%;width:5.2%;height:6.2%;left:50.6%;--d:.23s" onclick="goToSlide({menu})" aria-label="Voltar" title="Voltar">
          <svg viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3 3 7l4 4M3 7h12.5a4.5 4.5 0 0 1 0 9H12"/></svg>
        </button>
        <button class="ms-nav" type="button" style="top:2%;width:5.2%;height:6.2%;left:56.9%;--d:.26s" onclick="goToSlide({menu})" aria-label="Menu" title="Menu">
          <svg viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="10" r="8.2"/><path d="M8.8 6.9h6.4M8.8 10h6.4M8.8 13.1h6.4"/></svg>
        </button>
      </section>

'''
