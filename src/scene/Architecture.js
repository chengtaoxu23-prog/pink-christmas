// Elevations are drawn in local metres scaled to a 320-unit sampling grid.
// Each plane has its own illumination so the point cloud retains recesses.
export function architecture(c,id){
  const pale='#fff5cf', brass='#ffc374', dark='#201736', red='#b34a48', ice='#9ddcff';
  c.save();
  c.scale(1,-1);
  c.lineJoin='round';
  function path(points,fill,stroke,w=2){
    c.beginPath();
    for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
    if(fill){c.closePath();c.fillStyle=fill;c.fill()}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
  }
  function beam(a,b,d,e,col=pale,w=2){path([a,b,d,e],null,col,w)}
  function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function bulb(x,y,r,col=pale){
    c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
  }
  function metal(x,w,...colors){
    const g=c.createLinearGradient(x,0,x+w,0);
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
  }
  function lanternHall(x,y,a,h){
    box(x-a,y,2*a,h,metal(x-a,2*a,'#453044',red,'#6a303e'));
    for(let j=-3;j<=3;j++){
      const u=x+j*a*.245;
      box(u-a*.085,y+h*.2,a*.17,h*.62,j===0?dark:brass);
      beam(u,y+h*.2,u,y+h*.85,red,1.4);
    }
    for(let j=-4;j<=4;j++)beam(x+j*a/4,y,x+j*a/4,y+h,brass,2);
    beam(x-a,y,x+a,y,pale,2.5);
  }
  function roof(x,y,a,h,tile='#44587d'){
    for(const k of [-1,1]){
      const edge=t=>y+h*((1-t)**2+.24*t**7);
      const pts=[x,y-4,x+k*a,y+h*.24];
      for(let i=12;i>=0;i--)pts.push(x+k*a*i/12,edge(i/12));
      path(pts,tile);
      for(let i=0;i<12;i++){
        const t=i/12;
        beam(x+k*a*t,edge(t),x+k*a*(t*.9+.07),y-2,tile===dark?brass:'#a68285',1);
        beam(x+k*a*t,edge(t),x+k*a*(i+1)/12,edge((i+1)/12),brass,2);
      }
      beam(x,y-4,x+k*a*.77,y-2,pale,3);
      beam(x+k*a*.77,y-2,x+k*a,y+h*.24,pale,3);
      bulb(x+k*a,y+h*.24,2.6);
    }
  }
  function arch(x,y,r,h){
    box(x-r,y,r*2,h,dark);bulb(x,y+h,r,dark);
    c.beginPath();c.moveTo(x-r,y);c.arc(x,y+h,r,Math.PI,0,true);c.lineTo(x+r,y);
    c.strokeStyle=brass;c.lineWidth=3;c.stroke();
  }
  if(id===1){
    // Oblique view of the fortification with its recessed gate.
    path([-189,0,-155,134,-98,170,-116,0],metal(-189,90,'#361e34','#ca6a35','#71382b'),brass);
    path([-116,0,-98,170,164,135,188,0],metal(-116,304,'#ffd074','#b55c2d','#643140','#db8136'),brass);
    for(let j=1;j<16;j++)beam(-116+j,j*10,186-j*1.5,j*8.1,'#764137',1);
    for(let j=0;j<13;j++){
      const x=-96+j*21,y=166-j*2.75;
      box(x,y,14,9,brass);bulb(x+7,y,2.5);
    }
    arch(65,0,34,56);
    for(const x of [-162,-130,-95,-48,4,122,157]){
      const g=c.createRadialGradient(x,3,0,x,3,32);
      g.addColorStop(0,pale);g.addColorStop(1,'#ffb73900');bulb(x,3,32,g);bulb(x,5,4);
    }
    lanternHall(8,161,57,46);roof(8,209,93,36);
    lanternHall(8,225,40,33);roof(8,259,70,36);
    beam(8,289,8,316,brass,4);bulb(8,315,4);
    for(const [x,y] of [[-98,166],[134,139]]){
      lanternHall(x,y,37,39);roof(x,y+40,55,28)
    }
  }else if(id===2){
    const steel=metal(-10,20,'#995167',pale,'#af4051',ice);
    for(const k of [-1,1]){
      beam(k*54,0,0,92,'#763451',11);beam(k*53,0,0,92,brass,3);
      beam(k*32,0,0,90,ice,4);
    }
    box(-10,0,20,210,steel);
    for(let y=95;y<191;y+=10)beam(-9,y,9,y,brass,2);
    beam(0,205,0,256,ice,5);beam(0,249,0,320,pale,2.5);
    for(const [y,r] of [[71,33],[199,24],[247,9]]){
      const g=c.createRadialGradient(-r*.36,y+r*.46,0,0,y,r);
      g.addColorStop(0,pale);g.addColorStop(.5,'#ff6eae');g.addColorStop(1,'#771e57');
      bulb(0,y,r,g);
      for(let i=-2;i<=2;i++){
        const a=Math.sqrt(1-(i*.32)**2)*r;
        beam(-a,y+i*r*.32,a,y+i*r*.32,i===0?pale:'#ffb4dc',2);
      }
      for(let j=-5;j<=5;j++)bulb(j*r/6,y-4,1.4);
    }
    bulb(0,315,3,'#ff6889');
  }else if(id===3){
    // Stone terraces and the two cypress avenues flanking the stairs.
    for(const k of [-1,1]){
      path([k*38,12,k*104,155,k*146,155,k*178,12],'#4e4964');
      for(let j=1;j<8;j++){
        const x=177-j*5,y=18*j;
        beam(k*78,y,k*x,y,ice,1.5);
        beam(k*x,y,k*x,y+10,brass,2);
        bulb(k*x,y+11,2);
      }
      for(let j=0;j<6;j++){
        const x=k*(136+j*6),y=125-j*16;
        path([x-11,y,x-6,y+42,x,y+61,x+7,y+41,x+12,y],'#294458','#74adbc',1.5);
        for(let n=0;n<8;n++)bulb(x+5*Math.sin(j+n),y+n*5,1.7,brass);
      }
    }
    for(let i=0;i<28;i++){
      const a=177-i*3.45,y=i*5.5;
      box(-a,y,a*2,6,i%6===0?'#ebc494':'#866a72');
      beam(-a,y+5,a,y+5,i%6===0?pale:brass,1.6);
      for(const k of [-1,1]){
        box(k*a-5,y,10,7,ice);
        if(i%3===0){beam(k*a,y,k*a,y+18,pale,3);bulb(k*a,y+18,3)}
      }
    }
    box(-144,153,288,72,metal(-144,288,'#7e6684','#ffe3af','#88799d'));
    box(-95,153,190,103,'#edc999');
    for(const x of [-56,0,56])arch(x,153,18,23);
    for(const k of [-1,1]){
      path([k*98,154,k*98,252,k*135,226,k*136,154],'#806488',ice);
      for(let j=0;j<5;j++)beam(k*(99+j*8),155,k*(99+j*8),242-j*5,pale);
    }
    box(-47,215,94,20,dark);
    for(const x of [-24,0,24])box(x-4,220,8,10,brass);
    path([-121,249,-82,300,82,300,121,249],'#255484',ice);
    for(let j=-14;j<=14;j++)beam(j*5.8,300,j*8.5,249,ice,1.6);
    beam(-92,302,92,302,pale,4);beam(-120,248,120,248,pale,4);
    for(const k of [-1,1])beam(k*90,302,k*95,313,brass,3);
  }else if(id===4){
    path([-98,0,-74,24,74,24,98,0],'#716486',brass);
    for(let j=0;j<5;j++){
      const y=24+45*j,a=85-j*6;
      lanternHall(0,y,a*.72,32);
      for(const k of [-1,1]){
        path([k*a*.44,y,k*a*.72,y+4,k*a*.72,y+31,k*a*.44,y+32],'#4d3549');
        for(let i=0;i<3;i++)box(k*a*(.48+i*.09)-1,y+8,3,16,brass);
      }
      roof(0,y+32,a,j===4?33:25,'#22485d');
    }
    beam(0,260,0,320,brass,3);
    for(let i=0;i<6;i++)bulb(0,272+i*6,6-i*.65);
  }else if(id===5){
    for(let i=0;i<11;i++){
      const y=i*21,a=49-i*1.2;
      for(const k of [-1,1]){
        const x=k*a;
        box(x-a,y,a*2,19,metal(x-a,2*a,'#5a4953','#fbd7a4','#926b53'));
        box(x-a*.55,y+3,a*1.1,10,dark);
        beam(x,y+3,x,y+13,brass,2);
        path([x-a-9,y+23,x-a*.62,y+14,x+a*.5,y+14,x+a+8,y+23,x+a*.63,y+20,x-a*.64,y+20],dark,brass,1.6);
      }
    }
    for(const k of [-1,1]){
      const x=k*36;
      lanternHall(x,230,31,35);roof(x,266,43,26);
      bulb(x,248,15,pale);beam(x,249,x,259,dark,2);beam(x,249,x+7,245,dark,2)
    }
    beam(0,242,0,314,brass,3);bulb(0,314,5,'#ff7456')
  }else if(id===6){
    beam(0,240,0,320,ice,2.5);beam(0,243,0,277,pale,6);
    for(let j=0;j<24;j++){
      const t=j*Math.PI/12,x=Math.sin(t)*42,b=Math.sin(t+2.35)*31;
      beam(x,0,b,246,Math.cos(t)>0?ice:'#315299',Math.cos(t)>0?2.2:1.5);
    }
    for(let j=0;j<=36;j++){
      const t=j/36,a=Math.hypot(42*(1-t)+31*t*Math.cos(2.35),31*t*Math.sin(2.35));
      beam(-a,t*246,a,t*246,j%4===0?pale:'#60b0f8',j%4===0?2.6:1.3)
    }
    box(-30,238,60,9,metal(-30,60,'#5561bf',pale,ice));bulb(0,317,3);
  }
  c.restore();
}
