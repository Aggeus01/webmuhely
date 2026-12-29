# A belepes utani oldalak hatterrajzai. Futtatas: python3 tools/hatter.py fonts/open-sans-normal.woff2 img  (fonttools, brotli kell)
import math,sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
F=TTFont(sys.argv[1]); F=instantiateVariableFont(F,{'wght':800,'wdth':90}); GS=F.getGlyphSet(); CM=F.getBestCmap()
def textpts(s):
    """szoveg konturjai pontokkal, 1 = nagybetu-magassag"""
    x=0;out=[];cap=F['OS/2'].sCapHeight
    for ch in s:
        g=CM[ord(ch)];p=DecomposingRecordingPen(GS);GS[g].draw(p);cur=[];last=None
        for op,a in p.value:
            if op=='moveTo':cur=[a[0]];last=a[0]
            elif op=='lineTo':cur.append(a[0]);last=a[0]
            elif op=='qCurveTo':
                pts=list(a);on=[]
                for i in range(len(pts)-1):
                    c=pts[i];e=pts[i+1] if i==len(pts)-2 else ((pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2);on.append((c,e))
                for c,e in on:
                    for t in(.33,.66,1):cur.append(tuple((1-t)**2*last[k]+2*t*(1-t)*c[k]+t*t*e[k] for k in(0,1)))
                    last=e
            elif op=='curveTo':
                b=[last]+list(a)
                for t in(.33,.66,1):cur.append(tuple((1-t)**3*b[0][k]+3*t*(1-t)**2*b[1][k]+3*t*t*(1-t)*b[2][k]+t**3*b[3][k] for k in(0,1)))
                last=a[-1]
            else:out.append([((q[0]+x)/cap,q[1]/cap) for q in cur])
        x+=GS[g].width
    return out,x/cap
W,H=2560,1440
o=[]
def n(v):return ('%.1f'%v).rstrip('0').rstrip('.')
def d(polys):return ''.join('M'+'L'.join(n(x)+' '+n(y) for x,y in p)+'Z' for p in polys)
def fill(polys,a,c=None):o.append(f'<path fill-opacity="{a}" {f"fill={chr(34)}{c}{chr(34)}" if c else ""} d="{d(polys)}"/>')
CX,CY,f=1280,640,1000
def P(x,y,z):z=max(z,.3);return(CX+f*x/z,CY-f*y/z)
R=3.3;YC=-.15
def wall(t,z):return P(R*math.cos(t),YC+R*math.sin(t),z)
T=lambda g:math.radians(g)
def patch(a0,a1,z0,z1,k=6):
    A=[a0+(a1-a0)*i/k for i in range(k+1)]
    return [wall(T(a),z0) for a in A]+[wall(T(a),z1) for a in reversed(A)]
def tunnel():
    X=.95;yb,yt=-1.75,1.05
    Z=[1.2+1.3*i for i in range(26)]
    # csempesorok: valtakozo gyuruk
    for i,z in enumerate(Z[:-1]):
        a=.10 if i%2 else .045
        fill([patch(-20,205,z,z+1.3,40)],n2(a+i*.004))
    # bordak
    fill([patch(-20,205,z,z+.13,40) for z in Z],.20)
    # hosszanti csikok
    for a0,a1,v in((196,199,.45),(168,170.5,.5),(141,142.5,.4),(10,12.5,.5),(39,40.5,.4)):
        fill([patch(a0,a1,Z[i],Z[i+1],1) for i in range(25)],v)
    # csempefugak
    ln=[]
    for a in list(range(143,168,4))+list(range(14,39,4)):
        ln.append([wall(T(a),1.2),wall(T(a),34),wall(T(a+.25),34),wall(T(a+.25),1.2)])
    fill(ln,.13)
    # lampasor a mennyezeten
    fill([patch(84,96,z+.3,z+1.0,3) for z in Z[:16]],.95,'#fff')
    fill([patch(83,84,z+.25,z+1.05,1)for z in Z[:16]]+[patch(96,97,z+.25,z+1.05,1)for z in Z[:16]],.35)
    # alagut vege
    c=[P(R*.98*math.cos(T(a)),YC+R*.98*math.sin(T(a)),34) for a in range(0,360,10)];fill([c],.55)
    # peron
    y=-1.6;xe=.75
    xl=-math.sqrt(R*R-(y-YC)**2)-.06
    fill([[P(xl,y,.9),P(xe,y,.9),P(xe,y,34),P(xl,y,34)]],.97,'#f6e9ec')
    fill([[P(xl,y,.9),P(xe,y,.9),P(xe,y,34),P(xl,y,34)]],.10)
    sl=[]
    for i in range(30):
        z=1.5*1.13**i
        if z<33:sl.append([P(xl,y,z),P(xe-.75,y,z),P(xe-.75,y,z*1.006),P(xl,y,z*1.006)])
    for x in(-2.4,-1.7,-1.0,-.3):sl.append([P(x,y,.9),P(x,y,34),P(x+.02,y,34),P(x+.02,y,.9)])
    fill(sl,.16)
    fill([[P(xe-.55,y,.9),P(xe-.42,y,.9),P(xe-.42,y,34),P(xe-.55,y,34)]],.5)
    fill([[P(xe-.12,y,.9),P(xe,y,.9),P(xe,y,34),P(xe-.12,y,34)]],.38)
    # felirat a peronon
    for z0 in(2.75,7.5):
        c,w=textpts('MIND THE GAP');h=.17*(1 if z0<5 else 1.3);x0=xe-.75-w*h
        fill([[P(x0+px*h,y,z0+py*h*2.6) for px,py in q] for q in c],.5)
    # sin
    fill([[P(xe,y,.9),P(xe,y,34),P(X,yb,34),P(X,yb,.5),P(X,-3,.5),P(xe,-3,.9)]],1,'#c9a3ab')
    fill([[P(xe,y,.9),P(xe,y,34),P(xe,-2.6,34),P(xe,-2.6,.9)]],.5)
    def side(y0,y1,z0,z1,x=X):return[P(x,y0,z0),P(x,y1,z0),P(x,y1,z1),P(x,y0,z1)]
    top=[(X,yt),(1.1,1.4),(1.4,1.65),(1.9,1.78)]
    fill([[P(X,yb,.5),P(X,yt,.5),P(X,yt,33),P(X,yb,33)]],1,'#f3dfe3')
    for(a,b)in zip(top,top[1:]):fill([[P(*a,.5),P(*b,.5),P(*b,33),P(*a,33)]],1,'#ecd2d7');
    fill([[P(*a,.5),P(*b,.5),P(*b,33),P(*a,33)] for a,b in zip(top,top[1:])],.22)
    fill([side(yb,-1.0,.5,33)],.55); fill([side(.86,yt,.5,33)],.35)
    win=[];door=[];dl=[];gap=[]
    win.append(side(-.55,.6,.62,.9));gap.append(side(yb,yt,.93,.96))
    z=1.0
    car=0
    while z<32:
        # egy kocsi: ajto, 3 ablak, ajto, 3 ablak
        for _ in range(2):
            door.append(side(-1.55,.8,z,z+1.35));dl.append(side(-1.55,.8,z+.65,z+.70))
            win+= [side(-.55,.6,z+.12,z+.56),side(-.55,.6,z+.79,z+1.23)]
            for k in range(2):win.append(side(-.55,.6,z+1.65+k*1.15,z+2.6+k*1.15))
            z+=4.1
        gap.append(side(yb,yt,z-.12,z+.1));z+=.2
    fill(door,.32);fill(win,.6);fill(dl,.7);fill(gap,.85)
    # fenycsik az ablakon
    # plakatok a bal falon
    for z0 in(2.3,5.6,8.9,12.2,15.5):
        fill([patch(150,176,z0,z0+1.7,5)],1,'#fbf4f5');fill([patch(150,176,z0,z0+1.7,5)],.14)
        for q in(patch(150,151,z0,z0+1.7,1),patch(175,176,z0,z0+1.7,1),patch(150,176,z0,z0+.06,5),patch(150,176,z0+1.64,z0+1.7,5)):fill([q],.55)
        def pp(u,v):return wall(T(175-v*24),z0+1.62-u*1.54)
        tor=[(.44,.05),(.44,.6),(.42,.6),(.42,.74),(.5,.95),(.58,.74),(.58,.6),(.56,.6),(.56,.05)]
        if int(z0*10)%2:fill([[pp(*q) for q in tor]],.5);fill([[pp(.1,.05),pp(.1,.22),pp(.9,.22),pp(.9,.05)]],.35)
        else:
            fill([[pp(a,b) for a,b in q] for q in([(.12,.2),(.12,.75),(.88,.75),(.88,.2)],)],.5)
            fill([[pp(.17+k*.17,.54),pp(.17+k*.17,.68),pp(.31+k*.17,.68),pp(.31+k*.17,.54)] for k in range(4)]+[[pp(.17+k*.17,.28),pp(.17+k*.17,.44),pp(.31+k*.17,.44),pp(.31+k*.17,.28)] for k in range(4)],1,'#fbf4f5')
            fill([[pp(cx+.08*math.cos(T(a)),.2+.08*math.sin(T(a))) for a in range(0,360,20)] for cx in(.3,.7)],.85)
    # allomasnev-tabla
    for z0 in(4.15,10.8):
        fill([patch(158,167,z0,z0+1.3,2)],.8)
        c,w=textpts('LONDINIUM');s=1.1/w
        fill([[wall(T(164.3-py*3.6),z0+1.2-px*s) if 0 else wall(T(164.3-py*3.6),z0+.1+(w-px)*s if 0 else z0+1.2-(w-px)*s) for px,py in q] for q in c],.95,'#fff')
    # fuggo tabla
    z=6.2
    fill([[P(-1.5,2.9,z),P(-1.47,2.9,z),P(-1.47,1.5,z),P(-1.5,1.5,z)],[P(-.3,3,z),P(-.27,3,z),P(-.27,1.5,z),P(-.3,1.5,z)]],.6)
    fill([[P(-1.9,1.5,z),P(.1,1.5,z),P(.1,1.0,z),P(-1.9,1.0,z)]],1,'#fff');fill([[P(-1.9,1.5,z),P(.1,1.5,z),P(.1,1.0,z),P(-1.9,1.0,z)]],.8)
    c,w=textpts('Way out');h=.215;fill([[P(-1.78+px*h,1.13+py*h,z) for px,py in q] for q in c],.95,'#fff')
    a=[(0,.05),(.22,.05),(.12,.16),(.2,.16),(.36,0),(.2,-.16),(.12,-.16),(.22,-.05),(0,-.05)];fill([[P(-.36+x*1.0,1.25+y,z) for x,y in a]],.95,'#fff')
def n2(a):return('%.3f'%a)
tunnel();metro=o;o=[]
def rc(x,y,w,h):return[(x,y),(x+w,y),(x+w,y+h),(x,y+h)]
def circ(x,y,r,k=40):return[(x+r*math.cos(2*math.pi*i/k),y+r*math.sin(2*math.pi*i/k)) for i in range(k)]
def txt(s,x,y,h,a,c=None,mid=True):
    q,w=textpts(s);x0=x-w*h/2 if mid else x;fill([[(x0+px*h,y-py*h) for px,py in p] for p in q],a,c)
LT='#fbf4f5';GY=1300
def house(x,w,h,k,a,shop=None):
    y=GY-h;fill([rc(x,y,w,h)],1,LT);fill([rc(x,y,w,h)],a);fill([rc(x-6,y-12,w+12,16),rc(x-3,y+34,w+6,6)],a*2.4)
    fill([rc(x+w*.12,y-74,46,64),rc(x+w*.12+6,y-90,12,18),rc(x+w*.12+27,y-90,12,18)],a*1.7)
    cw=w/k;fl=int((h-190)//150)
    ws=[];fr=[];sl=[]
    for r in range(fl):
        for i in range(k):
            ww=cw*.46;wx=x+cw*i+(cw-ww)/2;wy=y+62+r*150;hh=96
            ws.append([(wx,wy+hh)]+[(wx+ww/2-ww/2*math.cos(math.pi*t/8),wy-ww*.22*math.sin(math.pi*t/8)) for t in range(9)]+[(wx+ww,wy+hh)])
            fr+=[rc(wx,wy+hh*.46,ww,4),rc(wx+ww/2-2,wy-ww*.2,4,hh+ww*.2)];sl.append(rc(wx-7,wy+hh,ww+14,8))
    fill(ws,.30);fill(fr,1,LT);fill(sl,a*2.8)
    if shop:
        fill([rc(x+8,GY-176,w-16,46)],.62);txt(shop,x+w/2,GY-143,24,.95,LT)
        fill([rc(x+14,GY-122,w*.55,100)],.3);fill([rc(x+14+w*.55*j/3-2,GY-122,4,100) for j in(1,2)],1,LT);fill([rc(x+w*.68,GY-122,w*.24,122)],.5);fill([rc(x+w*.72,GY-112,w*.16,56)],.9,LT)
        st=[rc(x+8+(w-16)*j/14,GY-130,(w-16)/28,22) for j in range(14)];fill(st,.55)
def bus(x,y,s):
    q=lambda X,Y,w,h:rc(x+(600-X-w)*s,y+Y*s,w*s,h*s)
    def rr(X,Y,w,h,r):
        X=600-X-w
        return[(x+(X+cx+r*math.cos(T(a)))*s,y+(Y+cy+r*math.sin(T(a)))*s) for cx,cy,b in((w-r,r,270),(w-r,h-r,0),(r,h-r,90),(r,r,180)) for a in range(b,b+91,15)]
    B=rr(0,0,600,330,26);fill([B],1,LT);fill([B],.62)
    fill([q(0,158,600,14),q(0,306,600,24)],.3)
    fill([rr(18+i*96,34,86,74,8) for i in range(6)],.93,LT);fill([rr(18+i*96,34,86,74,8) for i in range(6)],.16)
    fill([q(18+i*96,58,86,3) for i in range(6)],.3)
    fill([rr(146+i*92,192,82,74,8) for i in range(4)]+[rr(516,192,74,74,8)],.93,LT);fill([rr(146+i*92,192,82,74,8) for i in range(4)]+[rr(516,192,74,74,8)],.16)
    fill([q(28,186,104,130)],.35);fill([q(36,194,42,114),q(84,194,42,114)],.8,LT)
    fill([q(150,120,300,34)],.95,LT);txt('LEARN ENGLISH',x+300*s,y+146*s,18*s,.75)
    fill([q(470,118,112,38)],.45);txt('24 A1-C1',x+74*s,y+144*s,15*s,.95,LT)
    fill([q(586,284,14,14)],.9,LT)
    for wx in(130,440):
        fill([[(x+(wx+56*math.cos(T(a)))*s,y+(322+56*math.sin(T(a)))*s) for a in range(180,361,12)]],.6)
        c=(x+wx*s,y+322*s);fill([circ(*c,45*s)],1,'#3b0a15');fill([circ(*c,24*s)],1,LT);fill([circ(*c,24*s)],.25);fill([circ(*c,8*s)],.8)
def lamp(x,h):
    y=GY-h;fill([rc(x-5,y,10,h),rc(x-12,GY-90,24,90),rc(x-18,GY-14,36,14),rc(x-10,y+120,20,8),rc(x-46,y+44,92,6)],.75)
    fill([[(x-26,y-56),(x+26,y-56),(x+15,y),(x-15,y)]],1,LT);fill([[(x-26,y-56),(x+26,y-56),(x+15,y),(x-15,y)]],.2)
    fill([[(x-32,y-56),(x+32,y-56),(x+14,y-82),(x-14,y-82)],circ(x,y-88,7),rc(x-17,y-3,34,7),rc(x-2,y-56,4,56)],.75)
    for s in(-1,1):
        fill([rc(x+s*46-1.5,y+48,3,34)],.6);fill([circ(x+s*46+dx,y+90+dy,r) for dx,dy,r in((-15,0,14),(0,-8,16),(15,0,14),(-7,10,13),(8,10,13))],.4)
def booth(x,s):
    y=GY-330*s;q=lambda X,Y,w,h:rc(x+X*s,y+Y*s,w*s,h*s)
    dome=[(x+(75-75*math.cos(math.pi*t/12))*s,y+(34-34*math.sin(math.pi*t/12))*s) for t in range(13)]
    fill([dome,q(-6,34,162,296)],1,LT);fill([dome,q(-6,34,162,296)],.68);fill([q(-12,318,174,14),q(-10,72,170,6)],.5)
    fill([q(12,42,126,26)],.95,LT);txt('TELEPHONE',x+75*s,y+62*s,15*s,.8)
    fill([q(20+i*38,90+j*36,34 if i!=1 else 34,30) for i in range(3) for j in range(6)],.85,LT)
def street():
    x=0
    # tavoli varoskep
    def tw(x,w,h,a):fill([rc(x,GY-h,w,h)],a)
    X=1290
    for dx,w,h in((-420,150,520),(-250,90,600),(-140,130,480),(120,120,560),(260,170,470),(450,120,540)):tw(X+dx,w,h,.05)
    # oratorony
    bx,bw=1210,150;top=GY-900
    fill([rc(bx,top,bw,900)],1,LT);fill([rc(bx,top,bw,900)],.13)
    fill([rc(bx-14,top-8,bw+28,190)],1,LT);fill([rc(bx-14,top-8,bw+28,190)],.2);fill([rc(bx-20,top-16,bw+40,12),rc(bx-20,top+180,bw+40,12)],.35)
    fill([[(bx-10,top-16),(bx+bw+10,top-16),(bx+bw*.72,top-120),(bx+bw*.28,top-120)],rc(bx+bw*.27,top-170,bw*.46,52),[(bx+bw*.24,top-170),(bx+bw*.76,top-170),(bx+bw/2,top-300)]],.3)
    fill([rc(bx+bw*.31+i*15,top-160,8,40) for i in range(4)],1,LT)
    c=(bx+bw/2,top+88);fill([circ(*c,72)],.45);fill([circ(*c,64)],1,LT)
    fill([[(c[0]+r*math.cos(T(a+e)),c[1]+r*math.sin(T(a+e))) for r,e in((60,-2),(60,2),(48,2),(48,-2))] for a in range(0,360,30)]+[[(c[0]-3,c[1]),(c[0]+3,c[1]),(c[0]+2,c[1]-52),(c[0]-2,c[1]-52)],[(c[0],c[1]-4),(c[0],c[1]+4),(c[0]+36,c[1]+20)]],.65)
    fill([rc(bx+14+i*26,top+215,10,680) for i in range(5)],.12);fill([rc(bx,top+215+k*150,bw,6) for k in range(1,5)],.2)
    house(-60,330,790,3,.15,'TEA ROOM');house(270,300,650,3,.10,'BOOKS');house(570,280,560,2,.13,'BAKERY');house(850,250,470,2,.08)
    house(1470,250,480,2,.09);house(1720,280,580,2,.13,'THE CROWN');house(2000,280,690,3,.10,'FLOWERS');house(2280,340,810,3,.15,'MUSEUM')
    fill([rc(0,GY,W,140)],1,LT);fill([rc(0,GY,W,20)],.3);fill([rc(0,GY+20,W,120)],.14);fill([rc(k*160+20,GY+80,90,9) for k in range(16)],.8,LT)
    lamp(700,430);lamp(1080,380);lamp(1520,380);lamp(2470,470)
    booth(2270,1);booth(800,.95)
    bus(16,GY+36-367*1.02,1.02)
S=lambda b:f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMax slice" fill="#610313">'+''.join(b)+'</svg>'
street();open(sys.argv[2]+'/hatter-utca.svg','w').write(S(o));o=metro
open(sys.argv[2]+'/hatter-metro.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice" fill="#610313">'+''.join(o)+'</svg>')
