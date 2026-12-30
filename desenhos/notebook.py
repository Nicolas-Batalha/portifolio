# Notebook que gira no topo do site. Precisa do Blender em Python (pip install bpy) e do Pillow.
# 1. Quadros de cada site em tela/nome-001.png (1120 x 680, 24 por segundo, pelo menos 84):
#    ffmpeg -t 6 -i ../assets/videos/nome.mp4 -vf fps=24,crop=1120:680:0:0 tela/nome-%03d.png
# 2. python notebook.py 0 84 1 4 14 100   (início, fim, passo, núcleos, amostras, escala): uma volta em q/
# 3. python montar.py 0 1                 (parte, partes): encaixa os sites na tela, em f/
# 4. ffmpeg -framerate 24 -i f/%04d.png -c:v libx264 -crf 23 -pix_fmt yuv420p -movflags +faststart ../assets/videos/notebook.mp4
import bpy, math, sys, os, time
a,b,passo,th,am,esc=[int(x) for x in sys.argv[1:7]]
D=os.path.dirname(os.path.abspath(__file__));SITES=['thaysa','clinica','mercado','painel','galere'];C=84
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
def mat(n,cor,metal=0,rug=.5):
    m=bpy.data.materials.new(n);m.use_nodes=True;p=m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value=(*cor,1);p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rug;return m
aco=mat('aco',(.30,.30,.315),.85,.36);fundo=mat('fundo',(.10,.10,.105),.6,.45);tecla=mat('tecla',(.012,.012,.013),0,.5);vidro=mat('vidro',(.004,.004,.005),0,.12);claro=mat('claro',(.75,.75,.78),1,.2);pad=mat('pad',(.24,.24,.25),.7,.28)
eixo=bpy.data.objects.new('eixo',None);S.collection.objects.link(eixo)
def caixa(n,w,d,h,r,pos,m,pai,chanfro=.01,seg=8):
    pts=[]
    for cx,cy,s in((w/2-r,d/2-r,0),(-w/2+r,d/2-r,90),(-w/2+r,-d/2+r,180),(w/2-r,-d/2+r,270)):
        for i in range(seg+1):
            t=math.radians(s+90*i/seg);pts.append((cx+r*math.cos(t),cy+r*math.sin(t)))
    k=len(pts);v=[(x,y,-h/2) for x,y in pts]+[(x,y,h/2) for x,y in pts]
    f=[tuple(range(k-1,-1,-1)),tuple(range(k,2*k))]+[(i,(i+1)%k,k+(i+1)%k,k+i) for i in range(k)]
    me=bpy.data.meshes.new(n);me.from_pydata(v,[],f);me.materials.append(m);o=bpy.data.objects.new(n,me);S.collection.objects.link(o);o.location=pos;o.parent=pai
    if chanfro:
        q=o.modifiers.new('b','BEVEL');q.width=chanfro;q.segments=3;q.limit_method='ANGLE';q.angle_limit=math.radians(50)
    for p in me.polygons:p.use_smooth=len(p.vertices)==4
    return o
W,P=3.3,2.25
base=caixa('base',W,P,.11,.14,(0,0,0),aco,eixo,.03);caixa('sola',W-.14,P-.14,.03,.12,(0,0,-.062),fundo,eixo,.01)
caixa('leito',W-.42,1.02,.004,.05,(0,.36,.0555),fundo,eixo,0)
lin=[(14,.115),(14,.17),(14,.17),(13,.17),(12,.17)];y=.80
for n,h in lin:
    lw=(W-.5)/n
    for i in range(n):caixa('t',lw-.03,h-.03,.018,.018,(-(W-.5)/2+lw*(i+.5),y-h/2,.064),tecla,eixo,.004,3)
    y-=h
x=-(W-.5)/2
for w in(.2,.2,.2,.24,1.0,.24,.2,.17,.17,.18):
    caixa('t',w-.03,.14,.018,.018,(x+w/2,y-.085,.064),tecla,eixo,.004,3);x+=w
caixa('pad',1.15,.68,.004,.05,(0,-.62,.0555),pad,eixo,0)
tampa=bpy.data.objects.new('tampa',None);S.collection.objects.link(tampa);tampa.parent=eixo;tampa.location=(0,P/2-.03,.075);tampa.rotation_euler=(math.radians(-17),0,0)
H=2.13
def pe(n,w,h,e,r,pos,m,ch):  # placa em pé, virada para -Y
    o=caixa(n,w,h,e,r,(pos[0],pos[1],pos[2]),m,tampa,ch);o.rotation_euler=(math.radians(90),0,0);return o
pe('costas',W,H,.05,.14,(0,0,H/2),aco,.018);pe('borda',W-.05,H-.05,.006,.12,(0,-.027,H/2),vidro,0)
dob=caixa('dob',W*.72,.08,.08,.03,(0,P/2-.03,.06),fundo,eixo,.01)
tw=3.12;t_h=tw*680/1120
me=bpy.data.meshes.new('tela');me.from_pydata([(-tw/2,-.0315,-t_h/2),(tw/2,-.0315,-t_h/2),(tw/2,-.0315,t_h/2),(-tw/2,-.0315,t_h/2)],[],[(0,1,2,3)])
uv=me.uv_layers.new();[setattr(uv.data[i],'uv',c) for i,c in enumerate([(0,0),(1,0),(1,1),(0,1)])]
tela=bpy.data.objects.new('tela',me);S.collection.objects.link(tela);tela.parent=tampa;tela.location=(0,0,H/2+.035)
m=bpy.data.materials.new('tela');m.use_nodes=True;N=m.node_tree;N.nodes.clear();tx=N.nodes.new('ShaderNodeTexImage');tx.interpolation='Cubic';em=N.nodes.new('ShaderNodeEmission');sa=N.nodes.new('ShaderNodeOutputMaterial');N.links.new(tx.outputs[0],em.inputs[0]);N.links.new(em.outputs[0],sa.inputs[0]);me.materials.append(m)
# marca </> nas costas
for pts in([(-.13,.17),(-.31,0),(-.13,-.17)],[(.13,.17),(.31,0),(.13,-.17)],[(.055,.23),(-.055,-.23)]):
    c=bpy.data.curves.new('l','CURVE');c.dimensions='3D';c.bevel_depth=.02;sp=c.splines.new('POLY');sp.points.add(len(pts)-1)
    for q,(u,v) in zip(sp.points,pts):q.co=(-u,.027,v,1)
    c.materials.append(claro);o=bpy.data.objects.new('l',c);S.collection.objects.link(o);o.parent=tampa;o.location=(0,0,H/2)
def luz(pos,al,en,tam,cor=(1,1,1)):
    l=bpy.data.lights.new('l','AREA');l.energy=en;l.size=tam;l.color=cor;o=bpy.data.objects.new('l',l);S.collection.objects.link(o);o.location=pos
    from mathutils import Vector;o.rotation_euler=(Vector(al)-Vector(pos)).to_track_quat('-Z','Y').to_euler()
luz((-4,-4,5),(0,0,.8),330,3);luz((5,-2,3.5),(0,0,.8),200,2.5);luz((0,4,5),(0,0,1),160,3)
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.85,.85,.9,1);w.node_tree.nodes['Background'].inputs[1].default_value=.55
from mathutils import Vector
cam=bpy.data.cameras.new('c');cam.lens=62;co=bpy.data.objects.new('c',cam);S.collection.objects.link(co);co.location=(0,-9.2,3.05);co.rotation_euler=(Vector((0,0,.93))-co.location).to_track_quat('-Z','Y').to_euler();S.camera=co
R=S.render;R.engine='CYCLES';S.cycles.samples=am;S.cycles.use_denoising=True;S.cycles.denoiser='OPENIMAGEDENOISE';S.cycles.max_bounces=5;R.use_persistent_data=True;R.threads_mode='FIXED';R.threads=th
R.film_transparent=True;R.resolution_x=1280;R.resolution_y=960;R.resolution_percentage=esc;R.image_settings.file_format='PNG';R.image_settings.color_mode='RGBA';S.view_settings.view_transform='Standard'
from bpy_extras.object_utils import world_to_camera_view as wc
import json
R.resolution_x=1280;em.inputs[1].default_value=0;N.links.remove(em.inputs[0].links[0]);em.inputs[0].default_value=(0,0,0,1)
os.makedirs(D+'/q',exist_ok=True)
def pose(f):
    u=f/C-.5;eixo.rotation_euler=(0,0,math.radians(360*u-46*math.sin(2*math.pi*u)));eixo.location=(0,0,.05*math.sin(2*math.pi*f/C));bpy.context.view_layer.update()
if a==0:
    J=[]
    for f in range(C):
        pose(f);mw=tela.matrix_world;v=[mw@q.co for q in me.vertices];n=(mw.to_3x3()@Vector((0,-1,0)));fr=n.dot(co.location-v[0])
        J.append(dict(frente=fr,c=[[p.x*1280,(1-p.y)*960] for p in (wc(S,co,q) for q in v)]))
    json.dump(J,open(D+'/cantos.json','w'))
for f in range(a,b,passo):
    alvo=f'{D}/q/{f:04d}.png'
    if os.path.exists(alvo):continue
    pose(f);R.filepath=alvo;t=time.time();bpy.ops.render.render(write_still=True);print('F',f,round(time.time()-t,1),flush=True)
