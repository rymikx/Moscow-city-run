"""Indexed garment surfaces, soft skinning and a single-mesh glTF 2.0 writer."""
import json
import struct
from math import cos, sin, tau, sqrt


def cross(a, b):
    x, y, z = a
    u, v, w = b
    return y*w-z*v, z*u-x*w, x*v-y*u


def sub(a, b):
    return tuple(x-y for x, y in zip(a, b))


def unit(v):
    scale = sqrt(sum(x*x for x in v))
    return tuple(x/scale for x in v)


def signed_pow(x, e):
    return abs(x)**e * (-1 if x < 0 else 1)


def rgb(color):
    # glTF stores linear light. The design palette is in sRGB.
    return tuple(round(((int(color[i:i+2], 16)/255+.055)/1.055)**2.4*65535)
                 for i in (0, 2, 4)) + (65535,)


class Mesh:
    def __init__(self, joints):
        self.joints = joints
        self.positions, self.colors, self.bones, self.weights, self.faces = [], [], [], [], []

    def stitch(self, rings, color, bone, close=True):
        """Rings ordered along the surface. Skin functions return two bones and weight of the latter."""
        n = len(rings[0])
        base = len(self.positions)
        for i, ring in enumerate(rings):
            for j, p in enumerate(ring):
                self.positions.append(p)
                self.colors.append(rgb(color(p, i, j) if callable(color) else color))
                a, b, t = bone(p) if callable(bone) else (bone, bone, 0)
                k = max(0, min(255, round(t*255)))
                self.bones.append((a if k<255 else 0, b if k else 0, 0, 0))
                # Three r128 CPU boneTransform reads raw (not normalized) weights.
                self.weights.append((1-k/255, k/255, 0, 0))
                if i and (close or j < n-1):
                    l = base+i*n+j
                    r = base+i*n+(j+1) % n
                    self.faces.extend([(l-n, r-n, l), (l, r-n, r)])

    def loft(self, bone, color, sections, n=20, e=1, warp=None):
        """Cross sections are (height, half width, half depth, x, z)."""
        rings = []
        for i, (y, w, d, x, z) in enumerate(sections):
            ring = []
            for j in range(n):
                a = tau*j/n
                p = (x+w*signed_pow(sin(a), e), y, z+d*signed_pow(cos(a), e))
                ring.append(warp(p, i, a) if warp else p)
            rings.append(ring)
        self.stitch(rings, color, bone)

    def form(self, bone, color, c, size, n=12, m=8, e=1):
        x, y, z = c
        w, h, d = size
        sections = []
        for i in range(m+1):
            t = (i/m-.5)*(tau/2-.002)
            k = cos(t)**e
            sections.append((y+h*signed_pow(sin(t), e), w*k, d*k, x, z))
        self.loft(bone, color, sections, n, e)

    def curve(self, bone, color, pts, n=8):
        """Tapered sweep with a transported cross-section, e.g. a lock of hair or a seam."""
        rings = []
        axis = None
        for i, (x, y, z, r) in enumerate(pts):
            v = unit(sub(pts[min(i+1, len(pts)-1)][:3], pts[max(i-1, 0)][:3]))
            if axis is None:
                axis = (1, 0, 0) if abs(v[0]) < .9 else (0, 0, 1)
            u = unit(cross(v, axis))
            axis = cross(u, v)
            rings.append([tuple(p+r*(a*sin(tau*j/n)+b*cos(tau*j/n))
                                for p, a, b in zip((x, y, z), u, axis)) for j in range(n)])
        self.stitch(rings, color, bone)

    def normals(self):
        normals = [[0., 0., 0.] for _ in self.positions]
        for face in self.faces:
            a, b, c = [self.positions[i] for i in face]
            normal = unit(cross(sub(b, a), sub(c, a)))
            for i in face:
                for k, v in enumerate(normal):
                    normals[i][k] += v
        return [unit(v) for v in normals]

    def export(self, clips, path):
        buf = bytearray()
        views, accessors, nodes, animations = [], [], [], []

        def data(rows, kind, component=5126, normalized=False, bounds=False, target=None):
            buf.extend(bytes(-len(buf) % 4))
            fmt = {5121:'B', 5123:'H', 5126:'f'}[component]
            pack = struct.Struct('<'+fmt*len(rows[0])).pack
            raw = b''.join(pack(*row) for row in rows)
            view = dict(buffer=0, byteOffset=len(buf), byteLength=len(raw))
            if target:
                view['target'] = target
            acc = dict(bufferView=len(views), componentType=component, type=kind, count=len(rows))
            if normalized:
                acc['normalized'] = True
            if bounds:
                acc.update(min=list(map(min, zip(*rows))), max=list(map(max, zip(*rows))))
            views.append(view)
            buf.extend(raw)
            accessors.append(acc)
            return len(accessors)-1

        inverse = []
        for i, (name, parent, p) in enumerate(self.joints):
            if parent is not None:
                nodes[parent].setdefault('children', []).append(i)
            nodes.append(dict(name=name, translation=p if parent is None else sub(p, self.joints[parent][2])))
            x, y, z = p
            inverse.append((1,0,0,0, 0,1,0,0, 0,0,1,0, -x,-y,-z,1))
        skin = dict(joints=list(range(len(nodes))), skeleton=0, inverseBindMatrices=data(inverse, 'MAT4'))
        nodes.append(dict(name='Courier', mesh=0, skin=0))
        attrs = dict(POSITION=data(self.positions, 'VEC3', bounds=True, target=34962),
                     NORMAL=data(self.normals(), 'VEC3', target=34962),
                     COLOR_0=data(self.colors, 'VEC4', 5123, True, target=34962),
                     JOINTS_0=data(self.bones, 'VEC4', 5121, target=34962),
                     WEIGHTS_0=data(self.weights, 'VEC4', target=34962))
        indices = data([(i,) for face in self.faces for i in face], 'SCALAR', 5123, target=34963)
        for name, duration, poses, heights in clips:
            times = data([(duration*i/(len(poses)-1),) for i in range(len(poses))], 'SCALAR', bounds=True)
            channels, samplers = [], []
            for bone in range(len(self.joints)):
                rotations = [pose.get(bone, (0,0,0,1)) for pose in poses]
                channels.append(dict(sampler=len(samplers), target=dict(node=bone, path='rotation')))
                samplers.append(dict(input=times, output=data(rotations, 'VEC4')))
            if any(heights):
                root_y = self.joints[0][2][1]
                translations = [(0,root_y+h,0) for h in heights]
                channels.append(dict(sampler=len(samplers),target=dict(node=0,path='translation')))
                samplers.append(dict(input=times,output=data(translations,'VEC3')))
            animations.append(dict(name=name, channels=channels, samplers=samplers))
        doc = dict(asset=dict(version='2.0', generator='Moscow City Run / Courier'),
                   scene=0, scenes=[dict(nodes=[0, len(nodes)-1])], nodes=nodes, skins=[skin],
                   meshes=[dict(primitives=[dict(attributes=attrs, indices=indices)])],
                   buffers=[dict(byteLength=len(buf))], bufferViews=views, accessors=accessors,
                   animations=animations)
        header = json.dumps(doc, separators=(',', ':')).encode()
        header += b' '*(-len(header) % 4)
        buf.extend(bytes(-len(buf) % 4))
        path.write_bytes(struct.pack('<4sIIII', b'glTF', 2, 28+len(header)+len(buf), len(header), 0x4e4f534a)
                         +header+struct.pack('<I4s', len(buf), b'BIN\0')+buf)
        print(path.name, len(self.positions), 'vertices,', len(self.faces), 'triangles,', len(animations), 'clips')
