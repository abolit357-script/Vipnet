import bpy, os, math, random
from mathutils import Vector as V

# Dossier contenant les fichiers .glb (par défaut : le dossier du script)
DOSSIER = os.path.dirname(os.path.abspath(__file__)) if "__file__" in globals() else os.getcwd()

if bpy.context.window:
    sc = bpy.data.scenes.new("VIPNET")          # votre scène actuelle n'est pas touchée
    bpy.context.window.scene = sc
else:
    sc = bpy.context.scene
    sc.name = "VIPNET"
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)
sc.render.image_settings.file_format = 'PNG'
random.seed(4)

def lin(h): return [(int(h[i:i+2],16)/255)**2.2 for i in (0,2,4)]+[1]
def bsdf(m): return next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
def mat(nom,h,metal=0,rugo=.6,lum=0):
    m=bpy.data.materials.new(nom); m.use_nodes=True; i=bsdf(m).inputs
    i['Base Color'].default_value=lin(h); i['Metallic'].default_value=metal; i['Roughness'].default_value=rugo
    if lum: i['Emission Color'].default_value=lin(h); i['Emission Strength'].default_value=lum
    return m
acier=mat("acier","8A8F96",.85,.38); beton=mat("sol","3B3533",0,.95)
murs=[mat(f"mur{k}",h,0,.85) for k,h in enumerate(["6E625B","4F5563","7A6A58"])]
fenetre=mat("fenetre","FFB45A",lum=6); onde=mat("onde","F58220",lum=5)

def pose(o,m): o.data.materials.append(m); return o
def tube(a,b,r,m=acier):
    a,b=V(a),V(b); d=b-a
    bpy.ops.mesh.primitive_cylinder_add(vertices=16,radius=r,depth=d.length,location=(a+b)/2)
    o=bpy.context.object; o.rotation_mode='QUATERNION'; o.rotation_quaternion=d.to_track_quat('Z','Y')
    return pose(o,m)
def anneau(R,r,pos,m,debout=False):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,location=pos,
                                     rotation=(math.pi/2 if debout else 0,0,0),major_segments=72)
    return pose(bpy.context.object,m)

# --- Radios importées
faits=set()
def radio(nom,pos,taille=1):
    f=os.path.join(DOSSIER,nom)
    if not os.path.exists(f):
        if nom=="radio.glb": raise FileNotFoundError("radio.glb introuvable : vérifiez DOSSIER")
        return
    bpy.ops.import_scene.gltf(filepath=f)
    nouveaux=list(bpy.context.selected_objects)
    for o in nouveaux:
        for s in getattr(o,"material_slots",[]):
            if s.material and s.material.name not in faits:
                faits.add(s.material.name); i=bsdf(s.material).inputs
                c=i['Base Color'].default_value; i['Base Color'].default_value=[c[0]**2.2,c[1]**2.2,c[2]**2.2,1]
    for o in nouveaux:
        if o.parent is None: o.location=pos; o.scale=(taille,)*3
radio("radio.glb",(0,0,0))
radio("radio_nervuree.glb",(.75,1.05,-3.4),.8)
radio("radio_compacte.glb",(-1.5,1.05,-5.6),.8)

# --- Mât de fixation et colliers
MX,MY=-.36,.68
tube((MX,MY,-7),(MX,MY,1.7),.12)
for z in (-.22,-.62): anneau(.14,.022,(MX,MY,z),acier)

# --- Pylône en treillis
CX,CY,R,H=-.36,2.1,.95,30
pieds=[(CX+R*math.cos(a),CY+R*math.sin(a)) for a in (math.radians(v) for v in (-90,30,150))]
for x,y in pieds: tube((x,y,-H),(x,y,3.5),.07)
z=-H
while z<3:
    for k in range(3):
        (x1,y1),(x2,y2)=pieds[k],pieds[(k+1)%3]
        tube((x1,y1,z),(x2,y2,z),.025); tube((x1,y1,z),(x2,y2,z+1.5),.022)
    z+=1.5
for z in (1.3,-1.4,-4.4,-6.6): tube((MX,MY,z),(CX,CY-R,z),.06)

# --- Ville au sol
bpy.ops.mesh.primitive_plane_add(size=600,location=(0,0,-H)); pose(bpy.context.object,beton)
bpy.ops.mesh.primitive_cube_add(size=1); base=bpy.context.object; maille=base.data; bpy.data.objects.remove(base)
def bloc(pos,dim,m):
    o=bpy.data.objects.new("bat",maille.copy()); o.location=pos; o.scale=dim
    o.data.materials.clear(); o.data.materials.append(m); sc.collection.objects.link(o)
for _ in range(420):
    x,y=random.uniform(-90,90),random.uniform(-25,160); h=random.uniform(2,9); l=random.uniform(2,5)
    if abs(x)<6 and abs(y)<8: continue
    bloc((x,y,-H+h/2),(l,l,h),random.choice(murs))
    for _ in range(3):
        bloc((x+random.uniform(-.4,.4)*l,y-l/2-.03,-H+random.uniform(.2,.9)*h),(.35,.05,.45),fenetre)

# --- Ciel de fin de journée
w=bpy.data.worlds.new("ciel"); sc.world=w; w.use_nodes=True; nt=w.node_tree; nt.nodes.clear()
n=lambda t:nt.nodes.new(t)
co,sep,deg,fond,sortie=n('ShaderNodeTexCoord'),n('ShaderNodeSeparateXYZ'),n('ShaderNodeValToRGB'),n('ShaderNodeBackground'),n('ShaderNodeOutputWorld')
el=deg.color_ramp.elements; el[0].position=0; el[0].color=lin("F2A15F"); el[1].position=.6; el[1].color=lin("0B2458")
for p,h in ((.08,"E8B48C"),(.22,"6F8FC4")): el.new(p).color=lin(h)
for a,b in ((co.outputs['Generated'],sep.inputs[0]),(sep.outputs['Z'],deg.inputs[0]),
            (deg.outputs[0],fond.inputs[0]),(fond.outputs[0],sortie.inputs[0])): nt.links.new(a,b)

def lumiere(nom,type,energie,couleur,rot):
    l=bpy.data.lights.new(nom,type); l.energy=energie; l.color=lin(couleur)[:3]
    o=bpy.data.objects.new(nom,l); o.rotation_euler=[math.radians(v) for v in rot]; sc.collection.objects.link(o)
lumiere("soleil","SUN",3.5,"FFB070",(72,0,48))
lumiere("remplissage","SUN",.8,"A9C4FF",(55,0,-55))

# --- Ondes radio
sc.frame_start,sc.frame_end,sc.render.fps=1,240,24
for k in range(4):
    o=anneau(1,.008,(0,-.4,0),onde,True)
    for debut in range(1-48+k*12,241,48):
        for f,s,y in ((debut,.2,-.4),(debut+47,2.6,-2.4)):
            o.scale=(s,s,s); o.location.y=y
            o.keyframe_insert('scale',frame=f); o.keyframe_insert('location',frame=f)

# --- Caméra animée
cible=bpy.data.objects.new("cible",None); sc.collection.objects.link(cible)
cam=bpy.data.objects.new("camera",bpy.data.cameras.new("camera")); sc.collection.objects.link(cam); sc.camera=cam
cam.data.lens=55; cam.data.dof.use_dof=True; cam.data.dof.focus_object=cible; cam.data.dof.aperture_fstop=.6
t=cam.constraints.new('TRACK_TO'); t.target=cible; t.track_axis='TRACK_NEGATIVE_Z'; t.up_axis='UP_Y'
for f,p,c in ((1,(1.2,-3.2,.7),(0,0,.1)),(80,(3.5,-8,.9),(0,0,-.1)),
              (160,(9,-3,1.6),(-.2,.6,-.3)),(240,(11,-22,2),(-.4,1,-4))):
    cam.location=p; cible.location=c; cam.keyframe_insert('location',frame=f); cible.keyframe_insert('location',frame=f)

r=sc.render
try: r.engine='BLENDER_EEVEE'
except TypeError: r.engine='BLENDER_EEVEE_NEXT'
r.resolution_x,r.resolution_y=1280,720
os.makedirs(os.path.join(DOSSIER,"rendu"),exist_ok=True)
r.filepath=os.path.join(DOSSIER,"rendu","img_")
sc.frame_set(80)
blend_path=os.path.join(DOSSIER,"scene_vipnet.blend")
bpy.ops.wm.save_as_mainfile(filepath=blend_path)
print("SCENE_SAVED:", blend_path)
