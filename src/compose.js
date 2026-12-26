import {cities} from './scene/Atlas.js';
export function composer({params,data,selection,photos,night,scene}){
 const file=location.protocol==='file:';
 if(file)document.body.classList.add('local-gift');
 if(params.get('sealed')==='1')return;
 const editor=document.createElement('dialog');
 editor.id='compose';
 editor.innerHTML=`<form method="dialog">
 <header><h2>寄一束星光</h2><button aria-label="关闭">×</button></header>
 <div class="ink-row"><label>写给<input name="who" maxlength="20" placeholder="最特别的你"></label>
 <label>落款<input name="signature" maxlength="20" placeholder="你的名字"></label></div>
 <label>第一封信<textarea name="words" rows="3" maxlength="200"></textarea></label>
 <label>树下最后的礼物<textarea name="last" rows="3" maxlength="240"></textarea></label>
 <details open><summary>布置夜景</summary>
 <label>主题</label><div id="inks"></div>
 <label>城市</label><div id="towns"></div>
 <label>树的大小 <span id="percent"></span><input name="size" type="range" min="75" max="118" step="1"></label>
 <label>雪量</label><div id="snows"></div>
 <label class="music-choice"><input type="checkbox" name="music"> 拆礼物时播放《平安夜》</label></details>
 <label class="image-select">挂上照片 · 最多 7 张<input name="memory" type="file" multiple accept="image/*"></label>
 <div id="portraits"></div>
 <output>照片只保存在 HTML 中。拿到文件或链接的人都能读到信。</output>
 <footer><button type="button" id="save-star">保存礼物 HTML</button><button type="button" id="copy-star">复制链接</button></footer></form>`;
 document.body.append(editor);
 const f=editor.querySelector('form'),get=id=>editor.querySelector('#'+id),status=f.querySelector('output'),save=get('save-star'),copy=get('copy-star'),field=f.elements;
 copy.hidden=file;
 field.who.value=params.get('to')||'';field.words.value=data.msg;field.signature.value=data.from;
 field.last.value=params.get('last')||'我把最后一盏灯留给了你。\n\n希望明年的这个时候，我们还能坐在一起，说说这一年里发生的小事。';
 field.music.checked=params.get('music')!=='0';
 const selected={};
 const choices=[['inks',['樱雪','鎏金','焰火','经典绿','星钻'],'sky'],['towns',cities,'city'],['snows',['无雪','轻雪','盛雪','暴雪'],'snow']];
 function choose(id,i){selected[id]=i;Array.from(get(id).children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j))}
 for(const [id,names] of choices) names.forEach((name,i)=>{
   const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=()=>choose(id,i);get(id).append(b)
 });
 field.size.oninput=()=>{get('percent').textContent=field.size.value+'%';night.setSize(field.size.value)};
 const cards=photos.map((src,i)=>({src,text:params.get('caption'+i)||''}));
 function mount(){
   get('portraits').replaceChildren();
   for(const card of cards){
    const row=document.createElement('div'),img=new Image(),caption=document.createElement('input'),del=document.createElement('button');
    img.src=card.src;img.alt='随信照片';caption.placeholder='照片上的一句话';caption.maxLength=75;caption.value=card.text;caption.oninput=()=>card.text=caption.value;
    del.textContent='移除';del.type='button';del.onclick=()=>{cards.splice(cards.indexOf(card),1);mount()};
    row.append(img,caption,del);get('portraits').append(row)
   }
   copy.disabled=!!cards.length;
   status.textContent=cards.length?'已放入 '+cards.length+' 张照片。请保存 HTML，照片不会上传。':'拿到文件或链接的人都能读到信。';
 }
 async function resize(file){
   const url=URL.createObjectURL(file);
   try{
     const image=new Image();image.src=url;await image.decode();
     const k=Math.min(1,1440/Math.max(image.naturalWidth,image.naturalHeight));
     const c=document.createElement('canvas');c.width=Math.max(1,image.naturalWidth*k);c.height=Math.max(1,image.naturalHeight*k);
     const ctx=c.getContext('2d');ctx.fillStyle='#171523';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(image,0,0,c.width,c.height);
     return c.toDataURL('image/jpeg',.87)
   }finally{URL.revokeObjectURL(url)}
 }
 field.memory.onchange=async e=>{
  save.disabled=copy.disabled=field.memory.disabled=true;
  let errors=0;
  try{
   for(const source of Array.from(e.target.files)){
     if(cards.length>=7){errors++;continue}
     try{cards.push({src:await resize(source),text:''})}catch{errors++}
   }
  }finally{
   field.memory.value='';save.disabled=field.memory.disabled=false;mount();
   if(errors)status.textContent+=' 有 '+errors+' 张超出上限或无法读取。'
  }
 };
 function query(){
  const q=selection();
  q.set('sealed','1');q.set('music',field.music.checked?'1':'0');q.set('size',field.size.value);
  for(const [id,names,key] of choices)q.set(key,key==='city'?names[selected[id]]:selected[id]);
  for(const [name,key] of [['to','who'],['msg','words'],['from','signature'],['last','last']])q.set(name,field[key].value.trim());
  cards.forEach((card,i)=>q.set('caption'+i,card.text));
  return q.toString()
 }
 save.onclick=()=>{
  if(save.disabled)return;
  const html=globalThis.blankGift.replace(/<meta name="letter"[^>]*>/,'<meta name="letter" content="'+encodeURIComponent(query())+'">').replace(/<meta id="keepsake"[^>]*>/,'<meta id="keepsake" content="'+cards.map(c=>c.src).join('|')+'">');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));a.download='迟到的星光.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  status.textContent='已请求下载。打开保存的文件即可预览。'
 };
 copy.onclick=async()=>{
   const url=new URL(location.href);url.search='';url.hash=query();
   try{await navigator.clipboard.writeText(url.href);status.textContent='已复制专属链接。打开链接即可读到留言。'}catch{status.textContent=url.href}
 };
 function open(){
  choose('inks',scene.theme||0);choose('towns',scene.city||0);choose('snows',scene.snowLevel??2);
  field.size.value=scene.giftSize||100;field.size.oninput();mount();editor.showModal()
 }
 document.querySelector('.make-link').onclick=e=>{e.preventDefault();open()};
 if(params.has('make'))open();
}
