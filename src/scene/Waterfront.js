// Companion views. All surfaces share the same pixel-to-world scale as Architecture.
export function waterfront(c,id,n,accent,rand){
  const gold='#ffcd7e', milk='#fff0bc', ink='#17152f', blue='#5483ae';
  function draw(d,fill,edge=gold,w=1.4){
    const p=new Path2D(d);
    if(fill){c.fillStyle=fill;c.fill(p)}
    if(edge){c.lineWidth=w;c.strokeStyle=edge;c.stroke(p)}
  }
  function disc(x,y,r,fill){
    c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle=fill;c.fill()
  }
  function shade(w,col){
    const g=c.createLinearGradient(-w,0,w,0);
    [ink,col,'#534261',ink].forEach((v,i)=>g.addColorStop([0,.36,.71,1][i],v));
    return g;
  }
  function facade(x,w,h,col=blue,step=10){
    c.save();c.translate(x,0);
    const a=w*.76;
    draw(`M0 0V-${h}l${a} -8 L${w} ${4-h}V0`,shade(w,col),accent);
    draw(`M${a} 0v-${h+8}l${w-a} 12V0`,ink,blue);
    for(let y=5;y<h-4;y+=step){
      for(let i=4;i<a-3;i+=7){
        c.fillStyle=rand()<.42?milk:rand()<.45?col:ink;
        c.fillRect(i,-y-i/a*8,4,step*.58);
      }
      draw(`M0 -${y}l${a} -8l${w-a} 12`,null,col,1.1)
    }
    c.restore()
  }
  function temple(x,w,h){
    c.save();c.translate(x,0);
    facade(-w*.84,w*1.68,h,'#cf8049',15);
    for(let i=-4;i<=4;i++){
      c.fillStyle='#b14435';c.fillRect(w*i/5,-h,6,h);
      disc(w*i/5,-h+10,4,gold);
    }
    c.translate(0,-h);
    draw(`M${-w} -16Q${-.55*w} -4 ${-.4*w} -46H${.4*w}Q${.5*w} -9 ${w} -16L${.84*w} -1H${-.84*w}Z`,shade(w,blue),milk,2);
    for(let i=-10;i<=10;i++)draw(`M${w*i*.04} -45 L${w*i*.079} -7`,null,blue,1.4);
    draw(`M${-w} -16Q0 4 ${w} -16`,null,gold,3);
    c.restore()
  }
  if(id===1){
    if(n===2){
      for(let k=0;k<4;k++){
        let d='M-224 0';
        for(let i=-224;i<=224;i+=3)d+='L'+i+' '+(-92+k*21+16*Math.cos(i*.026+k)+8*rand());
        draw(d+'V0',shade(220,'#874555'),gold,.9)
      }
      disc(61,-135,30,'#ffb25e');
      for(let i=0;i<90;i++)draw(`M${30+rand()*60} ${-rand()*55}h${rand()*25}`,null,gold)
    }else{
      for(const [x,k] of [[-160,.35],[156,.48],[0,1]]){
        c.save();c.translate(x,0);c.scale(k,k);
        for(let j=0;j<8;j++){
          const a=132-j*11,b=a-8;
          draw(`M-${a} 0L-${b} -26Q0 -36 ${b} -26L${a} 0Q0 -8 -${a} 0`,shade(a,'#d08b41'),gold,2);
          for(let i=0;i<90;i++)disc((rand()*2-1)*b,-rand()*23-3,rand()*2,rand()>.5?gold:'#713d29');
          c.translate(0,-24);
        }
        c.restore()
      }
    }
  }
  if(id===2 && n===2){
    facade(-210,95,95);facade(-119,90,121,'#b88454',17);facade(56,151,108,'#cc8646',18);
    facade(-38,103,167,'#c8834a',16);facade(-25,74,219,'#996038',18);
    draw('M-29 -216L7 -260L47 -216Z M7 -260v-23',ink,milk,3);
    disc(5,-190,22,gold);disc(5,-190,18,ink);
    for(let i=0;i<12;i++)disc(5+15*Math.sin(i*.524),-190+15*Math.cos(i*.524),1.7,milk);
    draw('M-6 -196L5 -190L10 -203',null,milk,3);
    for(let x=-196;x<182;x+=13)draw(`M${x} 0v-63`,null,gold,3);
  }
  if(id===3&&n===2 || id===6&&n===3){
    temple(-143,77,70);temple(139,76,74);temple(0,113,id===3?121:96);
    if(id===3){
      c.translate(0,-125);temple(0,65,38);c.translate(0,125)
    }else for(let j=-8;j<=8;j++)disc(j*10,-148-6*Math.cos(j),5,j%2?gold:accent);
    for(let x=-205;x<=205;x+=17)disc(x,-12,3.5,'#ff7341');
  }
  if(id===3&&n===3){
    facade(-111,70,100);facade(43,88,76);facade(-59,100,201);facade(-42,76,264);facade(-16,40,285);
    draw('M0 -288V-340 M-42 -260V0',null,accent,3)
  }
  if(id===2&&n===3 || id===5&&n===2){
    facade(-190,61,125);facade(85,75,93);
    for(let i=0;i<66;i++){
      const a=id===2?69-.62*i:64+Math.sin(i*.29)*2.1;
      const x=id===2?i*.36:-33;
      draw(`M${x-a} 0v-5q${a} -8 ${a*2} 0v5Z`,shade(a,id===2?blue:'#c79439'),i%4?ink:milk,1.35);
      for(let j=-7;j<=7;j++)disc(x+a*Math.sin(.19*j+.024*i),-4,1.2,rand()>.6?gold:blue);
      c.translate(0,-4.7)
    }
  }
  if(id===4&&n===2){
    facade(-66,59,180);facade(9,49,230);facade(73,60,241);facade(144,70,134);
    c.translate(-126,0);
    for(let j=0;j<25;j++){
      const a=Math.sqrt(1-((j-9)/17)**2)*73;
      draw(`M${-a} -${5*j}q${a} -21 ${2*a} 0v6q${-a} -21 ${-2*a} 0Z`,'#be6231',milk,1.7)
    }
  }
  if(id===4&&n===3){
    for(let j=0;j<2;j++){
      draw('M-225 -11H-98 Q-2 -170 103 -11H224V-41H121Q0 -225 -119 -41H-225Z',shade(220,blue),gold,3);
      for(let i=-20;i<=20;i++){
        const y=-43-Math.max(0,91-i*i*.64);
        draw(`M${i*11} ${y}v-16h11`,null,milk,2)
      }
      c.translate(0,13)
    }
  }
  if(id===6&&n===2){
    for(const x of [-24,9]){
      draw(`M${x} 0v-219q10 -42 17 0V0Z`,shade(38,gold),milk,2);
      for(let i=1;i<=17;i++)for(const k of [-1,1])
        draw(`M${x+8} ${-143-5*i}L${k*(34+10*i)} -47`,null,i%3?accent:milk,1.35);
    }
    draw('M-229 -49H229V-33H-229Z',ink,gold,3);
    for(let i=-222;i<=222;i+=7)disc(i,-53,2,milk)
  }
}
