import * as T from 'three';

import {atlas,photo} from './Atlas.js';
import {architecture} from './Architecture.js';
import {waterfront} from './Waterfront.js';
// Painted at the horizon in two banks to keep a clear opening around the tree.
export function skyline(s){
  const canvas=document.createElement('canvas');
  canvas.width=3072;canvas.height=1024;
  const c=canvas.getContext('2d',{willReadFrequently:true});
  const navy='#1b1837',gold='#ffcc84';
  let state;
  function rand(){state=(state*16807)%2147483647;return state/2147483647}
  function dot(x,y,r,color=gold){
    c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,7);c.fill()
  }
  function glow(x,y,r,color){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);g.addColorStop(1,color+'00');dot(x,y,r,g);
  }
  const images=new Map();
  function load(id,n){
    const url=photo(id,n);
    if(!images.has(url)){
      const img=new Image();
      img.src=url;
      images.set(url,img);
    }
    return images.get(url);
  }
  function sample(id,n){
    if(n===1)return architecture(c,id);
    if(id!==5||n!==3)return waterfront(c,id,n,atlas[id][1],rand);
    const img=load(id,n);
    if(!img.naturalWidth)return;
    const [outline,bottom,width]=atlas[id][5][n-1];
    const pts=outline.split(' ').map(pair=>pair.split(',').map(Number));
    const left=Math.min(...pts.map(p=>p[0])),right=Math.max(...pts.map(p=>p[0]));
    const top=Math.min(...pts.map(p=>p[1]));
    const k=Math.min(width/((right-left)*img.width),325/((bottom-top)*img.height));
    c.scale(k*img.width,k*img.height);
    c.translate(-(left+right)/2,-bottom);
    c.beginPath();
    for(const [x,y] of pts)c.lineTo(x,y);
    c.lineTo(right,bottom);c.lineTo(left,bottom);
    c.closePath();
    c.clip();c.drawImage(img,0,0,100,100);
    c.globalAlpha=.62;c.strokeStyle=atlas[id][1];c.lineWidth=3/(k*img.width);c.stroke();
  }
  function picture(id,right){
    const frame=s.frame||1;
    if(!right)return frame;
    return id===1?(frame+1)%3+1:frame%3+1;
  }
  function bank(id,right,layer){
    if(layer===0){
      const modern=[2,5,6].includes(id);
      if(!modern){
        for(let i=0;i<3;i++){
          c.beginPath();c.moveTo(-650,0);
          for(let x=-650;x<650;x+=8)c.lineTo(x,-80+i*24+26*Math.sin(x*.014+i)+10*Math.sin(x*.041)+6*rand());
          c.lineTo(650,0);c.fillStyle=['#58508399','#383364bf',navy][i];c.fill()
        }
      }
      return;
    }
    if(layer===1)return sample(id,picture(id,right));
    for(let i=0;i<210;i++){const x=rand()*1100-550,y=-rand()*14;dot(x,y,.8+rand()*1.6);if(rand()>.7)glow(x,y,6,gold)}
  }
  // The drawing is only a sampling mask. Each light has its own depth,
  // colour, twinkle and flight path. Neither mask nor bitmap reaches the GPU.
  function build(id){
    state=id*975;
    const tint=new T.Color(atlas[id][1]).convertLinearToSRGB();
    const positions=[],colors=[],seeds=[];
    // Receding side streets, each block has two perpendicular window grids.
    const modern=[2,5,6].includes(id);
    for(const side of [-1,1]){
      for(let row=0;row<2;row++){
        for(let x=-625;x<640;){
          const w=26+rand()*42,depth=30+row*8+rand()*4;
          const floors=Math.floor((modern?5:2)+rand()**2*(modern?21:7));
          const tone=rand()>.5?[.85,.49,.23]:[.29,.53,.88];
          for(const lateral of [false,true]){
            const width=lateral?18:w;
            for(let a=0;a<width;a+=3){
              const z=depth+(lateral?a*.13:0);
              for(let floor=0;floor<floors;floor++){
                const roof=floor===floors-1;
                const lit=rand()<(roof?.97:.44);
                const power=(lit?.48+rand()*.67:.09)*(lateral?.48:1);
                positions.push(x+(lateral?w:a),floor*8+rand()*1.5,z);
                colors.push(...tone.map(v=>v*power));
                seeds.push(side,rand(),rand(),lit?1:0)
              }
            }
          }
          x+=w+rand()*19;
        }
      }
    }
    for(let layer=modern?1:0;layer<3;layer++){
      c.clearRect(0,0,3072,1024);
      for(const right of [false,true]){
        c.save();c.translate(right?2304:768,754);
        bank(id,right,layer);c.restore();
      }
      const pixels=c.getImageData(0,400,3072,380).data;
      for(let i=0;i<pixels.length;i+=4){
        if(!pixels[i+3])continue;
        const red=pixels[i]/255,green=pixels[i+1]/255,blue=pixels[i+2]/255;
        const photoLayer=layer===1;
        const edge=photoLayer?Math.max(Math.abs(green-pixels[i-7]/255),Math.abs(green-(pixels[i+24577]||0)/255)):0;
        const bright=photoLayer?edge>.115||green>.72:Math.max(red,green,blue)>.53;
        const density=photoLayer?Math.min(1,.54+.3*green+edge*2):(bright?[.52,0,.68][layer]:[.045,0,.09][layer]);
        if(rand()>density*pixels[i+3]/255)continue;
        const side=i/4%3072>1536?1:-1;
        const x=i/4%3072-(side===1?2304:768);
        const y=354-Math.floor(i/12288);
        const depth=layer===0?36+6*Math.cos(x*.044):layer===1?22.8+Math.min(2.4,x*x*.000072)+.4*(1-green)+rand()*.22:17+rand()*2;
        positions.push(x+rand()-.5,y+rand()-.5,depth);
        const gain=photoLayer ? .78+.41*rand() : bright ? .55+.85*rand() : .76;
        const value=photoLayer?Math.min(1.3,.46+.47*green+edge*1.25):0;
        const mix=photoLayer?.15:.38;
        for(const [raw,hue] of [[red,tint.r],[green,tint.g],[blue,tint.b]])
          colors.push(gain*((1-mix)*raw+mix*hue*(photoLayer?value:Math.max(red,green,blue))));
        seeds.push(side,rand(),rand(),bright?1:0);
      }
    }
    const geometry=new T.BufferGeometry();
    for(const [key,data,n] of [['position',positions,3],['pigment',colors,3],['seed',seeds,4]])
      geometry.setAttribute(key,new T.Float32BufferAttribute(data,n));
    const u={cityId:{value:id},accent:{value:tint},cursor:{value:new T.Vector2()},wish:{value:new T.Vector3()},time:{value:0},flight:{value:0},aspect:{value:1},size:{value:1},theme:{value:0}};
    const objects=[0,1].map(mirror=>{
      const mat=new T.ShaderMaterial({
        uniforms:{...u,mirror:{value:mirror}},transparent:true,depthWrite:false,
        blending:mirror?T.AdditiveBlending:T.NormalBlending,
        premultipliedAlpha:true,
        vertexShader:`
        uniform float cityId; uniform vec3 accent; uniform vec2 cursor;
        uniform vec3 wish;
        attribute vec3 pigment;
        attribute vec4 seed;
        uniform float time,flight,aspect,size,mirror,theme;
        varying vec3 light;
        varying float glint,occlusion;
        void main(){
          float nearLayer=1.-smoothstep(16.,29.,position.z);
          float hero=1.-smoothstep(1.,4.,abs(position.z-24.));
          float mobile=1.-smoothstep(.65,1.25,aspect);
          float t=time*.52+seed.y*20.;
          float f=smoothstep(.24*seed.z,.72+.28*seed.z,flight);
          float side=seed.x;
          float scale=mix(.00164,.00094,mobile)*mix(.71,1.,nearLayer);
          scale=mix(scale,mix(min(.00203,aspect*.00135),.00092,mobile),hero);
          scale*=mix(1.,.75,hero*step(.5,side)*(1.-mobile));
          float base=-.42-.102*nearLayer+.19*mobile-.021*hero;
          float x=side*mix(.62,.77,mobile)+position.x*scale/aspect*mix(1.,min(1.,aspect*1.86),mobile*hero);
          float turn=clamp(cameraPosition.x*.085,-1.,1.);
          if(position.z>29.){
            float ratio=31./position.z;
            x=side*mix(.62,.77,mobile)+(position.x*scale+.19)*ratio/aspect-.19/aspect;
            base+=.18*(1.-ratio);
            scale*=ratio;
            x+=turn*.22*(ratio-.86);
          }
          float parallax=turn*(.072*nearLayer-.023+.018*(24.-position.z)*hero);
          parallax*=1.-mobile*.64;
          x+=parallax;
          float h=position.y*scale*(1.+.032*turn*side);
          float depthScale=24./position.z;
          x+=hero*(depthScale-1.)*position.x*scale/aspect;
          h*=mix(1.,depthScale,hero);

          float y=base+h;
          float a=seed.y*6.283+f*3.;
          x+=f*(.32*cos(a)+.09*sin(t))/aspect;
          y+=f*(.18+.4*seed.z+.23*sin(a)+.07*sin(t));
          vec2 offset=(vec2(x,y)-cursor)*vec2(aspect,1.);
          float hover=1.-smoothstep(.015,.15,length(offset));
          x+=offset.x*hover*.38/aspect;
          y+=offset.y*hover*.38;
          float age=wish.z;
          float distanceToTap=length((vec2(x,y)-wish.xy)*vec2(aspect,1.));
          float ripple=1.-smoothstep(.0,.09,abs(distanceToTap-age*.58));
          // Windows switch on floor by floor and spill into the river.
          float phase=age-.58*abs(x-wish.x);
          float delay=cityId<1.5?h*2.:cityId<2.5?abs(x-wish.x)*2.:
            cityId<3.5?seed.z*.75:cityId<4.5?distanceToTap*2.:
            cityId<5.5?mod(abs(position.x),64.)*.014:h*1.8+.25*sin(position.x*.065+h*23.);
          float beat=phase-delay;
          float illumination=smoothstep(0.,.22,beat)*(1.-smoothstep(1.,3.1,beat));
          float lift=0.;
          if(beat>0. && beat<3. && seed.z<.048 && seed.w>.5){
            lift=sin(beat*1.047);
            float wind=cityId<2.?-.09:cityId<4.?.09:.16;
            x+=lift*(wind+.078*cos(beat*2.+seed.y*17.))/aspect;
            y+=lift*(.13+.53*seed.y)*(1.-mobile*.38);
          }
          float depth=position.z-f*8.*seed.z;
          float wave=sin(125.*h+2.*time+6.*x)+.5*cos(374.*h-time*1.8);
          if(mirror>.5){
            x+=(.003+.016*abs(h))*(wave+seed.y-.5)/aspect;
            y=base-h*.74+(.005+.046*abs(h))*(seed.z-.5)-.15*f;
          }
          vec3 view=vec3(x/projectionMatrix[0][0],y/projectionMatrix[1][1],-1.)*depth;
          gl_Position=projectionMatrix*vec4(view,1.);
          float spark=pow(max(0.,cos(t*2.6)),14.)*step(.91,seed.z);
          glint=seed.w*spark;
          float dotSize=mix((1.15+seed.y*1.35)*mix(.78,1.,nearLayer),1.83+.62*seed.y,hero);
          dotSize+=glint*2.5+lift*2.;
          dotSize*=1.-.26*mobile*hero;
          gl_PointSize=clamp(size*dotSize*(1.+f*.54+mirror*.6),1.,15.);
          vec3 hue=theme<.5?vec3(1.,.49,.77):theme<1.5?vec3(1.,.71,.32):theme<2.5?vec3(.32,.65,1.):vec3(.48,.86,.67);
          vec3 col=mix(pigment,pigment.rbg*hue,.32);
          if(position.z>29.)col*=1.6;
          float power=(.54+.26*hero+.22*nearLayer)*(.78+.22*sin(t*2.));
          power*=1.-mobile*.62;
          if(hero>.5){
            col=pow(max(pigment,vec3(0.)),vec3(1.32));
            power=(.78+.22*seed.y)*mix(.96,.32,mobile);
          }
          if(nearLayer>.95)col*=vec3(1.75,1.13,.75);
          light=col*power*mix(.36+.64*seed.w,.65+.35*seed.w,hero)*(1.-smoothstep(.22,1.,f));
          light*=1.+hover*.5+ripple*.72;
          light+=illumination*(.05+.45*seed.w)*mix(accent,vec3(1.,.79,.35),seed.y)*power;
          occlusion=hero*.81*(1.-f)*(1.-lift);
          light=mix(light,mix(accent,vec3(1.),.18)*.87*(1.-mirror)*(1.-f),lift*.82);
          light*=smoothstep(.20,.35,abs(x));
          if(mirror>.5)light*=.32*(.54+.45*sin(h*275.+time*2.))*(1.-smoothstep(.0,.48,h))*(1.-f);
        }`,
        fragmentShader:`
        varying vec3 light;
        varying float glint,occlusion;
        uniform float mirror;
        void main(){
          vec2 q=abs(gl_PointCoord-.5)*2.;
          q.y*=1.+mirror*1.4;
          float r=dot(q,q);
          float core=exp(-r*5.)+.12*exp(-r*2.);
          gl_FragColor=vec4(light*(core+glint*.3*exp(-r*2.)),mirror>.5?1.:occlusion*exp(-r*2.6));
        }`
      });
      const obj=new T.Points(geometry,mat);
      obj.frustumCulled=false;obj.renderOrder=-9.5;
      s.scene.add(obj);return obj;
    });
    objects[0].name='City lights';
    objects[1].name='City reflections';
    return {id,u,level:1,dispose(){
      for(const obj of objects){s.scene.remove(obj);obj.material.dispose()}
      geometry.dispose();
    }};
  }
  const active=new Map();
  let last=0;
  function update(id,time){
    const dt=Math.max(0,time-last);last=time;
    const frame=s.frame||1;
    const selected=id*10+frame;
    if(id&&!active.has(selected)){
      const pair=id===5 && [frame,picture(id,true)].includes(3)?[load(5,3)]:[];
      if(pair.every(img=>img.complete))active.set(selected,build(id));
    }
    for(const [key,bank] of active){
      const outgoing=key!==selected;
      bank.level=s.reducedMotion?Number(outgoing):T.MathUtils.clamp(bank.level+dt*(outgoing?.92:-.57),0,1);
      if(outgoing&&bank.level===1){bank.dispose();active.delete(key);continue}
      const u=bank.u;
      u.time.value=s.reducedMotion?0:time;
      const wish=s.cityWish;
      if(!outgoing && wish?.id===id && !s.reducedMotion)
        u.wish.value.set(wish.x,wish.y,time-wish.start);
      else u.wish.value.set(0,0,100);
      u.cursor.value.fromArray(!outgoing && !s.reducedMotion && s.cityCursor || [5,5]);
      u.flight.value=bank.level;
      u.aspect.value=s.camera.aspect;
      u.size.value=Math.min(1.8,Math.max(.82,s.height*s.dpr/930));
      u.theme.value=s.theme||0;
    }
  }
  return {update};
}
