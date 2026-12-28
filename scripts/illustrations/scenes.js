/**
 * Cenas 3D das ilustrações, em SDF (GLSL). render.html transforma cada uma em WebP com fundo transparente.
 * Materiais: 1 rosa, 2 âmbar, 3 vinho, 4 pele, 5 vinho escuro, 6 verde. O prédio (logoM) é a geometria da logo ÷ 10.
 */
const COMMON=`
float seg(vec3 p,vec3 a,vec3 b){vec3 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
float seg2(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float bez(vec3 p,vec3 A,vec3 B,vec3 C){vec3 a=B-A,b=A-2.*B+C,c=a*2.,d=A-p;if(dot(b,b)<1e-4)return seg(p,A,C);
 float kk=1./dot(b,b),kx=kk*dot(a,b),ky=kk*(2.*dot(a,a)+dot(d,b))/3.,kz=kk*dot(d,a);float P=ky-kx*kx,P3=P*P*P,Q=kx*(2.*kx*kx-3.*ky)+kz,h=Q*Q+4.*P3;
 if(h>=0.){h=sqrt(h);vec2 x=(vec2(h,-h)-Q)/2.,u=sign(x)*pow(abs(x),vec2(1./3.));float t=clamp(u.x+u.y-kx,0.,1.);return length(d+(c+b*t)*t);}
 float z=sqrt(-P),v=acos(clamp(Q/(P*z*2.),-1.,1.))/3.,m=cos(v),n=sin(v)*1.732050808;vec2 t=clamp(vec2(m+m,-n-m)*z-kx,0.,1.);vec3 e=d+(c+b*t.x)*t.x,f=d+(c+b*t.y)*t.y;return sqrt(min(dot(e,e),dot(f,f)));}
float cubo(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float toro(vec3 p,float R){return length(vec2(length(p.xy)-R,p.z));}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec2 M(vec2 a,vec2 b){return a.x<b.x?a:b;}
// logo desta conversa, em unidades/10, base em y=0, centro em x=0
float cx2(vec2 p,vec2 b){vec2 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,q.y),0.);}
float porta(vec2 p,float w,float h){p.y-=h;return p.y>0.?length(p)-w:max(abs(p.x)-w,p.y>0.?0.:-1e3);}
float logoM(vec2 p){float x=abs(p.x);float o=min(length(vec2(x-2.075,p.y-3.75))-2.062,cx2(vec2(x-1.575,p.y-1.875),vec2(2.575,1.875)));
 float b=min(length(vec2(x-1.75,p.y-3.504))-1.1,cx2(vec2(x-1.75,p.y-1.2),vec2(1.1,2.31)));float d=max(o,-b);
 float e=max(length(vec2(x-4.15,p.y-2.5))-1.45,4.1-x);return min(d,e);}
float ext(float d,float z,float h,float r){vec2 w=vec2(d+r,abs(z)-h+r);return min(max(w.x,w.y),0.)+length(max(w,0.))-r;}
// macaquinho: origem no quadril, olhando para +z. mE/mD mãos, pE/pD pés, cE/cD/jE/jD controles, r1/r2 cauda, cab = giro da cabeça
struct Pose{vec3 mE,cE,mD,cD,pE,jE,pD,jD,r1,r2;vec3 cab;};
vec2 mico(vec3 p,Pose s){
 float bb=length(p-vec3(0,.55,0))-2.4;if(bb>.6)return vec2(bb,3.);
 float d=seg(p,vec3(0,.02,0),vec3(0,.5,.02))-mix(.33,.25,clamp(p.y/.5,0.,1.));
 float l=min(bez(p,vec3(-.2,.56,0),s.cE,s.mE),bez(p,vec3(.2,.56,0),s.cD,s.mD))-.1;
 l=min(l,min(bez(p,vec3(-.17,-.06,.04),s.jE,s.pE),bez(p,vec3(.17,-.06,.04),s.jD,s.pD))-.115);
 l=smin(l,min(min(length(p-s.mE),length(p-s.mD))-.135,min(length((p-s.pE)*vec3(1,1.25,.8)),length((p-s.pD)*vec3(1,1.25,.8)))-.15),.08);
 d=smin(d,l,.12);d=smin(d,bez(p,vec3(0,-.12,-.22),s.r1,s.r2)-.07,.08);
 vec3 h=p-vec3(0,.98,.04);h.yz=rot(s.cab.x)*h.yz;h.xz=rot(s.cab.y)*h.xz;h.xy=rot(s.cab.z)*h.xy;
 float c=length(h*vec3(.94,1.04,1.02))-.44;vec3 o=vec3(abs(h.x)-.46,h.y-.02,h.z+.02);float or_=length(o*vec3(1.,1.,1.7))-.19;
 d=smin(d,min(c,or_),.06);
 // máscara clara em "m": dois lobos + focinho
 vec3 k=vec3(abs(h.x),h.yz);float m=smin(length((k-vec3(.15,.1,.29))*vec3(1,.95,1.15))-.19,length((h-vec3(0,-.15,.32))*vec3(.8,1.12,1.05))-.2,.08);
 float in_=length((o-vec3(.02,0,.09))*vec3(1.,1.,1.5))-.115;
 vec2 r=M(vec2(d,3.),vec2(min(m,in_),4.));
 r=M(r,vec2(cubo(k-vec3(.15,.1,.475),vec3(.05,.05,.03),.02),5.));
 r=M(r,vec2(bez(h,vec3(-.11,-.17,.52),vec3(0,-.25,.55),vec3(.11,-.17,.52))-.018,5.));return r;}
`;
const POSES=`
float arco(vec2 p,float w,float e,float h){float x=abs(p.x),c=h-w;float o=min(length(vec2(x,p.y-c))-w,cx2(vec2(x,p.y-c*.5),vec2(w,c*.5)));float i=w-e;return max(o,-min(length(vec2(x,p.y-c))-i,cx2(vec2(x,p.y-c*.5+.5),vec2(i,c*.5+.5))));}
vec2 caixa(vec2 r,vec3 p,vec3 b,float m){return M(r,vec2(cubo(p,b,.07),m));}
vec2 corda(vec2 r,vec3 a,float y){return M(r,vec2(seg(a,vec3(0),vec3(0,y,0))-.035,5.));}
Pose sentado(){return Pose(vec3(-.5,.12,.55),vec3(-.6,.3,.25),vec3(.5,.12,.55),vec3(.6,.3,.25),vec3(-.27,-.55,.78),vec3(-.3,.16,.8),vec3(.27,-.5,.8),vec3(.3,.16,.82),vec3(.1,-.3,-1.2),vec3(-.95,.35,-1.),vec3(-.1,.18,.12));}
Pose aceno(){Pose s=sentado();s.mD=vec3(.75,1.32,.1);s.cD=vec3(.62,.55,.05);return s;}
Pose empurra(){return Pose(vec3(-.3,.42,.92),vec3(-.5,.4,.4),vec3(.3,.42,.92),vec3(.5,.4,.4),vec3(-.22,-.7,-.42),vec3(-.24,-.25,.18),vec3(.22,-.7,.3),vec3(.24,-.2,.42),vec3(0,-.2,-1.1),vec3(.1,.9,-1.15),vec3(-.1,-.35,0.));}
Pose pe(){return Pose(vec3(-.55,-.02,.2),vec3(-.62,.3,.05),vec3(.78,1.22,.12),vec3(.66,.5,.05),vec3(-.22,-.74,.1),vec3(-.28,-.3,.12),vec3(.22,-.74,.1),vec3(.28,-.3,.12),vec3(.3,-.35,-1.1),vec3(.95,.55,-.8),vec3(-.08,-.1,.08));}
Pose fala(){Pose s=pe();s.mE=vec3(-.5,.5,.55);s.cE=vec3(-.62,.2,.3);s.mD=vec3(.5,.45,.6);s.cD=vec3(.62,.18,.3);s.cab=vec3(-.05,.05,-.08);return s;}
Pose entre(Pose a,Pose b,float k){return Pose(mix(a.mE,b.mE,k),mix(a.cE,b.cE,k),mix(a.mD,b.mD,k),mix(a.cD,b.cD,k),mix(a.pE,b.pE,k),mix(a.jE,b.jE,k),mix(a.pD,b.pD,k),mix(a.jD,b.jD,k),mix(a.r1,b.r1,k),mix(a.r2,b.r2,k),mix(a.cab,b.cab,k));}
float passo(float a,float b){return smoothstep(a,b,T);}
Pose vitoria(){Pose s=pe();s.mE=vec3(-.72,1.28,.1);s.cE=vec3(-.7,.5,.05);return s;}
vec2 bicho(vec2 r,vec3 p,vec3 o,float a,float k,Pose s){vec3 q=(p-o)/k;q.xz=rot(a)*q.xz;vec2 m=mico(q,s);m.x*=k;return M(r,m);}
vec2 arvore(vec2 r,vec3 q,float R_,float h){return M(r,vec2(ext(min(max(length(q.xy-vec2(0,h))-R_,h-.12-q.y),cx2(q.xy-vec2(0,h*.5),vec2(.27,h*.5))),q.z,.5,.1),6.));}
vec2 bandeira(vec2 r,vec3 q,float h){r=M(r,vec2(seg(q,vec3(0),vec3(0,h,0))-.045,2.));return M(r,vec2(cubo(q-vec3(.52,h-.3,0),vec3(.5,.3,.05),.04),2.));}
`;
export const SCENES={
  'hero':{size:[1760,1280],cam:'vec3(-9.,6.4,21.)',alvo:'vec3(.1,3.1,0.)',foco:'1.46',chao:'0.',map:`
 vec2 r=vec2(ext(logoM(p.xy),p.z,1.15,.14),1.);r=caixa(r,p-vec3(-1.75,2.4,0),vec3(.475),2.);r=caixa(r,p-vec3(1.75,1.62,0),vec3(.475),2.);r=corda(r,p-vec3(-1.75,2.4,0),4.6-2.4);r=corda(r,p-vec3(1.75,1.62,0),4.6-1.62);r=bicho(r,p,vec3(-2.05,6.02,.62),0.,1.,aceno());r=bicho(r,p,vec3(5.02,3.86,.62),.25,.95,sentado());r=bicho(r,p,vec3(-6.35,.86,2.1),-1.05,1.08,empurra());r=caixa(r,p-vec3(-4.85,.48,2.85),vec3(.475),2.);r=arvore(r,p-vec3(-7.6,0,-2.),1.45,2.9);r=arvore(r,p-vec3(7.6,0,-2.6),1.15,4.1);r=arvore(r,p-vec3(9.5,0,-1.2),.95,2.3);
 r=caixa(r,p-vec3(7.3,.4,1.2),vec3(.95,.4,.95),1.);r=caixa(r,p-vec3(7.65,1.2,1.2),vec3(.6,.4,.95),1.); return r;`},
  'hero-mobile':{size:[1080,960],cam:'vec3(-6.6,6.2,22.)',alvo:'vec3(-.35,3.1,0.)',foco:'1.83',chao:'0.',map:`
 vec2 r=vec2(ext(logoM(p.xy),p.z,1.15,.14),1.);r=caixa(r,p-vec3(-1.75,2.4,0),vec3(.475),2.);r=caixa(r,p-vec3(1.75,1.62,0),vec3(.475),2.);r=corda(r,p-vec3(-1.75,2.4,0),4.6-2.4);r=corda(r,p-vec3(1.75,1.62,0),4.6-1.62);r=bicho(r,p,vec3(-2.05,6.02,.62),0.,1.,aceno());r=bicho(r,p,vec3(5.02,3.86,.62),.25,.95,sentado());r=bicho(r,p,vec3(-4.6,.86,3.2),-1.05,1.08,empurra());r=caixa(r,p-vec3(-3.1,.48,3.95),vec3(.475),2.);r=arvore(r,p-vec3(-5.4,0,-3.2),1.2,4.6);r=arvore(r,p-vec3(5.6,0,-3.),1.,5.2); return r;`},
  'frontend':{size:[1020,850],cam:'vec3(-6.,4.4,13.)',alvo:'vec3(.1,2.35,0.)',foco:'1.75',chao:'0.',map:`
 vec2 r=vec2(1e3);{vec3 q=p;q.xz=rot(-.12)*q.xz;float d=ext(cx2(q.xy-vec2(0,2.),vec2(2.7,2.))-.0,q.z,.42,.16);d=max(d,-ext(cx2(q.xy-vec2(0,1.72),vec2(2.32,1.36)),q.z-.5,.3,.05));r=M(r,vec2(d,1.));
 for(int i=0;i<3;i++)r=M(r,vec2(length((q-vec3(-2.25+float(i)*.36,3.54,.42))*vec3(1,1,1.8))-.12,i==0?2.:4.));
 r=M(r,vec2(ext(arco(q.xy-vec2(-1.35,.4),.72,.34,2.1),q.z-.3,.24,.05),3.));r=caixa(r,q-vec3(.95,2.55,.3),vec3(1.05,.16,.14),4.);r=caixa(r,q-vec3(.65,2.02,.3),vec3(.75,.16,.14),4.);r=caixa(r,q-vec3(.95,.98,.42),vec3(.42),2.);
 r=bicho(r,q,vec3(1.35,4.16,.2),.1,.92,sentado());} return r;`},
  'backend':{size:[1020,850],cam:'vec3(-5.,5.6,13.)',alvo:'vec3(0.,2.2,0.)',foco:'1.75',chao:'0.',map:`
 vec2 r=vec2(1e3);for(int i=0;i<3;i++){float f=float(i);vec3 q=p-vec3(-.35+f*.32-.16*f*f,.62+f*1.2,-.1*f);q.xz=rot(.09*(f-1.))*q.xz;r=M(r,vec2(cubo(q,vec3(2.35-f*.2,.54,1.35),.16),i==1?4.:1.));float z=1.33;
 r=caixa(r,q-vec3(-1.5+f*.2,0,z),vec3(.2,.2,.12),i==1?3.:2.);r=caixa(r,q-vec3(-.95+f*.2,0,z),vec3(.2,.2,.12),3.);r=caixa(r,q-vec3(.95-f*.1,0,z),vec3(.75,.1,.08),i==1?1.:4.);}
 r=bicho(r,p,vec3(-.75,3.92,.1),-1.,1.02,empurra());r=caixa(r,p-vec3(.62,4.08,.55),vec3(.45),2.);r=bicho(r,p,vec3(2.75,.86,1.),.5,1.05,vitoria()); return r;`},
  'security':{size:[1020,850],cam:'vec3(-6.2,4.6,13.)',alvo:'vec3(.35,2.2,0.)',foco:'1.75',chao:'0.',map:`
 vec2 r=vec2(1e3);r=M(r,vec2(ext(arco(p.xy-vec2(0,1.6),1.45,.55,3.),p.z,.42,.14),4.));float d=cubo(p-vec3(0,1.25,0),vec3(2.1,1.25,1.05),.2);d=max(d,-cubo(p-vec3(0,1.25,1.),vec3(.62,.62,.7),.06));r=M(r,vec2(d,1.));r=caixa(r,p-vec3(0,1.25,.72),vec3(.36),2.);
 r=bicho(r,p,vec3(2.95,.86,.7),.25,1.08,pe());r=bicho(r,p,vec3(-1.55,2.62,.75),-.1,.88,sentado()); return r;`},
  // Obra contínua de "Como funciona": T vai de 0 a 4 (conversa, protótipo, desenvolvimento, publicação). Câmera fixa.
  'construction':{size:[960,800],phases:[8,14,18,10],cam:'vec3(-7.6,5.6,20.)',alvo:'vec3(0.,3.25,0.)',foco:'1.62',chao:'0.',map:`
 float x=abs(p.x),l=logoM(p.xy);
 // alturas do rosa: perna esquerda, centro e direita sobem uma depois da outra
 float h1=mix(.1,6.,passo(2.,2.5)),h2=mix(.1,6.,passo(2.18,2.68)),h3=mix(.1,6.,passo(2.4,2.95)),h=p.x<-1.75?h1:p.x>1.75?h3:h2,arm=mix(0.,6.4,passo(1.3,1.85));
 vec2 r=vec2(cubo(p-vec3(0,.06,.6),vec3(6.1,.06,2.9),.04),4.);
 float pl=min(min(cx2(vec2(x-3.5,p.z),vec2(.65,1.15)),cx2(vec2(x,p.z),vec2(.65,1.15))),max(length(vec2(x-4.15,p.z))-1.15,4.15-x));
 r=M(r,vec2(max(ext(abs(pl)-.09,p.y-.12,.05,.03),p.x-mix(-5.8,6.,passo(0.,.9))),3.));
 if(arm>.05&&T<2.96){float a=max(length(vec2(l,abs(p.z)-1.05))-.075,.1-p.y);a=min(a,seg(vec3(p.x,p.y,abs(p.z)-1.05),vec3(0,.1,0),vec3(0,3.75,0))-.075);
  float k=min(min(length(vec2(x-4.15,p.y-.15)),length(vec2(x-2.85,p.y-.15))),min(length(vec2(x-.65,p.y-.15)),length(vec2(x-2.075,p.y-5.81))));k=min(k,min(length(vec2(x-1.75,p.y-4.6)),length(vec2(x-5.6,p.y-2.5))));
  a=min(a,max(k-.06,abs(p.z)-1.05));r=M(r,vec2(max(max(a,x>4.2?x-mix(4.,5.8,passo(1.5,1.85)):p.y-arm),T>2.?(h>5.4?9.:h-.1-p.y):-1.),3.));}
 if(T>2.){float d=min(max(max(l,p.y-h1),p.x+1.6),min(max(max(l,p.y-h2),x-1.9),max(max(l,p.y-h3),1.6-p.x)));r=M(r,vec2(ext(d,p.z,1.15,.14),1.));}
 float c=mix(.6,2.4,passo(1.72,2.));for(int i=0;i<2;i++){vec3 q=p-vec3(i==0?-1.75:1.75,c,0);r=caixa(r,q,vec3(.475),2.);if(T>1.7)r=corda(r,q,4.6-c);}
 float a1=passo(1.,1.4),b1=passo(1.02,1.42),f=passo(3.35,3.6);
 r=bicho(r,p,mix(vec3(-3.,.98,2.3),vec3(-5.2,.98,2.2),a1)+vec3(0,.4*abs(sin(a1*9.4248))+.5*sin(passo(3.4,3.9)*3.1416),0),mix(-.75,-.5,a1),1.08,entre(entre(pe(),fala(),passo(.35,.7)),entre(pe(),vitoria(),f),a1));
 float hb=min(h3,5.81),xb=min(3.5,2.075+sqrt(max(0.,4.252-pow(max(hb-3.75,0.),2.))));
 r=bicho(r,p,mix(vec3(.2,.98,2.5),vec3(xb,hb+.86,0.),b1)+vec3(0,.4*abs(sin(b1*9.4248)),0),mix(.75,0.,b1),mix(1.08,.98,b1),entre(entre(fala(),pe(),passo(.3,.65)),vitoria(),passo(2.5,2.9)));
 if(T>3.){vec2 b=bandeira(vec2(1e3),p-vec3(-2.05,mix(3.4,5.75,passo(3.,3.35)),0),2.1);b.x=max(b.x,5.5-p.y);r=M(r,b);
  vec2 a=arvore(arvore(vec2(1e3),p-vec3(-5.7,mix(-5.6,0.,passo(3.15,3.7)),-4.6),1.3,4.1),p-vec3(7.,mix(-5.9,0.,passo(3.4,3.95)),-3.),1.1,4.6);a.x=max(a.x,-p.y);r=M(r,a);}
 return r;`},
  'plan-1':{size:[840,700],cam:'vec3(-6.4,5.4,17.)',alvo:'vec3(.0,3.3,0.)',foco:'1.9',chao:'0.',map:`
 vec2 r=vec2(ext(arco(p.xy,1.7,.75,3.6),p.z,1.,.14),1.);r=bicho(r,p,vec3(1.95,.86,1.5),.2,1.08,pe());r=caixa(r,p-vec3(0,1.75,0),vec3(.42),2.);r=corda(r,p-vec3(0,1.75,0),1.); return r;`},
  'plan-2':{size:[840,700],cam:'vec3(-6.4,5.4,17.)',alvo:'vec3(.0,3.3,0.)',foco:'1.9',chao:'0.',map:`
 vec2 r=vec2(ext(min(arco(p.xy-vec2(-1.5,0),1.72,.75,4.2),arco(p.xy-vec2(1.5,0),1.72,.75,4.2)),p.z,1.1,.14),1.);r=caixa(r,p-vec3(-1.5,2.,0),vec3(.42),2.);r=caixa(r,p-vec3(1.5,2.,0),vec3(.42),2.);r=bicho(r,p,vec3(1.55,4.42,.55),.1,1.,aceno());r=bandeira(r,p-vec3(-1.5,4.1,0),1.7); return r;`},
  'plan-3':{size:[840,700],cam:'vec3(-6.4,5.4,17.)',alvo:'vec3(.0,3.3,0.)',foco:'1.9',chao:'0.',map:`
 vec2 r=vec2(ext(min(arco(p.xy-vec2(-1.75,0),1.72,.75,3.4),arco(p.xy-vec2(1.25,0),1.72,.75,3.4)),p.z,1.15,.14),1.);r=M(r,vec2(ext(cx2(p.xy-vec2(-.25,3.45),vec2(3.3,.2)),p.z,1.3,.1),4.));r=M(r,vec2(ext(arco(p.xy-vec2(1.1,3.6),1.45,.65,2.9),p.z,.95,.14),1.));r=caixa(r,p-vec3(-1.75,1.6,0),vec3(.42),2.);r=caixa(r,p-vec3(1.25,1.6,0),vec3(.42),2.);r=caixa(r,p-vec3(1.1,4.7,0),vec3(.36),2.);r=bicho(r,p,vec3(-1.9,3.98,.95),-.1,1.,sentado()); return r;`},
  'plan-4':{size:[840,700],cam:'vec3(-6.4,5.4,17.)',alvo:'vec3(.0,3.3,0.)',foco:'1.9',chao:'0.',map:`
 vec2 r=vec2(ext(min(arco(p.xy-vec2(-1.75,0),1.72,.75,3.4),arco(p.xy-vec2(1.25,0),1.72,.75,3.4)),p.z,1.15,.14),1.);r=M(r,vec2(ext(cx2(p.xy-vec2(-.25,3.45),vec2(3.3,.2)),p.z,1.3,.1),4.));{float d=ext(cx2(p.xy-vec2(1.35,5.1),vec2(1.5,1.5)),p.z,1.05,.16);d=max(d,-cubo(p-vec3(1.35,5.15,1.),vec3(1.05,.85,.5),.06));r=M(r,vec2(d,1.));r=caixa(r,p-vec3(.75,4.72,.7),vec3(.16,.32,.12),3.);r=caixa(r,p-vec3(1.2,4.92,.7),vec3(.16,.52,.12),2.);r=caixa(r,p-vec3(1.65,5.1,.7),vec3(.16,.7,.12),3.);}
 r=M(r,vec2(ext(max(length(p.xy-vec2(1.35,6.6))-1.1,6.55-p.y),p.z,.85,.12),4.));r=caixa(r,p-vec3(-1.75,1.6,0),vec3(.42),2.);r=caixa(r,p-vec3(1.25,1.6,0),vec3(.42),2.);r=bicho(r,p,vec3(-1.75,4.45,.75),.1,1.,pe()); return r;`},
  'wave':{size:[1500,1250],cam:'vec3(-1.6,1.9,7.5)',alvo:'vec3(.05,.95,0.)',foco:'1.75',chao:'-30.',map:`
 vec2 r=mico(p,vitoria());return r;`}
};
/** Ícones dos itens dos planos (src/illustrations/icons/): mesma câmera, sem chão. */
const ICONS={
pagina:`vec3 q=p;vec2 r=vec2(cubo(q,vec3(1.35,1.15,.3),.14),1.);r=caixa(r,q-vec3(0,-.2,.28),vec3(1.1,.72,.08),4.);r=M(r,vec2(ext(arco(q.xy-vec2(-.42,-.85),.42,.2,1.15),q.z-.38,.12,.04),3.));r=caixa(r,q-vec3(.52,-.25,.4),vec3(.3),2.);for(int i=0;i<3;i++)r=M(r,vec2(length((q-vec3(-1.02+float(i)*.32,.82,.3))*vec3(1,1,1.5))-.11,i==0?2.:4.));return r;`,
secoes:`vec3 q=p;vec2 r=vec2(cubo(q-vec3(0,.85,0),vec3(1.3,.36,.42),.14),2.);r=M(r,vec2(cubo(q-vec3(-.42,0,0),vec3(.88,.36,.42),.14),1.));r=M(r,vec2(cubo(q-vec3(.95,0,0),vec3(.35,.36,.42),.14),3.));r=M(r,vec2(cubo(q-vec3(0,-.85,0),vec3(1.3,.36,.42),.14),4.));return r;`,
manutencao:`vec3 q=p;q.xy=rot(-.7)*q.xy;float d=min(cx2(q.xy-vec2(0,-.35),vec2(.24,1.)),length(q.xy-vec2(0,.9))-.68);d=max(d,-cx2(q.xy-vec2(0,1.35),vec2(.27,.55)));d=min(d,length(q.xy-vec2(0,-1.3))-.42);d=max(d,-(length(q.xy-vec2(0,-1.3))-.17));return vec2(ext(d,q.z,.26,.1),2.);`,
hospedagem:`vec2 r=vec2(1e3);for(int i=0;i<3;i++){float f=float(i);vec3 q=p-vec3(0,-.86+f*.86,0);r=M(r,vec2(cubo(q,vec3(1.3,.38,.7),.13),i==1?4.:1.));r=caixa(r,q-vec3(-.85,0,.7),vec3(.16,.16,.1),i==1?3.:2.);r=caixa(r,q-vec3(-.42,0,.7),vec3(.16,.16,.1),i==1?2.:3.);r=caixa(r,q-vec3(.6,0,.7),vec3(.42,.08,.08),i==1?1.:4.);}return r;`,
resposta:`vec3 q=p;float l=length(q.xy);vec2 r=vec2(ext(abs(l-1.12)-.2,q.z,.4,.12),1.);r=M(r,vec2(ext(l-1.05,q.z+.05,.2,.05),4.));r=M(r,vec2(seg(q,vec3(0,0,.28),vec3(0,.72,.28))-.1,3.));r=M(r,vec2(seg(q,vec3(0,0,.28),vec3(.5,-.25,.28))-.1,3.));r=M(r,vec2(length(q-vec3(0,0,.3))-.17,2.));r=M(r,vec2(ext(cx2(q.xy-vec2(0,1.42),vec2(.22,.18)),q.z,.2,.06),2.));return r;`,
paginas:`vec2 r=vec2(1e3);for(int i=0;i<3;i++){float f=float(i);vec3 q=p-vec3(-.45+f*.45,.42-f*.42,-.7+f*.7);r=M(r,vec2(cubo(q,vec3(.95,.86,.16),.1),i==0?3.:i==1?2.:1.));if(i==2){r=caixa(r,q-vec3(0,-.16,.15),vec3(.74,.5,.06),4.);r=M(r,vec2(length(q-vec3(-.7,.6,.16))-.09,2.));r=M(r,vec2(length(q-vec3(-.44,.6,.16))-.09,4.));}}return r;`,
carrinho:`vec3 q=p-vec3(.1,.1,0);vec3 b=q-vec3(.1,.1,0);float w=1.+.22*b.y;float o=max(cubo(b,vec3(w,.58,.62),.1),-cubo(b-vec3(0,.35,0),vec3(w-.16,.62,.46),.05));vec2 r=vec2(o*.85,2.);r=caixa(r,q-vec3(-.3,.62,0),vec3(.32),1.);r=caixa(r,q-vec3(.42,.55,.05),vec3(.28),4.);r=M(r,vec2(min(seg(q,vec3(-.85,-.45,0),vec3(-1.2,.95,0)),seg(q,vec3(-1.2,.95,0),vec3(-1.62,.95,0)))-.11,3.));r=M(r,vec2(seg(q,vec3(-.85,-.62,0),vec3(.95,-.62,0))-.1,3.));for(int i=0;i<2;i++){vec3 k=q-vec3(i==0?-.6:.75,-1.02,0);r=M(r,vec2(ext(length(k.xy)-.26,abs(k.z)-.42,.12,.05),3.));}return r;`,
dominio:`vec3 q=p;q.xy=rot(.35)*q.xy;vec2 r=vec2(length(q)-1.2,1.);float a=abs(length(q)-1.2)-.07;float e=min(abs(q.y)-.07,min(abs(q.y-.62)-.06,abs(q.y+.62)-.06));float m=min(abs(q.x)-.07,abs(length(vec2(q.x*1.75,q.y))-1.2)*.55-.045);r=M(r,vec2(max(a,min(e,m))*.7,3.));r=M(r,vec2(length(p-vec3(.75,.75,.72))-.3,2.));return r;`,
registro:`vec3 q=p;vec2 r=vec2(cubo(q,vec3(1.,1.3,.16),.1),4.);r=caixa(r,q-vec3(-.1,.78,.17),vec3(.62,.12,.07),3.);r=caixa(r,q-vec3(-.1,.36,.17),vec3(.62,.09,.07),1.);r=caixa(r,q-vec3(-.3,0,.17),vec3(.42,.09,.07),1.);vec3 k=q-vec3(.52,-.72,.3);r=M(r,vec2(min(cubo((k-vec3(-.2,-.5,-.02)),vec3(.15,.42,.06),.03),cubo((k-vec3(.2,-.5,-.02)),vec3(.15,.42,.06),.03)),1.));float an=atan(k.y,k.x);r=M(r,vec2(ext(length(k.xy)-.46-.045*cos(an*10.),k.z,.14,.05)*.8,2.));return r;`,
multiplas:`vec3 q=p-vec3(-.15,-.15,0);vec2 r=vec2(1e3);r=M(r,vec2(cubo(q-vec3(-.35,.4,-.5),vec3(.95,.85,.16),.1),2.));r=M(r,vec2(cubo(q,vec3(1.05,.95,.18),.1),1.));r=caixa(r,q-vec3(0,-.16,.17),vec3(.82,.58,.06),4.);r=caixa(r,q-vec3(-.3,-.1,.25),vec3(.3,.34,.07),3.);vec3 k=q-vec3(1.,.95,.45);r=M(r,vec2(ext(min(cx2(k.xy,vec2(.52,.17)),cx2(k.xy,vec2(.17,.52))),k.z,.17,.06),2.));return r;`,
prioridade:`vec3 q=p;float d=min(min(seg2(q.xy,vec2(.38,1.15),vec2(-.42,.02))-.24,seg2(q.xy,vec2(-.42,.02),vec2(.42,.02))-.24),seg2(q.xy,vec2(.42,.02),vec2(-.38,-1.15))-.24);return vec2(ext(d,q.z,.32,.1),2.);`,
recursos:`vec3 q=p-vec3(-.12,-.1,0);float d=cx2(q.xy,vec2(.9))-.06;d=min(d,length(q.xy-vec2(1.12,0))-.34);d=max(d,-(length(q.xy-vec2(0,-.72))-.33));vec2 r=vec2(ext(min(d,length(q.xy-vec2(0,1.12))-.34),q.z,.3,.1),1.);r=caixa(r,q-vec3(0,.12,.35),vec3(.3),2.);return r;`,
api:`vec3 q=p;q.xy=rot(.6)*q.xy;vec2 r=vec2(ext(min(cx2(q.xy-vec2(0,.25),vec2(.72,.4)),max(length(q.xy-vec2(0,-.12))-.72,q.y+.1)),q.z,.42,.13),2.);r=M(r,vec2(min(cubo(q-vec3(-.34,.98,0),vec3(.11,.42,.18),.05),cubo(q-vec3(.34,.98,0),vec3(.11,.42,.18),.05)),3.));r=M(r,vec2(ext(cx2(q.xy-vec2(0,-.95),vec2(.22,.2)),q.z,.24,.08),1.));r=M(r,vec2(bez(q,vec3(0,-1.1,0),vec3(0,-1.7,0),vec3(.85,-1.55,0))-.13,3.));return r;`,
painel:`vec3 q=p-vec3(0,-.25,0);vec2 r=vec2(ext(arco(q.xy-vec2(0,.2),.82,.3,1.65),q.z,.26,.1),4.);r=M(r,vec2(cubo(q-vec3(0,-.25,0),vec3(1.2,.9,.6),.16),1.));r=M(r,vec2(min(length((q-vec3(0,-.08,.6))*vec3(1,1,1.6))-.25,cubo(q-vec3(0,-.42,.6),vec3(.11,.32,.12),.04)),3.));return r;`,
produtos:`vec3 q=p;float f=max(cubo(q,vec3(1.35,1.12,.28),.12),-cubo(q-vec3(0,0,.3),vec3(1.08,.85,.2),.04));vec2 r=vec2(f,1.);r=caixa(r,q-vec3(0,0,-.05),vec3(1.1,.88,.1),4.);r=M(r,vec2(length((q-vec3(.55,.42,.12))*vec3(1,1,1.4))-.25,2.));float m=max(min(length(q.xy-vec2(-.45,-.95))-.85,length(q.xy-vec2(.6,-1.05))-.75),-.86-q.y);m=max(m,abs(q.x)-1.08);r=M(r,vec2(ext(m,q.z-.12,.12,.04),6.));return r;`,
estatisticas:`vec3 q=p;vec2 r=vec2(cubo(q-vec3(0,-1.15,0),vec3(1.4,.15,.55),.08),4.);r=M(r,vec2(cubo(q-vec3(-.88,-.55,0),vec3(.32,.5,.34),.1),3.));r=M(r,vec2(cubo(q-vec3(0,-.2,0),vec3(.32,.85,.34),.1),1.));r=M(r,vec2(cubo(q-vec3(.88,.15,0),vec3(.32,1.2,.34),.1),2.));return r;`
};
for(const id in ICONS)SCENES[id]={size:[192,192],cam:'vec3(-4.6,3.6,10.4)',alvo:'vec3(0.,0.,0.)',foco:'3.05',chao:'-30.',map:ICONS[id]};
/** Fragment shader completo de uma cena. */
export function shader(name){const c=SCENES[name];return `#version 300 es
precision highp float;uniform vec2 R;uniform float T;uniform int Z;out vec4 O;
${COMMON}${POSES}
vec2 map(vec3 p){${c.map}}
vec3 nor(vec3 p){vec3 n=vec3(0);for(int i=Z;i<4;i++){vec3 e=.5773*(2.*vec3((((i+3)>>1)&1),((i>>1)&1),(i&1))-1.);n+=e*map(p+.0012*e).x;}return normalize(n);}
float acaso(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float sombra(vec3 o,vec3 d,float k){float r=1.,t=.04,j=.45+.55*acaso(gl_FragCoord.xy);for(int i=Z;i<200;i++){float h=map(o+d*t).x;r=min(r,.5+.5*h/(k*t));if(r<0.)break;t+=clamp(h*.4,.02,.2)*j;if(t>14.)break;}r=max(r,0.);return r*r*(3.-2.*r);}
float ao(vec3 p,vec3 n){float s=0.,w=1.;for(int i=Z+1;i<6;i++){float h=.13*float(i);s+=w*(h-map(p+n*h).x);w*=.72;}return clamp(1.-.85*s,0.,1.);}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
vec3 estudio(vec3 r){vec3 c=mix(lin(vec3(.86,.45,.55)),lin(vec3(1.,.86,.9)),smoothstep(-.5,.9,r.y));
 float cx=smoothstep(.55,.72,r.y)*smoothstep(.75,.5,abs(r.x+.25));c+=vec3(1.9,1.7,1.65)*cx;
 float fx=smoothstep(.12,.05,abs(r.x-.82))*smoothstep(-.35,.1,r.y)*step(-.4,r.z);return c+vec3(1.1,.8,.75)*fx;}
vec4 cor(vec2 fc){
 vec2 u=(2.*fc-R)/R.y;vec3 ro=${c.cam},ta=${c.alvo};vec3 w=normalize(ta-ro),v=normalize(cross(w,vec3(0,1,0))),y=cross(v,w);vec3 rd=normalize(u.x*v+u.y*y+${c.foco}*2.*w);
 float t=length(ro)-13.;vec2 h;bool ok=false;for(int i=Z;i<220;i++){h=map(ro+rd*t);if(h.x<.0008*t*.3){ok=true;break;}t+=h.x*.9;if(t>length(ro)+16.)break;}
 vec3 L=normalize(vec3(-.55,.95,.62));
 float yc=${c.chao};
 if(!ok){float tf=(yc-ro.y)/rd.y;if(rd.y>-.001||tf<0.)return vec4(0);vec3 p=ro+rd*tf;float s=1.-sombra(p+vec3(0,.01,0),L,.28);float a=1.-ao(p,vec3(0,1,0));float al=clamp(s*.34+a*.6,0.,.8)*smoothstep(15.,8.,length(p.xz))*smoothstep(0.,.14,min(fc.x,R.x-fc.x)/R.x);return vec4(lin(vec3(.52,.10,.25))*al,al);}
 vec3 p=ro+rd*t,n=nor(p);float m=h.y;vec3 b;float gl=.35,bri=60.;
 if(m<1.5){b=lin(vec3(.985,.60,.70));gl=.16;bri=18.;}
 else if(m<2.5){b=lin(vec3(1.,.70,.10));gl=.22;}
 else if(m<3.5){b=lin(vec3(.36,.08,.20));gl=.2;bri=22.;}
 else if(m<4.5){b=lin(vec3(1.,.76,.64));gl=.18;bri=20.;}
 else if(m<5.5){b=lin(vec3(.17,.03,.09));gl=.4;}else{b=lin(vec3(.10,.42,.27));gl=.18;bri=20.;}
 float dif=dot(n,L),s=sombra(p+n*.01,L,.12),a=ao(p,n);vec3 r=reflect(rd,n);float f=pow(1.-max(dot(n,-rd),0.),5.);
 float wr=clamp((dif+.35)/1.35,0.,1.);
 vec3 c=b*(vec3(1.75,1.62,1.55)*wr*wr*mix(.12,1.,s));
 c+=b*mix(vec3(.8,.42,.52),vec3(1.,.9,.93),n.y*.5+.5)*.62*a;           // luz do estúdio
 c+=b*vec3(1.,.22,.42)*.45*max(-n.y,0.)*a;                              // rebote do chão
 c+=vec3(1.,.55,.62)*pow(clamp(1.+dot(n,rd),0.,1.),3.)*.28*a;          // contraluz
 c+=estudio(r)*(gl*.13+f*.55)*a*mix(.45,1.,s);
 c+=vec3(1.,.95,.9)*pow(max(dot(r,L),0.),bri)*gl*1.4*s;
 c=c/(1.+max(max(c.r,c.g),c.b)*.18);
 return vec4(c,1.);}
void main(){vec4 s=cor(gl_FragCoord.xy);O=vec4(s.a>0.?pow(s.rgb/s.a,vec3(1./2.2))*s.a:vec3(0),s.a);}`}
