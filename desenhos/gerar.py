"""Desenhos do site em perspectiva isométrica. Rode na raiz do projeto: python3 desenhos/gerar.py
Escreve assets/desenhos/*.svg e atualiza a loja do topo, que fica dentro do index.html."""
import re

C=.866
K='#15130f'
def P(x,y,z=0): return ((x-y)*C,(x+y)*.5-z)
def poly(pts,f,sw=3,extra=''): return f'<polygon points="{" ".join(f"{a:.1f},{b:.1f}" for a,b in pts)}" fill="{f}" stroke="{K}" stroke-width="{sw}" stroke-linejoin="round" {extra}/>'
def box(x0,x1,y0,y1,z0,z1,top,front,side,sw=3):
    return (poly([P(x0,y1,z1),P(x1,y1,z1),P(x1,y1,z0),P(x0,y1,z0)],front,sw)+
            poly([P(x1,y1,z1),P(x1,y0,z1),P(x1,y0,z0),P(x1,y1,z0)],side,sw)+
            poly([P(x0,y0,z1),P(x1,y0,z1),P(x1,y1,z1),P(x0,y1,z1)],top,sw))
def fr(x,y,z): a,b=P(x,y,z); return f'matrix({C},.5,0,1,{a:.1f},{b:.1f})'   # plano da fachada
def sd(x,y,z): a,b=P(x,y,z); return f'matrix({C},-.5,0,1,{a:.1f},{b:.1f})'  # plano da lateral
def limb(d,w,c): return f'<path d="{d}" fill="none" stroke="{K}" stroke-width="{w+4}" stroke-linecap="round" stroke-linejoin="round"/><path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
def gente(x,y,camisa,calca,pele,cabelo,braco='M-7-42L-12-28M7-42L12-28',z=0,s=1,longo=False,pernas='M-4-24L-5-2M4-24L5-2',extra=''):
    a,b=P(x,y,z)
    o=f'<g transform="translate({a:.1f} {b:.1f}) scale({s})">'
    if z==0: o+=f'<ellipse cx="0" cy="0" rx="17" ry="7" fill="{K}" opacity=".18"/>'
    o+=limb(pernas,7,calca)
    o+=f'<path d="M-10-44q0-6 10-6t10 6l1 22h-22z" fill="{camisa}" stroke="{K}" stroke-width="2.4" stroke-linejoin="round"/>'
    for p in re.findall(r'M[^M]+',braco): o+=limb(p,5,camisa)
    if longo: o+=f'<path d="M-11-60q0-13 11-13t11 13v14h-22z" fill="{cabelo}" stroke="{K}" stroke-width="2.4"/>'
    o+=f'<circle cx="0" cy="-60" r="9.5" fill="{pele}" stroke="{K}" stroke-width="2.4"/><path d="M-9.6-61a9.6 9.6 0 0 1 19.2 0q-7-1-10-5-3 5-9.2 5z" fill="{cabelo}" stroke="{K}" stroke-width="2"/>'
    return o+extra+'</g>'
W,D,H=360,170,300
VERDE,AMAR,ROSA,LAR,AZUL='#4fcf85','#ffd02e','#ff93c9','#ff6f22','#4aa8ff'
o=[]
# chão
o.append(box(-26,W+96,-26,D+168,-24,0,'#fff4d6','#e8b91a','#c99c0c'))
# calçada
for i in range(1,5): 
    a,b=P(-26+i*96,D+96),P(-26+i*96,D+168); o.append(f'<path d="M{a[0]:.1f} {a[1]:.1f}L{b[0]:.1f} {b[1]:.1f}" stroke="{K}" stroke-width="2" opacity=".35"/>')
a,b=P(-26,D+96),P(W+96,D+96); o.append(f'<path d="M{a[0]:.1f} {a[1]:.1f}L{b[0]:.1f} {b[1]:.1f}" stroke="{K}" stroke-width="2" opacity=".35"/>')
# prédio
o.append(box(0,W,0,D,0,H,'#fff','#fff','#ffb3d9'))
o.append(poly([P(14,14,H),P(W-14,14,H),P(W-14,D-14,H),P(14,D-14,H)],'#ffe3f1',2.4))
# lateral: </> pintado e janela
o.append(f'<g transform="{sd(W,D-22,H-52)}"><path d="M34 26L6 58l28 32M92 26l28 32-28 32M74 12L52 104" fill="none" stroke="{K}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/></g>')
o.append(f'<g transform="{sd(W,D-30,112)}"><rect width="110" height="66" fill="{AZUL}" stroke="{K}" stroke-width="3"/><path d="M55 0v66" stroke="{K}" stroke-width="3"/><path d="M12 50L40 12M68 50L96 12" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/></g>')
# fachada: vitrine com o site
o.append(f'<g transform="{fr(0,D,H)}"><rect width="{W}" height="30" fill="{K}"/><circle cx="17" cy="15" r="5" fill="{LAR}"/><circle cx="33" cy="15" r="5" fill="{AMAR}"/><circle cx="49" cy="15" r="5" fill="{VERDE}"/><rect x="68" y="6" width="276" height="18" rx="5" fill="#fff"/><text x="78" y="19.5" font-size="13" font-weight="600" fill="{K}" id="endereco">Galerê</text>'
  f'<svg x="0" y="30" width="{W}" height="168" viewBox="0 0 {W} 168" preserveAspectRatio="none"><rect width="{W}" height="168" fill="#eee"/><image id="site" href="assets/telas/galere.webp" width="{W}" height="225"/></svg><path d="M0 30H{W}M0 198H{W}" stroke="{K}" stroke-width="3"/><rect width="{W}" height="{H}" fill="none" stroke="{K}" stroke-width="3"/></g>')
# porta e balcão
o.append(f'<g transform="{fr(0,D,92)}"><rect x="28" y="6" width="186" height="60" fill="{AZUL}" stroke="{K}" stroke-width="3"/><path d="M50 54L82 14M66 58l30-38" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/><rect x="250" y="0" width="74" height="92" fill="{LAR}" stroke="{K}" stroke-width="3"/><circle cx="262" cy="54" r="4" fill="{K}"/></g>')
# toldo
n=9
for i in range(n):
    x0,x1=i*W/n,(i+1)*W/n; c=ROSA if i%2==0 else '#fff'
    o.append(poly([P(x0,D,104),P(x1,D,104),P(x1,D+46,76),P(x0,D+46,76)],c,2.6))
    a,b=P(x0,D+46,76),P(x1,D+46,76); m=((a[0]+b[0])/2,(a[1]+b[1])/2+22)
    o.append(f'<path d="M{a[0]:.1f} {a[1]:.1f}v7Q{m[0]:.1f} {m[1]:.1f} {b[0]:.1f} {b[1]+7:.1f}v-7z" fill="{c}" stroke="{K}" stroke-width="2.6" stroke-linejoin="round"/>')
o.append(poly([P(W,D,104),P(W,D+46,76),P(W,D,76)],ROSA,2.6))
# balão de mensagem no telhado
bal='M14 0H156q14 0 14 14V72q0 14-14 14H62L34 112V86H14Q0 86 0 72V14Q0 0 14 0z'
cam=''.join(f'<g transform="{fr(120,70-e,H+118)}"><path d="{bal}" fill="{K}" stroke="{K}" stroke-width="3" stroke-linejoin="round"/></g>' for e in range(26,0,-2))
o.append(f'<g class="balao">{cam}<g transform="{fr(120,70,H+118)}"><path d="{bal}" fill="#fff" stroke="{K}" stroke-width="3" stroke-linejoin="round"/><text x="85" y="36" font-size="23" font-weight="800" text-anchor="middle" fill="{K}">Oi! Quero</text><text x="85" y="64" font-size="23" font-weight="800" text-anchor="middle" fill="{K}">um orçamento</text></g></g>'.replace('font-size="23" font-weight="800" text-anchor="middle" fill="%s">um'%K,'font-size="21" font-weight="800" text-anchor="middle" fill="%s">um'%K))
# escada com pintor
xe=44
def lin(p,q,w=5,c=AMAR): return limb(f'M{p[0]:.1f} {p[1]:.1f}L{q[0]:.1f} {q[1]:.1f}',w,c)
e0,e1,t0,t1=P(xe,D+92),P(xe+30,D+92),P(xe,D+48,170),P(xe+30,D+48,170)
for k in range(1,9):
    f=k/9; o.append(lin((e0[0]+(t0[0]-e0[0])*f,e0[1]+(t0[1]-e0[1])*f),(e1[0]+(t1[0]-e1[0])*f,e1[1]+(t1[1]-e1[1])*f),3))
o.append(lin(e0,t0));o.append(lin(e1,t1))
o.append(gente(xe+16,D+70,LAR,'#2b3a8c','#8d5a3b',K,'M-7-42L-14-30M7-42L20-58',z=84,extra=limb('M20-58L31-70',3,'#fff')+f'<rect x="24" y="-84" width="20" height="11" rx="3" transform="rotate(28 34 -78)" fill="{ROSA}" stroke="{K}" stroke-width="2.4"/>'))
# clientes
cel=f'<rect x="9" y="-53" width="9" height="15" rx="2" fill="{K}"/>'
o.append(gente(196,D+104,AZUL,K,'#f2c39b','#7a3b16','M-7-42L-11-27M7-42L14-44',longo=True,extra=cel))
o.append(gente(268,D+82,'#fff','#c2410c','#6b4128',K,'M-7-42L-17-54M7-42L12-28'))
# cursor gigante carregado por dois
cur='M0 0L0 92L22 72L38 106L56 98L40 64L70 62z'
gx,gy=W+58,D+6
o.append(gente(W+80,D-34,AMAR,'#2b3a8c','#f2c39b','#d98a1f','M-7-42L-15-56M7-42L15-56'))
for e in range(14,0,-2): o.append(f'<g transform="{sd(gx-e,gy+8,128)}"><path d="{cur}" fill="{K}" stroke="{K}" stroke-width="4" stroke-linejoin="round"/></g>')
o.append(f'<g transform="{sd(gx,gy+8,128)}"><path d="{cur}" fill="#fff" stroke="{K}" stroke-width="4" stroke-linejoin="round"/></g>')
o.append(gente(W+56,D+38,ROSA,K,'#8d5a3b',K,'M-7-42L4-62M7-42L17-62',longo=True))
o.append(gente(20,D+138,VERDE,'#fff','#f2c39b',K,'M-7-42L-13-30M7-42L16-56'))
x0=P(-26,D+168)[0]-8; x1=P(W+96,-26)[0]+8; y0=P(120,44,H+118)[1]-10; y1=P(W+96,D+168,-24)[1]+8
svg=f'<svg class="loja" viewBox="{x0:.0f} {y0:.0f} {x1-x0:.0f} {y1-y0:.0f}" role="img" aria-label="Desenho de uma loja em que a fachada é a janela de um site, com clientes chegando">{"".join(o)}</svg>'


def salvar(nome, partes, vb):
    open(f'assets/desenhos/{nome}.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}">{"".join(partes)}</svg>\n')

def balao3d(x, y, z, cor, miolo, escala=1, lado=24):
    d = 'M14 0H156q14 0 14 14V72q0 14-14 14H62L34 112V86H14Q0 86 0 72V14Q0 0 14 0z'
    tras = ''.join(f'<path transform="{fr(x, y - e, z)} scale({escala})" d="{d}" fill="{K}" stroke="{K}" stroke-width="4" stroke-linejoin="round"/>' for e in range(lado, 0, -2))
    return tras + f'<g transform="{fr(x, y, z)} scale({escala})"><path d="{d}" fill="{cor}" stroke="{K}" stroke-width="4" stroke-linejoin="round"/>{miolo}</g>'

risco = lambda x, y, w, c, sw=9: f'<path class="linha" d="M{x} {y}h{w}" stroke="{c}" stroke-width="{sw}" stroke-linecap="round"/>'
base = lambda: box(0, 240, 0, 200, -16, 0, '#fff4d6', '#e8b91a', '#c99c0c')
VB = '-186 -190 408 432'

# 1. conversa
salvar('conversa', [base(),
    balao3d(20, 60, 190, '#fff', risco(24, 30, 120, K) + risco(24, 56, 80, K)),
    balao3d(96, 150, 128, VERDE, risco(24, 30, 90, K) + risco(24, 56, 122, K), .8),
    gente(52, 150, LAR, K, '#8d5a3b', K, 'M-7-42L-12-28M7-42L16-56', s=1.25),
    gente(200, 170, AZUL, '#fff', '#f2c39b', '#7a3b16', 'M-7-42L-16-52M7-42L12-28', longo=True, s=1.25)], VB)

# 2. desenho: a tela no chão e um lápis em pé
chao = lambda x, y, w, h, c, sw=3: poly([P(x, y, 12), P(x + w, y, 12), P(x + w, y + h, 12), P(x, y + h, 12)], c, sw)
lx, ly = P(168, 110, 12)
lapis = f'<g transform="translate({lx:.1f} {ly:.1f}) rotate(24)"><path d="M0 0L-13-30V-150h26V-30z" fill="{AMAR}" stroke="{K}" stroke-width="3" stroke-linejoin="round"/><path d="M0 0L-13-30h26z" fill="#fff4d6" stroke="{K}" stroke-width="3" stroke-linejoin="round"/><path d="M0 0L-5-11H5z" fill="{K}"/><path d="M-13-150v-14q0-9 13-9t13 9v14z" fill="{ROSA}" stroke="{K}" stroke-width="3"/><path d="M-4-32V-148" stroke="{K}" stroke-width="2" opacity=".5"/></g>'
salvar('desenho', [base(), box(20, 220, 20, 180, 0, 12, '#fff', '#ddd', '#c4c4c4'),
    chao(20, 20, 200, 20, K), chao(36, 54, 90, 58, ROSA), chao(140, 54, 64, 12, '#ddd', 2), chao(140, 76, 48, 12, '#ddd', 2),
    chao(36, 128, 48, 36, AZUL), chao(96, 128, 48, 36, AZUL), chao(156, 128, 48, 36, AZUL),
    lapis, gente(196, 150, ROSA, '#2b3a8c', '#6b4128', K, 'M-7-42L-20-50M7-42L-4-58', z=12, longo=True, s=1.25)], VB)

# 3. construção: janela de código em pé
cod = [(16, 48, 46, ROSA), (74, 48, 80, '#fff'), (34, 70, 60, AMAR), (106, 70, 40, VERDE), (34, 92, 34, AMAR), (80, 92, 84, '#fff'), (52, 114, 74, AZUL), (34, 136, 50, AMAR), (16, 158, 46, ROSA)]
tela = f'<rect width="200" height="176" fill="{K}" stroke="{K}" stroke-width="3"/><rect width="200" height="26" fill="#fff" stroke="{K}" stroke-width="3"/><circle cx="14" cy="13" r="4.5" fill="{LAR}"/><circle cx="28" cy="13" r="4.5" fill="{AMAR}"/><circle cx="42" cy="13" r="4.5" fill="{VERDE}"/>' + ''.join(risco(*c, 8) for c in cod)
e = [P(60, 160), P(84, 160), P(60, 98, 120), P(84, 98, 120)]
esc = [lin((e[0][0] + (e[2][0] - e[0][0]) * k / 7, e[0][1] + (e[2][1] - e[0][1]) * k / 7), (e[1][0] + (e[3][0] - e[1][0]) * k / 7, e[1][1] + (e[3][1] - e[1][1]) * k / 7), 3) for k in range(1, 7)]
salvar('construcao', [base(), box(20, 220, 64, 90, 0, 176, '#fff', K, '#8a8a8a'), f'<g transform="{fr(20, 90, 176)}">{tela}</g>',
    *esc, lin(e[0], e[2]), lin(e[1], e[3]), gente(72, 128, AMAR, '#2b3a8c', '#f2c39b', '#d98a1f', 'M-7-42L-14-30M7-42L20-58', z=58, s=1.2),
    gente(182, 160, VERDE, '#fff', '#8d5a3b', K, 'M-7-42L-16-56M7-42L15-56', s=1.25)], VB)

# 4. no ar: a loja pequena, aberta
def toldo(x0, w, y, z, n):
    r = []
    for i in range(n):
        a, b = x0 + i * w / n, x0 + (i + 1) * w / n
        c = ROSA if i % 2 == 0 else '#fff'
        r.append(poly([P(a, y, z), P(b, y, z), P(b, y + 34, z - 22), P(a, y + 34, z - 22)], c))
        p, q = P(a, y + 34, z - 22), P(b, y + 34, z - 22)
        r.append(f'<path d="M{p[0]:.1f} {p[1]:.1f}v5Q{(p[0] + q[0]) / 2:.1f} {(p[1] + q[1]) / 2 + 18:.1f} {q[0]:.1f} {q[1] + 5:.1f}v-5z" fill="{c}" stroke="{K}" stroke-width="3" stroke-linejoin="round"/>')
    return ''.join(r) + poly([P(x0 + w, y, z), P(x0 + w, y + 34, z - 22), P(x0 + w, y, z - 22)], ROSA)
frente = f'<rect width="180" height="24" fill="{K}"/><circle cx="13" cy="12" r="4" fill="{LAR}"/><circle cx="26" cy="12" r="4" fill="{AMAR}"/><circle cx="39" cy="12" r="4" fill="{VERDE}"/><rect y="24" width="180" height="60" fill="{AZUL}" stroke="{K}" stroke-width="3"/>' + risco(18, 46, 70, '#fff') + risco(18, 64, 46, '#fff') + f'<rect x="112" y="38" width="50" height="34" fill="{AMAR}" stroke="{K}" stroke-width="3"/><rect x="18" y="98" width="82" height="36" fill="#fff" stroke="{K}" stroke-width="3"/><rect x="122" y="94" width="40" height="66" fill="{LAR}" stroke="{K}" stroke-width="3"/>'
salvar('no-ar', [base(), box(16, 196, 24, 104, 0, 160, '#fff', '#fff', '#ffb3d9'), f'<g transform="{fr(16, 104, 160)}">{frente}</g>',
    toldo(16, 180, 104, 76, 6), balao3d(60, 60, 234, '#fff', risco(26, 30, 118, K) + risco(26, 56, 70, K), .62, 16),
    gente(70, 176, LAR, K, '#f2c39b', K, 'M-7-42L-13-30M7-42L16-56', s=1.25), gente(140, 178, AZUL, '#fff', '#6b4128', K, 'M-7-42L-12-28M7-42L12-28', longo=True, s=1.25)], VB)

# gente do rodapé
tipos = [(LAR, K, '#8d5a3b', K, 0), (AZUL, '#fff', '#f2c39b', '#7a3b16', 1), (AMAR, '#2b3a8c', '#6b4128', K, 0), (ROSA, K, '#f2c39b', '#d98a1f', 1), ('#fff', '#c2410c', '#8d5a3b', K, 0), (AZUL, K, '#f2c39b', K, 0)]
bracos = ['M-7-42L-12-28M7-42L16-56', 'M-7-42L-16-56M7-42L15-56', 'M-7-42L-16-54M7-42L12-28']
fila = []
for i, (c, p, pele, cab, longo) in enumerate(tipos):
    fila.append(f'<g transform="translate({i * 62 + 34} 76)">{gente(0, 0, c, p, pele, cab, bracos[i % 3], longo=bool(longo))}</g>')
salvar('gente', fila, '0 0 380 86')

pagina = open('index.html').read()
pagina, n = re.subn(r'<svg class="loja".*?</svg>(?=</div><!-- fim da loja -->)', lambda _: svg, pagina, flags=re.S)
assert n == 1, 'loja não encontrada no index.html'
open('index.html', 'w').write(pagina)
