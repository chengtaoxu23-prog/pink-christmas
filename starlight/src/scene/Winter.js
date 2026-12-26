import {skyline} from './Cities.js';
import * as T from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';

// A single tile supplies smooth turbulence and independent stellar coordinates.
const noise = /* glsl */`
  uniform sampler2D field;
  float n(vec2 p){
    vec2 f=fract(p);
    return texture2D(field,(floor(p)+f*f*(3.-2.*f)+.5)/256.).r;
  }
  float clouds(vec2 p){
    float total=0., weight=.46;
    for(int i=0;i<7;i++){
      total+=weight*n(p);
      p=mat2(1.6,1.26,-1.26,1.6)*p+17.;
      weight*=.54;
    }
    return total;
  }
`;

const heavens = /* glsl */`
  ${noise}
  uniform float time,city;
  uniform vec2 shift;  varying vec2 st; uniform float theme;
  varying vec2 screen;
  float stars(vec2 uv,float density,float threshold,float size){
    vec2 g=mat2(.8,.6,-.6,.8)*uv*density;
    g+=.08*sin(g.yx*.68);
    vec4 r=texture2D(field,(floor(g)+.5)/256.);
    vec2 p=abs(fract(g)-.12-.76*r.xy);
    float d=dot(p,p)/(size*size);
    float sparkle=exp(-d)+.065*exp(-d*.06);
    if(density<45.) sparkle+=.28*exp(-min(p.x,p.y)*130.-length(p)*9.);
    return sparkle*smoothstep(threshold,1.,r.z)*(.78+.22*sin(time*1.6+43.*r.w));
  }
  void main(){
    vec2 v=screen+shift;
    vec2 q=vec2(v.x,v.y+.14*v.x+.069*sin(v.x*7.)-.026);
    float fog=clouds(q*4.8+7.);
    float gas=clouds(q*11.+fog*2.+3.);
    float dust=clouds(q*43.+gas*3.);
    float h=q.y+.18*(fog-.52)+.025*(gas-.5);
    float band=exp(-abs(h)*8.);
    float core=exp(-abs(h+.015)*27.);
    float detail=max(.02,gas+.56*(fog-.5)+.5*(dust-.5)-.23);
    vec3 c=vec3(.009,.012,.049)+vec3(.028,.037,.094)*fog;
    c+=vec3(.09,.045,.16)*pow(fog,2.)*1.8;
    vec3 nebula=mix(vec3(.075,.21,.63),vec3(.62,.115,.355),smoothstep(.28,.71,fog+.18*sin(q.x*8.)));
    c+=nebula*band*(detail*1.65+.1);
    c+=vec3(1.,.54,.57)*core*detail*detail*3.;
    c*=1.-.65*exp(-abs(h-.007)*86.)*smoothstep(.34,.63,dust);
    // Backlit curtains, with a scalloped lower edge and fine vertical rays.
    float x=v.x+.22*v.y+.024*sin(time*.19+v.x*13.);
    float a=v.y+.17+.047*sin(x*9.+time*.14)+.026*sin(x*22.+.5);
    float curtain=exp(-abs(a)*mix(45.,10.,step(0.,a)));
    c+=mix(vec3(.03,.33,.43),vec3(.29,.086,.31),fog)*curtain*(.22+n(vec2(x*115.,time*.08))*.44+n(vec2(x*28.,8.))*.45);
    c+=vec3(.25,.108,.19)*exp(-abs(screen.y+.23)*8.);
    float s=stars(v,357.,.68,.18)*(.15+band*1.5)*detail+
            stars(v,133.,.82,.105)*(.6+band)+stars(v,39.,.83,.046)*2.8;
    c*=.21;
    c+=vec3(.57,.36,.69)*pow(detail,2.)*band*.54;
    c+=vec3(.52,.62,.92)*stars(v+shift*.2,620.,.59,.25)*band*detail*2.;
    c+=vec3(.022,.034,.105)*exp(-abs(h-.075)*14.);
    c+=mix(vec3(.61,.76,1.),vec3(1.,.79,.65),dust)*s*.54;
    c+=vec3(.035,.009,.06)*(.5+.5*sin(v.x*9.+time*.24+fog*4.));
    if(theme>.5 && theme<1.5)c=mix(c*vec3(.48,.74,.82),vec3(.43,.25,.09),.27*band*gas);
    if(theme>3.5)c*=vec3(.35,.29,.36);
    else if(theme>2.5)c*=vec3(.29,.21,.10);else if(theme>1.5)c=c.bgr*vec3(.22,.67,1.48);
    float mist=clouds(vec2(v.x*4.+time*.014,v.y*12.)+gas);
    float bank=exp(-abs(st.y-.264+.132*(mist-.5))*15.);
    // Leave the side banks dark behind the lit architecture.
    float coast=city*smoothstep(.08,.23,abs(st.x-.5))*(1.-smoothstep(.04,.25,abs(st.y-.35)));
    c*=1.-.58*coast;
    c+=vec3(.18,.13,.27)*bank*mist*(1.-.82*coast);
    c+=vec3(.17,.093,.16)*exp(-abs(st.y-.262)*56.)*(.35+mist)*(1.-.87*coast);
    vec3 arc=vec3(.51,.65,1.32)*pow(max(0.,detail),2.5)*exp(-abs(h)*46.)*(.75+stars(v,327.,.52,.23)*4.);
    vec3 bg=c*vec3(.065,.078,.14)+vec3(.09,.078,.085)*s;
    if(theme>2.5&&theme<3.5)bg+=vec3(.31,.134,.034)*pow(mist,2.)*exp(-abs(st.y-.4)*7.);
    else bg+=arc+vec3(.11,.062,.135)*core*gas;
    gl_FragColor=vec4(bg,1.);
  }
`;

const ice = /* glsl */`
  ${noise}
  varying vec4 projected;
  varying vec2 p;
  uniform sampler2D tDiffuse;
  void main(){
    vec2 uv=projected.xy/projected.w;
    float drift=clouds(p*vec2(.96,1.7));
    float powder=n(p*48.);
    float crystals=n(p*250.);
    float frost=smoothstep(.32,.75,drift+.12*(powder-.5)+.07*(crystals-.5));
    float r=length(p);
    float streak=n(p*vec2(8.,100.))-.5;
    uv+=vec2(.008*streak,.018*streak+.016*(drift-.5));
    vec3 reflection=texture2D(tDiffuse,uv).rgb*.5;
    reflection+=texture2D(tDiffuse,uv+vec2(.003,.005)).rgb*.25;
    reflection+=texture2D(tDiffuse,uv-vec2(.003,.005)).rgb*.25;
    vec3 snow=mix(vec3(.055,.065,.14),vec3(.37,.35,.54),frost);
    snow+=vec3(.27,.06,.09)*exp(-.21*r*r);
    snow*=.74+.22*powder+.15*crystals;
    snow+=vec3(.95,.77,.67)*smoothstep(.88,.995,crystals)*smoothstep(.57,.82,powder);
    vec3 c=snow*(.45+.5*smoothstep(1.1,3.,r))+min(reflection,vec3(2.))*(.63-.44*frost)*mix(1.,.34,smoothstep(2.9,5.,r));
    c=mix(c,vec3(.15,.082,.218),smoothstep(6.5,13.,r));
    c+=vec3(.19,.13,.26)*smoothstep(2.,6.,r)*smoothstep(.32,.85,drift);
    float flare=exp(-abs(p.y)*1.65)*exp(-abs(r-2.95)*7.);
    float ember=exp(-abs(r-2.68)*3.8)*(.14+pow(crystals,5.));
    vec3 farIce=mix(vec3(.008,.013,.037),vec3(.028,.023,.075),drift)+min(reflection,vec3(1.8))*.45;
    gl_FragColor=vec4(mix(c*.028,farIce*.24,smoothstep(5.,11.,r))+vec3(.56,.34,.21)*ember+vec3(.16,.15,.32)*flare,1.-smoothstep(16.,23.,r));
  }
`;

const SNOW_PRESETS = [
  // 0: 无雪 — 彻底隐藏雪花粒子
  { density: 0,    speed: 0.7,  size: 0.8,  alpha: 0,    wind: 0, near: 0 },
  // 1: 轻雪 — 稀疏温柔的细小雪花
  { density: 0.35, speed: 0.72, size: 0.78, alpha: 0.78, wind: 0, near: 0.012 },
  // 2: 盛雪 — 与原版一致的浪漫飘雪
  { density: 1,    speed: 1,    size: 1,    alpha: 1,    wind: 0, near: 0.019 },
  // 3: 暴雪 — 1.9x 密度 + 稍快斜飘 + 柔和近景雪晶
  { density: 1.9,  speed: 1.65, size: 1.24, alpha: 1.15, wind: 1, near: 0.032 },
];

function resolveSnowLevel(value) {
  const n = Number(value);
  return Number.isInteger(n) && n >= 0 && n <= 3 ? n : 2;
}

function snowfall(uniforms) {
  const geometry = new T.BufferGeometry();
  const samples = new Float32Array(3*6400);
  for(let i=0;i<samples.length;i++) samples[i]=Math.random();
  geometry.setAttribute('position',new T.BufferAttribute(samples,3));
  const snow = new T.Points(geometry,new T.ShaderMaterial({
    uniforms, transparent:true, depthWrite:false,
    vertexShader: /* glsl */`
      uniform vec3 wand; uniform float snowTime,snowSize,snowAlpha,snowWindShift,snowNear,storm,scale,density,pixelRatio;
      uniform vec2 shift;
      varying float phase,alpha,petal,blur,large;
      void main(){
        float seed=fract(position.x*531.7);
        float speed=fract(position.z*341.7);
        phase=seed*6.283+snowTime*(speed-.46)*2.;
        vec3 world=(position-.5)*vec3(32.,12.,32.);
        world.y=mod(world.y-snowTime*(.24+speed*.48),12.)-.2;
        world.x=mod(world.x+16.+snowWindShift*(1.15+.65*speed),32.)-16.;
        world.x+=1.2*sin(snowTime*.46+.21*world.z)+.31*cos(phase)+.27*sin(world.y*2.+seed*5.);
        world.z+=.35*cos(snowTime*.7+world.x);
        vec4 mv=viewMatrix*vec4(world,1.);
        float z=-mv.z;
        petal=0.;
        large=step(.85,seed);
        blur=1.-smoothstep(1.,5.,z);
        alpha=(.35+.55*speed)*smoothstep(.4,2.,z)*(1.-.69*blur)*smoothstep(-.1,.25,world.y);
        alpha*=1.-smoothstep(19.,32.,z);
        alpha*=1.-smoothstep(density+.52*storm,density+.52*storm+.05,fract(speed*98.));
        alpha*=snowAlpha;
        // Fine powder in world space, then a closer stratum of soft flakes.
        float mid=step(.72,seed);
        large=0.;
        float diameter=(mix(.011+.023*speed,.049+.039*speed,mid)+petal*.102)*snowSize;
        gl_PointSize=clamp(scale*(diameter+blur*.12*snowSize)/max(.1,z),1.3,72.*pixelRatio);
        // Near crystals occupy their own depth range so even a portrait view
        // has readable branching flakes during zooms and sweeps.
        if(position.z<snowNear){
          float aspect=projectionMatrix[1][1]/projectionMatrix[0][0];
          float depth=2.4+6.8*speed;
          vec2 drift=vec2(.095*sin(snowTime*.61+position.y*5.)+.03*cos(phase)+snowWindShift*(.24+.12*speed),-snowTime*(.086+.078*speed));
          drift.x+=.12*sin(.3*snowTime+seed*4.);
          vec2 screen=mod((position.xy-.5)*2.5+drift+shift*19./depth+1.25,2.5)-1.25;
          mv=vec4(screen*depth/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-depth,1.);
          large=0.;
          petal=0.;
          blur=.78*(1.-smoothstep(2.6,4.4,depth));
          float minCount=min(.15,density*1.2);
          float count=density<=.001?0.:clamp(density*min(1.45,aspect+.22)+.18*storm,minCount,.96);
          alpha=(.48+.28*seed)*(1.-.75*blur)*(1.-smoothstep(count,count+.04,fract(speed*98.)));
          alpha*=(.67+.33*smoothstep(.15,.53,abs(screen.x)))*snowAlpha;
          float nearScale=mix(1.,1.18,clamp(snowSize-1.,0.,.35));
          gl_PointSize=clamp(scale*.047*nearScale/depth,3.*pixelRatio,25.*pixelRatio);
        }
        gl_Position=projectionMatrix*mv;
        vec2 diff=gl_Position.xy/gl_Position.w-wand.xy;
        gl_Position.xy+=diff*gl_Position.w*1.8*exp(-dot(diff,diff)*32.)*wand.z;
      }
    `,
    fragmentShader: /* glsl */`
      varying float phase,alpha,petal,blur,large;
      uniform float gold;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        p=mat2(cos(phase),sin(phase),-sin(phase),cos(phase))*p;
        float r=length(p);
        float k=exp(-8.*r*r);
        vec3 color=mix(vec3(.94,1.1,1.45),vec3(1.9,.92,.28),gold);
        if(petal>.5){
          p.x*=1.35+.45*sin(phase);
          k=1.-smoothstep(.58-.44*blur,.79+.17*blur,length(p)+.14*p.y+.19*exp(-abs(p.x)*9.)*p.y);
          color=mix(vec3(.69,.078,.26),vec3(1.8,.81,1.03),clamp(.52+p.y*.65,0.,1.));
        }else if(large>.5){
          float arm=abs(mod(atan(p.y,p.x)+.524,1.047)-.524);
          vec2 q=vec2(cos(arm),sin(arm))*r;
          float d=min(q.y,abs(q.x-.39-q.y)*.65+max(q.y-.17,0.));
          d=min(d,abs(q.x-.64-q.y)*.65+max(q.y-.115,0.));
          k=.16*k+(1.-smoothstep(.017,.085,d))*(1.-smoothstep(.76,.94,r));
        }
        gl_FragColor=vec4(color,clamp(alpha,0.,1.)*mix(k,exp(-3.*r*r),blur));
      }
    `
  }));
  snow.frustumCulled=false;
  snow.renderOrder=8;
  return snow;
}

export function buildWinter(s) {
  const bytes=new Uint8Array(256*256*4);
  let seed=1214;
  for(let i=0;i<bytes.length;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    bytes[i]=seed>>>24;
  }
  const field=new T.DataTexture(bytes,256,256);
  field.wrapS=field.wrapT=T.RepeatWrapping;
  field.minFilter=field.magFilter=T.LinearFilter;
  field.needsUpdate=true;
  const horizon=skyline(s);
  const initialPreset=SNOW_PRESETS[resolveSnowLevel(s.snowLevel)];
  const u={
    wand:{value:new T.Vector3()},city:{value:0},pixelRatio:{value:1},theme:{value:0},field:{value:field},shift:{value:new T.Vector2()},time:{value:0},scale:{value:1},
    gold:{value:0},storm:{value:0},density:{value:.45*initialPreset.density},
    snowTime:{value:0},snowSize:{value:initialPreset.size},snowAlpha:{value:initialPreset.alpha},
    snowWindShift:{value:0},snowNear:{value:initialPreset.near}
  };
  const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms:u, depthWrite:false,depthTest:false,
    vertexShader:`
      varying vec2 screen;varying vec2 st;
      void main(){
        st=uv;screen=position.xy/vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
        gl_Position=vec4(position.xy,.999,1.);
      }
    `,fragmentShader:heavens
  }));
  sky.frustumCulled=false;
  sky.renderOrder=-1000;
  const lake=new Reflector(new T.PlaneGeometry(120,120),{
    textureWidth:512,textureHeight:384,multisample:0,
    shader:{
      uniforms:{...Reflector.ReflectorShader.uniforms,field:{value:null}},
      vertexShader:`
        uniform mat4 textureMatrix;
        varying vec4 projected;
        varying vec2 p;
        void main(){
          p=position.xy;
          projected=textureMatrix*vec4(position,1.);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }
      `,fragmentShader:ice
    }
  });
  lake.material.uniforms.field.value=field;
  lake.material.transparent=true;
  lake.material.depthWrite=false;
  lake.renderOrder=-10;
  lake.rotation.x=-Math.PI/2;
  const reflect=lake.onBeforeRender;
  let last=-1;
  lake.onBeforeRender=function(...args){
    const now=performance.now();
    if(last>=0 && now-last<(s.qualityName==='low'?110:54)) return;
    last=now;
    reflect.apply(this,args);
  };
  // A narrow bank of drifting low clouds with fragmented city reflections.
  const clouds=new T.Mesh(sky.geometry,new T.ShaderMaterial({
    transparent:true,uniforms:u,depthWrite:false,
    vertexShader:sky.material.vertexShader,
    fragmentShader:`
      ${noise}
      varying vec2 st;

      uniform float time,city;
      void main(){
        float height=.264-st.y;
        if(height<-.052 || height>.23)discard;
        float w=n(st*vec2(80.,900.)+time*.17);
        float fog=clouds(st*vec2(6.,24.)+vec2(time*.036,0.));
        float edge=height+.052*(fog-.51);
        float mist=exp(-abs(edge)*45.)*(.17+.53*fog);
        gl_FragColor=vec4(vec3(.03,.037,.081),mist*(1.-.84*city));
      }`
  }));
  clouds.frustumCulled=false;clouds.renderOrder=-9;
  const snow=snowfall(u);
  s.scene.add(sky,lake,clouds,snow);
  let previous=0;
  let curDensity=initialPreset.density;
  let curSpeed=initialPreset.speed;
  let curSize=initialPreset.size;
  let curAlpha=initialPreset.alpha;
  let curWind=initialPreset.wind;
  let curNear=initialPreset.near;
  let initialized=false;
  snow.visible=initialPreset.density>0.001;
  return (time,p)=>{
    const dt=time-previous;
    const motionScale=(s.reducedMotion ? .09 : 1)*(1+2.4*s._storm);
    u.time.value+=dt*motionScale;
    previous=time;
    const level=resolveSnowLevel(s.snowLevel);
    const target=SNOW_PRESETS[level];
    const blend=(!initialized || s.reducedMotion) ? 1 : 1-Math.exp(-Math.max(0,dt)*6.5);
    initialized=true;
    curDensity+=(target.density-curDensity)*blend;
    curSpeed+=(target.speed-curSpeed)*blend;
    curSize+=(target.size-curSize)*blend;
    curAlpha+=(target.alpha-curAlpha)*blend;
    curWind+=(target.wind-curWind)*blend;
    curNear+=(target.near-curNear)*blend;
    if(level===0 && curDensity<0.005){
      curDensity=0;curAlpha=0;curNear=0;
    }
    const snowDt=dt*motionScale*curSpeed;
    u.snowTime.value+=snowDt;
    u.snowWindShift.value+=snowDt*curWind;
    u.snowSize.value=curSize;
    u.snowAlpha.value=curAlpha;
    u.snowNear.value=curNear;
    u.wand.value=s.wand;
    horizon.update(s.city||0,time);
    u.theme.value=s.theme||0;
    u.city.value+=((s.city?1:0)-u.city.value)*.1;
    u.pixelRatio.value=s.dpr;
    u.storm.value=s._storm;
    u.gold.value+=((s._goldSnow||s.theme===1?1:0)-u.gold.value)*.08;
    const baseDensity=.53*s.quality.snow+.16*(1-p);
    u.density.value=baseDensity*curDensity;
    snow.visible=u.density.value>0.001 && u.snowAlpha.value>0.001;
    u.scale.value=s.height*s.dpr*.5/Math.tan(T.MathUtils.degToRad(s.camera.fov)*.5);
    const {x,y}=s.camera.position;
    u.shift.value.set(-x*.009,(y-4.)*-.008);
  };
}
