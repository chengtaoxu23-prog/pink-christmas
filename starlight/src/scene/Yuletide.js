import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

// Bake each rigid assembly once. Small gilt parts share one vertex-coloured mesh.
const ruby=0x841432, pine=0x163740, gold=0xe6aa63, pearl=0xffdfcb, coal=0x281931;
export function yuletide(s){
  const enamel=new T.MeshStandardMaterial({vertexColors:true,roughness:.28,metalness:.45,envMapIntensity:1.2});
  const parts=[];
  function add(g,x,y,z,tint,rz=0,rx=0,ry=0){
    g.rotateZ(rz).rotateX(rx).rotateY(ry).translate(x,y,z);
    const c=new T.Color(tint),n=g.attributes.position.count;
    const colors=new Float32Array(n*3);
    for(let i=0;i<n;i++)c.toArray(colors,3*i);
    g.setAttribute('color',new T.BufferAttribute(colors,3));
    parts.push(g.index?g.toNonIndexed():g);
  }
  function box(x,y,z,w,h,d,col){add(new RoundedBoxGeometry(w,h,d,1,.009),x,y,z,col)}
  function ball(x,y,z,r,col){add(new T.SphereGeometry(r,10,7),x,y,z,col)}
  function tube(x,y,z,r,h,col,rz=0,rx=0){add(new T.CylinderGeometry(r,r,h,16),x,y,z,col,rz,rx)}
  function finish(parent){
    const m=new T.Mesh(mergeGeometries(parts),enamel);
    parts.length=0;
    parent.add(m);
    return m;
  }
  function parcel(x,y,w,h,col,ribbon,tied=true){
    const top=y+h;
    box(x,y+h*.46,0,w*.96,h*.92,w*.96,col);
    box(x,top-h*.1,0,w,h*.2,w,col);
    for(const side of [-1,1]){
      box(x,y+h/2,side*w*.49,.17*w,h,.018,ribbon);
      box(x+side*w*.49,y+h/2,0,.018,h,.17*w,ribbon);
      if(!tied)continue;
      const bow=new T.TorusGeometry(.139*w,.031*w,6,16).scale(1.1,.53,1);
      add(bow,x+side*w*.14,top+w*.082,0,ribbon,side*.47);
    }
    box(x,top,0,w,.012,w*.17,ribbon);
    box(x,top,0,w*.17,.012,w,ribbon);
    if(tied)ball(x,top+.012,0,w*.056,ribbon);
  }

  const village=new T.Group();
  s.world.add(village);
  for(const [x,z,w,h,colour,top,angle] of [
    [-2.39,.57,.69,.51,pine,pearl,.25],[2.37,.31,.72,.68,ruby,pearl,-.41],
    [-2.26,1.22,.43,.31,pearl,0,.35],[2.42,1.04,.51,.35,pine,0,.36],
    [-1.88,-1.39,.67,.62,ruby,pine,-.47],[-1.19,-2,.43,.36,pearl,0,.25],
    [1.72,-1.6,.53,.5,0x223754,0,-.35],[-.55,-2.16,.6,.48,pine,ruby,-.25]
  ]){
    parcel(0,0,w,h,colour,colour===pearl?ruby:gold,!top);
    if(top)parcel(-w*.05,h+.018,w*.65,w*.53,top,top===pearl?ruby:gold);
    const stack=finish(village);stack.scale.setScalar(.46);
    stack.position.set(x*.94,0,z*.94);
    stack.rotation.y=angle;
    const shadow=new T.Mesh(new T.PlaneGeometry(w*2,w*2),new T.MeshBasicMaterial({
      map:s.shadowTexture,transparent:true,depthWrite:false,opacity:.76
    }));
    shadow.rotation.x=-Math.PI/2;
    shadow.position.set(x,.006,z);
    village.add(shadow);
  }

  // A clockwork train. Each carriage follows the curve independently.
  const rails=new T.Group();
  village.add(rails);
  for(const r of [3.02,3.26])add(new T.TorusGeometry(r,.012,5,160),0,.02,0,0xb88a50,0,Math.PI/2);
  finish(rails);
  const cars=[];
  for(let k=0;k<3;k++){
    box(0,.17,0,.68,.073,.3,ruby);
    for(const side of [-1,1]){
      for(const x of [-.21,.21]){
        tube(x,.114,side*.134,.091,.033,coal,0,Math.PI/2);
        tube(x,.114,side*.151,.073,.01,ruby,0,Math.PI/2);
        tube(x,.114,side*.16,.031,.02,gold,0,Math.PI/2);
      }
      box(0,.192,side*.149,.673,.021,.018,gold);
    }
    if(k===0){
      box(-.2,.36,0,.235,.334,.266,pine);
      box(-.2,.54,0,.31,.055,.344,ruby);
      for(const side of [-1,1])box(-.2,.404,.135*side,.143,.14,.01,pearl);
      tube(.1,.312,0,.115,.413,pine,Math.PI/2);
      for(const x of [-.06,.17,.302])tube(x,.312,0,.121,.022,gold,Math.PI/2);
      tube(.17,.465,0,.045,.132,coal);
      tube(.17,.543,0,.065,.048,ruby);
      tube(.17,.57,0,.068,.017,gold);
      ball(.325,.317,0,.058,pearl);
      ball(-.005,.438,0,.044,gold);
    }else{
      parcel(-.157,.2,.248,.17,k===1?ruby:pearl,k===1?gold:ruby);
      parcel(.133,.2,.267,.245,k===1?pine:ruby,gold);
    }
    const pivot=new T.Group();rails.add(pivot);
    const car=finish(pivot);
    car.position.z=3.14;
    cars.push(pivot);
  }
  const puffs=[];
  for(let i=0;i<6;i++){
    const puff=new T.Mesh(new T.IcosahedronGeometry(.05,1),new T.MeshBasicMaterial({
      color:0xffeedb,transparent:true,opacity:.52,depthWrite:false
    }));
    cars[0].add(puff);
    puffs.push(puff);
  }

  // A turned peppermint crook. Stripe boundaries follow the curved tip.
  const crook=new T.CurvePath();
  crook.add(new T.LineCurve3(new T.Vector3(0,-.15,0),new T.Vector3(0,.095,0)));
  crook.add(new T.CubicBezierCurve3(new T.Vector3(0,.095,0),new T.Vector3(0,.2,0),new T.Vector3(.13,.2,0),new T.Vector3(.13,.095,0)));
  const candy=new T.TubeGeometry(crook,64,.022,10,false);
  add(candy,0,0,0,pearl);
  const paint=parts[0].attributes.color, uv=parts[0].attributes.uv, stripe=new T.Color(ruby);
  for(let i=0;i<uv.count;i++){
    if((uv.getX(i)*8+uv.getY(i))%1<.48)paint.setXYZ(i,stripe.r,stripe.g,stripe.b);
  }
  ball(0,-.15,0,.022,pearl);ball(.13,.095,0,.022,ruby);
  const first=finish(s.treeGroup), canes=[];
  for(let i=0;i<8;i++){
    const m=i?first.clone():first;
    const h=.1+.67*((5*i)%8)/8,a=i*Math.PI/4+.34;
    const r=1.95*(1-h)**.9+.35;
    m.position.set(r*Math.cos(a),.62+4.7*h,r*Math.sin(a));
    s.treeGroup.add(m);canes.push(m);
  }
  s.carriages=cars;
  const lamp=new T.PointLight(0xffb555,2,1.65,1.8);
  lamp.position.set(.45,.32,3.14);cars[0].add(lamp);
  const head=new T.Mesh(new T.SphereGeometry(.057,12,12),new T.MeshBasicMaterial({color:new T.Color(4,2,.6)}));head.position.set(.337,.31,3.14);cars[0].add(head);
  let angle=-.45, boost=0, previous=0, steam=0;
  return (time,p,dt)=>{
    const show=T.MathUtils.smoothstep(p,.56,.91);
    village.visible=show>.01&&!!s.parade;
    village.scale.setScalar(Math.max(.001,show));
    const t=s.reducedMotion?0:time;
    canes.forEach((m,i)=>{
      m.visible=false;
      m.scale.set(show*.86/s.world.scale.x,show*.86,show*.86/s.world.scale.x);
      m.rotation.set(0,Math.PI/2-i*Math.PI/4-.34,.28+.12*Math.sin(t*1.45+i));
    });
    const opened=[0,1,2].reduce((sum,i)=>sum+s.heroItems.get('gift-'+i).openTarget,0);
    if(opened>previous)boost=1;
    previous=opened;
    boost=Math.max(0,boost-dt*.18);
    if(!s.reducedMotion && !s.trainPause)angle+=dt*show*(.245+.51*boost);
    lamp.intensity=show*(s.trainPause?3.1:1.25);
    cars.forEach((pivot,i)=>{pivot.rotation.y=angle-.24*i});
    if(!s.reducedMotion)steam+=dt*(.78+.72*boost);
    puffs.forEach((puff,i)=>{
      const f=(i/6+steam)%1;
      puff.position.set(.17-f*(.43+.31*boost),.60+.5*f,3.14+.045*Math.sin(f*6));
      puff.scale.setScalar(.48+1.35*f);
      puff.material.opacity=.46*(1-f);
    });
  };
}
