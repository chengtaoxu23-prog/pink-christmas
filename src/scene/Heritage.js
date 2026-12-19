// The two banks are built in the same local space, with their quays at y=0.
export function heritage(b,id,n){
  const gold='#ffbe56', pearl='#fff1bb', ivory='#d2ba92', amber='#ec792e',
    vermilion='#b32f27', wine='#601f32', violet='#423756', navy='#112043',
    tile='#20528c', ice='#92d9fc', pine='#0f4953', lake='#217279';
  const sides=[-1,1];
  const rod=(p,q,r=1,col=gold)=>b.rod(p,q,r,col);
  const lamp=(x,y,z,r=3)=>{
    b.ball(x,y,z,r,r*1.34,r,'#ff5720');
    b.cyl(x,y,z,r*1.08,r*1.08,r*.56,pearl,8);
    rod([x,y-r,z],[x,y-2.6*r,z],.8,amber);
  };
  // Hip tiles curve steeply near the ridge and kick upwards at the four tips.
  function roof(x,y,z,w,d,h,blue=false){
    const edge=blue?ice:gold;
    function point(u,v,k,end){
      const a=u*(w*.56*(1-v)+w*v), t=d*v;
      return [x+k*(end?t:a),y+h*((1-v)**2+.29*v**3*Math.abs(u)**6),z+k*(end?a:t)];
    }
    for(const k of sides)for(const end of [false,true]){
      function p(u,v){
        if(!end)return point(u,v,k,false);
        return [x+k*w*(.56+.44*v),y+h*((1-v)**2+.29*v**3*Math.abs(u)**6),z-k*u*d*v];
      }
      for(let i=-6;i<6;i++){
        const u=i/6,t=(i+1)/6;
        for(let j=0;j<4;j++){
          const v=j/4,s=(j+1)/4;
          const a=p(u,v),l=p(t,v),m=p(t,s),r=p(u,s);
          const col=blue?(end?navy:i%2?'#236caa':tile):(end?wine:i%2?'#a43e2c':'#773037');
          if(!end||j)b.face([a,r,l],col);
          b.face([l,r,m],col);
          if(i===-6)rod(a,r,1.5,edge);
        }
        rod(p(u,1),p(t,1),1.8,edge);
      }
      if(!blue)lamp(...p(-1,1),2.3);
    }
    b.box(x,y-1,z,w*1.72,5,d*1.72,blue?navy:wine);
    b.box(x,y-4,z,w*1.64,2,d*1.68,edge);
    b.box(x,y+h,z,1.16*w,3,3,edge);
    for(const k of sides)rod([x+k*w*.54,y+h,z],[x+k*w*.62,y+h+7,z],1.5,edge);
  }
  function hall(x,y,z,w,h,d){
    b.box(x,y+h/2,z,w,h,d,wine);
    for(const k of sides){
      for(let j=-2;j<=2;j++){
        const a=x+w*j*.186;
        b.box(a,y+h*.53,z+k*(d/2+1),w*.133,h*.56,2,j===0?amber:gold);
        b.box(a,y+h*.53,z+k*(d/2+2),1.7,h*.57,2,wine);
      }
      for(let j=-1;j<=1;j++)b.box(x+k*w*.5,y+h*.54,z+j*d*.269,3,h*.6,d*.16,gold);
      for(let j=-1;j<=1;j++)b.cyl(x+j*w*.45,y+h/2,z+k*d*.58,2.4,2.8,h,vermilion,8);
    }
    b.box(x,y+3,z,w*1.08,4,d*1.15,gold);
  }
  // Open portals with stone soffits and independent mouldings on both sides.
  function arch(x,y,z,r,h,d,col,trim){
    for(let j=0;j<16;j++){
      const a=Math.PI*j/16,t=Math.PI*(j+1)/16;
      const x1=x+r*Math.cos(a),x2=x+r*Math.cos(t);
      const y1=y+h+r*Math.sin(a),y2=y+h+r*Math.sin(t);
      b.face([[x1,y1,z-d],[x2,y2,z-d],[x2,y2,z+d],[x1,y1,z+d]],violet);
      for(const k of sides){
        const l=z+k*d;
        const pts=[[x1,y1,l],[x1,y+h+r+1,l],[x2,y+h+r+1,l],[x2,y2,l]];
        b.face(k>0?pts:pts.reverse(),col);
        rod([x1,y1,l],[x2,y2,l],1.7,trim);
      }
    }
    for(const k of sides)for(const m of sides)
      rod([x+k*r,y,z+m*d],[x+k*r,y+h,z+m*d],1.6,trim);
  }
  function cypress(x,y,z,h){
    b.cyl(x,y+h*.17,z,2,2.6,.34*h,'#734335',6);
    for(let j=0;j<3;j++)b.cyl(x,y+h*(.4+.18*j),z,.5,h*(.24-.043*j),h*.48,[pine,lake,'#50a799'][j],7,j);
  }
  if(id===1&&n===1){
    // Yinchuan's square battlement and four corner pavilions.
    const stone='#91402b';
    arch(0,0,0,30,55,59,stone,gold);
    b.box(0,100,0,302,28,118,stone);
    for(const k of sides){
      b.box(k*90.5,43,0,121,86,118,stone);
      for(const m of sides){
        const z=m*60;
        b.box(k*67,14,z,19,28,2,wine);
        b.ball(k*67,28,z,9.5,9.5,1.7,wine);
        for(const i of [39,95,140]){
          b.box(k*i,3,z,8,6,4,pearl);
          b.face([[k*i-5,3,z],[k*i+5,3,z],[k*i+13,49,z],[k*i-13,49,z]],'#d98435');
        }
        hall(k*115,117,m*38,58,36,45);
        roof(k*115,155,m*38,44,32,19);
      }
      for(let i=-2;i<=2;i++){
        b.box(151*k,72,21*i,2,33,9,wine);
        b.box(152*k,72,21*i,2,31,3,amber);
        b.box(151*k,121,21*i,6,10,13,ivory);
      }
      for(const y of [7,95,103,111]){
        b.box(151*k,y,0,4,2,119,amber);
        b.box(0,y,59*k,302,2,3,amber);
      }
      for(const x of [-130,-100,-62,-38,38,62,100,130]){
        rod([x,115,k*64],[x,102,k*64],.8,gold);
        lamp(x,101,k*64,3.8)
      }
      for(let i=-6;i<=6;i++)b.box(i*23,122,k*59,14,10,5,ivory);
    }
    b.box(0,115,0,307,6,124,gold);
    for(let i=0;i<3;i++){
      const y=[117,182,232][i],w=[140,109,80][i];
      hall(0,y,0,w,[58,44,37][i],w*.62);
      roof(0,y+[60,46,39][i],0,w*.71,w*.46,29);
    }
    b.cyl(0,308,0,.1,3,16,pearl,8);
  }else if(id===1&&n===2){
    // Twin wooded banks leave an open valley of reflected sunset.
    b.ball(0,98,-48,38,38,38,'#ff9a51');
    for(const k of sides)for(let j=0;j<4;j++){
      const x=k*(64+j*27),z=-39+24*j;
      b.ball(x,0,z,41,34+8*j,37,pine);
      for(let i=0;i<6;i++)cypress(x+22*Math.sin(i*3.8),23+7*j,z+18*Math.cos(i*2),28+13*Math.sin(i*5+j));
    }
    for(let j=0;j<8;j++)b.box(0,6+j*2,66-j*16,62-j*4,2,13,j%2?'#cf8157':gold);
    for(const k of sides)for(let j=0;j<4;j++){
      const x=k*(34-3*j),z=57-j*32;
      b.cyl(x,26,z,1.4,2,44,amber);
      lamp(x,47,z,4);
    }
  }else if(id===1){
    // A tapering rammed-earth mausoleum, with offset, eroded terraces.
    for(let j=0;j<9;j++){
      const r=73-j*6.4,y=8.5+j*16;
      b.cyl(0,y,0,r-3,r,17,['#d28e45','#be723b','#cf8e59'][j%3],12,j*.08);
      b.cyl(0,y+7,0,r-2,r-2,2,gold,12,j*.08);
      for(let i=0;i<13;i++){
        const a=i*2.4+j*.72;
        b.ball((r-4)*Math.cos(a),y,(r-4)*Math.sin(a),4,7+4*Math.sin(a),4,i%2?'#985736':'#ebaa5d');
      }
    }
    for(const k of sides){
      b.box(k*119,15,0,83,30,28,'#ba733d');
      b.cyl(k*149,26,0,21,30,52,ivory,6);
      for(let i=0;i<5;i++)cypress(k*(62+i*23),0,53,16+i*3);
    }
  }else if(n===1){
    // Memorial Hall. Distinct portico, twin blue-tiled roofs and rear sanctuary.
    for(let i=0;i<17;i++){
      const half=73-i*1.5;
      b.box(0,3+i*6,half-73,268-i*6,6,half*2, i%4===0?ivory:'#99807a');
      b.box(0,5+i*6,2*half-73,132-i*3,2,2,pearl);
      for(const k of sides)b.box(k*(69-i*1.5),8+i*6,2*half-76,6,10,9,ivory);
    }
    for(const k of sides){
      for(let j=0;j<6;j++)cypress(k*(145-6*j),0,52-20*j,69+19*j);
      b.box(k*89,155,-19,29,122,92,ivory);
      b.box(k*89,216,-19,32,8,96,pearl);
      for(const m of sides)for(let i=-1;i<=1;i++)b.box(k*89+7*i,169,-19+m*47,2,84,2,pearl);
    }
    b.box(0,126,-20,183,54,100,'#b5a189');
    for(let j=0;j<13;j++){
      const w=49-1.16*j;
      b.box(0,104+4*j,46-j*1.6,w*2,4,42-j*3,ivory);
      for(const k of sides)b.box(k*w,107+4*j,67-3.1*j,3,8,4,pearl)
    }
    for(const k of sides){
      for(let j=-2;j<=2;j++){
        b.box(104*k,169,-19+17*j,3,56,10,navy);
        b.box(106*k,169,-19+17*j,2,48,3,gold)
      }
      for(let i=-6;i<=6;i++){
        b.box(i*14,157,-20+k*51,2,10,3,pearl);
        b.ball(i*14,163,-20+k*51,2,2,2,gold)
      }
      for(const y of [109,139,151,161])b.box(0,y,-20+k*51,190,2,2,pearl);
    }
    b.box(0,172,-36,142,77,60,'#8b7986');
    for(const k of sides)for(let i=-1;i<=1;i++){
      b.box(i*45,176,-21+k*45,25,41,4,navy);
      b.ball(i*45,194,-21+k*45,12.5,12.5,3,navy);
      for(let j=-2;j<=2;j++)b.box(i*45+j*4,177,-21+k*48,1.1,34,1,j===0?gold:'#53769c');
      for(let j=0;j<12;j++){
        const p=t=>[i*45+13*Math.cos(t),194+13*Math.sin(t),-21+k*49];
        rod(p(j*Math.PI/12),p((j+1)*Math.PI/12),1.1,gold)
      }
    }
    for(const i of [-3,-1,1,3])b.box(i*22.5,178,-21,18,60,94,pearl);
    b.box(0,211,-21,149,12,96,ivory);
    roof(0,216,-21,92,52,22,true);
    hall(0,227,-24,116,21,67);
    roof(0,249,-24,79,49,43,true);
    for(const k of sides){
      b.box(0,212,-21+49*k,34,11,3,navy);
      for(let i=-1;i<=1;i++)b.box(i*8,212,-21+51*k,4,6,2,gold);
      for(let j=0;j<3;j++)cypress(k*(80+j*14),69-j*17,6+j*17,54);
    }
  }else if(n===2){
    for(const k of sides){
      hall(119*k,6,-11,92,60,64);roof(119*k,68,-11,64,38,24,true);
      for(const m of sides)lamp(119*k+m*29,54,28,5);
    }
    hall(0,5,-17,130,67,78);roof(0,74,-17,83,48,33,true);
    hall(0,89,-17,86,37,50);roof(0,128,-17,59,34,42,true);
    b.cyl(0,178,-17,1,4,22,gold);
    b.box(0,5,0,363,10,111,ivory);
    for(let i=-10;i<=10;i++)lamp(16*i,20,49,3);
    for(const k of sides){
      b.box(65*k,6,67,83,11,16,wine);
      b.box(65*k,16,67,61,12,14,gold);
      b.box(65*k,24,67,72,4,16,vermilion);
    }
  }else{
    // Zifeng Tower: stepped curtain walls and narrow spire.
    for(const [x,z,w,d,h] of [[0,0,61,67,181],[-35,4,22,44,120],[26,-12,26,47,143],[4,-10,36,35,211]]){
      b.box(x,h/2,z,w,h,d,navy);
      for(let y=4;y<h;y+=5)b.box(x,y,z,w+2,1.7,d+2,y%3?tile:ice);
      for(const k of sides)for(const m of sides)b.box(x+k*w/2,h/2,z+m*d/2,2,h,2,ice);
    }
    b.cyl(4,229,-10,.6,2.5,41,pearl);
    for(const k of sides)for(let j=0;j<3;j++){
      const x=k*(71+j*39),h=35+21*((j+1)%3);
      b.box(x,h/2,0,28,h,35,violet);
      for(let i=3;i<h;i+=7)b.box(x,i,0,29,2,36,gold);
    }
  }
}
