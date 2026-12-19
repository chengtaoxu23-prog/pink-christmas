// x,z form the ground plane. All profiles close around the vertical axis.
export function towers(b,id,n){
  const {sin,cos,PI}=Math, tau=2*PI;
  const gold='#ffc166',cream='#fff3cc',rose='#ff84bf',ice='#a0e5ff',tile='#21506a',
    plum='#562645',glass='#346da1',ink='#192639',red='#b04236',copper='#bd7948';
  const circle=(i,count=8)=>i*tau/count;
  const p=(x,y,z,r,a)=>[x+r*sin(a),y,z+r*cos(a)];
  const rod=(u,v,r=1,c=gold)=>b.rod(u,v,r,c);
  function ring(x,y,z,r,c=gold,t=1,count=16){
    for(let i=0;i<count;i++)rod(p(x,y,z,r,circle(i,count)),p(x,y,z,r,circle(i+1,count)),t,c)
  }
  function clock(x,y,z,r){
    for(let side of [-1,1]){
      b.ball(x,y,z*side,r,r,2,cream);
      const at=(u,v)=>[x+u*r,y+v*r,(z+2)*side];
      rod(at(0,0),at(.47,-.25),1.7,ink);
      rod(at(0,0),at(0,.78),1.7,ink);
      for(let i=0;i<12;i++){
        const a=circle(i,12);
        rod(at(.82*cos(a),.82*sin(a)),at(.97*cos(a),.97*sin(a)),1,ink)
      }
    }
  }
  function eaves(x,y,r,h,sides=8){
    // Swept corners lift above each span. Tile seams meet a lit ridge.
    b.cyl(x,y+h-.8,0,r*.38,r*.39,1.6,tile,sides,PI/sides);
    for(let i=0;i<sides;i++){
      const a=circle(i-.5,sides),d=circle(i+.5,sides);
      const A=p(x,y+6,0,r,a),D=p(x,y+6,0,r,d);
      const M=p(x,y,0,r*cos(PI/sides),(a+d)/2);
      const u=p(x,y+h,0,r*.38,a),v=p(x,y+h,0,r*.38,d);
      for(const tri of [[A,u,M],[M,u,v],[M,v,D]])b.face(tri,i%2?tile:'#243857');
      rod(A,M,1.55,cream);rod(M,D,1.55,cream);rod(A,u);rod(u,v);
      rod(A,[A[0],A[1]-5,A[2]],1.55,gold)
    }
  }
  function block(x,w,h,z=0,d=62,col=glass){
    b.box(x,h/2,z,w,h,d,col);
    for(const side of [-1,1]){
      for(const k of [-1,1])b.box(x+side*w/2,h/2,z+k*d/2,2.5,h,2.5,cream);
      for(let y=8;y<h;y+=13){
        b.box(x,y,z+side*d/2,w-6,3,2,y%3?ice:gold);
        b.box(x+side*w/2,y,z,2,2,d-6,y%3?glass:gold)
      }
      for(let dx=-w/2+10;dx<w/2;dx+=12)b.box(x+dx,h/2,z+side*(d/2+1),2.4,h,2,ink)
    }
    b.box(x,h,z,w+2,3,d+2,cream)
  }
  if(id===2&&n===1){
    b.cyl(0,5,0,58,65,10,plum);
    for(let i=0;i<3;i++){
      const a=circle(i,3)+PI;
      const foot=p(0,3,0,61,a),core=p(0,77,0,9,a);
      rod(foot,core,7,'#bd698d');rod(p(0,4,0,67,a),p(0,76,0,15,a),1.7,cream);
      rod(p(0,0,0,9,a),p(0,204,0,9,a),5,ice);
      rod(p(0,0,0,14,a),p(0,202,0,14,a),1.6,gold)
    }
    for(let y=108;y<184;y+=13)b.cyl(0,y,0,14,14,4,rose,12);
    rod([0,197,0],[0,256,0],3,ice);rod([0,245,0],[0,319,0],1.8,cream);
    for(const [y,r] of [[71,33],[199,24],[247,9]]){
      b.ball(0,y,0,r,r,r,'#c74287');
      for(let j=-2;j<=2;j++){
        const t=j*.33;
        ring(0,y+r*t,0,r*Math.sqrt(1-t*t)+.45,j?rose:cream,1.5)
      }
      for(let i=0;i<16;i++)rod(p(0,y-5,0,r,circle(i,16)),p(0,y+5,0,r,circle(i,16)),1,cream)
    }
    b.ball(0,317,0,3,3,3,'#ff394f')
  }else if(id===4&&n===1){
    b.cyl(0,12,0,68,82,24,'#66596f',8);
    for(let j=0;j<5;j++){
      const r=78-j*5,y=24+45*j;
      b.cyl(0,y+16,0,r*.66,r*.68,32,red,8);
      b.cyl(0,y+1,0,r*.84,r*.84,4,gold,8);
      for(let i=0;i<8;i++){
        const a=circle(i);
        b.box(sin(a)*r*.65,y+16,cos(a)*r*.65,r*.34,18,4,cream,a);
        rod(p(0,y,0,r*.67,a),p(0,y+31,0,r*.67,a),1.45,copper);
        rod(p(0,y,0,r*.74,a+PI/8),p(0,y+31,0,r*.74,a+PI/8),2,gold)
      }
      eaves(0,y+31,r,j===4?30:18);
    }
    rod([0,251,0],[0,320,0],2.1,gold);
    for(let i=0;i<7;i++)b.cyl(0,275+i*6,0,6-i*.66,8-i*.8,3,cream,10)
  }else if(id===5&&n===1){
    for(let j=0;j<11;j++){
      const x=46-j*1.2,y=j*21;
      for(const k of [-1,1]){
        b.box(k*x,y+9,0,x*1.95,18,x*1.8,'#b89473');
        for(let i=0;i<4;i++){
          const a=circle(i,4),w=i%2?x*.99:x*.91;
          b.box(k*x+w*sin(a),y+10,w*cos(a),x*1.12,10,2,ink,a);
          b.box(k*x+w*sin(a),y+10,w*cos(a),2,12,3,gold,a)
        }
        eaves(k*x,y+17,x*1.56,5,4)
      }
    }
    for(const x of [-34,34]){
      b.box(x,247,0,66,36,65,copper);clock(x,247,33,15);
      eaves(x,264,50,23,4);
      b.cyl(x,291,0,1,20,12,tile,4,PI/4)
    }
    rod([0,230,0],[0,317,0],2.4,gold);b.ball(0,317,0,4,4,4,'#ff6051')
  }else if(id===6&&n===1){
    for(let j=0;j<24;j++){
      const a=circle(j,24);
      rod(p(0,0,0,42,a),p(0,246,0,31,a+2.35),1.3,j%3?ice:cream)
    }
    for(let j=0;j<=36;j++){
      const t=j/36,r=Math.hypot(42*(1-t)+31*t*cos(2.35),31*t*sin(2.35));
      ring(0,t*246,0,r,j%4?'#479dfe':cream,j%4?.76:1.35,12)
    }
    b.cyl(0,242,0,31,28,11,glass);
    rod([0,246,0],[0,278,0],3.5,ice);rod([0,276,0],[0,319,0],1.5,cream);
    b.ball(0,317,0,3,3,3,rose)
  }else if(id===2&&n===2){
    for(const k of [-1,1]){
      block(k*76,61,124,0,83,copper);block(k*139,58,98,0,78,copper);
      for(let j=0;j<6;j++)for(const s of [-1,1])
        b.cyl(k*(58+j*18),36,45*s,3,4,72,cream,8)
    }
    block(0,86,166,0,89,copper);
    b.box(0,193,0,68,56,68,copper);clock(0,194,35,22);
    b.cyl(0,239,0,8,56,38,tile,4,PI/4);rod([0,255,0],[0,276,0],2,gold)
  }else if(id===2&&n===3){
    // Curved triangular floorplates twist through 120 degrees.
    const pt=(i,j)=>{
      const a=circle(i,18),r=(56-j*.72)*(1+.095*cos(3*a));
      return p(0,j*11,0,r,a+j*.087)
    };
    for(let i=0;i<18;i++)for(let j=0;j<24;j++){
      const a=pt(i,j),d=pt(i+1,j),u=pt(i,j+1),v=pt(i+1,j+1);
      b.face([a,d,u],glass);b.face([u,d,v],glass);
      rod(u,v,1,j%4?ice:cream);if(i%3===0)rod(a,u,1.3,ice)
    }
    b.cyl(0,263,0,37,37,3,ice);
    block(-107,67,100);block(104,52,129)
  }else if(id===4&&n===2){
    block(36,53,211,-12);block(99,53,242,9);block(151,34,118,0);
    b.ball(-86,62,0,72,72,72,copper);
    for(let j=-6;j<=7;j++)ring(-86,62+j*9,0,Math.sqrt(72**2-(j*9)**2)+1,j%2?gold:cream,1.7)
  }else if(id===4&&n===3){
    const at=(i,z,h=0)=>[i*10,19+h+Math.max(0,74-.71*i*i),z];
    for(let i=-18;i<18;i++){
      b.face([at(i,-30),at(i,30),at(i+1,30),at(i+1,-30)],'#6e6b88');
      for(const z of [-30,30]){
        b.face([at(i,z),at(i+1,z),at(i+1,z,-15),at(i,z,-15)],tile);
        rod(at(i,z),at(i+1,z),2,cream);rod(at(i,z),at(i,z,16),1.5,gold);
        rod(at(i,z,16),at(i+1,z,16),1.2,cream)
      }
      if(Math.abs(i)>=11&&i%2===0)b.box(i*10,8,0,6,16,52,ink)
    }
  }else if(id===5&&n===2){
    for(let j=0;j<33;j++){
      const r=52+3*cos(j*.47);
      b.cyl(-59,j*8+4,0,r,r,8,copper,20);
      ring(-59,j*8+8,0,r+1,j%3?gold:cream,1.5)
    }
    b.cyl(75,32,0,34,78,62,ice,24);
    for(let i=0;i<24;i++)rod(p(75,3,0,78,circle(i,24)),p(75,64,0,34,circle(i,24)),2,cream);
    b.ball(75,63,0,36,9,36,tile)
  }else if(id===5&&n===3){
    for(let i=0;i<9;i++)b.cyl(0,i*8+4,0,160-i*9,167-i*9,8,i%2?copper:'#81615c',12);
    for(const k of [-1,1]){
      const x=43*k,y=112+11*k,stone='#9a7a66';
      b.ball(x,y,0,40,68,38,stone);
      b.ball(x,y+43,-4,42,32,43,'#604d53');
      for(let i of [-1,1]){
        b.box(x+i*16,y+13,35,22,7,10,copper,0,0,i*.15);
        b.ball(x+i*16,y+6,36,9,4,3,ink)
      }
      b.cyl(x,y-3,39,5,10,28,stone,5);
      b.cyl(x,y-46,21,28,12,48,'#58454c',8);
      for(const j of [-1,1]){
        b.ball(x+j*34,y-4,7,8,17,10,stone);
        b.ball(x+j*17,y-10,30,14,10,7,stone);
        rod([x,y-18,42],[x+j*20,y-25,35],3,'#725044');
        for(let l=1;l<=4;l++)rod([x+j*8*l,y-27,35-l],[x+j*4*l,y-71+l*5,30-l],2,'#76524c');
      }
      for(let j=-4;j<=4;j++)rod([x+j*8,y+21,36-j*j],[x+j*7,y+62,23-j*j],3,'#664946');
      if(k===1)b.cyl(x,y+71,0,17,22,19,'#715755',9)
    }
  }else if(id===6&&n===2){
    b.box(0,30,0,364,12,51,tile);
    for(const z of [-23,23]){
      for(const side of [-1,1]){
        rod([side*11,0,z],[side*6,195,z],5,cream);
        rod([side*6,195,z],[0,212,z],4,gold);
        for(let j=1;j<=17;j++)rod([side*9,119+4*j,z],[side*(18+9*j),36,z],.92,j%3?ice:cream)
      }
      rod([-182,38,z],[182,38,z],2,gold)
    }
    for(const y of [71,187,211])rod([0,y,-23],[0,y,23],4,gold)
  }else if(id===6&&n===3){
    for(const k of [-1,0,1]){
      const x=k*111,h=k?62:84;
      b.box(x,h/2,0,106,h,84,ink);
      for(const z of [-48,48])for(let j=-2;j<=2;j++){
        b.cyl(x+j*22,h/2,z,3,4,h,red,8);
        b.ball(x+j*22,h-9,z,5,7,5,gold)
      }
      eaves(x,h,90,39,4);
      for(let j=-5;j<=5;j++)b.ball(x+j*9,h+41+5*cos(j*1.7),0,5,7,5,j%2?gold:ice)
    }
  }
}
