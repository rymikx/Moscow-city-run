"""Regenerate assets/courier.glb with Python 3, no dependencies."""
from pathlib import Path
from mesh import Mesh
from motion import clips
from outfit import jacket, leg, sleeve, PANTS
from portrait import portrait


def build():
    joints = [('Hips',None,(0,.878,0)), ('Chest',0,(0,1.016,0)),
              ('Head',1,(0,1.421,-.008)), ('Satchel',0,(-.196,1.012,.104))]
    for s, side in [(-1,'Right'),(1,'Left')]:
        j=len(joints)
        joints.extend([(side+'Thigh',0,(s*.104,.878,0)),(side+'Shin',j,(s*.104,.468,-.008)),
                       (side+'Foot',j+1,(s*.104,.102,0)),(side+'Arm',1,(s*.212,1.282,0)),
                       (side+'Forearm',j+3,(s*.302,1.035,.005))])
    model = Mesh(joints)
    model.form(0,PANTS,(0,.862,0),(.184,.117,.121),24,10,.79)
    jacket(model)
    portrait(model)
    for i, s in enumerate((-1,1)):
        leg(model,s,4+i*5)
        sleeve(model,s,7+i*5)
    model.export(clips(),Path(__file__).resolve().parents[2]/'assets/courier.glb')


if __name__=='__main__':
    build()
