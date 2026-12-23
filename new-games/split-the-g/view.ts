// The realistic picture, drawn by the phone's graphics chip: a pint in 3D, with the beer where physics puts it.
// Lengths are in cm. The glass stands on its own axes: x to the right, y up from the bottom of the beer, z to your mouth.
import { DEPTH, TARGET, type Shape } from './sim'

type V3 = [number, number, number]

export interface RealView {
  shape: Shape
  width: number
  height: number
  /** Where the beer's surface crosses the middle of the glass, and how thick the head is. */
  middle: number
  foam: number
  /** Degrees. */
  angle: number
  /** From 0, held in front of you, to 1, at your lips. */
  raise: number
  /** From 0 to 1: how much is running out. */
  flow: number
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
uniform float spin, hand, drift, near;
/* Seen from outside, thick glass bends the light so the beer seems to fill it to its edge. From inside, it's where it is. */
float swell;
uniform vec4 bones[19];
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

float shell(vec3 p){ float r=length(p.xz); float foot=inside(p.y)+.2-.25*smoothstep(-.6,-1.1,p.y);
  return max((r-foot)*.94,max(-1.1-p.y,p.y-15.)); }
float above(vec3 p){ return p.y-(beer.x+p.z*beer.y); }
float drink(vec3 p){ return max(max((length(p.xz)-inside(p.y)-swell)*.94,(above(p)-beer.z)*beer.w),-p.y); }

float bone(vec3 p,vec4 a,vec4 b){ vec3 ab=b.xyz-a.xyz; float t=clamp(dot(p-a.xyz,ab)/dot(ab,ab),0.,1.); return length(p-a.xyz-ab*t)-mix(a.w,b.w,t); }
float melt(float a,float b,float k){ float h=clamp(.5+.5*(b-a)/k,0.,1.); return mix(b,a,h)-k*h*(1.-h); }
float finger(vec3 p,vec4 a,vec4 b,vec4 c){ return melt(bone(p,a,b),bone(p,b,c),.18); }
vec2 four(vec3 p){ // the closest finger, and the next one
  float a=finger(p,bones[0],bones[1],bones[2]),b=finger(p,bones[3],bones[4],bones[5]),c=finger(p,bones[6],bones[7],bones[8]),d=finger(p,bones[9],bones[10],bones[11]);
  float lo=min(a,b),hi=max(a,b),lo2=min(c,d),hi2=max(c,d);
  return vec2(min(lo,lo2),min(max(lo,lo2),min(hi,hi2))); }
float fingers(vec3 p){
  float palm=melt(bone(p,bones[15],bones[16]),bone(p,bones[17],bones[18]),1.1);
  float thumb=melt(bone(p,bones[12],bones[13]),bone(p,bones[13],bones[14]),.25);
  return melt(melt(four(p).x,palm,.45),thumb,.5); }
vec3 slopeOf(vec3 p){ vec2 e=vec2(.03,0.); float d=fingers(p);
  return normalize(vec3(fingers(p+e.xyy)-d,fingers(p+e.yxy)-d,fingers(p+e.yyx)-d)); }

const vec3 LAMP=vec3(-.45,.75,.5);

vec3 skin(vec3 p,vec3 d){
  vec3 n=slopeOf(p); vec3 l=normalize(LAMP);
  float lit=max(0.,dot(n,l)*.6+.4); lit*=lit;
  float along=dot(p-bones[17].xyz,normalize(bones[18].xyz-bones[17].xyz));
  float weave=.75+.25*noise(vec2(along*7.,p.y*2.+p.z*7.));
  float shade=.55+.45*smoothstep(.0,1.4,length(p.xz)-inside(p.y)-.3);
  if(along>3.2) return vec3(.018,.05,.04)*(.55+.6*weave)*(lit*2.2+.25)*smoothstep(3.2,3.5,along);
  vec2 two=four(p); shade*=mix(.32,1.,smoothstep(.0,.42,two.y-two.x+max(0.,two.x)*2.));
  vec3 c=vec3(.62,.33,.21)*(.9+.2*cloud(p.xy*2.+p.z));
  // Knuckles are redder, with small creases
  for(int i=0;i<4;i++){ float k=length(p-(i==0?bones[1]:i==1?bones[4]:i==2?bones[7]:bones[10]).xyz); c=mix(c,vec3(.66,.25,.17),.3*smoothstep(1.3,.6,k)); }
  c=mix(c,vec3(.62,.24,.17),.35*smoothstep(.8,.0,min(length(p-bones[14].xyz),length(p-bones[13].xyz))-.6));
  // Thumb nail
  vec3 q=p-bones[14].xyz; vec3 along2=normalize(bones[14].xyz-bones[13].xyz); vec3 out2=normalize(vec3(bones[14].x,0.,bones[14].z));
  vec3 side=cross(along2,out2); float nail=length(vec2(dot(q,along2)-.18,dot(q,side)*1.25))-.42;
  float isNail=smoothstep(.04,-.02,nail)*step(.2,dot(q,out2));
  c=mix(c,vec3(.78,.5,.4),isNail);
  vec3 h=normalize(l-d);
  vec3 col=c*(lit*1.55+.16)*shade+vec3(.35,.08,.03)*pow(1.-max(0.,dot(n,-d)),3.)*.35;
  return col+vec3(1.,.85,.7)*pow(max(0.,dot(n,h)),mix(22.,90.,isNail))*mix(.07,.35,isNail);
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
  return mix(c,vec3(.2,.1,.045),smoothstep(-.16,0.,h)*.75);
}

/** Foam left on the glass, in rings and flecks. */
float lace(vec3 p){
  float h=above(p)-beer.z; if(h<0.||p.y>14.7||p.y<0.) return 0.;
  float a=turnOf(p);
  // A ring for each swallow, thin and torn, and a film that runs down
  float ring=pow(.5+.5*sin((p.y+cloud(vec2(a*2.5,1.))*.9)*4.4),6.);
  float torn=smoothstep(.38,.62,cloud(vec2(a*8.,p.y*3.)));
  float fleck=smoothstep(.7,.82,noise(vec2(a*30.,p.y*9.)))*.5;
  float film=.03+.06*noise(vec2(a*22.,p.y*.8));
  return clamp(ring*torn*.8+fleck*torn+film,0.,.9)*mood.y*mix(1.,.3,smoothstep(0.,7.,h))+.75*mood.y*smoothstep(.3,0.,h+.12*noise(vec2(a*14.,3.)));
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

void main(){
  vec2 s=gl_FragCoord.xy-size*.5;
  if(mood.w>0.){ float k=sin(world.z*2.4)*.035*mood.w; s=mat2(cos(k),-sin(k),sin(k),cos(k))*s*(1.-.06*mood.w); }
  vec3 ro=eye, rd=ahead*lens.x+(right*s.x+up*s.y)*lens.y;
  vec3 look=rd;
  bool side=lens.z>0.;
  if(side){ ro+=right*s.x*lens.z+up*(s.y*lens.z+lens.w); look=ahead*30.+right*s.x*lens.z+up*(s.y*lens.z*.8+3.); }
  rd=normalize(rd); look=normalize(look);

  // The hand is in front of the glass, or behind it
  float tHand=1e3;
  if(hand>.5){ float t=.5; for(int i=0;i<56;i++){ float d=fingers(ro+rd*t); if(d<.012){tHand=t;break;} t+=d*.92; if(t>75.) break; } }

  float tGlass=1e3;
  { float b=dot(ro.xz,rd.xz),a=dot(rd.xz,rd.xz)+1e-6,c=dot(ro.xz,ro.xz)-widest; float k=b*b-a*c;
    if(k>0.){ float t=max(0.,(-b-sqrt(k))/a),end=(-b+sqrt(k))/a;
      for(int i=0;i<60;i++){ float d=shell(ro+rd*t); if(d<.006){tGlass=t;break;} t+=max(d,.004); if(t>end+.5) break; } } }

  swell=.13;
  vec3 back=room(look);
  if(side&&ro.y+rd.y*20.<-1.1) back=wood(ro);
  vec3 col;
  if(tHand<tGlass) col=skin(ro+rd*tHand,rd);
  else if(tGlass>999.) { col=back;
    if(tHand<999.) col=skin(ro+rd*tHand,rd); }
  else {
    vec3 p=ro+rd*tGlass; float r=length(p.xz);
    bool opening=p.y>14.97;
    float bend=(inside(p.y+.05)-inside(p.y-.05))*10.;
    vec3 n=normalize(vec3(p.x/r,-bend,p.z/r));
    bool rim=opening&&r>inside(15.)-.03;
    float facing=opening?1.:abs(dot(n,rd));
    swell=opening?0.:.13;
    vec4 ink=vec4(0.); float cling=0.;
    if(!opening){ ink=print(p); cling=lace(p); }

    // Through the glass
    float t=tGlass+.03; bool wet=false; float left=0.;
    for(int i=0;i<64;i++){ vec3 q=ro+rd*t; float d=drink(q); if(d<.008){wet=true;break;}
      float e=opening?(inside(q.y)-length(q.xz))*.94:-shell(q); if(e<.004&&i>2) break; t+=max(.02,min(d,max(e,.02)+.02)); }
    vec3 q=ro+rd*t;
    if(wet){
      float h=above(q); bool brim=opening&&t<tGlass+.05; bool top=brim||((h-beer.z)*beer.w>(length(q.xz)-inside(q.y))*.94-.004&&dot(rd,vec3(0.,beer.w,-beer.w*beer.y))<0.);
      vec3 m=top?normalize(vec3(0.,1.,-beer.y)):normalize(vec3(q.x,0.,q.z));
      if(!brim) h=top?beer.z:h;
      if(!top&&h<0.) col=stout(q,m,rd,h);
      else {
        float lit=.66+.5*max(0.,dot(m,normalize(LAMP)));
        float wall=length(q.xz)-inside(q.y);
        col=head(q,top)*lit;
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
      col=side?(q.y<-.0?mix(wood(ro),vec3(.02,.01,.008),.6):room(normalize(look-n*.35*pow(1.-facing,2.)))):room(bent);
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
    else if(rim){ float shine=pow(noise(p.xz*.9+4.),2.); float e=abs(r-inside(15.)-.09)/.1; col=col*mix(.75,.4,e)+vec3(.75,.78,.76)*(1.-e)*(.12+shine*.9)+room(reflect(rd,vec3(0.,1.,0.)))*.35; }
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
  c.strokeStyle = c.fillStyle = '#d9ab4a'
  c.lineWidth = 9
  c.lineJoin = c.lineCap = 'round'
  const [sx, sy] = [x + 3.1 * cm, middle - tall * 0.78]
  c.beginPath()
  c.moveTo(sx - 66, sy - 62)
  c.lineTo(sx, sy - 112)
  c.lineTo(sx + 66, sy - 62)
  c.moveTo(sx - 48, sy - 68)
  c.lineTo(sx - 48, sy)
  c.lineTo(sx + 48, sy)
  c.lineTo(sx + 48, sy - 68)
  c.stroke()
  c.fillRect(sx - 14, sy - 42, 28, 42)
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
  const places = new Map<string, WebGLUniformLocation | null>()
  const set = (name: string, ...v: number[]) => {
    if (!places.has(name)) places.set(name, gl.getUniformLocation(program, name))
    const at = places.get(name)!
    if (v.length === 1) gl.uniform1f(at, v[0]!)
    else if (v.length === 2) gl.uniform2f(at, v[0]!, v[1]!)
    else if (v.length === 3) gl.uniform3f(at, v[0]!, v[1]!, v[2]!)
    else gl.uniform4f(at, v[0]!, v[1]!, v[2]!, v[3]!)
  }

  /** Your hand around that glass: degrees from your side to the right, height, distance from the glass, thickness. */
  const gripOn = (shape: Shape) => {
    const around = (degrees: number, y: number, out: number, thick: number) => {
      const a = (degrees * Math.PI) / 180
      const r = shape.radiusAt(y) + 0.24 + out
      return [Math.sin(a) * r, y, Math.cos(a) * r, thick]
    }
    return [
      ...[9.1, 7.3, 5.5, 3.8].flatMap((y, i) => [around(108, y - 0.3, 1, 0.84 - i * 0.04), around(150, y + 0.25, 0.8, 0.77 - i * 0.05), around(202 - i * 8, y + 0.1, 0.62, 0.64 - i * 0.05)]),
      around(86, 5, 1.15, 1.15), around(58, 6.6, 0.85, 0.92), around(27, 7.2, 0.72, 0.76),
      around(100, 7.4, 1.35, 1.25), around(96, 3.6, 1.5, 1.4),
    ].flat()
  }
  let held: Shape | undefined
  let grip: number[] = []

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
        grip = gripOn(held)
        gl.uniform4fv(gl.getUniformLocation(program, 'line'), held.numbers)
        set('widest', (held.widest + 0.3) ** 2)
      }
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
        set('lens', 310 * pixels, 1, 0, 0)
        // The elbow stays low on your right while the glass tips
        const elbow = turn([13, -22, 4])
        const arm = [v.shape.radiusAt(4.4) + 2.9, 4.4, -0.6, 1.75, elbow[0] + 2, elbow[1] + (v.raise > 0.5 ? 6 : 4), elbow[2] + LIP, 3.6]
        gl.uniform4fv(gl.getUniformLocation(program, 'bones'), [...grip, ...arm])
      }
      set('beer', v.middle, lean, v.foam, cos)
      set('mood', v.flow, v.lace, v.stir, v.calm ? 0 : v.dizzy ** 2)
      set('world', sin, cos, (v.time / 1000) % 1000)
      // The word faces you. On the bar, the G does.
      set('spin', v.side ? 0 : -0.42)
      set('hand', v.side ? 0 : 1)
      set('near', v.side ? 0 : v.raise)
      set('drift', v.drank * 0.012)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    lost: () => gl.isContextLost(),
    close: () => gl.getExtension('WEBGL_lose_context')?.loseContext(),
  }
}
export type RealPicture = NonNullable<ReturnType<typeof createRealView>>
