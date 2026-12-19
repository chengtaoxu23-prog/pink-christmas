import * as T from 'three';
import {heritage} from './Heritage.js';
import {towers} from './Towers.js';

// Bake the component solids together. A landmark needs only one mesh draw
// and one surface-particle draw, regardless of its number of tiles or windows.
const shapes=new Map();
function primitive(key,make){
  if(!shapes.has(key))shapes.set(key,make().toNonIndexed());
  return shapes.get(key)
}
const cube=primitive('box',()=>new T.BoxGeometry());
const sphere=primitive('sphere',()=>new T.SphereGeometry(1,12,8));
const up=new T.Vector3(0,1,0);
export function cityModel(id,n,rand){
  const coords=[],hues=[],weights=[];
  const A=new T.Vector3(),B=new T.Vector3(),C=new T.Vector3(),v=new T.Vector3();
  const q=new T.Quaternion(),mat=new T.Matrix4(),pos=new T.Vector3(),scale=new T.Vector3();
  const paint=new T.Color();
  let area=0;
  function triangle(a,b,c){
    const weight=v.subVectors(b,a).cross(pos.subVectors(c,a)).length();
    if(weight<1e-6)return;
    // Keep narrow cornices, rails and lit window frames legible at distance.
    const luminous=Math.max(paint.r,paint.g,paint.b);
    area+=weight*(.82+.9*luminous*luminous)+Math.min(150,a.distanceTo(b)+b.distanceTo(c)+c.distanceTo(a))*.55*luminous;weights.push(area);
    coords.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z);
    for(let k=0;k<3;k++)hues.push(paint.r,paint.g,paint.b)
  }
  function stamp(geo,x,y,z,w,h,d,color){
    mat.compose(pos.set(x,y,z),q,scale.set(w,h,d));
    paint.set(color).convertLinearToSRGB();
    const p=geo.attributes.position;
    for(let i=0;i<p.count;i+=3)triangle(A.fromBufferAttribute(p,i).applyMatrix4(mat),B.fromBufferAttribute(p,i+1).applyMatrix4(mat),C.fromBufferAttribute(p,i+2).applyMatrix4(mat))
  }
  function cylinder(a,b,m){
    return primitive([a,b,m].join('/'),()=>new T.CylinderGeometry(a,b,1,m))
  }
  const api={
    box(x,y,z,w,h,d,col,ry=0,rx=0,rz=0){
      q.setFromEuler(new T.Euler(rx,ry,rz,'YXZ'));stamp(cube,x,y,z,w,h,d,col)
    },
    ball(x,y,z,rx,ry,rz,col){q.identity();stamp(sphere,x,y,z,rx,ry,rz,col)},
    cyl(x,y,z,a,b,h,col,m=32,ry=0){
      q.setFromAxisAngle(up,ry);stamp(cylinder(a,b,m),x,y,z,1,h,1,col)
    },
    rod(a,b,r,col){
      const dir=A.fromArray(b).sub(B.fromArray(a)),len=dir.length();
      if(!len)return;
      q.setFromUnitVectors(up,dir.normalize());
      stamp(cylinder(1,1,6),(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,len,r,col)
    },
    face(points,col){
      paint.set(col).convertLinearToSRGB();
      for(let i=2;i<points.length;i++)triangle(A.fromArray(points[0]),B.fromArray(points[i-1]),C.fromArray(points[i]))
    }
  };
  (id===1||id===3?heritage:towers)(api,id,n);
  const mesh=new T.BufferGeometry();
  mesh.setAttribute('position',new T.Float32BufferAttribute(coords,3));
  mesh.setAttribute('albedo',new T.Float32BufferAttribute(hues,3));
  mesh.computeVertexNormals();mesh.computeBoundingBox();
  const bounds=mesh.boundingBox,center=bounds.getCenter(new T.Vector3()),size=bounds.getSize(new T.Vector3());
  mesh.translate(-center.x,-bounds.min.y,-center.z);
  const count=Math.min(152000,Math.floor(43000+area*.079));
  const dust=new T.BufferGeometry(),xyz=new Float32Array(count*3),rgb=new Float32Array(count*3);
  let f=0;
  for(let i=0;i<count;i++){
    const at=(i+rand())*area/count;
    while(weights[f]<at)f++;
    const u=Math.sqrt(rand()),t=rand()*u;
    for(let k=0;k<3;k++){
      const j=f*9+k,p=mesh.attributes.position.array;
      xyz[i*3+k]=(1-u)*p[j]+(u-t)*p[j+3]+t*p[j+6]+mesh.attributes.normal.array[j]*.28;
      rgb[i*3+k]=hues[j]
    }
  }
  dust.setAttribute('position',new T.BufferAttribute(xyz,3));
  dust.setAttribute('albedo',new T.BufferAttribute(rgb,3));
  return {mesh,dust,size}
}
