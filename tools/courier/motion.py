"""Local joint rotations in radians. All clips are in-place, physics owns world translation."""
from math import sin, cos, tau, pi


def q(x=0, y=0, z=0):
    a,b,c = cos(x/2),cos(y/2),cos(z/2)
    d,e,f = sin(x/2),sin(y/2),sin(z/2)
    return d*b*c+a*e*f, a*e*c-d*b*f, a*b*f+d*e*c, a*b*c-d*e*f


def pose(action, i, count):
    t = i/count
    phase = tau*t
    wave = sin(phase)
    step = sin(phase*2)
    body = {0:q(0,.085*cos(phase),.035*wave),1:q(-.19,-.21*cos(phase)),
            2:q(.165,.115*cos(phase)),3:q(.16*step,.09*wave,-.07*cos(phase))}
    if action=='Idle':
        body={0:q(),1:q(.016*wave,.035*wave),2:q(-.035,-.08*wave),3:q()}
    elif action=='Jump':
        body={0:q(0,.08),1:q(-.19-.11*sin(t*pi),-.21),2:q(.21,.1),3:q(.27*wave)}
    elif action=='Slide':
        body={0:q(1.35),1:q(-.05),2:q(-.68),3:q(-.25)}
    elif action=='Impact':
        body={0:q(),1:q(.07),2:q(-.35),3:q(.31)}
    elif action=='Cheer':
        body={0:q(0,.12*wave),1:q(.05,.12*wave),2:q(.07),3:q(.12*step)}
    # Contact, stance, toe-off, recovery, drive, extension.
    stride=[(.54,-.48,-.10),(.32,-.69,.37),(-.22,-.61,.62),(-.62,-.69,.65),
            (-.67,-1.34,.73),(-.36,-1.85,.58),(.13,-2.01,.36),(.68,-1.82,.12),
            (1.04,-1.35,.04),(1.02,-.88,-.08),(.81,-.44,-.29),(.67,-.39,-.27)]
    for side,s in enumerate((-1,1)):
        j=4+side*5
        a,b,c=stride[(i+side*6)%12]
        arm = -.43+.91*s*cos(phase-.48)
        elbow=1.19+.23*s*cos(phase)
        lift=.135
        if action=='Idle':
            a,b,c=.09,-.13,.04
            arm,elbow,lift=-.09+.04*wave,.24,.055
        elif action=='Jump':
            k=sin(pi*t)
            a,b,c=(.37+.82*k,-.6-.61*k,.04) if side else (-.22-.19*k,-.78-.6*k,.27)
            arm,elbow,lift=(.83+s*.97)*k,.62,.34+.34*k
        elif action=='Slide':
            a,b,c=(.23,-.08,.14) if side else (1.015,-1.61,.48)
            arm,elbow,lift=-.27,.28,.22
        elif action=='Impact':
            a,b,c=.34+s*.23,-.52,.27
            arm,elbow,lift=1.79,.39,.19
        elif action=='Cheer':
            a,b,c=.06,-.12,.06
            arm,elbow,lift=2.61+.2*step,.32,.49+s*.22*wave
        body[j]=q(a)
        body[j+1]=q(b)
        body[j+2]=q(c)
        body[j+3]=q(arm,0,s*lift)
        body[j+4]=q(elbow)
    return body


def transition(a,b,t):
    # Normalized interpolation for the short entrance and recovery poses.
    result={}
    for joint in a:
        v=[x*(1-t)+y*t for x,y in zip(a[joint],b[joint])]
        norm=sum(x*x for x in v)**.5
        result[joint]=tuple(x/norm for x in v)
    return result


def clips():
    # Separate GLB viewers do not have the runner's floor solver. Bake a
    # vertical reference track for them. Horizontal travel stays in the game.
    stride=[-.054,-.047,-.044,-.026,-.017,-.033]
    for name,duration,n in [('Run',.45,12),('Idle',3,12),('Jump',.675,8),
                            ('Slide',.75,16),('Impact',.45,8),('Cheer',1.2,12)]:
        frames,heights=[],[]
        for i in range(n+1):
            t=i/n
            frame=pose(name,i,n)
            h=0
            if name=='Run':
                h=stride[i%6]
            elif name=='Slide':
                k=min(1,i/4,(n-i)/4)
                frame=transition(pose('Run',0,12),frame,k)
                h=[-.054,-.133,-.15,-.337,-.633][round(4*k)]
            elif name=='Impact':
                k=t*t*(3-2*t)
                frame=transition(pose('Run',0,12),frame,k)
                frame[0]=q(1.51*k)
                h=-.054-.575*k+.21*sin(pi*t)
            elif name=='Jump':
                h=.68*sin(pi*t)
            frames.append(frame)
            heights.append(h)
        yield name,duration,frames,heights
