"""Telas do protótipo do App MB Curral reproduzidas do vídeo tutorial (MBCURRAL1 11-11-26).
Rotina de recepção de animais com dez eventos, seletor genérico ("Selecione"), ficha do animal,
tipo de ação dos campos da rotina e calendário. Nomes de fazendas, pessoas e animais são fictícios."""
import json
from tablet import campo, seg, lado, tit, obs, app, ICO

FAZ = '<span data-fazenda-nome>FAZENDA BOA FORTUNA</span>'
RESP1, RESP2 = 'CARLOS BRANDÃO', 'RAFAEL MOURA'

# listas dos seletores (todas fictícias ou genéricas)
LISTAS = {
 'tipo': ['Engorda', 'Reprodução', 'Doadora', 'Receptora'],
 'raca': ['NELORE', 'ANGUS', 'BRANGUS', 'TABAPUÃ', 'GUZERÁ', 'SENEPOL', 'GIROLANDO', 'CRUZADO'],
 'grau': ['1/2', '1/4', '3/4', '5/8', '11/16', 'CARA LIMPA', 'LIVRO ABERTO', 'NÃO IDENTIFICADO', 'PURO DE CRUZA', 'PURO DE ORIGEM'],
 'pelagem': ['BRANCA', 'CASTANHA', 'CINZA', 'NÃO INFORMADA', 'PADRÃO', 'PRETA', 'VERMELHA'],
 'rebanho': ['COML', 'ELITE', 'CONFINAMENTO', 'RECRIA', 'PO', 'MB24', 'REPOSIÇÃO'],
 'lote_aval': ['0 DENTES', '2 DENTES', '4 DENTES', '6 DENTES', 'BOCA CHEIA', 'REFUGO'],
 'lote_final': ['ENGORDA', 'REPRODUÇÃO', 'RECRIA', 'DESCARTE', 'VENDA', 'REPOSIÇÃO'],
 'lote_alim': ['CONFINAMENTO 2026', 'ENGORDA 2026', 'SEMICONFINAMENTO', 'CREEP', 'PASTO SUPLEMENTADO', 'RECRIA ÁGUAS 2026'],
 'local': ['CURRAL 1', 'CURRAL 2', 'CURRAL 3', 'PASTO 1', 'PASTO 2', 'PASTO MORRO', 'PASTO A', 'PASTO B', 'PASTO C', 'PIQUETE 1', 'PIQUETE 2', 'EMBARQUE'],
 'advertencia': ['ANIMAIS COM REAÇÃO', 'ANIMAL PERDEU CHIP', 'ANIMAL PERDEU O NÚMERO VISUAL', 'ANIMAL SEM ID USUAL', 'BOI SEM ORELHAS',
                 'CONFERIR CHIP ELETRÔNICO', 'CONFERIR SEXO', 'CONFIRMAR LOCALIDADE', 'DESCARTE', 'VERIFICAR DIAS DE GESTAÇÃO'],
 'vacina': ['POLIGUARD FC', 'DECTOMAX', 'AFTOSA', 'BRUCELOSE B19', 'CLOSTRIDIOSE', 'RAIVA', 'IVOMEC GOLD'],
 'embarque': ['EMBARQUE', 'EMBARQUE 2'],
 'lote_iatf': ['LOTE 1 SET23', 'NELORES', 'NOVILHAS 1 2027', 'RA CARIMBO 7', 'LOTE 1 SET 23', 'LOTE 2 SET 23', 'LOTE 4 RESSINC', 'TESTE ORDEM ABORTO'],
 'ordem': ['BEZERRA', 'NOVILHA', 'PRIMÍPARA', 'SECUNDÍPARA', 'MULTÍPARA'],
 'pasto': ['CURRAL A1', 'CURRAL A1 FORMA', 'CURRAL A2', 'CURRAL A3', 'CURRAL A4', 'CURRAL B1', 'CURRAL B1 FORMA', 'CURRAL B2', 'CURRAL B2 FORMA', 'CURRAL B3', 'CURRAL B3 FORMA',
           'PASTO 1', 'PASTO 2', 'PASTO MORRO', 'PASTO TREVO', 'Q1', 'Q2', 'RECRIA', 'W1'],
 'destino': ['FRIGORÍFICO BOM CORTE', 'FRIGORÍFICO SÃO BENTO', 'FAZENDA MB'],
 'responsavel': [RESP1, RESP2, 'MARCOS VIEIRA', 'JOÃO PEDRO LIMA', 'ANA PAULA REIS'],
 'causa_morte': ['ABATE PARA CONSUMO NA PROPRIEDADE', 'ACIDENTE', 'ACIDENTE OFÍDICO', 'AFOGAMENTO/ATOLAMENTO', 'ANAPLASMOSE/BABESIOSE', 'ATAQUE DE ONÇA', 'BOTULISMO',
                 'BRUCELOSE', 'CHOQUE ELÉTRICO', 'CLOSTRIDIOSE', 'DESIDRATAÇÃO', 'INTOXICAÇÃO POR PLANTA', 'PNEUMONIA', 'RAIO', 'TIMPANISMO', 'TRISTEZA PARASITÁRIA'],
 'tipo_parto': ['Normal', 'Puxado', 'Cesariana', 'Aborto', 'Morte Embrionária'],
 'situacao_cria': ['Vivo', 'Descartado', 'Natimorto'],
 'tamanho': ['Pequeno', 'Médio', 'Grande'],
 'sexo': ['Macho', 'Fêmea'],
 'animais': ['ID Usual: 2210-25|Sexo: Fêmea|Data nascimento: 09/08/2019|Raça: NELORE|Tipo: Reprodução',
             'ID Usual: 0014|Sexo: Fêmea|Data nascimento: 02/08/2018|Tipo: Receptora',
             'ID Usual: AC201|Sexo: Fêmea|Data nascimento: 10/01/2020|Raça: NELORE|Tipo: Reprodução',
             'ID Usual: AC202|Sexo: Fêmea|Data nascimento: 10/01/2020|Raça: NELORE|Tipo: Reprodução',
             'ID Usual: AC204|Sexo: Fêmea|Data nascimento: 10/01/2020|Raça: NELORE|Tipo: Reprodução',
             'ID Usual: TT301|Sexo: Fêmea|Data nascimento: 02/01/2019|Raça: NELORE|Tipo: Reprodução'],
 'fazendas': ['FAZENDA BOA FORTUNA', 'FAZENDA GADO MANSO', 'FAZENDA TAVARES', 'FAZENDA AMARAL', 'FAZENDA TRÊS BARRAS',
              'FAZENDA SÃO BENTO', 'FAZENDA ÁGUA LIMPA', 'FAZENDA PEDRA BRANCA', 'FAZENDA BELA VISTA', 'FAZENDA CAPÃO ALTO'],
}

# eventos da rotina de recepção -> página do tablet
EXEC_NOVOS = {'Alteração de Animais': 25, 'Movimentação entre Lote Avaliação': 26, 'Movimentação entre Lote Finalidade': 27,
              'Movimentação entre Lote Alimentar': 28, 'Pesagem': 29, 'Pesagens': 29, 'Apartação': 30, 'Medições': 31,
              'Inventário': 32, 'Advertência': 33, 'Vacinação': 34, 'Parto': 35, 'Venda de Animais': 38,
              'Identificação Eletrônica': 41, 'Movimentação entre Pastos': 43,
              # Fazenda Amaral (cadastro de animais): telas próprias do vídeo
              'amaral|Entrada de Animais': 40, 'amaral|Pesagem': 42,
              'Inseminação Artificial': 45, 'Inseminação artificial': 45,
              # Apresentação de Animais (Fazenda Amaral): a movimentação vai direto para o pasto fixo, sem tela
              'Apresentação de Animais': 46, 'Apresentação de Animais|Pesagem': 47, 'Apresentação de Animais|Movimentação entre Pastos': 0,
              'det|Apresentação de Animais|Movimentação entre Pastos': 'Destino: CFTO P 01',
              # Avaliação e Apartação de Animais (vídeo Avaliação de animais 3)
              'Avaliação e Apartação de Animais|Apresentação de Animais': 48, 'Avaliação e Apartação de Animais|Pesagem': 49,
              'Avaliação e Apartação de Animais|Movimentação entre Pastos': 50}

ROTINA_POS_RECEPCAO = ('Pós Recepção', ' &gt; '.join(['Identificação Pós Recepção', 'Alteração de Animais', 'Movimentação entre Lote Avaliação', 'Movimentação entre Lote Finalidade',
                   'Movimentação entre Lote Alimentar', 'Pesagem', 'Apartação', 'Medições', 'Inventário', 'Advertência', 'Vacinação']))

ROTINA_RECEPCAO = ('Recepção de Animais', ' &gt; '.join(['Alteração de Animais', 'Movimentação entre Lote Avaliação', 'Movimentação entre Lote Finalidade',
                   'Movimentação entre Lote Alimentar', 'Pesagem', 'Apartação', 'Medições', 'Inventário', 'Advertência', 'Vacinação']))

def _volta(p, h):
    return h.replace(f'<button class="{p}-volta" type="button" aria-label="Voltar">', f'<button class="{p}-volta" type="button" data-acao="nav-volta:" aria-label="Voltar">')

def _lado(p, peso='Não identificado'):
    return lado(p, '<span data-exec-id>MB-001</span>', [('Sexo / Tipo', 'Macho / Engorda'), ('Raça / G. Sangue', 'NELORE / CL'), ('Data nascimento (Idade)', '10/11/2025 (1a0m)'),
                                                        ('Pasto', 'CURRAL 1')], [('Último Peso', peso, 'amarela')], ficha=True)

def sel(p, rotulo, chave, obrig=False, valor=None, det=None, ref=None):
    """campo "Selecione" que abre o seletor; preenchido mostra a lixeira."""
    ob = ' <b>*</b>' if obrig else ''
    ini = f' data-ini="{valor}"' if valor else ''
    dt = f' data-det="{det}"' if det else ''
    rf = f' data-ref="{ref}"' if ref else ''
    span = f'<span>{valor}</span>' if valor else f'<span class="{p}-ph">Selecione</span>'
    return (f'<div class="{p}-campo{" is-preenchido" if valor else ""}" data-preenchivel{ini}{dt}{rf}><label>{rotulo}{ob}</label>'
            f'<div class="{p}-input {p}-input--toque">{span}<button class="{p}-bt {p}-bt--lupa" type="button" aria-label="Buscar">{ICO["lupa"]}</button>'
            f'<button class="{p}-bt {p}-bt--lixo" type="button" data-acao="limpar-campo" aria-label="Limpar">{ICO["lixo"]}</button>'
            f'<button class="{p}-toque" type="button" data-acao="picker:{chave}" data-titulo="{rotulo}" aria-label="Selecionar {rotulo}"></button></div></div>')

def txt(p, rotulo, sugestao, obrig=False, det=None, ph='Digite', extra=''):
    """campo de digitação: o toque preenche o valor de demonstração."""
    ob = ' <b>*</b>' if obrig else ''
    dt = f' data-det="{det}"' if det else ''
    return (f'<div class="{p}-campo"{dt}><label>{rotulo}{ob}</label><div class="{p}-input {p}-input--toque">'
            f'<input class="{p}-entrada" type="text" inputmode="decimal" placeholder="{ph}" aria-label="{rotulo}" data-tap="{sugestao}"{extra} autocomplete="off">'
            f'<button class="{p}-toque" type="button" data-acao="tap-fill" aria-label="{rotulo}"></button></div></div>')

def confirma(p, popup, texto, sim, nao):
    return (f'<div class="{p}-modal" data-popup="{popup}"><div class="{p}-dialogo" data-acao=""><h4>Confirmação</h4><p>{texto}</p>'
            f'<div><button type="button" data-acao="{sim}">SIM</button><button type="button" data-acao="{nao}">NÃO</button></div></div></div>')

def avancar(p, acao='exec-next'):
    return f'<button class="{p}-avancar" type="button" data-acao="{acao}">AVANÇAR</button>'

def _evento(p, titulo, corpo, modal='', peso='Não identificado'):
    h = app(p, FAZ, ('execucao', '<span data-exec-data>27/10/2026</span>'), tit(p, titulo, info=False) + obs(p) + corpo, _lado(p, peso), modal=modal, gaveta=True, vaca='nav:3')
    return _volta(p, h)

# ---------------------------------------------------------------- eventos da rotina de recepção
def tela_alteracao(p):
    c = (f'<div class="{p}-campo"><label>ID Usual <b>*</b></label><div class="{p}-input"><input class="{p}-entrada" type="text" value="MB-001" data-exec-input aria-label="ID Usual"></div></div>'
         + seg(p, 'Sexo', ['Fêmea', 'Macho'], 1) + sel(p, 'Tipo', 'tipo') + txt(p, 'Idade (Meses)', '12') + sel(p, 'Raça', 'raca')
         + sel(p, 'Grau de sangue', 'grau') + sel(p, 'Pelagem', 'pelagem') + sel(p, 'Rebanho', 'rebanho') + avancar(p))
    return _evento(p, 'Alteração de Animais', c)

def tela_lote_aval(p):
    return _evento(p, 'Movimentação entre Lote Avaliação', sel(p, 'Lote', 'lote_aval', True, det='Lote: {v}') + avancar(p))

def tela_lote_final(p):
    m = confirma(p, 'entrada', 'Deseja executar o evento de Movimentação entre Lote Finalidade para o animal?', 'fechar', 'exec-next')
    return _evento(p, 'Movimentação entre Lote Finalidade', sel(p, 'Lote', 'lote_final', True, det='Lote: {v}') + avancar(p), m)

def tela_lote_alim(p):
    return _evento(p, 'Movimentação entre Lote Alimentar', sel(p, 'Lote', 'lote_alim', True, valor='ENGORDA 2026', det='Lote: {v}') + avancar(p))

def tela_pesagem_rec(p):
    m = confirma(p, 'entrada', 'Deseja pesar o animal?', 'fechar', 'exec-next')
    return _evento(p, 'Pesagem', txt(p, 'Peso', '286', True, det='Peso: {v} KG') + avancar(p), m)

def tela_apartacao(p):
    m = confirma(p, 'avancar', 'Confirma a movimentação do animal para a localização <b data-ref-txt="loc"></b>?', 'exec-next', 'fechar')
    return _evento(p, 'Apartação', sel(p, 'Localização', 'local', True, det='Apartado para: {v}', ref='loc') + avancar(p, 'confirma-avancar'), m, peso='11/11/2026 (0m)<br>286.00 Kg<br>GMD: 0.38')

def tela_medicao(p):
    c = (f'<p class="{p}-slot__sub">1º Medição</p>' + campo(p, 'Avaliação', 'ALTURA', False, True) + txt(p, 'Valor', '35', True, det='ALTURA ({v})')
         + campo(p, 'Responsável', RESP2, False, True)
         + f'<p class="{p}-slot__sub">2º Medição</p>' + campo(p, 'Avaliação', 'APRUMOS', False, True) + txt(p, 'Valor', '4', True, det='APRUMOS ({v})')
         + campo(p, 'Responsável', RESP2, False, True) + avancar(p))
    return _evento(p, 'Medição', c, peso='11/11/2026 (0m)<br>286.00 Kg<br>GMD: 0.38')

def tela_inventario_rec(p):
    return _evento(p, 'Inventário', sel(p, 'Responsável', 'responsavel', True, valor=RESP1) + avancar(p), peso='11/11/2026 (0m)<br>286.00 Kg<br>GMD: 0.38')

def tela_advertencia(p):
    m = confirma(p, 'entrada', 'Deseja registrar Advertência ao animal?', 'fechar', 'exec-next')
    return _evento(p, 'Advertência', sel(p, 'Tipo', 'advertencia', True, det='Tipo: {v}') + avancar(p), m, peso='11/11/2026 (0m)<br>286.00 Kg<br>GMD: 0.38')

def tela_vacinacao_rec(p):
    c = (f'<p class="{p}-slot__sub">1º Vacina</p>' + sel(p, 'Vacina', 'vacina', True, valor='POLIGUARD FC', det='{v}', ref='vac')
         + txt(p, 'Dose', '5', True) + campo(p, 'Unidade de uso', 'MILILITRO', False, True) + sel(p, 'Responsável', 'responsavel', False, valor=RESP1)
         + f'<p class="{p}-slot__sub">2º Vacina</p>' + sel(p, 'Vacina', 'vacina', True, valor='DECTOMAX', det='{v}')
         + txt(p, 'Dose', '4', True) + campo(p, 'Unidade de uso', 'UNIDADE', False, True) + sel(p, 'Responsável', 'responsavel', False, valor=RESP1)
         + avancar(p, 'confirma-avancar'))
    m = confirma(p, 'avancar', 'Confirma a aplicação de: <b data-ref-txt="vac"></b>?', 'exec-next', 'fechar')
    return _evento(p, 'Vacinação', c, m, peso='11/11/2026 (0m)<br>286.00 Kg<br>GMD: 0.38')

# ---------------------------------------------------------------- telas de apoio
def tela_picker(p):
    corpo = (f'<div class="{p}-busca"><input type="text" placeholder="Digite para filtrar" aria-label="Filtrar" data-filtro-opcao autocomplete="off">{ICO["lupa"]}'
             f'<button class="{p}-toque" type="button" data-acao="focar" aria-label="Filtrar"></button></div><div data-pick-lista></div>')
    h = app(p, '', ('titulo', '<span data-pick-titulo>Selecione</span>', ''), corpo, attrs=' data-proto data-sem-appbar')
    return _volta(p, h)

def tela_ficha(p):
    def sec(t, pares):
        it = ''.join(f'<div><small>{r}</small><b>{v}</b></div>' for r, v in pares)
        return f'<fieldset class="{p}-ficha-sec"><legend>{t}</legend><div class="{p}-ficha-grade">{it}</div></fieldset>'
    corpo = (sec('Dados Gerais', [('Sexo / Tipo', 'Macho / Engorda'), ('Raça / G. Sangue', 'NELORE / CL'), ('Data Nascimento', '10/11/2025'), ('Idade', '1a0m'),
                                  ('Compra', '27/03/2026'), ('Fornecedor', 'AGROPECUÁRIA MODELO'), ('Peso Entrada', '200.00'), ('Rebanho', 'COML')])
             + sec('Genealogia', [('Pai', '- / -'), ('Mãe', '- / -'), ('Avô Materno', '- / -'), ('Mãe Receptora', '- / -')])
             + sec('Localidades', [('Localização Atual', 'PASTO A'), ('Setor', '-'), ('Mov. entre Lote Avaliação', '2 DENTES'), ('Mov. entre Lote Alimentar', 'ENGORDA 2026'),
                                   ('Lote Genético', '-'), ('Mov. entre Lote Finalidade', 'ENGORDA')])
             + sec('Pesagens', [('Data Peso Anterior', '27/03/2026'), ('Peso Anterior', '200.00'), ('Data Peso Atual', '11/11/2026'), ('Peso Atual', '286.00'), ('GPD', '0.38'), ('GMD', '0.38')])
             + f'<fieldset class="{p}-ficha-sec"><legend>Parto(s)</legend><div class="{p}-ficha-tab"><span>Data</span><span>ID Usual</span><span>Desmame</span><span>Peso</span><span>Situação</span></div>'
               f'<p class="{p}-ficha-vazio">Sem registros.</p></fieldset><div style="height:4cqh;flex:0 0 auto"></div>')
    h = app(p, '', ('titulo', 'Ficha do Animal <b class="' + p + '-ficha-id" data-exec-id>MB-001</b><small class="' + p + '-ficha-sub">INFORMAÇÕES COMPLEMENTARES</small>', ''), corpo,
            attrs=' data-proto data-sem-appbar')
    return _volta(p, h)

def tela_tipo_acao(p):
    barras = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 5h2v14H3zm4 0h1v14H7zm3 0h2v14h-2zm4 0h1v14h-1zm3 0h2v14h-2zm4 0h1v14h-1z"/></svg>'
    pino = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M15 3l6 6-3 1-3 3 1 5-2 2-4-4-5 5-1-1 5-5-4-4 2-2 5 1 3-3z"/></svg>'
    xis = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>'
    corpo = (f'<h3 class="{p}-acao-tit" data-acao-titulo>Campo</h3>'
             f'<button class="{p}-acao-op {p}-acao-op--ler" type="button" data-acao="acao-tipo:ler">{barras}Ler a cada vez</button>'
             f'<div class="{p}-acao-ler" data-ler-conf style="display:none"><label data-ler-rot>Campo</label><p data-ler-val></p>'
             f'<button class="{p}-acao-ok {p}-acao-ok--ler" type="button" data-acao="acao-ler-ok">OK</button></div>'
             f'<button class="{p}-acao-op {p}-acao-op--fixar" type="button" data-acao="acao-tipo:fixar">{pino}Fixar valor</button>'
             f'<div class="{p}-acao-fixar" data-fixar style="display:none"><label>Valor</label><div class="{p}-input {p}-input--toque">'
             f'<input class="{p}-entrada" type="text" placeholder="Digite" aria-label="Valor" data-tap="" autocomplete="off"><button class="{p}-toque" type="button" data-acao="tap-fill" aria-label="Valor"></button></div>'
             f'<button class="{p}-acao-ok" type="button" data-acao="acao-ok">OK</button></div>'
             f'<button class="{p}-acao-op {p}-acao-op--nao" type="button" data-acao="acao-tipo:nao">{xis}Não utilizar</button>')
    h = app(p, '', ('titulo', 'Selecione o tipo de ação', ''), corpo, attrs=' data-proto data-sem-appbar')
    return _volta(p, h)

def calendario(p):
    """calendário: o mês é desenhado pelo JS (setas para meses anteriores/seguintes)."""
    return (f'<div class="{p}-modal" data-popup="calendario"><div class="{p}-cal" data-acao=""><div class="{p}-cal__cab"><p class="{p}-cal__mes" data-cal-mes></p>'
            f'<button type="button" data-acao="cal-mes:-12" aria-label="Ano anterior">«</button><button type="button" data-acao="cal-mes:-1" aria-label="Mês anterior">‹</button>'
            f'<button type="button" data-acao="cal-mes:1" aria-label="Próximo mês">›</button><button type="button" data-acao="cal-mes:12" aria-label="Próximo ano">»</button></div>'
            f'<div class="{p}-cal__sem"><span>D</span><span>S</span><span>T</span><span>Q</span><span>Q</span><span>S</span><span>S</span></div>'
            f'<div class="{p}-cal__dias" data-cal-dias></div><div class="{p}-cal__bt"><button type="button" data-acao="fechar">CANCELAR</button>'
            f'<button type="button" data-acao="cal-selecionar">SELECIONAR</button></div></div></div>')

def progresso_carga(p):
    return (f'<div class="{p}-modal" data-popup="carga"><div class="{p}-dialogo {p}-carga-prog" data-acao=""><i class="{p}-spin"></i>'
            f'<p>Carregando dados de: <b data-carga-item>Animais</b></p><strong data-carga-pct>0% Concluído</strong></div></div>')

# ---------------------------------------------------------------- evento Parto (vídeo MBCURRAL - PARTOS)
PAI = ('0870 SERRA ALTA', 'SERRA ALTA FIV 2207')

def _lado_parto(p):
    return lado(p, '<span data-exec-id>2210-25</span>', [('Sexo / Tipo', 'Fêmea / Reprodução'), ('Raça / G. Sangue', 'NELORE / CEIP'), ('Data nascimento (Idade)', '09/08/2019 (7a3m)'),
                                                          ('Ordem', 'Multípara'), ('Situação / Estado', 'Servida / Solteira'), ('Pasto', 'PASTO MORRO')],
                [('Última cobertura', f'IA - 05/02/2026 (293 Dias)<br>{PAI[0]} - Previsão do Parto: 13/11/2026', 'verde'),
                 ('Último parto', 'Normal - 10/11/2025', 'verde'), ('Último Peso', '14/08/2026 (7a0m)<br>455.00 Kg<br>GMD: 0.42', 'amarela')], ficha=True)

def _passos(p, rotulo, ph='Toque'):
    return (f'<div class="{p}-campo" data-passos><label>{rotulo}</label>'
            f'<div class="{p}-input {p}-input--off"><span class="{p}-ph" data-valor="" data-ph="{ph}">{ph}</span></div>'
            f'<div class="{p}-passos"><button type="button" data-passo="1">+1</button><button type="button" data-passo="0.5">+0,5</button>'
            f'<button type="button" data-passo="0.25">+0,25</button><button type="button" data-passo="0" aria-label="Zerar">{ICO["lixo"]}</button></div></div>')

def tela_parto(p):
    data = (f'<div class="{p}-campo" data-det-data><label>Data <b>*</b></label><div class="{p}-input {p}-input--toque"><span class="{p}-ph" data-cal-data>Selecione a data...</span>'
            f'<button class="{p}-bt" type="button" data-acao="limpar-data" aria-label="Limpar">{ICO["lixo"]}</button>'
            f'<button class="{p}-toque" type="button" data-acao="calendario" data-cal-ini="17/11/2026" aria-label="Selecionar data"></button></div></div>')
    crias = (f'<div class="{p}-campo"><label>Crias <b>*</b> <i class="{p}-mais" role="button" data-acao="cria-nova" aria-label="Nova cria">{ICO["mais"]}</i></label>'
             f'<ul class="{p}-lista" data-crias-exec data-vazio-texto="Sem registros."><li class="{p}-item {p}-item--vazio" data-vazio>Sem registros.</li></ul></div>')
    corpo = (data + sel(p, 'Tipo de Parto', 'tipo_parto', True, valor='Normal', det='Tipo: {v}') + sel(p, 'Rebanho', 'rebanho', False, valor='ELITE')
             + _passos(p, 'Score Corpóreo') + sel(p, 'Responsável', 'responsavel', True, valor=RESP1)
             + campo(p, 'Localização após o parto', 'PASTO 2', False) + crias + txt(p, 'Observação', 'Nasceu 100% saudável', ph='Digite')
             + f'<div class="{p}-toast" data-toast-parto></div>' + avancar(p, 'parto-avancar'))
    h = app(p, FAZ, ('execucao', '<span data-exec-data>27/10/2026</span>'), tit(p, 'Parto', info=False) + obs(p) + corpo, _lado_parto(p), modal=calendario(p), gaveta=True, vaca='nav:3')
    return _volta(p, h)

def tela_cria(p):
    pai = (f'<div class="{p}-cria-dados"><b>Dados da Mãe</b><small>ID Usual: <span data-exec-id>2210-25</span></small>'
           f'<b>Dados do Pai</b><small>ID Usual: {PAI[0]}<br>Nome: {PAI[1]}</small></div>')
    corpo = (pai + seg(p, '', ['Fêmea', 'Macho'], 0) + sel(p, 'Situação da Cria', 'situacao_cria', True, valor='Vivo')
             + txt(p, 'ID Usual', '', True, extra=' data-cria-id') + txt(p, 'ID Secundário', '', extra=' data-cria-id2') + txt(p, 'SISBOV', '')
             + txt(p, 'Nome', 'NV 456', extra=' data-cria-nome') + campo(p, 'Identificação eletrônica', '', False, bt=None)
             + txt(p, 'Peso', '35', True) + sel(p, 'Raça', 'raca', True, valor='NELORE') + sel(p, 'Tipo', 'tipo', True)
             + _passos(p, 'Score Corpóreo') + seg(p, 'Tamanho Cria', ['Pequeno', 'Médio', 'Grande'], 1)
             + sel(p, 'Pelagem', 'pelagem', False, valor='BRANCA') + sel(p, 'Grau de sangue', 'grau', False, valor='PURO DE ORIGEM')
             + sel(p, 'Movimentação entre Lote Avaliação', 'lote_aval', False)
             + f'<button class="{p}-avancar" type="button" data-acao="cria-salvar" style="margin-top:2cqh">SALVAR</button><div style="height:12cqh;flex:0 0 auto"></div>')
    m = (f'<div class="{p}-modal" data-popup="cria-nome"><div class="{p}-dialogo" data-acao=""><h4>Confirmação</h4><p>O Animal <b data-cria-dup></b> está usando o mesmo nome, deseja prosseguir?</p>'
         f'<div><button type="button" data-acao="cria-salvar-ok">SIM</button><button type="button" data-acao="fechar">NÃO</button></div></div></div>')
    acoes = f'<span class="{p}-subacoes"><button type="button">{ICO["ajuda"]} Ajuda</button></span>'
    h = app(p, '', ('titulo', 'Cria', acoes), corpo, modal=m, attrs=' data-proto data-sem-appbar')
    return _volta(p, h)

def listas_json():
    return '<script type="application/json" data-listas>' + json.dumps(LISTAS, ensure_ascii=False) + '</script>'

def tela_perda_implante(p):
    """evento Perda de Implante do D8 (vídeo MBCURRAL - D8): Perdeu? e responsável."""
    lado_h = lado(p, '<span data-exec-id>MB-001</span>', [('Sexo / Tipo', 'Fêmea / Receptora'), ('Raça / G. Sangue', 'NELORE / NI'), ('Data nascimento (Idade)', '01/01/2015 (11a11m)'),
                                                           ('Ordem', 'Secundípara'), ('Situação / Estado', 'Vazia / Parida'), ('Pasto', 'Não Informado')],
                  [('Lote de IATF (Protocolo)', 'INSERÇÃO IMPLANTE (D8) em 05/12', 'verde'), ('Manejo atual', 'D8', 'verde'),
                   ('Medicamentos do protocolo', 'ECP - 2ML<br>SINCRO ECG - 2ML<br>2,5ML PROSTAGLANDINA - 2,5ML', 'verde'), ('Implante', 'Retirada: 9 Horas', 'verde'),
                   ('Último parto', 'Normal - 27/01/2025', 'verde'), ('Último Peso', '27/11/2026 (0m)<br>440.00 Kg<br>GMD: -0.01', 'amarela')], ficha=True)
    corpo = (tit(p, 'Perda de Implante') + obs(p) + seg(p, 'Perdeu?', ['Não', 'Sim'], 0, True) + sel(p, 'Responsável', 'responsavel', True, valor=RESP1) + avancar(p))
    h = app(p, FAZ, ('execucao', '<span data-exec-data>07/12/2026</span>'), corpo, lado_h, gaveta=True, vaca='nav:3')
    return _volta(p, h)

def tela_venda_exec(p):
    """evento Venda de Animais (vídeo MBCURRAL - VENDA COM PESO): dados fixos da rotina, embarque lido e confirmação do animal mamando."""
    m = confirma(p, 'avancar', 'Este animal está com a situação <b>Mamando</b>. Deseja realmente vendê-lo?', 'exec-next', 'fechar')
    c = (campo(p, 'Data', '07/12/2026', True, True) + campo(p, 'Documento', '07122026', False, True, bt=None)
         + sel(p, 'Destino', 'destino', True, valor='FRIGORÍFICO BOM CORTE', det='Destino: {v}')
         + sel(p, 'Embarque', 'embarque', True, det='Embarque: {v}') + avancar(p, 'confirma-avancar'))
    return _evento(p, 'Venda de Animais', c, m, peso='07/12/2026 (0m)<br>286.00 Kg<br>GMD: 0.38')

SYNC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.3-4.3L4 8.5M4 4v4.5h4.5M4 13a8 8 0 0 0 14.3 4.3l1.7-1.8M20 20v-4.5h-4.5"/></svg>'
# ---------------------------------------------------------------- configuração do bastão e cadastro de animais (vídeo MBCURRAL - CONF BASTAO E CADASTRO)
CK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>'
TIPOS_DISP = ['Bastão ALLFLEX RS420', 'Bastão TRUTEST XRP2', 'Leitor UHF PAINEL RFID ALLTAGS 8', 'Bastão ANIMALLTAG AT05', 'Bastão RT100 V8']
DISPOSITIVOS = [('KP-LE703', '02:3B:6E:91:A4:7C'), ('RS420', '00:04:3E:5A:C2:9E'), ('QCY-APP', '4C:7F:21:3D:88:10'),
                ('MULTSOFT-TAB01', 'DC:21:48:2D:B1:E8'), ('Watch 10', '2A:07:C9:41:5E:D3'), ('REDMI Buds 8 Active(BLE)', 'F4:6A:09:B2:17:4C')]

def tela_config_geral(p):
    """Configurações Gerais: integração com bastão, balança e leitor; o toque no dispositivo pareado escolhe o modelo."""
    ck = lambda r: f'<button class="{p}-check {p}-check--esq" type="button" data-acao="check-toggle"><i>{CK}</i>{r}</button>'
    fs = lambda leg, perg, extra='', attr='': (f'<fieldset class="{p}-carga-fs"><legend>{leg}</legend><p class="{p}-bt-pergunta">{perg}</p>'
                                              + seg(p, '', ['Sim', 'Não'], 1).replace(f'class="{p}-seg" role="group"', f'class="{p}-seg" role="group"{attr}') + extra + '</fieldset>')
    corpo = (fs('Bastão', 'Fazer Integração com Bastão Eletrônico?', f'<div class="{p}-cg" style="margin:0"><div>{ck("Ler a Cria no Parto")}</div><div>{ck("Obrigatório")}</div></div>', ' data-dica-seg')
             + fs('Balança', 'Fazer Integração com Balança Eletrônica?')
             + fs('Leitor Eletrônico', 'Fazer Integração com Leitor Eletrônico?', f'<div class="{p}-cg" style="margin:0"><div>{ck("Ler a Cria no Parto")}</div></div>')
             + f'<p class="{p}-carga-t">Dispositivos Pareados</p><div class="{p}-disp {p}-disp--toque"><div>Lista de Dispositivos</div>'
             + ''.join(f'<div data-acao="disp-tipo"><span>{n}<small>{mac}</small></span><span data-disp-tipo></span></div>' for n, mac in DISPOSITIVOS)
             + f'</div><div style="height:12cqh;flex:0 0 auto"></div>')
    ops = ''.join(f'<button class="{p}-opcao {p}-opcao--simples" type="button" data-acao="disp-op"><i></i>{t}</button>' for t in TIPOS_DISP)
    modal = (f'<div class="{p}-dica" data-dica>Veja a lista de dispositivos pareados e identifique pelo modelo do bastão/balança. Se não estiver na lista, acesse em seu dispositivo as '
             f'"Configurações Bluetooth" e efetue o pareamento. Ao identificar o bastão na lista, toque no item e selecione o modelo desejado.</div>'
             f'<div class="{p}-toast" data-toast-cfg>Salvo com sucesso!</div>'
             f'<div class="{p}-modal" data-popup="disp" data-acao="fechar"><div class="{p}-dialogo {p}-dialogo--tipo" data-acao=""><h4>Selecione o tipo</h4><section>{ops}</section>'
             f'<div><button type="button" data-acao="fechar">CANCELAR</button><button type="button" data-acao="disp-salvar">SALVAR</button></div></div></div>'
             f'<div class="{p}-fixo"><button type="button" data-acao="config-salvar">{ICO["check"]} Salvar</button></div>')
    acoes = f'<span class="{p}-subacoes"><button type="button">{ICO["check"]} Limpar</button></span>'
    h = app(p, '<span data-fazenda-nome>FAZENDA BOA FORTUNA</span>', ('titulo', 'Configuração', acoes), corpo, modal=modal, attrs=' data-proto', gaveta=True, vaca='nav:3')
    return _volta(p, h)

def _evento_rv(p, titulo, corpo, peso='Não identificado', modal=''):
    """eventos do cadastro na Fazenda Amaral: novilha recém-cadastrada; o número do brinco aparece sob o ID depois da leitura."""
    lado_h = lado(p, '<span data-exec-id>MB-001</span>', [('Sexo / Tipo', 'Fêmea / Reprodução'), ('Raça / G. Sangue', 'NELORE /'), ('Data nascimento (Idade)', '07/08/2025 (1a4m)'),
                                                           ('Ordem', 'Novilha'), ('Situação / Estado', 'Vazia / Solteira'), ('Pasto', 'Não Informado')], [('Último Peso', peso, 'amarela')], ficha=True)
    lado_h = lado_h.replace('</p>', f'</p><p class="{p}-lado-ident" data-exec-ident></p>', 1)
    h = app(p, FAZ, ('execucao', '<span data-exec-data>07/12/2026</span>'), tit(p, titulo, info=False) + obs(p) + corpo, lado_h, modal=modal, gaveta=True, vaca='nav:3')
    return _volta(p, h)

def tela_entrada_rv(p):
    c = (seg(p, 'Sexo', ['Fêmea', 'Macho'], 0, True) + sel(p, 'Tipo', 'tipo', True, valor='Reprodução') + sel(p, 'Ordem', 'ordem', True, valor='Novilha')
         + txt(p, 'Idade (Meses)', '16', True) + campo(p, 'Estado Inicial', 'Solteira', False) + sel(p, 'Raça', 'raca', True, valor='NELORE')
         + campo(p, 'Produtor', 'CARLOS BRANDÃO', False) + avancar(p))
    return _evento_rv(p, 'Entrada de Animal', c)

def tela_ident_exec(p):
    """Identificação eletrônica na execução: o bastão da cena conecta e lê o brinco; AVANÇAR só depois da leitura."""
    c = (f'<div class="{p}-campo {p}-ident"><label>Identificação eletrônica <b>*</b></label><div class="{p}-input {p}-input--off" data-ident-exec><span></span>'
         f'<button class="{p}-toque" type="button" data-acao="ler-bastao" aria-label="Ler o brinco"></button></div></div>'
         f'<div class="{p}-bst {p}-bst--exec" data-bst="off"><button class="{p}-bst__off" type="button" data-acao="bastao-conectar"><b>Bastão desconectado</b><u>Clique aqui para reconectar</u></button>'
         f'<span class="{p}-bst__con"><i class="{p}-bst__giro"></i>Conectando, aguarde...</span><span class="{p}-bst__ok">{SYNC} Bastão conectado</span></div>'
         f'<button class="{p}-avancar" type="button" data-acao="exec-next" data-ident-avancar disabled>AVANÇAR</button>')
    return _evento_rv(p, 'Identificação eletrônica', c)

def tela_pesagem_rv(p):
    return _evento_rv(p, 'Pesagem', txt(p, 'Peso', '330', True, det='Peso: {v} KG') + avancar(p))

def tela_mov_pastos(p):
    return _evento_rv(p, 'Movimentação entre Pastos', sel(p, 'Pasto', 'pasto', True, det='Destino: {v}') + avancar(p), peso='07/12/2026 (0m)<br>330.00 Kg<br>GMD: Não Identificado')

# ---------------------------------------------------------------- inseminação artificial (vídeo MBCURRAL - INSEMINAÇÃO); touros fictícios
TOUROS = [dict(nome='PZT TESTE 212', raca='NOT IDENTIFIED'), dict(rgn='20996', raca='NOT IDENTIFIED'), dict(id='00000002', raca='ABERDEEN ANGUS'),
          dict(id='0001', nome='VALENTE 01', raca='WAGYU'), dict(id='01012020', rgn='01012020', nome='TOURO DA GAROTA 1', raca='NELORE'),
          dict(id='01012021', rgn='010121', nome='TOURO DAS PALMEIRAS', raca='ABERDEEN ANGUS'), dict(id='010124 ESTRELA', rgn='010124', nome='TOURO DA ESTRELA', raca='ANGUS'),
          dict(id='020202', raca='ABERDEEN ANGUS'), dict(id='TROVÃO', rgn='TROVÃO', raca='COMPOSTO'), dict(id='TROVÃO (J)', rgn='TROVÃO(J)', raca='BRAFORD'),
          dict(id='TROVÃO - 3049', rgn='TROVÃO-3049', raca='NELORE'), dict(id='TROVÃO DA FM', rgd='TROVÃO DA FM', nome='ZH A110092', raca='NOT IDENTIFIED'),
          dict(id='TROVÃO DA SS', raca='NELORE'), dict(id='TROVÃO DA SS 2', rgn='TROVÃO DA SS', raca='NELORE')]

def _touro_bt(p, t):
    rot = [('ID Usual', 'id'), ('RGN', 'rgn'), ('RGD', 'rgd'), ('Nome', 'nome'), ('Raça', 'raca')]
    linhas = '<br>'.join(f'<b>{r}:</b> {t[k]}' for r, k in rot if k in t)
    valor = t.get('id') or t.get('rgn') or t.get('nome')
    return f'<button class="{p}-opcao {p}-opcao--multi {p}-touro" type="button" data-acao="touro-op" data-valor="{valor}" data-nome="{t.get("nome", "")}"><span>{linhas}</span></button>'

def tela_touros(p):
    """seletor de touro da inseminação: abas Todos / Recentes e filtro."""
    abas = seg(p, '', ['Todos', 'Recentes'], 1, escolha=['todos', 'recentes'])
    corpo = (abas + f'<div class="{p}-busca"><input type="text" placeholder="Digite para filtrar" aria-label="Filtrar touros" data-filtro-opcao autocomplete="off">{ICO["lupa"]}'
             f'<button class="{p}-toque" type="button" data-acao="focar" aria-label="Filtrar"></button></div>'
             f'<div class="{p}-var" data-var="todos">' + ''.join(_touro_bt(p, t) for t in TOUROS) + '</div>'
             f'<div class="{p}-var is-ativa" data-var="recentes">' + _touro_bt(p, TOUROS[3]) + '</div><div style="height:4cqh;flex:0 0 auto"></div>')
    return _volta(p, app(p, '', ('titulo', 'Selecione', ''), corpo, attrs=' data-proto data-sem-appbar'))

def tela_inseminacao_exec(p):
    lado_h = lado(p, '<span data-exec-id>MB-001</span>', [('Sexo / Tipo', 'Fêmea / Receptora'), ('Raça / G. Sangue', 'NELORE / NI'), ('Data nascimento (Idade)', '01/01/2015 (11a11m)'),
                                                           ('Ordem', 'Secundípara'), ('Situação / Estado', 'Vazia / Parida'), ('Pasto', 'Não Informado')],
                  [('Lote de IATF (Protocolo)', 'INSERÇÃO IMPLANTE (D8) em 05/12', 'verde'), ('Implante', 'Retirada: Sim. 16:23 Hs', 'verde'),
                   ('Observação', 'Intervalo IA e Retirada Implante: 48hs', 'verde'), ('Último parto', 'Normal - 27/01/2025', 'verde'),
                   ('Último Peso', '27/11/2026 (0m)<br>440.00 Kg<br>GMD: -0.01', 'amarela'), ('Lote atual', 'NOVILHAS 1 2027', 'verde')], ficha=True)
    lado_h = lado_h.replace('</p>', f'</p><p class="{p}-lado-ident">982000451236874</p>', 1)
    macho = sel(p, 'Macho', 'touro', True, det='Touro: {v}').replace('data-preenchivel', 'data-preenchivel data-touro-campo', 1).replace('data-acao="picker:touro"', 'data-acao="nav:44"')
    obs_ = (f'<div class="{p}-campo"><label>Observação</label><div class="{p}-input {p}-input--toque {p}-input--area">'
            f'<textarea class="{p}-entrada" rows="3" placeholder="Digite" aria-label="Observação" data-tap="Cio observado pela manhã." autocomplete="off"></textarea>'
            f'<button class="{p}-toque" type="button" data-acao="tap-fill" aria-label="Observação"></button></div></div>')
    corpo = (tit(p, 'Inseminação artificial') + obs(p) + macho
             + f'<div data-nome-macho style="display:none">' + campo(p, 'Nome Macho', '', False, bt=None) + '</div>'
             + campo(p, 'Dose', '1', False, True, bt=None) + seg(p, 'Tipo do sêmen', ['Congelado', 'Fresco'], 0) + seg(p, 'Tipo do sêmen', ['Fêmea', 'Macho', 'Convencional'], 2)
             + campo(p, 'Proprietário do Sêmen', RESP1, False) + sel(p, 'Responsável / Inseminador', 'responsavel', True, valor=RESP1) + obs_ + avancar(p))
    h = app(p, FAZ, ('execucao', '<span data-exec-data>07/12/2026</span>'), corpo, lado_h, gaveta=True, vaca='nav:3')
    return _volta(p, h)

# ---------------------------------------------------------------- apresentação de animais (vídeo APRESENTAÇÃO DE ANIMAIS); nomes fictícios
INDICES = [('MGTe', '17.26'), ('MP120', '-0.55'), ('MP210', '-0.7'), ('MTP210', '3.47'), ('DP120', '5.51'), ('DP210', '8.33'), ('DP365', '10.23'), ('DP450', '8.75'),
           ('DPE365', '0.86'), ('DPE450', '0.4'), ('DAOL', '3.02'), ('DACAB', '0.29'), ('DIPP', '-0.74'), ('DPG', '0.46'), ('DPA', '10.56'), ('DPAC', '5.03'),
           ('DSTAY', '85.36'), ('D3P', '78.78'), ('DPN', '0.11'), ('DES', '57.53'), ('DPS', '61.29'), ('DMS', '64.09'), ('DMAR', '0.17'), ('DCAR', '0.051'),
           ('DIMS', '-0.212'), ('DMAC', '-0.023'), ('DIPM', '-1.255')]
PARTOS_AP = [('05/02/2026', 'AMAR 6056', '20/06/26 (4m)', '162', 'Vazia'), ('29/10/2024', 'AMAR 5380', '18/06/25 (7m)', '294', 'Saída'),
             ('21/09/2023', 'AMAR 4956', '11/04/24 (6m)', '226', 'Saída'), ('01/12/2021', 'AMAR 4450', '11/08/22 (8m)', '245', 'Saída')]

AP_TOSCANA = dict(rgn='AMAR2732', nome='TOSCANA AMARAL', dados=[('Raça', 'NELORE'), ('Grau de sangue', 'PO'), ('Data nascimento', '05/11/2018'), ('Sexo', 'Fêmea'),
                  ('Idade', '8a1m'), ('Situação', 'Servida'), ('Previsão do Parto', '24/09/2027'), ('Peso', '522'), ('Último parto', '05/02/2026 - Normal'),
                  ('Genotipado', 'Não Informado'), ('Classificação', 'Não possui Avaliação'), ('Movimentação entre Lote Avaliação', 'MATRIZES'), ('Lote Genético', '-')],
                  pai='1070 DA TERRA FIRME', mae='POLIANA AMARAL', avos=['TROVÃO DS', 'HARMONIA FIV TERRA FIRME', 'IPÊ DO VALE', 'EMÍLIA DA AMARAL'],
                  indices=INDICES, partos=PARTOS_AP,
                  lado=[('RGN', 'AMAR2732'), ('Sexo / Tipo', 'Fêmea / Receptora'), ('Raça / G. Sangue', 'NELORE / PO'), ('Data nascimento (Idade)', '05/11/2018 (8a1m)'),
                        ('Ordem', 'Multípara'), ('Situação / Estado', 'Servida / Solteira'), ('Pasto', 'PASTO SERINGUEIRA')],
                  caixas=[('Última cobertura', 'MC - 03/12/2026 (6 Dias)<br>ANDES - NE<br>Previsão do Parto: 24/09/2027', 'verde'), ('Último parto', 'Normal - 05/02/2026', 'verde'),
                          ('Último Peso', '20/07/2026 (4m)<br>522.00 Kg<br>GMD: -0.57', 'amarela')], ident='964001050005056', peso='550')
# vídeo "Avaliação de animais 3": multípara com cria mamando; sem índices genéticos
AP_ALVORADA = dict(rgn='AML A1243', nome='A1243 ALVORADA', dados=[('Raça', 'NELORE'), ('Grau de sangue', 'PO'), ('Data nascimento', '09/09/2020'), ('Sexo', 'Fêmea'),
                   ('Idade', '6a3m'), ('Situação', 'Servida'), ('Previsão do Parto', '30/09/2027'), ('Peso', '508'), ('Último parto', '04/09/2026 - Normal'),
                   ('Genotipado', 'Não Informado'), ('Classificação', 'Não possui Avaliação'), ('Movimentação entre Lote Avaliação', 'MULTÍPARAS'), ('Lote Genético', '-')],
                   pai='BELO J MONTEIRO', mae='2472 PO ALVORADA', avos=['REI ARMADOR', '', 'YAMADA-2 TE ALVORADA', '814 PO ALVORADA'], indices=[],
                   partos=[('04/09/2026', 'AML A8144', '', '', 'Vazia'), ('30/08/2025', 'AML A7058', '15/04/26 (7m)', '260', 'Gestante'),
                           ('20/09/2024', 'AML A6082', '14/05/25 (7m)', '270', 'Saída'), ('10/10/2023', 'AML A5025', '22/05/24 (7m)', '219', 'Vazia'),
                           ('27/09/2022', 'AML A3732', '19/04/23 (6m)', '215', 'Saída')],
                   lado=[('RGN', 'AML A1243'), ('Sexo / Tipo', 'Fêmea / Receptora'), ('Raça / G. Sangue', 'NELORE / PO'), ('Data nascimento (Idade)', '09/09/2020 (6a3m)'),
                         ('Ordem', 'Multípara'), ('Situação / Estado', 'Servida / Solteira'), ('Pasto', 'W1')],
                   caixas=[('Última cobertura', 'TE - 04/12/2026 (5 Dias)<br>12440P FIV JMV - NE<br>Previsão do Parto: 30/09/2027', 'verde'), ('Último parto', 'Normal - 04/09/2026', 'verde'),
                           ('Último Peso', '15/04/2026 (7m)<br>508.00 Kg<br>GMD: 0.15', 'amarela')], ident='982000473815206', peso='510', cria='AML A8144')

def tela_apresentacao(p, a=None):
    """Apresentação de Animais: ficha do animal em tela cheia (dados, genealogia, índices ANCP e partos)."""
    a = a or AP_TOSCANA
    dado = lambda r, v: f'<div><small>{r}</small><b>{v}</b></div>'
    topo = (f'<div class="{p}-ap-topo">{dado("ID Usual", "<span data-exec-id>MB-001</span>")}{dado("RGN", a["rgn"])}{dado("Nome", a["nome"])}</div>')
    dados = ''.join(dado(r, v) for r, v in a['dados'])
    avos = ''.join(f'<div><small>{r}</small><b>{v}</b></div>' for r, v in zip(['Avô Paterno', 'Avó Paterna', 'Avô Materno', 'Avó Materna'], a['avos']))
    gen = (f'<div class="{p}-ap-pais"><span><i>Pai</i>{a["pai"]}</span><em></em><span><i>Mãe</i>{a["mae"]}</span></div><div class="{p}-ap-avos">{avos}</div>')
    ind = (f'<table class="{p}-ap-ind"><thead><tr><th></th><th>ANCP</th></tr></thead><tbody>' + ''.join(f'<tr><td>{k}</td><td>{v}</td></tr>' for k, v in a['indices'])
           + f'</tbody></table><p class="{p}-ap-nota">Dados de : 15/10/2025</p>') if a['indices'] else f'<div class="{p}-ap-sep"></div>'
    partos = (f'<table class="{p}-ap-partos"><thead><tr><th>Data</th><th>ID Usual</th><th>Desmame</th><th>Peso</th><th>Class.</th><th>Situação</th></tr></thead><tbody>'
              + ''.join(f'<tr><td>{d}</td><td>{i}</td><td>{dm}</td><td>{ps}</td><td></td><td>{s}</td></tr>' for d, i, dm, ps, s in a['partos']) + '</tbody></table>')
    corpo = (f'<div class="{p}-ap">{topo}<h4>Dados do Animal</h4><div class="{p}-ap-dados">{dados}</div><h4>Genealogia</h4>{gen}<h4>Índices</h4>{ind}<h4>Parto(s)</h4>{partos}'
             f'<button class="{p}-avancar" type="button" data-acao="exec-next">AVANÇAR</button><div style="height:4cqh"></div></div>')
    h = app(p, FAZ, ('execucao', '<span data-exec-data>09/12/2026</span>'), corpo, gaveta=True, vaca='nav:3')
    return _volta(p, h)

def _lado_ap(p, a):
    lado_h = lado(p, '<span data-exec-id>MB-001</span>', a['lado'], a['caixas'], ficha=True)
    return lado_h.replace('</p>', f'</p><p class="{p}-lado-ident">{a["ident"]}</p>', 1)

def tela_pesagem_ap(p, a=None):
    a = a or AP_TOSCANA
    h = app(p, FAZ, ('execucao', '<span data-exec-data>09/12/2026</span>'), tit(p, 'Pesagem', info=False) + obs(p) + txt(p, 'Peso', a['peso'], True, det='Peso: {v} KG') + avancar(p),
            _lado_ap(p, a), gaveta=True, vaca='nav:3')
    return _volta(p, h)

def tela_mov_apartacao(p, a=None):
    """Movimentação entre Pastos da avaliação: pasto Q1 fixo e a pergunta sobre a cria mamando."""
    a = a or AP_ALVORADA
    m = confirma(p, 'entrada', f'A fêmea <b data-exec-id>MB-001</b> possui cria mamando ({a["cria"]}). Deseja movimentar junto com a mãe?', 'exec-next', 'exec-next')
    h = app(p, FAZ, ('execucao', '<span data-exec-data>09/12/2026</span>'), tit(p, 'Movimentação entre Pastos') + obs(p)
            + sel(p, 'Pasto', 'pasto', True, valor='Q1', det='Destino: {v}') + avancar(p), _lado_ap(p, a), modal=m, gaveta=True, vaca='nav:3')
    return _volta(p, h)

def paginas(p):
    """páginas 22 a 34 do protótipo: data-texto="manter" preserva o texto do slide (seletor e ficha)."""
    pags = [(22, tela_picker(p), ' data-texto="manter"'), (23, tela_ficha(p), ' data-texto="manter"'), (24, tela_tipo_acao(p), ''),
            (25, tela_alteracao(p), ' data-texto="rotina"'), (26, tela_lote_aval(p), ' data-texto="rotina"'), (27, tela_lote_final(p), ' data-texto="rotina"'),
            (28, tela_lote_alim(p), ' data-texto="rotina"'), (29, tela_pesagem_rec(p), ' data-texto="rotina"'), (30, tela_apartacao(p), ' data-texto="rotina"'),
            (31, tela_medicao(p), ' data-texto="rotina"'), (32, tela_inventario_rec(p), ' data-texto="rotina"'), (33, tela_advertencia(p), ' data-texto="rotina"'),
            (34, tela_vacinacao_rec(p), ' data-texto="rotina"'), (35, tela_parto(p), ' data-texto="rotina"'), (36, tela_cria(p), ' data-texto="manter"'), (37, tela_perda_implante(p), ' data-texto="rotina"'),
            (38, tela_venda_exec(p), ' data-texto="rotina"'), (39, tela_config_geral(p), ''), (40, tela_entrada_rv(p), ' data-texto="rotina"'),
            (41, tela_ident_exec(p), ' data-texto="rotina"'), (42, tela_pesagem_rv(p), ' data-texto="rotina"'), (43, tela_mov_pastos(p), ' data-texto="rotina"'),
            (44, tela_touros(p), ' data-texto="manter"'), (45, tela_inseminacao_exec(p), ' data-texto="rotina"'),
            (46, tela_apresentacao(p), ' data-texto="rotina"'), (47, tela_pesagem_ap(p), ' data-texto="rotina"'),
            (48, tela_apresentacao(p, AP_ALVORADA), ' data-texto="rotina"'), (49, tela_pesagem_ap(p, AP_ALVORADA), ' data-texto="rotina"'), (50, tela_mov_apartacao(p), ' data-texto="rotina"')]
    return listas_json() + ''.join(f'<div class="{p}-pag" data-pag="{n}"{a}>{h}</div>' for n, h, a in pags)
