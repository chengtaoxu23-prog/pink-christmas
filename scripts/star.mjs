import {build} from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
const read=p=>fs.readFileSync(p,'utf8')
const uri=(p,t)=>'data:'+t+';base64,'+fs.readFileSync(p).toString('base64')
// Use the original module paths so unchanged dependencies resolve beside the originals.
const overrides={name:'starlight',setup(ctx){
 ctx.onLoad({filter:/[\\/]src[\\/].*\.(css|js)$/},({path:file})=>{
   const variant=path.resolve('starlight',path.relative(process.cwd(),file))
   if(fs.existsSync(variant))return {contents:read(variant),loader:path.extname(file).slice(1),resolveDir:path.dirname(file)}
 })
}}
const result=await build({plugins:[overrides],entryPoints:['src/main.js'],bundle:true,minify:true,write:false,outdir:'dist',format:'esm',loader:{'.woff2':'dataurl'},target:'es2022'})
const part=e=>result.outputFiles.find(f=>f.path.endsWith(e)).text
let source=read('index.html').replace('A LITTLE PINK CHRISTMAS','迟 到 的 星 光').replace('有一棵只为你亮的树。<br>拆开看看？','有一颗星星，在路上多走了一会儿。<br>今晚，它终于找到你了。').replace('一棵只为你亮的树','迟到的星光')
.replace('./favicon.svg',uri('favicon.svg','image/svg+xml')).replace("font-src 'self'","font-src 'self' data:").replace('<link rel="stylesheet" href="./assets/app.css">',()=>'<style>'+part('.css')+'</style>')
.replace('</body>','<nav id="night-nav"><button id="night-read">一封信</button><button id="night-tools" aria-expanded="false">探索</button></nav><dialog id="night-letter"><form method="dialog"><h2></h2><p></p><small></small><button>把信收好</button></form></dialog></body>')
source=source.replace('</head>','<meta name="letter" content=""><meta id="keepsake" content=""></head>')
source=source.replace('有一颗星星，在路上多走了一会儿。<br>今晚，它终于找到你了。','把手放在星光上。<br>这个冬夜，留给你。').replace('TAP TO UNWRAP <span>·</span> 轻触拆开','SILENT NIGHT <span>·</span> 平安夜').replace('A LITTLE PINK CHRISTMAS','迟到的星光')
fs.copyFileSync('starlight/share.jpg','docs/star.jpg')
source=source.replace('/pink-christmas/og.jpg','/pink-christmas/star.jpg')
 .replace('property="og:url" content="https://chengtaoxu23-prog.github.io/pink-christmas/"','property="og:url" content="https://chengtaoxu23-prog.github.io/pink-christmas/star.html"')
 .replaceAll('Merry Christmas · 一棵只为你亮的树','迟到的星光 · Merry Christmas')
const notices='Silent Night · Franz Gruber (1818). Public domain score, Hymnal and Order of Service, 1901, no. 29. https://hymnary.org/hymn/HOoS1901/29\n'+['third-party/three/LICENSE','third-party/cormorant-garamond/LICENSE','THIRD_PARTY_NOTICES.md'].map(read).join('\n').replaceAll('&','&amp;').replaceAll('<','&lt;')
source=source.replace('</body>',()=>'<pre hidden>'+notices+'</pre></body>')
{
 const imgs=Object.fromEntries(fs.readdirSync('assets/cities').filter(n=>n.endsWith('.jpg')).map(n=>['./assets/cities/'+n,uri('assets/cities/'+n,'image/jpeg')]))
 const js=('globalThis.blankGift="<!doctype html>"+document.documentElement.outerHTML;globalThis.stills='+JSON.stringify(imgs)+';'+part('.js')).replace(/<\/script/gi,'<\\/script')
 const hash=createHash('sha256').update(js).digest('base64')
 let html=source.replace("script-src 'self'", "script-src 'self' 'sha256-"+hash+"'").replace('<script type="module" src="./assets/app.js"></script>',()=>'<script type="module">'+js+'</script>')
 fs.writeFileSync('docs/star.html',html)
 if(process.env.GIFT_OUT) fs.writeFileSync(process.env.GIFT_OUT,html)
}
