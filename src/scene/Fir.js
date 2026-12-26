import * as T from 'three';
// Draw one branched fir spray in local coordinates. Each twig has its own fork, needles and frost.
export function fir(s){
 let seed=975;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const atlas=document.createElement('canvas');atlas.width=512;atlas.height=768;
 const c=atlas.getContext('2d');c.lineCap='round';
 function pen(x,y,X,Y,w,v){
  c.strokeStyle='rgb('+v+','+v+','+v+')';c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()
 }
 function twig(x,y,a,L,level){
  const dx=Math.sin(a),dy=-Math.cos(a);
  pen(x,y,x+L*dx,y+L*dy,level?5:2.7,81);
  const n=level?14:Math.ceil(L/5);
  for(let j=0;j<n;j++)for(const side of [-1,1]){
    const u=(j+rnd())/n,ax=x+L*dx*u,ay=y+L*dy*u;
    const b=a+side*(.52+.58*rnd()-.26*u);
    if(level)twig(ax,ay,b,L*(.22+.14*rnd())*(1-.75*u),level-1);
    else{
      const d=(16+36*rnd())*(1-.18*u);
      pen(ax,ay,ax+Math.sin(b)*d,ay-Math.cos(b)*d,1.8+3*rnd(),65+Math.floor(140*rnd()+42*u))
    }
  }
 }
 twig(256,768,0,699,1);
 const tex=new T.CanvasTexture(atlas);tex.anisotropy=4;
 const verts=[],colors=[],uv=[],indices=[];
 const push=(x,y,z,f,b,v)=>{verts.push(x,y,z);colors.push(f);uv.push(b,v)};
 for(let layer=0;layer<18;layer++){
  const h=layer/18,count=Math.floor(22-13*h),base=2.28*(1-h)**.91;
  for(let j=0;j<count;j++){
    const a=6.283*(j+.32*rnd())/count+layer*2.4;
    const reach=base*(.93+.13*rnd());
    const tipY=.59+4.71*h+(.19*rnd()-.095);
    for(let k=-3;k<=3;k++){
     const off=k/3,angle=a+off*(.15+.13*h);
     const r=reach*(1-.15*Math.abs(off)),len=.26+.72*(1-h)+.23*rnd();
     const brighten=.42+.58*rnd();
     const start=verts.length/3;
     for(let n=0;n<5;n++){
       const f=n/4,rr=r-len*(1-f)*.77;
       const yy=tipY+.51*len*(1-f)**2+.15*len*f**4+Math.abs(off)*.135;
       const width=len*(.27+.13*rnd());
       for(const side of [-1,1]){
        const w=side*width;
        push(rr*Math.sin(angle)+w*Math.cos(angle),yy+w*off*.33,rr*Math.cos(angle)-w*Math.sin(angle),(.14+.86*f)*brighten,(side+1)/2,f)
       }
       if(n){const m=start+n*2;indices.push(m-2,m-1,m,m-1,m+1,m)}
     }
    }
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('lum',new T.Float32BufferAttribute(colors,1));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);
 const u={leaf:{value:tex},phase:{value:0},mode:{value:0}};
 const boughs=new T.Mesh(g,new T.ShaderMaterial({uniforms:u,side:T.DoubleSide,vertexShader:`
 attribute float lum; varying vec2 st;varying float shade; varying vec3 xyz;uniform float phase;
 void main(){st=uv;shade=lum;xyz=position;
 vec3 x=position;x.xz*=smoothstep(.24+.32*position.y/5.5,.56+.25*position.y/5.5,phase);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(x,1.);}`,
 fragmentShader:`uniform sampler2D leaf;uniform float mode;varying vec2 st; varying float shade;varying vec3 xyz;
 void main(){
 vec4 t=texture2D(leaf,st);
 if(t.a<.26)discard;
 float a=atan(xyz.z,xyz.x);
 float pool=pow(.5+.5*sin(12.*a+xyz.y*6.+sin(4.*a+xyz.y*12.)),6.);
 float b=t.r*shade;
 vec3 base=mode>2.5?vec3(.052,.225,.105):mode<.5?vec3(.33,.067,.107):vec3(.16,.096,.035);
 vec3 c=base*(.057+b*b*2.5)+vec3(.46,.24,.052)*pool*b;
 c+=vec3(.44,.42,.36)*smoothstep(.48,.88,b)*smoothstep(.72,.99,st.y);
 gl_FragColor=vec4(c,1.);
 }`}));
 s.treeGroup.add(boughs);
 return p=>{boughs.visible=(s.theme===3||s.theme===0||s.theme===1)&&p>.32;u.phase.value=p;u.mode.value=s.theme}
}
