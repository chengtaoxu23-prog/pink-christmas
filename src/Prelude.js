// Rasterise the actual glyphs, then use that mask to place individual petals.
function lettering(name, host, reduced) {
  const canvas=document.createElement('canvas');
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  const font='bold 144px "Songti SC",serif';
  ctx.font=font;
  const lines=[''];
  for(const ch of name){
    if(ctx.measureText(lines.at(-1)+ch).width>1210)lines.push('');
    lines[lines.length-1]+=ch;
  }
  canvas.width=Math.ceil(Math.max(...lines.map(l=>ctx.measureText(l).width)))+36;
  canvas.height=lines.length*176+16;
  ctx.font=font;
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  ctx.fillStyle='#d26694';
  lines.forEach((l,i)=>ctx.fillText(l,canvas.width/2,96+i*176));
  const mask=ctx.getImageData(0,0,canvas.width,canvas.height).data;
  const petals=[];
  for(let y=0;y<canvas.height;y+=4)for(let x=0;x<canvas.width;x+=4){
    if(mask[4*(y*canvas.width+x)+3]<85)continue;
    const color=['#ffe6cd','#ffaccb','#fff6ee','#ffcfdb'][Math.floor(Math.random()*4)];
    petals.push({x,y,color,a:Math.random()*Math.PI,delay:Math.random()*.35});
  }
  const start=performance.now();
  function gather(now){
    const t=reduced?1:Math.min(1,(now-start)/1050);
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for(const {x,y,color,a,delay} of petals){
      const drift=(1-Math.max(0,(t-delay)/(1-delay)))**3;
      ctx.fillStyle=color;
      ctx.beginPath();
      ctx.ellipse(x+drift*120*Math.cos(a*4),y+drift*80*Math.sin(a*4),2.3,4.5,a+drift*5,0,Math.PI*2);
      ctx.fill();
    }
    if(t<1 && canvas.isConnected)requestAnimationFrame(gather);
  }
  requestAnimationFrame(gather);
  canvas.setAttribute('aria-label',name);
  host.append(canvas);
}

export async function showNote(data, reduced){
  const card=document.createElement('section');
  card.className='first-note';
  const paper=document.createElement('article');
  card.append(paper);
  lettering(data.to,paper,reduced);
  const msg=document.createElement('p');
  msg.textContent=data.msg;
  const sign=document.createElement('small');
  sign.textContent=data.from?'— '+data.from:'';
  const button=document.createElement('button');
  button.textContent='让花开成树  ✧';
  paper.append(msg,sign,button);
  document.body.append(card);
  button.focus({preventScroll:true});
  await new Promise(resolve=>{
    const timer=setTimeout(resolve,Math.max(4900,1000+data.msg.length*330));
    button.onclick=()=>{clearTimeout(timer);resolve()};
    card.onfocusin=()=>clearTimeout(timer);
    card.onscroll=()=>clearTimeout(timer);
  });
  if(!reduced)await card.animate([{opacity:1},{opacity:0}],{duration:420}).finished;
  card.remove();
}
