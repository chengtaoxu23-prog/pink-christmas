export function composer({params,data,selection}){
 const editor=document.createElement('dialog');
 editor.id='compose';
 editor.innerHTML=`<form method="dialog">
 <header><h2>寄一束星光</h2><button aria-label="关闭">×</button></header>
 <label>写给<input name="who" maxlength="20" placeholder="最特别的你"></label>
 <label>想对你说<textarea name="words" rows="4" maxlength="200"></textarea></label>
 <label>落款<input name="signature" maxlength="20" placeholder="你的名字"></label>
 <label>随信照片 · 仅保存在文件里<input name="memory" type="file" accept="image/*"></label>
 <img hidden alt="照片预览"><button type="button" hidden id="remove-photo">移除照片</button>
 <footer><button type="button" id="save-star">保存礼物 HTML</button><button type="button" id="copy-star">复制链接</button></footer>
 <output>当前城市、主题、飘带和雪量会随礼物保存。拿到礼物的人都能看到留言。</output></form>`;
 document.body.append(editor);
 const f=editor.querySelector('form'), preview=f.querySelector('img'),status=f.querySelector('output'),save=f.querySelector('#save-star'),copy=f.querySelector('#copy-star'),remove=f.querySelector('#remove-photo');
 const file=location.protocol==='file:';
 if(file){document.body.classList.add('local-gift');copy.hidden=true}
 function photo(src){
   preview.hidden=remove.hidden=!src;
   if(src)preview.src=src;else preview.removeAttribute('src');
   copy.disabled=!!src;
 }
 f.elements.who.value=params.get('to')||'';
 f.elements.words.value=data.msg;
 f.elements.signature.value=data.from;
 const attached=document.querySelector('#keepsake').content;
 if(attached.startsWith('data:image/jpeg;base64,')){
  photo(attached);
  const pic=new Image();pic.alt='随信照片';pic.src=attached;
  document.querySelector('#night-letter p').before(pic);
 }
 const write=document.querySelector('.make-link');
 write.onclick=e=>{e.preventDefault();editor.showModal()};
 remove.onclick=()=>{photo('');f.elements.memory.value='';status.textContent='照片已移除。'};
 f.elements.memory.onchange=async e=>{
  const source=e.target.files[0];if(!source)return;
  save.disabled=copy.disabled=true;
  try{
   const img=await createImageBitmap(source),scale=Math.min(1,1440/Math.max(img.width,img.height));
   const c=document.createElement('canvas');c.width=Math.max(1,img.width*scale);c.height=Math.max(1,img.height*scale);
   c.getContext('2d').drawImage(img,0,0,c.width,c.height);img.close();
   photo(c.toDataURL('image/jpeg',.87));status.textContent='照片已放进信中。请保存 HTML，照片不会上传。';
  }catch{photo('');status.textContent='无法读取这张照片，试试 JPEG 或 PNG。'}finally{save.disabled=false}
 };
 function query(){
  const q=selection();
  for(const [name,field] of [['to','who'],['msg','words'],['from','signature']])q.set(name,f.elements[field].value.trim());
  return q.toString()
 }
 save.onclick=()=>{
  const html=globalThis.blankGift.replace(/<meta name="letter"[^>]*>/,'<meta name="letter" content="'+encodeURIComponent(query())+'">').replace(/<meta id="keepsake"[^>]*>/,'<meta id="keepsake" content="'+(preview.hidden?'':preview.src)+'">');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));a.download='迟到的星光.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  status.textContent='已请求下载。打开保存的文件即可预览。'
 };
 copy.onclick=async()=>{
   const url=new URL(location.href);url.search='';url.hash=query();
   try{await navigator.clipboard.writeText(url.href);status.textContent='已复制专属链接。打开链接即可读到留言。'}catch{status.textContent=url.href}
 };
}
