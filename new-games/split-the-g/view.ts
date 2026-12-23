// The realistic picture, drawn by the phone's graphics chip: a pint in 3D, with the beer where physics puts it.
// Lengths are in cm. The glass stands on its own axes: x to the right, y up from the bottom of the beer, z to your mouth.
import { createPub, VIEW } from './pub'
import { DEPTH, TARGET, type Shape } from './sim'

type V3 = [number, number, number]

export interface RealView {
  shape: Shape
  width: number
  height: number
  /** How much of the picture the bar and the text cover. */
  top: number
  bottom: number
  /** Where the beer's surface crosses the middle of the glass, and how thick the head is. */
  middle: number
  foam: number
  /** Degrees. */
  angle: number
  /** From 0, held in front of you, to 1, at your lips. */
  raise: number
  /** From 0, relaxed around the glass, to 1, tight. */
  grip: number
  /** From 0 to 1: how much is running out. */
  flow: number
  /** From 0 to 1: how much runs over your lips. */
  spill: number
  /** How far the beer leans to the side, once the glass is on the bar. */
  rock: number
  /** Ml you drank: the head drifts to you with it. */
  drank: number
  /** From 0 to 1: how much foam clings to the glass. */
  lace: number
  /** From 0 to 1: how much the beer still swirls. */
  stir: number
  /** From 0 to 1: how out of breath you are. */
  dizzy: number
  /** Milliseconds. */
  time: number
  calm: boolean
  /** From 0 to 1: the whole pub lifts its glass. */
  toast?: number
  /** Standing on the bar, seen straight from the side. `size` is pixels for one cm, `y` is where the middle of the G goes. */
  side?: { size: number; y: number }
}

const VERTEX = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'
const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform vec3 eye, right, up, ahead;
uniform vec4 lens; // zoom, spread, cm per pixel, y of the middle
uniform vec4 beer; // middle, lean, foam, cos
uniform vec4 mood; // flow, lace, stir, dizzy
uniform vec3 world; // sin, cos, seconds
uniform float spin, hand, drift, near, spill, rock;
/* Seen from outside, thick glass bends the light so the beer seems to fill it to its edge. From inside, it's where it is. */
float swell;
uniform vec4 bones[22]; // four fingers of 4 (knuckle to tip), thumb of 4, wrist, elbow
uniform vec4 ball; // everything but the sleeve fits in it
uniform sampler2D pub, label;

float hash(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
float cloud(vec2 p){ return noise(p)*.5+noise(p*2.1+7.)*.3+noise(p*4.3+3.)*.2; }
/* Around the glass. The front and the back are alike, so it has no seam. */
float turnOf(vec3 p){ return abs(atan(p.z,-p.x)); }
/* The line of the glass: see "Line" in sim.ts. */
uniform vec4 line[3]; uniform float widest;
float inside(float y){ float t=clamp(y/15.,0.,1.),k=(t-line[2].y)/line[2].z;
  return line[0].x+line[0].y*t+line[0].z*smoothstep(line[0].w,line[1].x,t)+line[1].y*smoothstep(line[1].z,line[1].w,t)+line[2].x*exp(-k*k); }
vec3 toWorld(vec3 d){ return vec3(d.x,d.y*world.y-d.z*world.x,-d.y*world.x-d.z*world.y); }
vec3 room(vec3 d){ vec3 w=normalize(toWorld(d)); return pow(texture2D(pub,vec2(atan(w.x,w.z)/6.28318+.5,asin(clamp(w.y,-1.,1.))/3.14159+.5)).rgb,vec3(2.2)); }
/* The same, with everyone in it. Only for what you look at: the glass keeps mirroring the empty room, so the beer never changes colour. */
uniform sampler2D life; uniform vec3 stage; // half its width, its bottom, its height
vec3 live(vec3 d){ vec3 w=normalize(toWorld(d)); vec2 at=vec2(atan(w.x,w.z),asin(clamp(w.y,-1.,1.)));
  vec3 col=texture2D(pub,vec2(at.x/6.28318+.5,at.y/3.14159+.5)).rgb;
  vec2 u=vec2(at.x/stage.x*.5+.5,(at.y-stage.y)/stage.z);
  vec2 e=smoothstep(vec2(0.),vec2(.06),u)*smoothstep(vec2(0.),vec2(.06),1.-u);
  if(e.x*e.y>0.){ vec4 m=vec4(0.); vec2 o=vec2(.0066,.0104);
    m+=texture2D(life,u)*.28+(texture2D(life,u+o)+texture2D(life,u-o)+texture2D(life,u+vec2(o.x,-o.y))+texture2D(life,u+vec2(-o.x,o.y)))*.18;
    m*=e.x*e.y*.92; col=m.rgb+col*(1.-m.a); }
  return pow(col,vec3(2.2)); }

float shell(vec3 p){ float r=length(p.xz); float foot=inside(p.y)+.2-.25*smoothstep(-.6,-1.1,p.y);
  return max((r-foot)*.94,max(-1.1-p.y,p.y-15.)); }
float above(vec3 p){ return p.y-(beer.x+p.z*beer.y+p.x*rock); }
float drink(vec3 p){ return max(max((length(p.xz)-inside(p.y)-swell)*.94,(above(p)-beer.z)*beer.w),-p.y); }

float bone(vec3 p,vec4 a,vec4 b){ vec3 ab=b.xyz-a.xyz; float t=clamp(dot(p-a.xyz,ab)/dot(ab,ab),0.,1.); return length(p-a.xyz-ab*t)-mix(a.w,b.w,t); }
float melt(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
/* Slimmer between the joints, fuller at the tip */
float finger(vec3 p,vec4 a,vec4 b,vec4 c,vec4 d){ return melt(melt(bone(p,a,b),bone(p,b,c),.22),bone(p,c,d),.16); }
vec4 four(vec3 p){ return vec4(finger(p,bones[0],bones[1],bones[2],bones[3]),finger(p,bones[4],bones[5],bones[6],bones[7]),finger(p,bones[8],bones[9],bones[10],bones[11]),finger(p,bones[12],bones[13],bones[14],bones[15])); }
float thumb(vec3 p){ return melt(melt(bone(p,bones[16],bones[17]),bone(p,bones[17],bones[18]),.5),bone(p,bones[18],bones[19]),.2); }
float glass(vec3 p){ return max(length(p.xz)-inside(p.y)-.2,-1.1-p.y); }
float hands(vec3 p){
  vec4 f=four(p);
  // Side by side, with a fold between them
  float d=melt(melt(f.x,f.y,.12),melt(f.z,f.w,.12),.12);
  // The back of the hand, from the wrist to each knuckle
  vec4 w=vec4(bones[20].xyz,bones[20].w*.86);
  float palm=melt(melt(bone(p,w,bones[0]),bone(p,w,bones[4]),.5),melt(bone(p,w,bones[8]),bone(p,w,bones[12]),.5),.5);
  palm=melt(palm,bone(p,bones[20],bones[21]),.5);
  d=melt(d,palm,.35);
  // The ball of the thumb, and the web of skin up to the index finger
  vec4 web=vec4(mix(bones[0].xyz,bones[17].xyz,.35),.5);
  d=melt(d,melt(thumb(p),bone(p,web,vec4(bones[17].xyz,.72)),1.),1.);
  // Soft where it presses on the glass
  return d<.4?max(d,-glass(p)):d; }
float sleeve(vec3 p){ vec3 ab=bones[21].xyz-bones[20].xyz; float l=length(ab); vec3 u=ab/l; float t=dot(p-bones[20].xyz,u);
  float r=length(p-bones[20].xyz-u*t);
  float cuff=smoothstep(3.6,3.3,t);
  float wide=mix(1.95+.05*t+(.1*sin(t*1.15+p.x*.7+1.)+.05*sin(t*2.3-p.z*1.1+p.x*.5))*smoothstep(3.6,5.,t),2.02+.05*sin((t-1.7)*1.9),cuff);
  return max((r-wide)*.85,1.7-t); }
float arm(vec3 p){ float b=length(p-ball.xyz)-ball.w; return min(b<-ball.w*.35&&dot(p-bones[20].xyz,bones[21].xyz-bones[20].xyz)<0.?9.:sleeve(p),b>.25?b:hands(p)); }
vec3 slopeOf(vec3 p){ vec2 e=vec2(.025,-.025);
  return normalize(e.xyy*arm(p+e.xyy)+e.yyx*arm(p+e.yyx)+e.yxy*arm(p+e.yxy)+e.xxx*arm(p+e.xxx)); }

const vec3 LAMP=vec3(-.45,.75,.5);

/* A nail on the last joint: x is how much of it is nail, y is its edge */
vec2 nailOn(vec3 p,vec4 a,vec4 b,vec3 out2){ vec3 along=normalize(b.xyz-a.xyz); out2=normalize(out2-along*dot(out2,along)); vec3 side=cross(along,out2);
  vec3 q=p-b.xyz; float x=dot(q,side)/(b.w*.6),y=(dot(q,along)-b.w*.16)/(b.w*.74); float k=pow(pow(abs(x),2.6)+pow(abs(y),2.6),1./2.6);
  float faces=smoothstep(.25,.45,dot(q,out2)/b.w); return vec2(smoothstep(1.,.93,k),smoothstep(1.16,1.02,k)*smoothstep(.86,.98,k))*faces; }

vec3 cloth(vec3 p,vec3 n,vec3 d,vec3 l){
  vec3 u=normalize(bones[21].xyz-bones[20].xyz); vec3 q=p-bones[20].xyz; float t=dot(q,u);
  vec3 across=normalize(cross(u,vec3(0.,0.,1.))); float a=atan(dot(q,across),dot(q,cross(u,across)));
  float cuff=smoothstep(3.6,3.45,t);
  // Ribs on the cuff, knitted rows above it
  float ribs=.5+.5*cos(a*34.); float knit=.5+.5*cos(a*46.+sin(t*15.)*1.1); knit=mix(knit,noise(vec2(a*20.,t*9.)),.4);
  float lit=max(0.,dot(n,l)*.62+.38); lit*=lit;
  vec3 c=vec3(.016,.058,.044)*mix(.6+.6*knit,.45+.8*ribs,cuff);
  c*=1.-.6*smoothstep(.3,.0,abs(t-3.55));
  return c*(lit*2.5+.3)+vec3(.05,.08,.065)*pow(1.-max(0.,dot(n,-d)),3.)*.7; }

vec3 skin(vec3 p,vec3 d){
  vec3 n=slopeOf(p); vec3 l=normalize(LAMP);
  float bodyD=hands(p);
  float cover=sleeve(p);
  if(cover<bodyD) return cloth(p,n,d,l);
  vec4 f=four(p); float th=thumb(p);
  // Pores and fine lines
  vec2 grain=vec2(p.x+p.z*.7,p.y+p.z*.4);
  n=normalize(n+(vec3(noise(grain*11.),noise(grain*11.+40.),noise(grain*11.+80.))-.5)*.09);
  // Folds across the joints
  float folds=0.,red=0.;
  for(int i=0;i<5;i++){
    vec4 a=i==0?bones[1]:i==1?bones[5]:i==2?bones[9]:i==3?bones[13]:bones[18];
    vec4 b=i==0?bones[2]:i==1?bones[6]:i==2?bones[10]:i==3?bones[14]:bones[19];
    vec4 z=i==0?bones[0]:i==1?bones[4]:i==2?bones[8]:i==3?bones[12]:bones[17];
    vec3 u=normalize(b.xyz-z.xyz); vec3 q=p-a.xyz; float t=dot(q,u)/a.w; float close=smoothstep(1.7,1.,length(q)/a.w); if(close<=0.) continue;
    vec3 away=normalize(vec3(a.x,i==4?3.:0.,a.z)); float back=smoothstep(-.1,.5,dot(q,away)/a.w);
    float wob=(noise(grain*4.+float(i)*9.)-.5)*.16;
    float line1=smoothstep(.055,.0,abs(t+wob))+.7*smoothstep(.045,.0,abs(t-.24+wob*1.3))+.7*smoothstep(.045,.0,abs(t+.24+wob*.7));
    folds+=line1*close*back; red+=smoothstep(1.5,.4,length(q)/a.w)*back; }
  float lit=dot(n,l); float soft=max(0.,lit*.62+.38); soft*=soft;
  // Light goes a little way into skin: shadows start out red
  vec3 light=vec3(soft)+vec3(.2,.045,.02)*smoothstep(-.35,.1,lit)*smoothstep(.6,.1,lit);
  float tone=cloud(grain*.9),spots=noise(grain*3.1+5.);
  vec3 c=mix(vec3(.56,.29,.185),vec3(.68,.39,.265),tone);
  c=mix(c,vec3(.64,.25,.175),.3*spots+.32*min(1.,red));
  // Tips have more blood in them
  float tips=min(min(length(p-bones[3].xyz)-bones[3].w,length(p-bones[7].xyz)-bones[7].w),min(length(p-bones[11].xyz)-bones[11].w,length(p-bones[19].xyz)-bones[19].w));
  c=mix(c,vec3(.7,.27,.2),.38*smoothstep(.55,0.,tips));
  c*=1.-.3*min(1.,folds);
  // Dark between the fingers, under the thumb, by the glass and in the cuff
  float a1=min(min(f.x,f.y),min(f.z,f.w)); vec4 g=f-a1; float next=min(min(max(g.x,g.y),max(g.y,g.z)),max(g.z,g.w));
  float shade=mix(.34,1.,smoothstep(0.,.34,next+max(0.,a1)*1.6));
  shade*=mix(.5,1.,smoothstep(.0,.5,abs(th-a1)+max(0.,min(th,a1))*2.));
  shade*=.5+.5*smoothstep(0.,.75,glass(p));
  shade*=.45+.55*smoothstep(0.,.55,cover);
  // The nail of the thumb. Those of the fingers are behind the glass, facing away
  vec2 nail=nailOn(p,bones[18],bones[19],normalize(vec3(bones[19].x,0.,bones[19].z))+vec3(0.,.75,.1));
  c=mix(c,vec3(.74,.42,.335),nail.x); c=mix(c,vec3(.5,.2,.15),.5*nail.y);
  vec3 h=normalize(l-d); float nh=max(0.,dot(n,h));
  vec3 col=c*(light*1.7+vec3(.15,.12,.12))*shade;
  col+=vec3(.4,.13,.06)*pow(1.-max(0.,dot(n,-d)),3.)*.3*shade;
  // Skin shines a little, twice: wide and narrow
  col+=vec3(1.,.87,.74)*(pow(nh,9.)*.045+pow(nh,42.)*.06)*shade*(.6+.8*spots);
  return col+vec3(1.,.94,.86)*(pow(nh,70.)*.4+pow(1.-max(0.,dot(n,-d)),4.)*.12)*nail.x;
}

/** Small round bubbles: how far to the middle of the closest one. */
float bubble(vec2 p){ vec2 i=floor(p),f=fract(p); float d=1.; for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ vec2 o=vec2(float(x),float(y)); vec2 c=o+vec2(hash(i+o),hash(i+o+31.))-f; d=min(d,dot(c,c)); } return sqrt(d); }
vec3 head(vec3 p,bool top){
  vec2 q=top?p.xz-vec2(0.,drift):vec2(turnOf(p)*3.8,p.y);
  float fine=noise(q*17.)*.5+noise(q*34.)*.5, soft=cloud(q*1.3);
  vec3 c=mix(vec3(.86,.66,.4),vec3(1.,.86,.62),soft*.6+.4);
  c*=.93+.1*fine;
  float size=noise(q*1.7+9.);
  float big=bubble(q*4.5),tiny=bubble(q*15.);
  float rare=step(.86,hash(floor(q*1.9)));
  c*=1.-.11*smoothstep(.42,.05,tiny)*(.4+size);
  c*=1.-.2*smoothstep(.2,.1,big)*smoothstep(.55,.8,size)+.1*smoothstep(.1,.04,big)*rare;
  return c;
}

vec3 stout(vec3 p,vec3 n,vec3 d,float h){
  float edge=pow(1.-abs(dot(n,d)),3.);
  vec3 c=vec3(.0065,.0028,.002)+vec3(.16,.022,.006)*edge*.55;
  // Nitrogen settling: pale waves that sink along the glass
  float a=turnOf(p);
  float wave=cloud(vec2(a*9.,p.y*.5+world.z*1.3))*.6+noise(vec2(a*34.,p.y*.9+world.z*2.4))*.4;
  c+=vec3(.11,.055,.024)*mood.z*smoothstep(.3,.85,wave)*(.15+.85*smoothstep(-11.,0.,h));
  // The line under the head is a little soft, as in a real pint
  float soft=h+.05*(noise(vec2(a*26.,2.))-.5);
  return mix(c,vec3(.2,.1,.045),smoothstep(-.2,0.,soft)*.8);
}

/** Foam left on the glass, in rings and flecks. */
float lace(vec3 p){
  float h=above(p)-beer.z; if(h<0.||p.y>14.7||p.y<0.) return 0.;
  float a=turnOf(p);
  // Torn, grainy patches with holes: nearly whole where the beer stood between two swallows, only flecks in between
  float w=p.y+(cloud(vec2(a*1.7,2.))-.5)*1.3;
  float stood=max(smoothstep(.35,.9,noise(vec2(w*1.3+2.,4.))),smoothstep(1.6,0.,h)*.8);
  float torn=cloud(vec2(a*8.,p.y*2.3)+cloud(vec2(a*4.,p.y)+7.)*.8)*.6+noise(vec2(a*37.,p.y*10.))*.24+noise(vec2(a*83.,p.y*22.)+3.)*.16;
  float edge=.66-.2*stood;
  float web=smoothstep(edge,edge+.07,torn)*(.62+.38*smoothstep(edge+.03,edge+.2,torn));
  // What runs back down, in thin streaks
  float film=.02+.09*pow(noise(vec2(a*24.,p.y*.35)),3.);
  float crest=h+.22*(cloud(vec2(a*7.,3.))-.5)+.08*noise(vec2(a*30.,5.));
  return clamp(clamp(web*.9+film,0.,.9)*mix(1.,.6,smoothstep(1.,8.,h))*smoothstep(14.7,13.4,p.y)+.95*smoothstep(.2,.02,crest),0.,.97)*mood.y;
}
vec4 print(vec3 p){
  float a=atan(p.x,p.z)-spin; vec2 uv=vec2((a*4.+1.2)/8.,(p.y-7.1)/5.);
  if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.) return vec4(0.);
  return texture2D(label,uv);
}

/** The bar top, when the glass stands on it. */
vec3 wood(vec3 p){
  vec2 q=vec2(p.x*.16,p.y*1.5+cloud(vec2(p.x*.07,p.y*.4))*3.);
  vec3 c=mix(vec3(.13,.045,.016),vec3(.3,.12,.045),cloud(q*vec2(1.,2.6)));
  c*=.45+.65*exp((p.y+1.1)*.28);
  return c*(1.-.7*exp(-abs(p.y+1.1)*1.5)*smoothstep(4.6,2.,abs(p.x)));
}

/** Where you look through the rim: x and z there, and y is how far. */
vec3 onRim(vec3 o,vec3 d){ float t=(15.-o.y)/d.y; return vec3(o.x+d.x*t,t,o.z+d.z*t); }
/** What you can't swallow runs over the rim at the corners of your mouth. out0 is how far past the rim, in cm. */
vec3 over(vec3 col,vec3 p,float a,float out0){
  float s=world.z,at=abs(a)-1.12;
  float wob=(noise(vec2(out0*1.3-s*7.,a*3.))-.5)*.16+(noise(vec2(out0*3.1-s*11.,a*7.))-.5)*.07;
  float wide=(.1+.3*spill)*(1.+.12*max(0.,out0))*smoothstep(-.5-1.6*spill,.1,out0);
  float reach0=.5+7.*spill;
  float m=(wide-.05-abs(at+wob))*line[2].w; m=min(m,(reach0-out0)*.6);
  if(m<=-.12) return col;
  // Thin at its edges, where the light comes through
  float deep=smoothstep(0.,.45,m);
  vec3 c=mix(vec3(.3,.115,.03),vec3(.02,.008,.004),deep);
  // Foam that comes along, torn into streaks
  float streak=noise(vec2(a*26.,out0*1.4-s*9.))*.6+noise(vec2(a*60.,out0*3.-s*14.))*.4;
  float foam=smoothstep(.6,.8,streak+.55*(1.-smoothstep(-.9,.5,out0))-.1*deep);
  c=mix(c,vec3(.72,.56,.36),foam*.62);
  // Wet: it shines where it bends
  float bend=noise(vec2(a*14.+wob*8.,out0*2.2-s*8.));
  c+=vec3(1.,.8,.55)*(smoothstep(.72,.86,bend)*.4*deep+(1.-smoothstep(.05,.16,abs(m-.14)))*.12);
  return mix(col,c,smoothstep(-.12,.1,m)*mix(.8,.97,deep)); }

void main(){
  vec2 s=gl_FragCoord.xy-size*.5;
  if(mood.w>0.){ float k=sin(world.z*2.4)*.035*mood.w; s=mat2(cos(k),-sin(k),sin(k),cos(k))*s*(1.-.06*mood.w); }
  vec3 ro=eye, rd=ahead*lens.x+(right*s.x+up*(s.y-lens.w))*lens.y;
  vec3 look=rd;
  bool side=lens.z>0.;
  if(side){ ro+=right*s.x*lens.z+up*(s.y*lens.z+lens.w); look=ahead*30.+right*s.x*lens.z+up*(s.y*lens.z*.8+3.); }
  rd=normalize(rd); look=normalize(look);

  float tHand=1e3;
  float tGlass=1e3;
  { float b=dot(ro.xz,rd.xz),a=dot(rd.xz,rd.xz)+1e-6,c=dot(ro.xz,ro.xz)-widest; float k=b*b-a*c;
    if(k>0.){ float t=max(0.,(-b-sqrt(k))/a),end=(-b+sqrt(k))/a;
      for(int i=0;i<90;i++){ float d=shell(ro+rd*t); if(d<.006||(i==89&&d<.05)){tGlass=t;break;} t+=max(d,.004); if(t>end+.5) break; } } }

  // Through the glass, to the beer
  vec3 p=ro+rd*tGlass,q=p; float t=tGlass+.03; bool wet=false,opening=p.y>14.97;
  swell=opening?0.:.13;
  if(tGlass<999.){ for(int i=0;i<64;i++){ q=ro+rd*t; float d=drink(q); if(d<.008){wet=true;break;}
    float e=opening?(inside(q.y)-length(q.xz))*.94:-shell(q); if(e<.004&&i>2) break; t+=max(.02,min(d,max(e,.02)+.02)); } q=ro+rd*t; }

  // The hand, in front of the glass or behind it. Nobody sees it behind beer
  if(hand>.5){
    // Most of the picture can't touch it: skip that
    vec3 m=ro-ball.xyz; float b=dot(m,rd),k=b*b-dot(m,m)+(ball.w+.05)*(ball.w+.05);
    vec3 u=normalize(bones[21].xyz-bones[20].xyz),o=ro-bones[20].xyz; float du=dot(rd,u),ou=dot(o,u);
    float A=1.-du*du+1e-5,B=dot(o,rd)-ou*du,C=dot(o,o)-ou*ou-9.; float K=B*B-A*C;
    float from=1e3,to=0.;
    if(k>0.){ from=-b-sqrt(k); to=-b+sqrt(k); }
    if(K>0.){ float t0=(-B-sqrt(K))/A,t1=(-B+sqrt(K))/A; from=min(from,t0); to=max(to,t1); }
    float k0=max(.5,from); to=min(to,wet?tGlass:75.);
    for(int i=0;i<72;i++){ if(k0>to) break; float d=arm(ro+rd*k0); if(d<.01||(i==71&&d<.12)){tHand=k0;break;} k0+=d*.95; } }

  vec3 back=live(look);
  if(side&&ro.y+rd.y*20.<-1.1) back=wood(ro);
  vec3 col;
  if(tHand<tGlass) col=skin(ro+rd*tHand,rd);
  else if(tGlass>999.) { col=back;
    if(tHand<999.) col=skin(ro+rd*tHand,rd); }
  else {
    float r=length(p.xz);
    float bend=(inside(p.y+.05)-inside(p.y-.05))*10.;
    vec3 n=normalize(vec3(p.x/r,-bend,p.z/r));
    bool rim=opening&&r>inside(15.)-.03;
    float facing=opening?1.:abs(dot(n,rd));
    vec4 ink=vec4(0.); float cling=0.;
    if(!opening){ ink=print(p); cling=lace(p); }

    if(wet){
      float h=above(q); bool brim=opening&&t<tGlass+.05; bool top=brim||((h-beer.z)*beer.w>(length(q.xz)-inside(q.y))*.94-.004&&dot(rd,vec3(0.,beer.w,-beer.w*beer.y))<0.);
      vec3 m=top?normalize(vec3(0.,1.,-beer.y)):normalize(vec3(q.x,0.,q.z));
      if(!brim) h=top?beer.z:h;
      if(!top&&h<0.) col=stout(q,m,rd,h);
      else {
        float lit=.66+.5*max(0.,dot(m,normalize(LAMP)));
        float wall=length(q.xz)-inside(q.y);
        col=head(q,top)*lit;
        // Round, so it turns away from the light at the sides, and a little darker where the beer starts
        if(side) col*=(.38+.62*smoothstep(0.,.95,facing))*(.86+.14*smoothstep(0.,.45,h));
        if(top){
          // It climbs a little against the glass, and lies in its shadow
          col*=.8+.2*smoothstep(0.,-1.1,wall); col*=mix(.93,1.06,cloud(q.xz*.8-vec2(0.,drift*.8)));
          // At your lips it gets thin, and the beer shows through
          float lip=length(vec2(q.x*.55,q.z-line[2].w)); float thin=smoothstep(1.5,.2,lip+(cloud((q.xz-vec2(0.,drift))*3.)-.5)*1.1)*min(1.,mood.x*2.);
          col=mix(col,vec3(.27,.13,.055),thin*.6); }
        else col=mix(col,vec3(.45,.27,.13),smoothstep(.12,0.,h)*.6);
      }
    } else {
      vec3 bent=normalize(rd-(opening?vec3(0.):n*.3*pow(1.-facing,2.)));
      col=side?(q.y<-.0?mix(wood(ro),vec3(.02,.01,.008),.6):live(normalize(look-n*.35*pow(1.-facing,2.)))):live(bent);
      if(tHand<999.) col=skin(ro+rd*tHand,rd)*.88;
      col*=vec3(.9,.93,.92);
      // The far wall, seen from inside
      vec3 w=vec3(q.x,0.,q.z)/max(.1,length(q.xz));
      if(q.y>0.){ float film=lace(q); float f=pow(1.-abs(dot(w,rd)),4.);
        col=mix(col,col*.72+vec3(.05),f*.7);
        vec4 behind=print(q); col=mix(col,vec3(.12,.1,.08),behind.a*.75);
        col=mix(col,vec3(.8,.66,.45)*(.6+.25*max(0.,dot(-w,LAMP))),film);
        col+=room(reflect(rd,-w))*(.03+.4*f); }
    }

    if(opening&&!rim){ }
    else if(rim){ float shine=pow(noise(p.xz*.9+4.),2.); float e=min(1.,abs(r-inside(15.)-.09)/.1); col=col*mix(.75,.4,e)+vec3(.75,.78,.76)*(1.-e)*(.12+shine*.9)+room(reflect(rd,vec3(0.,1.,0.)))*.35; }
    else {
      col=mix(col,vec3(.86,.7,.46)*.75,cling);
      float light=.45+.6*max(0.,dot(n,normalize(LAMP)));
      col=mix(col,ink.rgb*light,ink.a);
      float fresnel=.035+.75*pow(1.-facing,4.5);
      vec3 mirror=room(side?reflect(look,n):reflect(rd,n));
      col=col*(1.-fresnel*.8)+mirror*fresnel*1.3;
      // Windows and lamps along the glass
      float a=atan(n.x,n.z);
      float strip=smoothstep(.09,.03,abs(a+.95+p.y*.004))*smoothstep(2.,5.,p.y)*smoothstep(14.6,12.5,p.y);
      float thin=smoothstep(.035,.01,abs(a-1.08))*smoothstep(3.,6.,p.y)*smoothstep(14.,11.,p.y);
      col+=vec3(1.,.93,.82)*(strip*.2+thin*.16);
      if(p.y<0.) col=mix(col,vec3(.05,.03,.02)+mirror*.9,.55)+vec3(.25)*smoothstep(.12,.0,abs(p.y+.55))*(1.-facing);
      col*=1.-.5*smoothstep(.32,.05,facing);
    }
  }
  if(!side){
    // The rim again, as a line that never gets thinner than a pixel: from far, it would fall apart into dashes
    float lip=line[2].w+.09; vec3 h0=onRim(ro,rd),h1=onRim(ro,rd+right/lens.x),h2=onRim(ro,rd+up/lens.x);
    float r0=length(h0.xz); float per=length(vec2(length(h1.xz)-r0,length(h2.xz)-r0))+1e-5;
    if(h0.y>0.&&h1.y>0.&&h2.y>0.&&r0<20.){
      float wide=max(.7,.1/per),off=abs(r0-lip)/per; float a0=atan(h0.x,h0.z);
      float line0=(1.-smoothstep(wide-.5,wide+.6,off))*(1.-smoothstep(1.2,2.6,wide))
        // Not past the sides, where a coarse picture would smear it
        *step(abs(h0.x),lip+.1+h0.y/lens.x);
      col=mix(col,vec3(.3,.29,.27)+vec3(.5,.47,.42)*pow(noise(h0.xz*.9+4.),2.),line0*.8);
      if(spill>0.) col=over(col,h0,a0,r0-line[2].w);
    }
  }
  // Your own face keeps the light off what's right under it
  col*=1.-near*.55*smoothstep(-.28,-.56,s.y/size.y);
  vec2 v=(gl_FragCoord.xy-size*.5)/size; float far=dot(v,v);
  col*=1.-smoothstep(.12,.62,far)*(.45+.5*mood.w);
  col*=1.-.55*mood.w*smoothstep(.02,.3,far);
  col=col*1.25/(1.+col*.32);
  col=pow(max(col,0.),vec3(1./2.2));
  gl_FragColor=vec4(col+(hash(gl_FragCoord.xy+world.z)-.5)*.018,1.);
}`

/** The pub all around you, out of focus like your eyes leave it. Drawn small, then stretched: that's the blur. */
function paintPub() {
  const small = document.createElement('canvas')
  small.width = 256
  small.height = 128
  const c = small.getContext('2d')!
  let seed = 7
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const glow = (x: number, y: number, r: number, color: string, alpha: number) => {
    for (const shift of [-256, 0, 256]) {
      const g = c.createRadialGradient(x + shift, y, 0, x + shift, y, r)
      g.addColorStop(0, color)
      g.addColorStop(1, 'transparent')
      c.globalAlpha = alpha
      c.fillStyle = g
      c.fillRect(x + shift - r, y - r, r * 2, r * 2)
    }
    c.globalAlpha = 1
  }
  const wall = c.createLinearGradient(0, 0, 0, 128)
  for (const [at, color] of [[0, '#0b0605'], [0.3, '#24120b'], [0.5, '#4a2614'], [0.58, '#2a140b'], [0.62, '#3c1f10'], [1, '#120805']] as const) wall.addColorStop(at, color)
  c.fillStyle = wall
  c.fillRect(0, 0, 256, 128)
  for (const y of [45, 57]) {
    for (let x = 0; x < 256; x += 32) glow(x + random() * 14, y - 3, 20, '#ff9a3c', 0.34)
    for (let x = 0; x < 256; x += 3.4) {
      const tall = 5 + random() * 3.5
      c.globalAlpha = 0.75
      c.fillStyle = ['#2c1206', '#5b2c0c', '#17301c', '#6e4312', '#1b1a22', '#7a5a28'][Math.floor(random() * 6)]!
      c.fillRect(x, y - tall, 2.3, tall)
      c.fillRect(x + 0.7, y - tall - 2, 0.9, 2.4)
    }
    c.globalAlpha = 1
    c.fillStyle = '#160a05'
    c.fillRect(0, y, 256, 1.6)
  }
  for (let i = 0; i < 9; i++) glow(i * 28 + random() * 10, 70 + random() * 3, 9, '#0a0504', 0.8)
  c.fillStyle = '#54290f'
  c.fillRect(0, 76, 256, 3)
  const big = document.createElement('canvas')
  big.width = 1024
  big.height = 512
  const b = big.getContext('2d')!
  b.imageSmoothingQuality = 'high'
  // Twice the stretch is twice the blur
  const tiny = document.createElement('canvas')
  tiny.width = 150
  tiny.height = 75
  tiny.getContext('2d')!.drawImage(small, 0, 0, 150, 75)
  b.drawImage(tiny, 0, 0, 1024, 512)
  for (let i = 0; i < 90; i++) {
    const [x, y, r] = [random() * 1024, 110 + random() * 125, 4 + random() * 12]
    const color = ['255,190,105', '255,160,70', '255,222,170', '255,120,60'][Math.floor(random() * 4)]!
    const g = b.createRadialGradient(x, y, 0, x, y, r)
    const alpha = 0.14 + random() * 0.4
    g.addColorStop(0, `rgba(${color},${alpha * 0.8})`)
    g.addColorStop(0.82, `rgba(${color},${alpha})`)
    g.addColorStop(1, `rgba(${color},0)`)
    b.fillStyle = g
    b.fillRect(x - r, y - r, r * 2, r * 2)
  }
  return big
}

/**
 * The emblem: the real Shack, between two ears of barley. 340 wide and 200 high, standing on the middle of its bottom. On the left, the
 * first part: a gable, a deck, and a door between two windows. On the right, what was added later, seen along its side, with the stovepipe behind its roof.
 */
function paintShack(c: CanvasRenderingContext2D) {
  const shape = (...points: [number, number][]) => {
    c.beginPath()
    for (const [x, y] of points) c.lineTo(x, y)
    c.closePath()
    c.fill()
  }
  const line = (width: number, ...points: [number, number][]) => {
    c.lineWidth = width
    c.beginPath()
    for (const [x, y] of points) c.lineTo(x, y)
    c.stroke()
  }
  /** Leaves the glass bare. */
  const cut = (draw: () => void) => {
    c.globalCompositeOperation = 'destination-out'
    draw()
    c.globalCompositeOperation = 'source-over'
  }
  const window = (x: number, y: number, w: number, h: number) => {
    cut(() => c.fillRect(x, y, w, h))
    line(3.5, [x + w / 2, y], [x + w / 2, y + h])
    line(3.5, [x, y + h / 2], [x + w, y + h / 2])
  }
  c.lineCap = c.lineJoin = 'round'
  // The addition: a long wall, and the long side of its roof
  shape([-2, -66], [126, -66], [126, 0], [-2, 0])
  shape([-30, -122], [124, -122], [136, -74], [22, -74])
  cut(() => {
    for (const y of [-22, -44]) line(3, [-2, y], [130, y])
    for (const y of [-106, -90]) line(3, [-40, y], [140, y])
  })
  window(26, -54, 32, 28)
  window(80, -54, 32, 28)
  // The stovepipe: a thin pole on the far side of the roof, so it comes up from behind the ridge, a bit left of its middle
  line(7, [60, -124], [60, -150])
  cut(() => c.fillRect(50, -126, 20, 4))
  shape([48, -153], [60, -163], [72, -153])
  c.lineWidth = 6
  c.beginPath()
  c.moveTo(61, -171)
  c.bezierCurveTo(50, -180, 72, -186, 62, -197)
  c.stroke()
  // The first part, in front: bare glass around it keeps the two apart
  cut(() => {
    shape([-122, -78], [-66, -130], [-10, -78], [-10, 0], [-122, 0])
    line(27, [-138, -72], [-66, -139], [6, -72])
    line(9, [-7, -72], [-7, 0])
  })
  shape([-120, -78], [-66, -128], [-12, -78], [-12, -12], [-120, -12])
  cut(() => {
    line(17, [-138, -66], [-66, -133], [6, -66])
    for (const y of [-34, -55, -76]) line(3, [-122, y], [-10, y])
  })
  line(12, [-134, -74], [-66, -138], [2, -74])
  cut(() => c.fillRect(-83, -66, 34, 54))
  c.fillRect(-78, -61, 24, 49)
  cut(() => c.fillRect(-61, -38, 4, 6))
  window(-114, -66, 24, 24)
  window(-42, -66, 24, 24)
  // The deck, open all around, and a step
  cut(() => c.fillRect(-140, -13, 146, 13))
  line(6, [-136, -9], [4, -9])
  line(5, [-88, 0], [-44, 0])
  // The ground, and the barley
  line(6, [-128, 8], [128, 8])
  for (const side of [-1, 1]) {
    c.lineWidth = 4
    c.beginPath()
    c.moveTo(side * 132, 8)
    c.quadraticCurveTo(side * 168, -14, side * 158, -84)
    c.stroke()
    for (let i = 0; i < 5; i++) {
      const t = 0.32 + i * 0.16
      const [x, y] = [side * (132 * (1 - t) ** 2 + 336 * t * (1 - t) + 158 * t * t), 8 * (1 - t) ** 2 - 28 * t * (1 - t) - 84 * t * t]
      for (const out of [-1, 1]) {
        c.beginPath()
        c.ellipse(x + out * 7, y - 5, 4.6, 10.5, out * 0.5 + side * (0.35 - t * 0.4), 0, Math.PI * 2)
        c.fill()
      }
    }
    c.beginPath()
    c.ellipse(side * 157, -96, 4.6, 11, -side * 0.08, 0, Math.PI * 2)
    c.fill()
  }
}

/** What's printed on the glass: 8 cm of its side by 5 cm. The bar of the G is exactly on the target, whatever fonts the phone has. */
function paintLabel() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 640
  const c = canvas.getContext('2d')!
  const cm = 128
  const tall = 1.5 * cm
  const middle = canvas.height - ((TARGET / 100) * DEPTH - 7.1) * cm
  const [x, bottom] = [1.2 * cm, middle + tall / 2]
  const ink = '#c8922f'
  c.fillStyle = c.strokeStyle = ink
  // The G
  const [w, h] = [tall * 0.46, tall / 2]
  c.beginPath()
  c.ellipse(x, middle, w, h, 0, 0, Math.PI * 2)
  c.ellipse(x + 5, middle, w * 0.56, h * 0.88, 0, 0, Math.PI * 2, true)
  c.fill()
  c.globalCompositeOperation = 'destination-out'
  c.fillRect(x + w * 0.2, middle - h * 0.52, w, h * 0.52 - 6)
  c.globalCompositeOperation = 'source-over'
  c.fillRect(x + w * 0.74, middle - h * 0.92, w * 0.16, h * 0.5)
  c.fillRect(x + w * 0.08, middle - 6, w * 1.12, 12)
  c.fillRect(x + w * 0.5, middle, w * 0.42, h * 0.86)
  // The rest of the word
  c.textBaseline = 'alphabetic'
  let size = tall * 1.4
  c.font = `700 ${size}px Georgia, "Times New Roman", serif`
  const capital = c.measureText('N').actualBoundingBoxAscent || size * 0.7
  size *= (tall * 0.9) / capital
  c.font = `700 ${size}px Georgia, "Times New Roman", serif`
  const word = 'OONNESS'
  const room = 1024 - x - w * 1.35 - 20
  c.save()
  c.translate(x + w * 1.35, bottom - tall * 0.05)
  c.scale(Math.min(1, room / c.measureText(word).width), 1)
  c.fillText(word, 0, 0)
  c.restore()
  // A shack where the real one has its harp
  const [sx, sy] = [x + 3.1 * cm, middle - tall * 0.68]
  c.save()
  c.translate(sx, sy)
  c.scale(1.08, 1.08)
  c.fillStyle = c.strokeStyle = '#d9ab4a'
  paintShack(c)
  c.restore()
  c.font = `600 ${tall * 0.2}px Georgia, "Times New Roman", serif`
  c.textAlign = 'center'
  c.fillStyle = ink
  c.fillText('EST. AT THE SHACK', sx, bottom + tall * 0.34)
  return canvas
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t

/** Nothing if this device can't: `pov.ts` and `scene.ts` draw it simpler then. */
export function createRealView(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' })
  if (!gl || !gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT)?.precision) return
  const program = gl.createProgram()!
  // The graphics chip needs a few seconds for this on some computers. With this extension, the page doesn't freeze meanwhile.
  const background = gl.getExtension('KHR_parallel_shader_compile')
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.bindAttribLocation(program, 0, 'a')
  gl.linkProgram(program)
  let state: 'preparing' | 'ready' | 'failed' = 'preparing'
  function check() {
    if (state !== 'preparing' || gl!.isContextLost()) return state
    if (background && !gl!.getProgramParameter(program, background.COMPLETION_STATUS_KHR)) return state
    if (gl!.getProgramParameter(program, gl!.LINK_STATUS)) {
      state = 'ready'
      prepare(gl!)
    } else {
      state = 'failed'
      for (const shader of gl!.getAttachedShaders(program) ?? []) console.warn('Split the G:', gl!.getShaderInfoLog(shader))
    }
    return state
  }

  function prepare(gl: WebGLRenderingContext) {
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    for (const [i, [name, picture]] of ([['pub', paintPub()], ['label', paintLabel()]] as const).entries()) {
      gl.activeTexture(gl.TEXTURE0 + i)
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture)
      for (const [key, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, key, value)
      gl.uniform1i(gl.getUniformLocation(program, name), i)
    }
  }
  // The people in the pub move at the pace of an old film: enough when they're out of focus, and light for phones
  const crowd = createPub()
  let crowdAt = -Infinity
  function liven(gl: WebGLRenderingContext, time: number, toast: number) {
    if (time >= crowdAt && time - crowdAt < 45) return
    if (crowdAt === -Infinity) {
      gl.activeTexture(gl.TEXTURE2)
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
      for (const [key, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, key, value)
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
      gl.uniform1i(gl.getUniformLocation(program, 'life'), 2)
      set('stage', VIEW.side, VIEW.low, VIEW.high - VIEW.low)
    }
    crowdAt = time
    crowd.draw(time / 1000, toast)
    gl.activeTexture(gl.TEXTURE2)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, crowd.el)
  }
  const places = new Map<string, WebGLUniformLocation | null>()
  const set = (name: string, ...v: number[]) => {
    if (!places.has(name)) places.set(name, gl.getUniformLocation(program, name))
    const at = places.get(name)!
    if (v.length === 1) gl.uniform1f(at, v[0]!)
    else if (v.length === 2) gl.uniform2f(at, v[0]!, v[1]!)
    else if (v.length === 3) gl.uniform3f(at, v[0]!, v[1]!, v[2]!)
    else gl.uniform4f(at, v[0]!, v[1]!, v[2]!, v[3]!)
  }

  /**
   * Your hand around that glass: the middle of each joint and how thick it is there. Fingers go around the back, the thumb around the
   * front. Relaxed, they rest on the glass. With `grip`, they press on it.
   */
  const gripOn = (shape: Shape, grip: number) => {
    /** Degrees from your side to the right, height, distance from the glass, thickness. */
    const around = (degrees: number, y: number, out: number, thick: number) => {
      const a = (degrees * Math.PI) / 180
      const r = shape.radiusAt(y) + 0.2 + out
      return [Math.sin(a) * r, y, Math.cos(a) * r, thick]
    }
    const loose = 1 - grip
    return [
      // From the index finger down
      ...[8.7, 7.15, 5.6, 4.15].flatMap((y, i) => {
        const thick = [0.82, 0.84, 0.8, 0.7][i]!
        const far = [0, 5, 1, -9][i]!
        return [
          around(113, y - 0.25, 1.5 + loose * 0.1, thick * 1.08),
          around(153 + far * 0.4, y + 0.2 + loose * 0.05, 1.02 + loose * 0.14, thick * 0.98),
          around(182 + far * 0.8, y + 0.15, 0.7 + loose * 0.12, thick * 0.86),
          around(203 + far + grip * 3, y, thick * 0.66 + loose * 0.05, thick * 0.78),
        ]
      }),
      // The thumb: from the wrist, over its joint, to the tip
      around(88, 4.6, 1.7, 1.3), around(62, 6.1 + loose * 0.05, 1.12 + loose * 0.1, 0.94), around(37 - grip * 1.5, 7.35, 0.84 + loose * 0.16, 0.76), around(14 - grip * 2, 7.9 + grip * 0.1, 0.5 + loose * 0.1, 0.7),
      around(97, 2.3, 2.5, 1.55),
    ]
  }
  let held: Shape | undefined

  // Slower phones get a coarser picture instead of a slower one
  let quality = 1.7
  let slow = 0
  let lastTime = 0

  return {
    check,
    draw(v: RealView) {
      if (check() !== 'ready') return
      const LIP = v.shape.lip
      if (held !== v.shape) {
        held = v.shape
        gl.uniform4fv(gl.getUniformLocation(program, 'line'), held.numbers)
        set('widest', (held.widest + 0.3) ** 2)
      }
      // Without motion, they sit still
      liven(gl, v.calm ? 4000 : v.time, v.calm ? 0 : (v.toast ?? 0))
      const passed = v.time - lastTime
      lastTime = v.time
      if (passed > 0 && passed < 250) {
        slow = slow * 0.9 + passed * 0.1
        if (slow > 24 && quality > 0.45) {
          quality *= 0.85
          slow = 16
        }
      }
      const ratio = Math.min(window.devicePixelRatio || 1, quality, Math.sqrt(900_000 / (v.width * v.height)))
      const [w, h] = [Math.max(2, Math.round(v.width * ratio)), Math.max(2, Math.round(v.height * ratio))]
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      gl.viewport(0, 0, w, h)
      const radians = v.side ? 0 : (v.angle * Math.PI) / 180
      const [sin, cos] = [Math.sin(radians), Math.cos(radians)]
      const lean = v.side ? 0 : Math.tan(Math.min(1.47, radians))
      /** From the room's axes (y up, z ahead of you) to the glass's. */
      const turn = ([x, y, z]: V3): V3 => [x, y * cos - z * sin, -y * sin - z * cos]
      const pixels = Math.min(v.width / 360, v.height / 470) * ratio
      set('size', w, h)
      if (v.side) {
        const size = v.side.size * ratio
        set('eye', 0, 0, 30)
        set('right', 1, 0, 0)
        set('up', 0, 1, 0)
        set('ahead', 0, 0, -1)
        set('lens', 1, 0, 1 / size, (TARGET / 100) * DEPTH + (v.side.y * ratio - h / 2) / size)
      } else {
        const breathe = v.calm ? 0 : Math.sin(v.time / 900) * mix(0.12, 0.04, v.raise)
        // Where the rim is, from your eyes: 7 cm down to your mouth
        const lipY = mix(-1.1, -6.3, v.raise) + breathe
        const lipZ = mix(12.6, 3.6, v.raise)
        const eye = turn([0, -lipY, -lipZ])
        const look = mix(0.36, 0.38 - 0.08 * Math.min(1, v.angle / 60), v.raise)
        set('eye', eye[0], eye[1] + DEPTH, eye[2] + LIP)
        set('right', 1, 0, 0)
        set('up', ...turn([0, Math.cos(look), Math.sin(look)]))
        set('ahead', ...turn([0, -Math.sin(look), Math.cos(look)]))
        // As big as fits between what covers the picture, until it's at your lips. At rest, a glass is 280 high here, 42 under the middle
        const free = v.height - v.top - v.bottom
        const bigger = Math.max(0.75, Math.min(1.45, (free * ratio * 0.88) / (280 * pixels)))
        const up = (v.height / 2 - v.top - free / 2) * ratio + (v.top || v.bottom ? 42 * pixels * bigger : 0)
        set('lens', 310 * pixels * mix(bigger, 1, v.raise), 1, 0, up * (1 - v.raise))
        // The elbow stays low on your right while the glass tips
        const elbow = turn([13, -22, 4])
        const joints = gripOn(v.shape, v.calm ? 1 : v.grip)
        const wrist = joints[20]!
        joints.push([elbow[0] + 2, elbow[1] + mix(4, 6, v.raise), elbow[2] + LIP, 2.2])
        gl.uniform4fv(gl.getUniformLocation(program, 'bones'), joints.flat())
        // A ball around the hand, so the rest of the picture can skip it
        const hand = joints.slice(0, 21)
        const centre = [0, 1, 2].map((axis) => (Math.min(...hand.map((j) => j[axis]!)) + Math.max(...hand.map((j) => j[axis]!))) / 2)
        const forearm = [0, 1, 2].map((axis) => joints[21]![axis]! - wrist[axis]!)
        const long = Math.hypot(...forearm)
        const inCuff = [...forearm.map((x, axis) => wrist[axis]! + (x / long) * 2.2), 2]
        set('ball', centre[0]!, centre[1]!, centre[2]!, Math.max(...[...hand, inCuff].map((j) => Math.hypot(j[0]! - centre[0]!, j[1]! - centre[1]!, j[2]! - centre[2]!) + j[3]!)) + 0.1)
      }
      set('beer', v.middle, lean, v.foam, cos)
      set('mood', v.flow, v.lace, v.stir, v.calm ? 0 : v.dizzy ** 2)
      // Without motion, the bubbles stand still
      set('world', sin, cos, v.calm ? 5 : (v.time / 1000) % 1000)
      // Turned so the whole word shows: next to your hand, and on the bar
      set('spin', v.side ? -0.42 : -0.75)
      set('hand', v.side ? 0 : 1)
      set('near', v.side ? 0 : v.raise)
      set('drift', v.drank * 0.012)
      set('spill', v.side ? 0 : v.spill)
      set('rock', v.side ? v.rock : 0)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    lost: () => gl.isContextLost(),
    close: () => gl.getExtension('WEBGL_lose_context')?.loseContext(),
  }
}
export type RealPicture = NonNullable<ReturnType<typeof createRealView>>
