"""Aplica o protótipo do App MS Task (slide 94) no deck de Confinamento.
Blocos entre marcadores MSTASK:* são substituídos a cada execução (idempotente).
Rodar depois de aplica_eventos.py (usa o CSS/JS do tablet 3D). Uso: python3 ferramentas/aplica_mstask.py"""
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ms_task as M
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
arq = os.path.join(RAIZ, 'presentation/confinamento-multbovinos.html'); t = open(arq).read()

def bloco(t, nome, novo, antes):
    html = nome == 'HTML'
    ini = f'<!-- MSTASK:{nome}:INICIO -->\n' if html else f'/* MSTASK:{nome}:INICIO */\n'
    fim = f'<!-- MSTASK:{nome}:FIM -->\n' if html else f'/* MSTASK:{nome}:FIM */\n'
    if ini in t:
        a = t.index(ini); b = t.index(fim) + len(fim); return t[:a] + ini + novo + fim + t[b:]
    i = t.index(antes); return t[:i] + ini + novo + fim + t[i:]

t = bloco(t, 'CSS', M.CSS, '  /* TABLET-EVENTOS:CSS:INICIO */')
t = bloco(t, 'HTML', M.html(), '      <!-- TABLET-EVENTOS:HTML:INICIO -->')
t = bloco(t, 'JS', M.JS, '    /* ---- Restaura último slide visto ---- */')
# cliques nos campos/cartões do app não disparam a piscada dos botões do slide
VELHO = "if(e.target.closest('.hotspot, button, a, [data-acao]')) return;"
NOVO = "if(e.target.closest('.hotspot, button, a, [data-acao], [data-mt], [data-mt-campo], .mt-in, .mt-ck')) return;"
if NOVO not in t:
    assert VELHO in t, 'verificação de clique fora não encontrada'
    t = t.replace(VELHO, NOVO, 1)
m = re.search(r'const BUILT = \[([^\]]*)\];', t); built = sorted(set(int(x) for x in re.findall(r'\d+', m.group(1))) | {94})
t = t.replace(m.group(0), 'const BUILT = [' + ', '.join(map(str, built)) + '];', 1)
open(arq, 'w').write(t); print('ok')
