"""Courier costume. Y is up, the runner looks toward negative Z."""
from math import sin, cos, pi

BLUE, AZURE, NAVY = '1942cb', '315af4', '112585'
MILK, WHITE, GOLD = 'ffebce', 'fffaf0', 'ff9e26'
ORANGE, RUST, BLACK = 'ff6608', 'c33b0e', '191b30'
PANTS, HEM, SLATE = '333851', '232844', '464e69'
SKIN, SHADE = 'f7aa79', 'cf6c49'


def blend(a, b, low, high):
    return lambda p: (a, b, (high-p[1])/(high-low))


def jacket(m):
    spine = blend(1, 0, .90, 1.14)

    def cut(p, i, a):
        x, y, z = p
        fold = (.003*sin(7*a+.7*i)+.002*cos(13*a-i))*(1 if i < 6 else .45)
        if 5 <= i <= 8:
            y += .065*abs(sin(a))
        return x+fold*sin(a), y, z+fold*cos(a)

    panels = [NAVY, NAVY, BLUE, BLUE, BLUE, BLUE, MILK, MILK, AZURE, BLUE, BLUE, NAVY]
    m.loft(spine, lambda p,i,j:panels[i], [
        (.896,.128,.097,0,0),(.93,.168,.126,0,0),(.946,.191,.139,0,0),
        (.96,.183,.131,0,0),(.989,.19,.139,0,0),(1.095,.177,.125,0,0),
        (1.099,.178,.126,0,0),(1.162,.19,.135,0,0),(1.166,.191,.135,0,0),
        (1.291,.217,.132,0,.002),(1.352,.176,.107,0,.008),(1.38,.064,.071,0,.008)
    ],36,.9,cut)
    m.loft(1, SKIN, [(1.31,.067,.067,0,0),(1.53,.078,.073,0,-.013)])
    m.loft(1, NAVY, [(1.32,.102,.107,0,0),(1.4,.102,.095,0,0),(1.407,.081,.081,0,0)])
    # Folded hood with a continuous turned edge, draped further down the back.
    def hood(p,i,a):
        x,y,z = p
        return x, y-max(0,cos(a))**2 * (.075 if i < 2 else .022), z
    m.loft(1,lambda p,i,j:[NAVY,BLUE,BLUE,AZURE,NAVY,NAVY][i],[
        (1.26,.105,.07,0,.095),(1.306,.176,.103,0,.081),(1.36,.18,.139,0,.056),
        (1.413,.152,.129,0,.045),(1.425,.139,.118,0,.045),(1.368,.095,.086,0,.036)
    ],28,.85,hood)
    m.curve(spine, ORANGE, [(0,y,z,.007) for y,z in [
        (.91,-.129),(.95,-.144),(1.09,-.132),(1.168,-.139),(1.29,-.135),(1.35,-.113)]])
    for s in (-1,1):
        m.curve(1,ORANGE,[(s*.1,1.389,-.069,.005),(s*.066,1.343,-.123,.006),
                          (s*.052,1.245,-.142,.004),(s*.054,1.231,-.144,.007)])
        m.curve(spine,NAVY,[(s*.147,.964,-.088,.006),(s*.114,1.061,-.106,.006)])
    # Strap hugs both sides of the chest and connects to the messenger bag.
    for side in (-1,1):
        centers = [(-.236,.961,.105),(-.157,1.059,.078),(-.093,1.13,.123),
                   (0,1.218,.147),(.079,1.3,.135),(.119,1.356,.095),(.131,1.394,0)]
        strip = [[(x+u,y-u*.86,side*(z+.006)) for u in (-.023,.023)] for x,y,z in centers]
        m.stitch(strip if side==1 else [r[::-1] for r in strip], ORANGE,spine,False)
        for k in (0,1):
            m.curve(spine,GOLD,[(*r[k],.0025) for r in strip],5)
        for w,h,c,d in [(.031,.029,BLACK,.012),(.021,.016,ORANGE,.014)]:
            m.form(1,c,(.058,1.271,side*.144),(w,h,d),8,4,.34)
    # Piping and stitched flap, buckles and reflector on the rear.
    bag = 3
    m.form(bag,RUST,(-.233,.916,.102),(.112,.131,.086),16,10,.39)
    m.form(bag,ORANGE,(-.237,.925,.109),(.107,.126,.086),16,10,.42)
    m.form(bag,ORANGE,(-.237,.98,.179),(.108,.065,.028),12,8,.35)
    m.form(bag,MILK,(-.237,.93,.208),(.095,.009,.003),8,4,.35)
    for x in (-.303,-.171):
        m.form(bag,BLACK,(x,.863,.194),(.012,.05,.006),8,4,.35)
        m.form(bag,HEM,(x,.887,.201),(.019,.019,.008),8,4,.35)
        m.form(bag,SLATE,(x,.888,.21),(.012,.005,.003),8,4,.35)
    m.curve(bag,GOLD,[(-.336,.926,.201,.003),(-.341,1.02,.191,.004),
                      (-.312,1.04,.183,.003),(-.165,1.04,.183,.003),(-.132,1.01,.188,.003)])


def sleeve(m, s, arm):
    elbow = arm+1
    skin = blend(arm,elbow,.978,1.105)
    def drape(p,i,a):
        x,y,z=p
        if 7 <= i <= 10:
            y+=.029*abs(cos(a))
        return x+.003*sin(5*a+i),y,z+.002*sin(6*a-i)
    panels = [NAVY,NAVY,BLUE,BLUE,BLUE,AZURE,BLUE,BLUE,MILK,MILK,BLUE,BLUE,BLUE,BLUE]
    m.loft(skin,lambda p,i,j:panels[i],[
        (h,r,r*1.12,x*s,z) for h,r,x,z in [
            (.735,.047,.357,-.048),(.773,.053,.354,-.046),(.777,.069,.353,-.043),
            (.801,.08,.349,-.039),(.823,.073,.345,-.035),(.85,.08,.337,-.03),
            (1.029,.073,.301,.005),(1.109,.081,.278,.005),(1.113,.081,.277,.005),(1.174,.087,.258,.003),
            (1.178,.087,.258,.003),(1.284,.093,.216,0),(1.341,.069,.202,.003),
            (1.365,.017,.19,0)]],20,1,drape)
    m.curve(skin,WHITE,[(s*x,y,.035,.005) for x,y in [
        (.415,.788),(.4,.868),(.364,1.025),(.325,1.18),(.297,1.28),(.229,1.348)]],6)
    if s==1:
        m.form(arm,HEM,(s*.327,1.236,0),(.016,.043,.045),10,6,.45)
        m.form(arm,GOLD,(s*.342,1.236,0),(.003,.017,.016),8,4,.6)
    m.form(elbow,SKIN,(s*.36,.702,-.055),(.042,.065,.048))
    for k in range(4):
        z=-.087+k*.021
        end=.623+(.013 if k==3 else .004*abs(k-1))
        m.curve(elbow,SKIN,[(s*.367,.695,z,.015),(s*.363,.659,z,.013),
                           (s*.35,end+.008,z,.012),(s*.334,end,z,.008),(s*.327,end+.005,z,.001)],7)
    m.curve(elbow,SKIN,[(s*.349,.729,-.071,.018),(s*.332,.695,-.103,.019),
                        (s*.327,.669,-.096,.015),(s*.326,.662,-.09,.002)])


def leg(m,s,hip):
    knee,foot=hip+1,hip+2
    x=s*.104
    def skin(p):
        return blend(0,hip,.794,.925)(p) if p[1]>.73 else blend(hip,knee,.392,.55)(p)
    def crease(p,i,a):
        x,y,z=p
        return x+.003*cos(a*7+i),y+.008*sin(3*a+i),z+.003*sin(a*7-i)
    m.loft(skin,lambda p,i,j:HEM if i<2 else PANTS,[
        (y,w,d,x,z) for y,w,d,z in [
            (.155,.057,.062,.007),(.195,.064,.066,.007),(.198,.079,.081,.01),
            (.219,.086,.091,.015),(.236,.075,.078,.012),(.257,.081,.085,.014),
            (.366,.085,.093,.015),(.433,.081,.091,-.003),(.468,.085,.101,-.008),
            (.52,.083,.094,-.003),(.677,.099,.111,.004),(.796,.102,.126,.006),
            (.882,.097,.119,.006),(.927,.08,.081,0)]],20,.87,crease)
    m.form(hip,HEM,(x+s*.083,.643,-.003),(.03,.094,.084),12,8,.37)
    m.form(hip,SLATE,(x+s*.106,.692,-.003),(.018,.035,.081),12,6,.32)
    m.curve(hip,ORANGE,[(s*.213,.696,-.081,.006),(s*.217,.67,-.082,.006),
                        (s*.217,.642,-.082,.003)])
    m.loft(knee,MILK,[(.085,.054,.053,x,0),(.19,.052,.054,x,.004)],14)
    # Four sole contours and asymmetrical toe box.
    def shoe(p,i,a):
        u,y,z=p
        return u,y+max(0,-z-.153)*.26,z
    m.loft(foot,lambda p,i,j:[RUST,RUST,ORANGE,WHITE,WHITE,MILK,MILK][i],[
        (y,w,d,x,z) for y,w,d,z in [
            (.001,.0008,.001,-.056),(.001,.053,.118,-.056),(.006,.074,.143,-.06),(.016,.079,.149,-.061),
            (.041,.08,.147,-.06),(.051,.077,.143,-.059),(.055,.058,.116,-.052)]],22,.73,shoe)
    m.loft(foot,lambda p,i,j:[ORANGE,ORANGE,WHITE,WHITE,ORANGE,NAVY][i],[
        (y,w,d,x,z) for y,w,d,z in [
            (.045,.073,.141,-.059),(.063,.075,.139,-.058),(.067,.074,.137,-.057),
            (.091,.066,.112,-.039),(.126,.066,.082,-.009),(.14,.054,.057,.002)]],22,.8,shoe)
    for k in range(5):
        m.form(foot,ORANGE,(x,-.0002,-.133+k*.04),(.042,.002,.009),8,4,.46)
    for k in range(3):
        m.curve(foot,MILK,[(x+dx,.09+k*.011+(.009 if not dx else 0),-.143+k*.021,.005)
                           for dx in (-.041,0,.041)],6)
    m.form(foot,ORANGE,(x,.084,.071),(.064,.034,.014),12,6,.55)
    m.form(foot,WHITE,(x,.087,.084),(.035,.008,.003),8,4,.46)
    m.form(foot,GOLD,(x,.135,.062),(.012,.019,.007),8,4,.5)
    for side in (-1,1):
        m.curve(foot,ORANGE,[(x+side*.071,.068,-.114,.005),(x+side*.074,.078,-.056,.012),
                            (x+side*.069,.104,.018,.009)],6)
