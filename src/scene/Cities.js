import * as T from 'three';

import {atlas,photo} from './Atlas.js';
// Painted at the horizon in two banks to keep a clear opening around the tree.
export function skyline(s){
  const canvas=document.createElement('canvas');
  canvas.width=3072;canvas.height=1024;
  const c=canvas.getContext('2d',{willReadFrequently:true});
  const navy='#1b1837',gold='#ffcc84',blue='#94d7ff',rose='#fc9aae';
  let state;
  function rand(){state=(state*16807)%2147483647;return state/2147483647}
  function line(path,color=gold,w=1.5,fill){
    const p=new Path2D(path);
    if(fill){c.fillStyle=fill;c.fill(p)}
    c.strokeStyle=color;c.lineWidth=w;c.stroke(p)
  }
  function dot(x,y,r,color=gold){
    c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,7);c.fill()
  }
  function glow(x,y,r,color){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);g.addColorStop(1,color+'00');dot(x,y,r,g);
  }
  function tower(x,w,h,color,tip=0){
    line(`M${x} 0v${-h}l${w} ${-tip}V0`,color,1.5,navy);
    for(let y=8;y<h;y+=8)for(let i=4;i<w-2;i+=6)if(rand()>.45){
      c.fillStyle=rand()>.65?gold:color;c.fillRect(x+i,-y,2,3)
    }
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
    if(id!==5||n!==2){c.lineTo(right,bottom);c.lineTo(left,bottom)}
    c.closePath();
    c.clip();c.drawImage(img,0,0,100,100);
    c.globalAlpha=.62;c.strokeStyle=atlas[id][1];c.lineWidth=3/(k*img.width);c.stroke();
  }
  function picture(id,right){
    const frame=s.frame||1;
    if(!right)return frame;
    return [1,5].includes(id)?(frame+1)%3+1:frame%3+1;
  }
  function bank(id,right,layer){
    if(layer===0){
      const modern=[2,5,6].includes(id);
      if(modern){
        for(let i=-550;i<550;i+=33) tower(i,24+rand()*15,18+rand()*rand()*105,[rose,gold,blue][Math.floor(rand()*3)]);
      }else{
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
    for(let layer=0;layer<3;layer++){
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
        const density=photoLayer?Math.min(.63,.032+.075*green+edge*1.45):(bright?[.29,0,.47][layer]:[.022,0,.05][layer]);
        if(rand()>density*pixels[i+3]/255)continue;
        const side=i/4%3072>1536?1:-1;
        const x=i/4%3072-(side===1?2304:768);
        const y=354-Math.floor(i/12288);
        const depth=layer===0?36+6*Math.cos(x*.044):layer===1?23+rand()*2:17+rand()*2;
        positions.push(x+rand()-.5,y+rand()-.5,depth);
        const gain=bright?(.55+.85*rand()):.76;
        const value=photoLayer?Math.min(1.3,.46+.47*green+edge*1.25):0;
        const mix=photoLayer?.78:.38;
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
        blending:T.AdditiveBlending,
        vertexShader:`
        uniform float cityId; uniform vec3 accent; uniform vec2 cursor;
        uniform vec3 wish;
        attribute vec3 pigment;
        attribute vec4 seed;
        uniform float time,flight,aspect,size,mirror,theme;
        varying vec3 light;
        varying float glint;
        void main(){
          float nearLayer=1.-smoothstep(16.,29.,position.z);
          float hero=1.-smoothstep(1.,4.,abs(position.z-24.));
          float mobile=1.-smoothstep(.65,1.25,aspect);
          float t=time*.52+seed.y*20.;
          float f=smoothstep(.24*seed.z,.72+.28*seed.z,flight);
          float side=seed.x;
          float scale=mix(.00152,.00086,mobile)*mix(.71,1.,nearLayer);
          float base=-.46-.04*nearLayer+.17*mobile;
          float x=side*mix(.62,.77,mobile)+position.x*scale/aspect*mix(1.,min(1.,aspect*1.86),mobile*hero);
          float parallax=(cameraPosition.x*.00095)*(nearLayer+.22);
          x+=parallax;
          float h=position.y*scale;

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
          float lift=0.;
          if(age<3.6 && side*wish.x>0. && hero>.5 && seed.z<.24 && fract(position.x*31.7)<.38){
            float phase=age-seed.z*1.6;
            lift=smoothstep(0.,1.1,phase)*(1.-smoothstep(2.,3.2,phase));
            float angle=6.283185*seed.y;
            float u=cos(angle);
            vec2 heart=vec2(pow(abs(sin(angle)),3.)*sign(sin(angle)),
              (13.*u-5.*cos(2.*angle)-2.*cos(3.*angle)-cos(4.*angle))/16.);
            vec2 radial=vec2(u,sin(angle));
            if(cityId<1.5){
              float arc=1.87+2.55*seed.y;
              heart=vec2(cos(arc),sin(arc));
              if(seed.z>.12)heart.x=.55*heart.x-.13;
            }
            else if(cityId==3.)heart=radial*(.68+.31*cos(5.*angle));
            else if(cityId==4.)heart=radial*vec2(1.3,.49)*(.6+.45*step(.12,seed.z)+.12*sin(age*5.));
            else if(cityId==5.)heart=radial*(.49+.19*cos(4.*angle))+vec2(seed.z>.12?.65:-.65,.0);
            else if(cityId==6.)heart=vec2(1.25*u,.62*sin(angle*2.+age*.8));
            heart*=mix(.078,.053,mobile)*(.77+seed.z);
            x=mix(x,side*mix(.62,.77,mobile)+heart.x/aspect,lift);
            y=mix(y,mix(.098,.055,mobile)+heart.y,lift);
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
          float dotSize=(1.15+seed.y*1.35+hero*.55+glint*4.)*mix(.78,1.,nearLayer);
          gl_PointSize=clamp(size*dotSize*(1.+f*.54+mirror*.6),1.,15.);
          vec3 hue=theme<.5?vec3(1.,.49,.77):theme<1.5?vec3(1.,.71,.32):theme<2.5?vec3(.32,.65,1.):vec3(.48,.86,.67);
          vec3 col=mix(pigment,pigment.rbg*hue,.32);
          float power=(.54+.26*hero+.22*nearLayer)*(.78+.22*sin(t*2.));
          power*=1.-mobile*.62;
          if(hero>.5)col=pow(col,vec3(1.55));
          if(nearLayer>.95)col*=vec3(1.75,1.13,.75);
          light=col*power*(.36+.64*seed.w)*(1.-smoothstep(.22,1.,f));
          light*=1.+hover*.65+ripple*1.6;
          light=mix(light,mix(accent,vec3(1.),.18)*.58*(1.-mirror)*(1.-f),lift*.82);
          light*=smoothstep(.20,.35,abs(x));
          if(mirror>.5)light*=.43*(.54+.45*sin(h*275.+time*2.))*(1.-smoothstep(.0,.48,h))*(1.-f);
        }`,
        fragmentShader:`
        varying vec3 light;
        varying float glint;
        uniform float mirror;
        void main(){
          vec2 q=abs(gl_PointCoord-.5)*2.;
          q.y*=1.+mirror*1.4;
          float r=dot(q,q);
          float core=exp(-r*5.)+.12*exp(-r*2.);
          gl_FragColor=vec4(light*(core+.3*glint*exp(-min(q.x,q.y)*38.-r*3.)),1.);
        }`
      });
      const obj=new T.Points(geometry,mat);
      obj.frustumCulled=false;obj.renderOrder=-9.5;
      s.scene.add(obj);return obj;
    });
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
      const pair=[load(id,frame),load(id,picture(id,true))];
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
