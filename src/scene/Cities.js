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
      c.scale(narrow?1.6:1.43,narrow?.36:.72);bank(id,right);c.restore()
    }
    if(id){
      // Break architectural contours into individual points of light.
      const px=c.getImageData(0,0,3072,1024);
      for(let y=280;y<775;y++)for(let x=0;x<3072;x++){
        const i=(3072*y+x)*4;
        if(!px.data[i+3])continue;
        const strength=.47+.52*rand();
        px.data[i+3]*=strength;
        if(px.data[i]>120&&rand()<.055){
          px.data[i]=255;px.data[i+1]=234;px.data[i+2]=211;px.data[i+3]=255
        }
      }
      c.putImageData(px,0,0);
    }
    texture.needsUpdate=true;
  }
  return {texture,update};
}
