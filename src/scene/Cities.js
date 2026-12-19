import * as T from 'three';

export const cities=['星野','北京','上海','南京','杭州','深圳','香港'];
// Painted at the horizon in two banks to keep a clear opening around the tree.
export function skyline(){
  const canvas=document.createElement('canvas');
  canvas.width=3072;canvas.height=1024;
  const c=canvas.getContext('2d'),texture=new T.CanvasTexture(canvas);
  texture.colorSpace=T.SRGBColorSpace;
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
  function bank(id,right){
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
    if(id===1){
      if(right){pagoda(0,2,155,45);pagoda(-182,1,68,32);pagoda(182,1,68,32)}
      else{pagoda(0,3,127,53);line('M-145 0H145M-130 -10H130',gold,6)}
    }
    if(id===2){
      if(right){tower(-55,61,228,blue,42);tower(32,65,185,gold);line('M-48 -209h46l-8 24h-29Z',blue,3)}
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
    if(id===3){if(right)bridge();else{pagoda(0,7,66,30);pagoda(-137,1,84,32);pagoda(135,1,75,32)}}
    if(id===4){if(right){bridge();pagoda(0,1,38,22)}else{pagoda(-38,5,76,36);glow(112,-177,85,'#ffeaba');dot(112,-177,34,'#fff3d5')}}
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
    for(let i=0;i<110;i++){const x=rand()*1100-550,y=-rand()*14;dot(x,y,.8+rand()*1.6);if(rand()>.7)glow(x,y,6,gold)}
  }
  let previous;
  function update(id,narrow){
    const key=id+'-'+narrow;
    if(previous===key)return;
    previous=key;state=975;
    c.shadowBlur=narrow?3:0;c.shadowColor='#fcbb82';
    c.clearRect(0,0,3072,1024);
    if(id)for(const right of [false,true]){
      c.save();c.translate((right?(narrow?.88:.83):(narrow?.12:.19))*3072,754);
      c.scale(narrow?1.55:1.38,narrow?.39:.71);bank(id,right);c.restore()
    }
    texture.needsUpdate=true;
  }
  return {texture,update};
}
