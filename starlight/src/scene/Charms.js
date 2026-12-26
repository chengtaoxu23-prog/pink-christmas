import * as T from 'three';

// A constellation of pierced moons, stars and suspended cut-glass drops.
export function charms(s){
  const moon=new T.Shape();
  moon.absarc(0,0,.106,.86,Math.PI*2-.86,false);
  moon.quadraticCurveTo(-.108,0,.069,.08);
  const star=new T.Shape();
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8,r=i%2?.024:i%4?.068:.112;
    star[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r);
  }
  star.closePath();
  const shapes=[moon,star].map(path=>new T.ExtrudeGeometry(path,{depth:.018,bevelSegments:2,bevelSize:.005,bevelThickness:.008}));
  const thread=new T.CylinderGeometry(.003,.003,.16,5);
  const crystal=new T.OctahedronGeometry(.037);
  const frost=new T.MeshStandardMaterial({color:'#e4fcff',metalness:.55,roughness:.16,envMapIntensity:2,emissive:'#385076'});
  const pendants=[];
  // Pairs of independently hinged enamel wings, with gilt veins.
  const path=new T.Shape();
  path.bezierCurveTo(.04,.13,.212,.195,.18,.096);
  path.quadraticCurveTo(.161,.018,.099,.004);
  path.bezierCurveTo(.177,-.105,.07,-.156,0,0);
  const wing=new T.ExtrudeGeometry(path,{depth:.007,bevelThickness:.003,bevelSize:.004,bevelSegments:2});
  const enamel=['#df887e','#af99cb','#efb96c'].map(color=>new T.MeshPhysicalMaterial({
    color,roughness:.24,metalness:.33,clearcoat:1,emissive:color,emissiveIntensity:.13
  }));
  const edge=new T.BufferGeometry().setFromPoints(path.getPoints(20));
  const trim=new T.LineBasicMaterial({color:'#ffe1a1'});
  const butterflies=[];
  for(let i=0;i<30;i++){
    const h=.065+.79*(i+.5)/30,a=i*2.4+.82;
    const r=1.95*(1-h)**.9+.31;
    const group=new T.Group();
    group.position.set(r*Math.cos(a),.62+4.7*h,r*Math.sin(a));
    const chain=new T.Mesh(thread,s.gilt);
    chain.position.y=.162;
    const jewel=new T.Mesh(shapes[i%2],s.gilt);
    const gem=new T.Mesh(crystal,frost);
    gem.position.y=-.144;gem.scale.y=1.6;
    if(i%3===1){
      const wings=[];
      for(const side of [-1,1]){
        const w=new T.Group();
        w.scale.x=side;
        const border=new T.Line(edge,trim);
        border.position.z=.012;
        w.add(new T.Mesh(wing,enamel[Math.floor(i/3)%3]),border);
        wings.push(w);
        group.add(w);
      }
      gem.position.y=0;
      gem.scale.set(.48,1.7,.7);
      group.add(gem);
      butterflies.push({group,wings,y:group.position.y});
    }else group.add(jewel,chain,gem);
    s.treeGroup.add(group);
    pendants.push(group);
  }
  return (time,p)=>{
    const yaw=Math.atan2(s.camera.position.x,s.camera.position.z);
    butterflies.forEach(({group,wings,y},i)=>{
      const phase=s.reducedMotion?0:time*3.5+i*2.4;
      const angle=.48+.44*Math.sin(phase+.75*Math.sin(phase));
      group.position.y=y+.068*Math.sin(phase*.52);
      wings[0].rotation.y=angle;
      wings[1].rotation.y=-angle;
    });
    pendants.forEach((obj,i)=>{
      const phase=s.reducedMotion?0:time*1.6+i;
      const facing=Math.cos(i*2.4+.82+ yaw-Math.PI/2);
      const size=T.MathUtils.smoothstep(p,.64,.9)*T.MathUtils.smoothstep(facing,.04,.35)*(i%3===1?.61:.49+.095*Math.sin(i*9));
      obj.visible=size>.01;
      obj.scale.set(size/s.world.scale.x,size,size/s.world.scale.x);
      obj.rotation.set(0,yaw+.32*Math.sin(phase),.17*Math.cos(phase));
    });
  };
}
