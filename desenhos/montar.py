# Encaixa cada site na tela do notebook. Uso: montar.py parte partes
import json,os,sys
from PIL import Image,ImageDraw,ImageFilter,ImageChops
D=os.path.dirname(os.path.abspath(__file__));p,n=int(sys.argv[1]),int(sys.argv[2])
# O painel fica parado no quadro 8: depois disso o vídeo mostra a tela carregando
SITES=['thaysa','clinica','mercado','painel','galere'];C=84;J=json.load(open(D+'/cantos.json'));FUNDO=(226,225,230)
def coef(dst,src):  # resolve a perspectiva: do quadro para o site
    A=[]
    for (x,y),(u,v) in zip(dst,src):A+=[[x,y,1,0,0,0,-u*x,-u*y,u],[0,0,0,x,y,1,-v*x,-v*y,v]]
    for i in range(8):
        k=max(range(i,8),key=lambda r:abs(A[r][i]));A[i],A[k]=A[k],A[i];q=A[i][i];A[i]=[a/q for a in A[i]]
        for r in range(8):
            if r!=i:f=A[r][i];A[r]=[a-f*b for a,b in zip(A[r],A[i])]
    return [r[8] for r in A]
os.makedirs(D+'/f',exist_ok=True);X0,Y0,X1,Y1=[int(v) for v in open(D+'/corte.txt').read().split()]
for f in range(p,C*len(SITES),n):
    s,k=divmod(f,C);corpo=Image.open(f'{D}/q/{k:04d}.png').convert('RGBA');j=J[k];W,H=corpo.size
    b=Image.new('RGB',(W,H),FUNDO);b.paste(corpo,(0,0),corpo)
    if j['frente']>.02:
        g=2;d=[(x*g,y*g) for x,y in j['c']];site=Image.open(f'{D}/tela/{SITES[s]}-{8 if s==3 else k+1:03d}.png').convert('RGB');w,h=site.size
        t=site.transform((W*g,H*g),Image.PERSPECTIVE,coef(d,[(0,h),(w,h),(w,0),(0,0)]),Image.BICUBIC).resize((W,H),Image.LANCZOS)
        m=Image.new('L',(W*g,H*g),0);ImageDraw.Draw(m).polygon(d,fill=255);b.paste(t,(0,0),m.resize((W,H),Image.LANCZOS))
    b.crop((X0,Y0,X1,Y1)).save(f'{D}/f/{f:04d}.png')
