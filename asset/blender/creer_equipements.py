# pip install trimesh scipy numpy shapely mapbox_earcut
import numpy as np, trimesh
from trimesh.visual.material import PBRMaterial as PBR
from trimesh.transformations import rotation_matrix as rot, translation_matrix as tr
from shapely.geometry import box as rect, Point, LineString
from shapely.ops import unary_union

def M(n,h,metal=0.,rough=.65,glow=None):
    c=lambda s:[int(s[i:i+2],16) for i in (0,2,4)]
    return PBR(name=n,baseColorFactor=c(h)+[255],metallicFactor=metal,roughnessFactor=rough,doubleSided=True,
               emissiveFactor=[v/255 for v in c(glow)] if glow else None)
creme=M("creme","ECE6D2"); blanc=M("blanc","EEEDE8"); gris=M("gris","A9ABAD",.7,.45); fonte=M("fonte","77797A",.8,.55)
inox=M("inox","CDD0D4",.95,.25); cuivre=M("cuivre","C98A4B",.9,.35); pcb=M("pcb","0E3B2E")
noir=M("noir","141517"); anthra=M("anthracite","2A2E35",.1,.55); piste=M("piste","F58220",glow="F58220")

class Modele:
    def __init__(s): s.sc=trimesh.Scene(); s.k=0; s.p=set()
    def add(s,p,g,m):
        if p not in s.p: s.sc.graph.update(frame_to=p,frame_from="world",matrix=np.eye(4)); s.p.add(p)
        s.k+=1; g.visual=trimesh.visual.TextureVisuals(material=m)
        s.sc.add_geometry(g,node_name=f"{p}_{s.k}",geom_name=f"g{s.k}",parent_node_name=p)
    def box(s,p,t,pos,m,a=0): s.add(p,trimesh.creation.box(t,transform=tr(pos)@rot(a,[0,0,1])),m)
    def cyl(s,p,r,h,pos,m,axe="z",n=32):
        T=tr(pos)
        if axe!="z": T=T@rot(np.pi/2,[1,0,0] if axe=="y" else [0,1,0])
        s.add(p,trimesh.creation.cylinder(radius=r,height=h,sections=n,transform=T),m)
    def plaque(s,p,w,h,r,d,pos,m,trous=()):
        poly=rect(-w/2+r,-h/2+r,w/2-r,h/2-r).buffer(r)
        if trous: poly=poly.difference(unary_union(trous))
        g=trimesh.creation.extrude_polygon(poly,d); g.apply_translation([pos[0],pos[1],pos[2]-d/2]); s.add(p,g,m)
    def vis(s,p,x,y,z,r=.025):
        s.cyl(p,r,.016,(x,y,z),inox); s.cyl(p,r*.5,.02,(x,y,z),noir,n=6)
    def led(s,n,pos):
        g=trimesh.creation.box((.028,.028,.012)); g.visual=trimesh.visual.TextureVisuals(material=M(n,"4A4D4F",glow="F58220"))
        s.sc.add_geometry(g,node_name=n,geom_name=n,transform=tr(pos))

class Coque:
    "Demi-coque bombée à bords arrondis (sens +1 avant, -1 arrière)"
    def __init__(s,w,h,r,t,bf,bb,e=.05): s.w,s.h,s.r,s.t,s.b,s.e=w,h,r,t,{1:bf,-1:bb},e
    def z(s,x,y,c=1):
        u=min(1,max(abs(x)/(s.w/2-s.e),abs(y)/(s.h/2-s.e)))
        return c*(s.t/2+s.b[c]*(1-u*u))
    def mesh(s,c):
        def contour(d):
            r=max(s.r-d,.005); X,Y=s.w/2-d-r,s.h/2-d-r
            return np.array([(sx*X+r*np.cos(a),sy*Y+r*np.sin(a)) for k,(sx,sy) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)])
                             for a in np.linspace(k*np.pi/2,(k+1)*np.pi/2,10)])
        A=[(contour(s.e)*u, s.t/2+s.b[c]*(1-u*u)) for u in (.02,.2,.4,.6,.75,.87,.95,1)]
        A+=[(contour(s.e*(1-np.sin(a))), s.t/2-s.e+s.e*np.cos(a)) for a in np.radians([30,60,90])]
        A+=[(contour(0),.004)]
        n=len(A[0][0]); V=np.vstack([np.c_[p,np.full(n,z)] for p,z in A]); V=np.vstack([V,[0,0,A[0][1]]])
        F=[[len(V)-1,i,(i+1)%n] for i in range(n)]
        for k in range(len(A)-1):
            for i in range(n):
                a,b,a2,b2=k*n+i,(k+1)*n+i,k*n+(i+1)%n,(k+1)*n+(i+1)%n
                F+=[[a,b,b2],[a,b2,a2]]
        F=np.array(F)
        if c<0: V[:,2]*=-1; F=F[:,::-1]
        g=trimesh.Trimesh(V,F,process=False); g.vertex_normals; return g

def trait(m,p,pts,zf,mat,larg=.009):
    L=[]
    for a,b in zip(pts[:-1],pts[1:]):
        d=np.subtract(b,a); c=np.add(a,b)/2
        L.append(trimesh.creation.box((np.linalg.norm(d)*1.08,larg,.012),transform=tr([*c,zf(*c)])@rot(np.arctan2(d[1],d[0]),[0,0,1])))
    m.add(p,trimesh.util.concatenate(L),mat)

def interieur(m,w):
    k=w/2
    m.plaque("reflecteur",1.7*k,1.7*k,.05,.02,(0,0,-.01),inox)
    m.plaque("source",1.55*k,1.55*k,.04,.015,(0,0,.045),blanc)
    for x in np.linspace(-.54,.54,4)*k:
        for y in np.linspace(-.54,.54,4)*k:
            m.box("source",(.21*k,.21*k,.012),(x,y,.06),cuivre); m.box("source",(.018,.13*k,.008),(x,y-.17*k,.056),cuivre)
    m.plaque("carte",1.3*k,1.3*k,.03,.02,(0,0,-.055),pcb)
    m.box("carte",(.42*k,.42*k,.04),(-.22*k,.18*k,-.03),inox); m.box("carte",(.25*k,.25*k,.035),(.3*k,-.2*k,-.03),noir)
    for i,y in enumerate(np.linspace(-.55,.55,9)*k):
        m.box("carte",(.45*k,.01,.006),((-.3 if i%2 else .3)*k,y,-.043),piste)
        m.box("carte",(.07,.04,.02),((i-4)*.13*k,-.42*k if i%2 else .46*k,-.037),noir)

def coques(m,c):
    m.add("radome",c.mesh(1),creme); m.add("boitier",c.mesh(-1),blanc)

def etiquette(m,x,y,z):
    m.plaque("boitier",.25,.46,.02,.006,(x,y,z),blanc)
    for i in range(22): m.box("boitier",(.13,.004+.004*(i%3),.004),(x-.03,y-.18+i*.016,z-.005),noir)

def rotule(m,z0):
    "Rotule, mâchoire serrée, patte à fentes et collier inox"
    m.plaque("support",.34,.34,.05,.04,(0,0,z0-.02),fonte)
    m.cyl("support",.065,.14,(0,0,z0-.11),fonte)
    m.add("support",trimesh.creation.icosphere(3,.12).apply_translation([0,0,z0-.22]),fonte)
    m.add("support",trimesh.creation.annulus(.10,.155,.1,transform=tr([0,0,z0-.25])),gris)
    for y in (.02,-.06): m.box("support",(.09,.04,.1),(.17,y,z0-.25),gris)
    m.cyl("support",.028,.16,(.17,-.02,z0-.25),inox,"y"); m.cyl("support",.045,.04,(.17,.07,z0-.25),inox,"y",6)
    m.cyl("support",.085,.2,(0,0,z0-.38),fonte)
    fentes=[LineString([(x,y-.09),(x,y+.09)]).buffer(.025) for x in (-.09,.09) for y in (-.42,.42)]
    fentes+=[Point(0,y).buffer(.04) for y in (-.55,-.26,.26,.55)]
    m.plaque("support",.38,1.35,.12,.07,(0,0,z0-.50),fonte,fentes)
    for x in (-.17,-.012,.012,.17): m.box("support",(.012,1.1,.025),(x,0,z0-.546),gris)
    zc=z0-.78
    m.add("support",trimesh.creation.annulus(.27,.29,.11,transform=tr([0,.42,zc])@rot(np.pi/2,[1,0,0])),inox)
    for a in np.linspace(2.4,5.6,16):
        m.add("support",trimesh.creation.box((.012,.07,.006),transform=tr([.292*np.cos(a),.42,zc+.292*np.sin(a)])@rot(np.pi/2-a,[0,1,0])),noir)
    m.box("support",(.1,.13,.11),(.30,.42,zc),inox); m.cyl("support",.05,.13,(.39,.42,zc),inox,"x",6)

# 1. RADWIN 5000 (patte coudée)
a=Modele(); c=Coque(2,2,.13,.24,.07,.03); coques(a,c); interieur(a,2)
for u in (-.6,0,.6):
    for x,y in [(u,.91),(u,-.91),(.91,u),(-.91,u)]: a.vis("boitier",x,y,c.z(x,y,-1)-.006)
etiquette(a,.6,-.42,c.z(.6,-.42,-1)-.006)
a.cyl("boitier",.07,.02,(.78,-.78,-.14),inox); a.cyl("boitier",.045,.06,(.78,-.78,-.17),inox,n=6)
a.plaque("support",.3,.3,.04,.08,(-.02,-.03,-.18),fonte)
a.plaque("support",.43,1.03,.06,.07,(-.03,-.02,-.29),fonte,
         [LineString([(x,y),(x,y+.2)]).buffer(.055) for x in (-.1,.1) for y in (-.27,.07)]+[Point(.13,.39).buffer(.03)])
a.plaque("support",.70,.46,.07,.15,(-.34,-.42,-.41),fonte,
         [LineString([(x,y-.03),(x,y+.03)]).buffer(.05) for x in (-.24,-.08) for y in (-.09,.09)])
for x,y,z in [(-.05,.39,-.34),(.02,-.44,-.50)]:
    a.cyl("support",.1,.02,(x,y,z),inox); a.cyl("support",.07,.07,(x,y,z-.04),inox,n=6)
a.cyl("port",.10,.08,(.3,-1.02,-.06),gris,"y",6); a.cyl("port",.08,.1,(.3,-1.1,-.06),noir,"y")
a.cyl("port",.04,.28,(.3,-1.28,-.06),noir,"y")
a.sc.export("radio.glb")

# 2. Radio à façade nervurée (arrière supposé identique à la compacte)
b=Modele(); c=Coque(2.02,2,.17,.18,.09,.06,.07); coques(b,c); interieur(b,2)
for x in np.linspace(-.95,-.62,18): trait(b,"radome",[(x,y) for y in np.linspace(-.88,.88,24)],c.z,creme)
rotule(b,c.z(0,0,-1)); b.cyl("port",.08,.12,(.3,-1.03,-.04),noir,"y")
b.sc.export("radio_nervuree.glb")

# 3. Radio compacte à deux connecteurs
d=Modele(); c=Coque(1.4,1.4,.11,.19,.05,.06); coques(d,c); interieur(d,1.4)
for sg in (1,-1): trait(d,"radome",[(x,sg*(.50+.34*(x/.68)**2*.45)) for x in np.linspace(-.6,.6,24)],c.z,creme)
for y in (-.3,.3):
    d.cyl("port",.06,.05,(-.72,y,0),gris,"x",6); d.cyl("port",.045,.12,(-.79,y,0),inox,"x")
    for x in (-.77,-.80,-.83): d.cyl("port",.049,.01,(x,y,0),gris,"x")
    d.cyl("port",.022,.02,(-.855,y,0),cuivre,"x")
d.plaque("boitier",.72,.27,.04,.07,(-.34,0,c.z(.3,0,-1)-.02),blanc)
d.box("boitier",(.66,.008,.006),(-.34,.1,c.z(.3,0,-1)-.058),gris)
for y in (-.5,.5): d.vis("boitier",0,y,c.z(0,y,-1)-.006,.03)
etiquette(d,.42,-.3,c.z(.42,-.3,-1)-.006); rotule(d,c.z(0,0,-1)-.03)
d.sc.export("radio_compacte.glb")

# 4. MikroTik RB951
e=Modele(); c=Coque(.76,.92,.04,.15,.015,.005,.02)
e.add("boitier",c.mesh(1),blanc); e.add("boitier",c.mesh(-1),blanc)
for y in np.linspace(-.3,.32,22):
    for x in (-.33,.33):
        e.box("grille",(.11,.01,.008),(x,y,c.z(x,y)+.002),noir); e.box("grille",(.13,.012,.11),(x*1.12,y+.014,0),blanc)
e.plaque("voyants",.09,.3,.01,.01,(.30,.17,.095),blanc)
for n,y in zip(["led_wifi","led_1","led_2","led_3","led_4","led_5"],np.linspace(.28,.06,6)): e.led(n,(.315,y,.104))
for x in np.linspace(-.26,.26,5):
    e.box("port",(.1,.02,.09),(x,-.462,0),noir); e.box("port",(.05,.008,.012),(x,-.473,.025),cuivre)
e.box("port",(.012,.12,.055),(-.41,0,0),inox); e.box("port",(.014,.1,.03),(-.412,0,0),noir)
for x in (-.28,.28):
    for y in (-.36,.36): e.cyl("pieds",.055,.035,(x,y,-.09),noir)
e.sc.export("routeur_mikrotik.glb")

# 5. Linksys E900
f=Modele(); c=Coque(1,1.22,.13,.11,.02,.09,.04)
f.add("boitier",c.mesh(1),anthra); f.add("boitier",c.mesh(-1),anthra)
f.plaque("bandeau",1.03,.24,.04,.19,(0,-.39,-.01),anthra)
for i in range(15):
    for j in range(16):
        x,y=-.38+.054*i,-.23+.047*j; f.box("grille",(.018,.018,.008),(x,y,c.z(x,y,-1)-.002),noir,np.pi/4)
for y in np.linspace(-.22,.52,20):
    for x in (-.45,.45): f.box("grille",(.05,.012,.01),(x,y,c.z(x,y,-1)),noir)
for x in (-.4,.4): f.cyl("bandeau",.035,.03,(x,-.40,-.11),noir)
f.plaque("bandeau",.42,.13,.02,.006,(-.05,-.39,-.108),blanc)
for i,x in enumerate(np.linspace(-.34,.2,5)): f.box("port",(.09,.02,.075),(x,-.515,-.01),noir)
f.cyl("port",.025,.03,(.34,-.515,-.01),noir,"y")
f.sc.export("routeur_linksys.glb")
