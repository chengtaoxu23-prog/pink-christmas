import * as T from 'three';

export const cities=['星野','北京','上海','南京','杭州','深圳','香港'];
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
  function pagoda(x,n,w,h){
    c.save();c.translate(x,0);
    for(let i=0;i<n;i++){
      const a=w*(1-i*.11),b=a*.6;
      c.fillStyle='#541f39';c.fillRect(-b,-h,b*2,h);
      for(let j=-4;j<=4;j++){c.fillStyle=gold;c.fillRect(j*b/5,-h+3,b*.09,h*.56)}
      c.translate(0,-h);
      line(`M${-a} -11 Q${-b} 4 0 ${-h*.76} Q${b} 4 ${a} -11 L${b} 3 H${-b}Z`,gold,3,navy);
      for(const k of [-1,1]){dot(a*k,-10,3);glow(a*k,-10,6,gold)}
    }
    line('M0 -10V-52',gold,3);dot(0,-51,4);c.restore()
  }
  function bridge(){
    for(let i=0;i<5;i++){
      const x=i*100-250,y=26*(2-Math.abs(i-2));
      line(`M${x} 0q50 ${-50-y} 100 0`,gold,5);
    }
    line('M-280 -20 Q0 -110 280 -20',gold,4);
    for(let i=-12;i<=12;i++)dot(i*22,-70+i*i*.28,2.5)
  }
  function wall(){
    function ridge(x){return -76+35*Math.cos(.019*x)+17*Math.sin(.039*x)}
    for(let i=-330;i<330;i+=5){
      const y=ridge(i);
      line(`M${i} ${y}l5 ${ridge(i+5)-y}v27l-5 ${y-ridge(i+5)}Z`,navy,1,'#563653');
      dot(i,y,1.8);dot(i,y+24,1.4);
      if(i%10===0)line(`M${i} ${y}v-6h4v5`,gold,2)
    }
    for(const x of [-184,0,154]){
      c.save();c.translate(x,ridge(x)+25);
      line('M-38 0L-29 -72H29L38 0Z',gold,2,navy);
      for(let j=-1;j<=1;j++)line(`M${j*17-4} -39v-13q4 -9 8 0v13Z`,gold,2,'#ffd794');
      c.translate(0,-70);pagoda(0,1,48,25);c.restore()
    }
  }
  function memorial(){
    for(let i=0;i<23;i++){
      const w=188-i*5;
      line(`M${-w} ${-i*4}h${w*2}`,i%4===0?gold:'#856474',2)
    }
    c.save();c.translate(0,-92);
    line('M-88 0V-58H88V0Z',gold,2,'#3f304d');
    for(const x of [-40,0,40])line(`M${x-11} 0v-31q11 -24 22 0v31Z`,gold,2,'#b8725d');
    line('M-117 -66 Q-89 -54 -70 -102 H70 Q89 -54 117 -66L84 -55H-84Z',gold,3,'#29477a');
    for(let i=-9;i<=9;i++)line(`M${7*i} -100L${10*i} -61`,blue,.9)
    c.restore()
  }
  function pools(){
    for(const [x,k] of [[-112,.72],[100,.8],[0,1.13]]){
      c.save();c.translate(x,0);c.scale(k,k);
      line('M-34 0H34L25 -10H-25Z M-22 -10Q-44 -40 -13 -60H13Q44 -40 22 -10Z',gold,2,navy);
      for(const a of [-17,0,17]){dot(a,-33,5);glow(a,-33,11,gold)}
      line('M-30 -60Q0 -64 0 -90Q0 -64 30 -60Z',gold,2,navy);
      dot(0,-92,5);c.restore()
    }
  }
  function shanghai(){
    line('M-61 0 Q-96 -104 -33 -256 L21 -273 Q60 -152 38 0Z',blue,2,navy);
    for(let i=0;i<46;i++){
      const h=i*5.7;
      const x=-61-.22*h+.00125*h*h;
      line(`M${x} ${-h}q40 ${-i*.45} ${98-i*.94} ${-i*.33}`,i%4?blue:gold,1.5)
    }
    tower(72,44,177,blue,30);
    line('M78 -168l32 -22 -4 23Z',blue,2,navy)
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
    if(layer===1){
      if(id===1){
        if(right)wall();
        else{pagoda(0,3,127,53);line('M-145 0H145M-130 -10H130',gold,6)}
      }
      if(id===2){
        if(right)shanghai();
        else{
          line('M-60 0L0 -191L60 0 M0 0V-302',rose,6);
          for(const [y,r] of [[-76,43],[-193,29],[-248,11]]){
            dot(0,y,r,rose);dot(0,y,r-3,navy);
            for(let j=-.7;j<1;j+=.34)line(`M${-r*Math.sqrt(1-j*j)} ${y+r*j}h${2*r*Math.sqrt(1-j*j)}`,rose,3);
            glow(0,y,.85*r,rose)
          }
          tower(98,52,171,blue,16)
        }
      }
      if(id===3){if(right)memorial();else{pagoda(0,7,66,30);pagoda(-137,1,84,32);pagoda(135,1,75,32)}}
      if(id===4){if(right)pools();else{pagoda(-38,5,76,36);glow(112,-177,85,'#ffeaba');dot(112,-177,34,'#fff3d5')}}
      if(id===5){
        if(right){line('M-95 0Q-49 -146 0 -230 Q6 -113 90 0',blue,3,navy);for(let i=0;i<10;i++)line(`M0 -226L${i*15-67} 0`,blue)}
        else{line('M-57 0L-23 -246L0 -317L23 -246L57 0',gold,3,navy);for(let y=10;y<245;y+=7)line(`M${-52+y*.13} ${-y}h${104-y*.26}`,'#956565',1.3);for(let i=-3;i<=3;i++)line(`M${i*15} 0L${i*6} -244L0 -310`,gold,2)}
      }
      if(id===6){
        if(right){tower(-56,96,185,blue,79);line('M-56 -185L40 -105L-56 -20M40 -260L-56 -185L40 -105V-300M-56 -185V-267',blue,3)}
        else {
          c.translate(0,-24);line('M-106 0H106L62 25H-63Z',gold,3,navy);
          for(const [x,h] of [[-54,143],[6,211],[65,115]]){
            line(`M${x} 0v${-h}q-84 61 -52 ${h-15}Z`,rose,2,'#b42d4a');
            for(let j=1;j<6;j++)line(`M${x} ${-j*h/6}l-48 9`,gold,1)
          }c.translate(0,24)
        }
      }
      return;
    }
    for(let i=0;i<210;i++){const x=rand()*1100-550,y=-rand()*14;dot(x,y,.8+rand()*1.6);if(rand()>.7)glow(x,y,6,gold)}
  }
  // The drawing is only a sampling mask. Each light has its own depth,
  // colour, twinkle and flight path. Neither mask nor bitmap reaches the GPU.
  function build(id){
    state=id*975;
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
        const bright=Math.max(red,green,blue)>.53;
        if(rand()>(bright?[.29,.55,.47][layer]:[.022,.145,.05][layer])*pixels[i+3]/255)continue;
        const side=i/4%3072>1536?1:-1;
        const x=i/4%3072-(side===1?2304:768);
        const y=354-Math.floor(i/12288);
        const depth=layer===0?36+6*Math.cos(x*.044):layer===1?23+rand()*2:17+rand()*2;
        positions.push(x+rand()-.5,y+rand()-.5,depth);
        const gain=bright?(.55+.85*rand()):.76;
        colors.push(gain*red,gain*green,gain*blue);
        seeds.push(side,rand(),rand(),bright?1:0);
      }
    }
    const geometry=new T.BufferGeometry();
    for(const [key,data,n] of [['position',positions,3],['pigment',colors,3],['seed',seeds,4]])
      geometry.setAttribute(key,new T.Float32BufferAttribute(data,n));
    const u={time:{value:0},flight:{value:0},aspect:{value:1},size:{value:1},theme:{value:0}};
    const objects=[0,1].map(mirror=>{
      const mat=new T.ShaderMaterial({
        uniforms:{...u,mirror:{value:mirror}},transparent:true,depthWrite:false,
        blending:T.AdditiveBlending,
        vertexShader:`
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
          float base=-.46-.04*nearLayer;
          float x=side*mix(.62,.77,mobile)+position.x*scale/aspect;
          float parallax=(cameraPosition.x*.00095)*(nearLayer+.22);
          x+=parallax;
          float h=position.y*scale;

          float y=base+h;
          float a=seed.y*6.283+f*3.;
          x+=f*(.32*cos(a)+.09*sin(t))/aspect;
          y+=f*(.18+.4*seed.z+.23*sin(a)+.07*sin(t));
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
          power*=1.-mobile*.68;
          if(hero>.5)col=pow(col,vec3(1.55));
          if(nearLayer>.95)col*=vec3(1.75,1.13,.75);
          light=col*power*(.36+.64*seed.w)*(1.-smoothstep(.22,1.,f));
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
    if(id&&!active.has(id))active.set(id,build(id));
    for(const [key,bank] of active){
      const outgoing=key!==id;
      bank.level=s.reducedMotion?Number(outgoing):T.MathUtils.clamp(bank.level+dt*(outgoing?.92:-.57),0,1);
      if(outgoing&&bank.level===1){bank.dispose();active.delete(key);continue}
      const u=bank.u;
      u.time.value=s.reducedMotion?0:time;
      u.flight.value=bank.level;
      u.aspect.value=s.camera.aspect;
      u.size.value=Math.min(1.8,Math.max(.82,s.height*s.dpr/930));
      u.theme.value=s.theme||0;
    }
  }
  return {update};
}
