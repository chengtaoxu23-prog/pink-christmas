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
  uniform float time;
  uniform vec2 shift; uniform sampler2D city; varying vec2 st; uniform float theme;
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
    vec2 q=vec2(v.x,v.y-.53*v.x-.09*sin(v.x*6.)-.043);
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
    if(theme>2.5)c=c*vec3(.35,1.12,.73);else if(theme>1.5)c=c.bgr*vec3(.22,.67,1.48);
    float mist=clouds(vec2(v.x*4.+time*.014,v.y*12.)+gas);
    float bank=exp(-abs(st.y-.264+.132*(mist-.5))*15.);
    c+=vec3(.18,.13,.27)*bank*mist;
    vec4 towers=texture2D(city,st);
    c=mix(c,towers.rgb,towers.a*.8);
    c+=vec3(.17,.093,.16)*exp(-abs(st.y-.262)*56.)*(.35+mist);
    gl_FragColor=vec4(c,1.);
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
    vec3 c=snow*(.45+.5*smoothstep(1.1,3.,r))+min(reflection,vec3(3.))*(.63-.44*frost);
    c=mix(c,vec3(.15,.082,.218),smoothstep(3.,10.,r));
    c+=vec3(.19,.13,.26)*smoothstep(2.,6.,r)*smoothstep(.32,.85,drift);
    gl_FragColor=vec4(c*.51,1.-smoothstep(3.1,7.4,r+drift*1.6));
  }
`;

function snowfall(uniforms) {
  const geometry = new T.BufferGeometry();
  const samples = new Float32Array(3*5600);
  for(let i=0;i<samples.length;i++) samples[i]=Math.random();
  geometry.setAttribute('position',new T.BufferAttribute(samples,3));
  const snow = new T.Points(geometry,new T.ShaderMaterial({
    uniforms, transparent:true, depthWrite:false,
    vertexShader: /* glsl */`
      uniform float time,storm,scale,density;
      varying float phase,alpha,petal,blur,large;
      void main(){
        float seed=fract(position.x*531.7);
        float speed=fract(position.z*341.7);
        phase=seed*6.283+time*(speed-.46)*2.;
        vec3 world=(position-.5)*vec3(32.,12.,32.);
        world.y=mod(world.y-time*(.24+speed*.48),12.)-.2;
        world.x+=1.2*sin(time*.46+.21*world.z)+.31*cos(phase)+.27*sin(world.y*2.+seed*5.);
        world.z+=.35*cos(time*.7+world.x);
        vec4 mv=viewMatrix*vec4(world,1.);
        float z=-mv.z;
        petal=step(.96,seed);
        large=step(.85,seed);
        blur=1.-smoothstep(1.,5.,z);
        alpha=(.35+.55*speed)*smoothstep(.4,2.,z)*(1.-.69*blur)*smoothstep(-.1,.25,world.y);
        alpha*=1.-smoothstep(19.,32.,z);
        alpha*=1.-smoothstep(density+.52*storm,density+.52*storm+.05,fract(speed*98.));
        gl_PointSize=clamp(scale*(.018+.044*speed+large*.062+petal*.085+blur*.14)/max(.1,z),1.4,150.);
        gl_Position=projectionMatrix*mv;
      }
    `,
    fragmentShader: /* glsl */`
      varying float phase,alpha,petal,blur,large;
      uniform float gold;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        p=mat2(cos(phase),sin(phase),-sin(phase),cos(phase))*p;
        float r=length(p);
        float k=exp(-6.*r*r);
        vec3 color=mix(vec3(.94,1.1,1.45),vec3(1.9,.92,.28),gold);
        if(petal>.5){
          p.x*=1.35+.45*sin(phase);
          k=1.-smoothstep(.58-.44*blur,.79+.17*blur,length(p)+.14*p.y+.19*exp(-abs(p.x)*9.)*p.y);
          color=mix(vec3(.69,.078,.26),vec3(1.8,.81,1.03),clamp(.52+p.y*.65,0.,1.));
        }else if(large>.5){
          float arm=abs(mod(atan(p.y,p.x)+.524,1.047)-.524);
          vec2 q=vec2(cos(arm),sin(arm))*r;
          float d=min(q.y,abs(abs(q.x-.46)-q.y)*.65+max(q.y-.15,0.));
          k=.32*k+(1.-smoothstep(.035,.105,d))*(1.-smoothstep(.57,.79,r));
        }
        gl_FragColor=vec4(color,alpha*mix(k,exp(-3.*r*r),blur));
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
  const horizon=skyline();
  const u={city:{value:horizon.texture},
    theme:{value:0},field:{value:field},shift:{value:new T.Vector2()},time:{value:0},scale:{value:1},
    gold:{value:0},storm:{value:0},density:{value:.45}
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
      uniform sampler2D city;
      uniform float time;
      void main(){
        float height=.264-st.y;
        if(height<-.052 || height>.23)discard;
        float w=n(st*vec2(80.,900.)+time*.17);
        float fog=clouds(st*vec2(6.,24.)+vec2(time*.036,0.));
        float edge=height+.052*(fog-.51);
        float mist=exp(-abs(edge)*45.)*(.17+.53*fog);
        vec4 town=texture2D(city,vec2(st.x+.014*(w-.5),.264+height*1.28+.03*(w-.5)));
        float opacity=town.a*smoothstep(0.,.015,height)*(1.-smoothstep(.018,.16,height))*.38*w;
        vec3 light=vec3(.24,.155,.33)*mist+town.rgb*opacity;
        gl_FragColor=vec4(light/max(.001,mist+opacity),mist+opacity);
      }`
  }));
  clouds.frustumCulled=false;clouds.renderOrder=-9;
  s.scene.add(sky,lake,clouds,snowfall(u));
  let previous=0;
  return (time,p)=>{
    u.time.value+=(time-previous)*(s.reducedMotion ? .09 : 1)*(1+2.4*s._storm);
    previous=time;
    horizon.update(s.city||0,s.camera.aspect<1.15);
    u.theme.value=s.theme||0;
    u.storm.value=s._storm;
    u.gold.value+=((s._goldSnow||s.theme===1?1:0)-u.gold.value)*.08;
    u.density.value=.43*s.quality.snow+.16*(1-p);
    u.scale.value=s.height*s.dpr*.5/Math.tan(T.MathUtils.degToRad(s.camera.fov)*.5);
    const {x,y}=s.camera.position;
    u.shift.value.set(-x*.009,(y-4.)*-.008);
  };
}
