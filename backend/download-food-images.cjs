// Node 18+ | Place in backend alongside server.js. No npm install needed.
const fs = require('node:fs');
const path = require('node:path');
const wait = ms => new Promise(r => setTimeout(r,ms));
const dir = path.resolve(__dirname,'../frontend/src/assets/images/food');
const file = name => path.join(dir,name);
const agent = 'SaffronKitchenMenu/1.0 (local development; Wikimedia Commons menu photo review)';
const escape = s => String(s ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
async function get(url) {
  const r = await fetch(url,{headers:{'User-Agent':agent}, signal:AbortSignal.timeout(20000)});
  if (!r.ok) throw Error('HTTP '+r.status+' from '+new URL(url).hostname);
  return r;
}
async function photo(name) {
  const q = new URLSearchParams({action:'query',format:'json',formatversion:'2',
    generator:'search',gsrnamespace:'6',gsrsearch:'"'+name+'" filetype:bitmap',
    gsrlimit:'8',prop:'imageinfo',iiprop:'url|mime|extmetadata|size',iiurlwidth:'960'});
  const data = await (await get('https://commons.wikimedia.org/w/api.php?'+q)).json();
  if(data.error) throw Error(data.error.info);
  const pages = data.query?.pages || [];
  for(const p of pages.sort((a,b)=>a.index-b.index)){
    const info = p.imageinfo?.[0];
    if(info?.mime !== 'image/jpeg' || info.width < 350) continue;
    const meta = key => info.extmetadata?.[key]?.value?.replace(/<[^>]*>/g,'').trim() || '';
    const license = meta('LicenseShortName');
    const author = meta('Artist');
    if(!/^(CC BY(-SA)? [1-4]\.0|CC0( 1.0)?|Public domain)$/i.test(license) || !author) continue;
    const url = info.thumburl || info.url;
    if(!url?.startsWith('https://upload.wikimedia.org/') || (!info.thumburl && info.size > 6000000)) continue;
    const response = await get(url);
    if(!response.headers.get('content-type')?.startsWith('image/jpeg')) continue;
    const bytes = Buffer.from(await response.arrayBuffer());
    if(bytes.length>6000000 || bytes.readUInt16BE(0)!==0xffd8 || bytes.readUInt16BE(bytes.length-2)!==0xffd9) continue;
    return {bytes,credit:{title:p.title,author,license,licenseURL:meta('LicenseUrl'),
      source:'https://commons.wikimedia.org/wiki/'+encodeURIComponent(p.title.replaceAll(' ','_')),
      size:info.thumburl?'Wikimedia thumbnail':'Original'}};
  }
}
async function main(){
  if(!fs.existsSync(path.resolve(__dirname,'../frontend/src'))) throw Error('Place this file in restaurant/backend next to server.js.');
  const result = await (await get('http://127.0.0.1:5000/api/foods/1')).json();
  if(!result.success || !Array.isArray(result.data) || !result.data.length) throw Error('No foods returned. Check the menu API.');
  fs.mkdirSync(dir,{recursive:true});
  if(!fs.existsSync(file('fallback.svg'))) fs.writeFileSync(file('fallback.svg'),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400"><rect width="600" height="400" fill="#fff3dc"/><g stroke="#a84417" stroke-width="8" fill="none" stroke-linecap="round"><path d="M196 181h208a104 90 0 0 1-208 0M240 274h120M247 147q18-19 0-38t0-38M300 147q18-19 0-38t0-38M353 147q18-19 0-38t0-38"/></g><text x="300" y="344" text-anchor="middle" font-size="32" font-family="Georgia" fill="#67361f">Saffron Kitchen</text></svg>`);
  const db = file('photo-credits.json');
  const credits = fs.existsSync(db)?JSON.parse(fs.readFileSync(db,'utf8')):{};
  let added=0, existing=0, stop=false;
  const cards=[];
  for(const row of result.data){
    const name = row.food_name;
    const key = /^assets\/images\/food\/([a-z0-9_-]+\.jpg)$/i.exec(row.image_url)?.[1];
    let status='Check database image path';
    if(key){
      if(fs.existsSync(file(key))) {existing++;status='Existing file';}
      else if(stop) status='Retry later';
      else {
        try{
          const match = await photo(name);
          if(match){
            fs.writeFileSync(file(key),match.bytes,{flag:'wx'});
            credits[key]=match.credit;
            fs.writeFileSync(db,JSON.stringify(credits,null,2));
            added++; status='Downloaded • review match';
          } else status='No suitable JPEG';
        }catch(e){
          status=e.message;
          if(/HTTP (429|403)/.test(status)) stop=true;
        }
        await wait(1300);
      }
    }
    console.log(name+' — '+status);
    const ok = key && fs.existsSync(file(key));
    const c = ok && credits[key];
    cards.push('<article><img src="'+(ok?key:'fallback.svg')+'"><h2>'+escape(name)+'</h2>'+escape(status)+'<p>'+escape(key || row.image_url)+'</p>'+(c?'<p>'+escape(c.title)+' • '+escape(c.author)+' • '+escape(c.license)+' • '+escape(c.size)+'</p><p>'+escape(c.source)+'</p>'+escape(c.licenseURL):'')+'</article>');
  }
  fs.writeFileSync(file('review.html'), '<!doctype html><meta charset="utf-8"><title>Menu photo review and credits</title><style>body{font:16px system-ui;background:#fff5e5;margin:4%}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:18px}article{background:white;padding:15px;overflow-wrap:anywhere}img{width:100%;height:220px;object-fit:contain}h2{font-size:19px}</style><h1>Menu photo review and credits</h1><p>Check each match and license before publishing.</p><main>'+cards.join('')+'</main>');
  console.log({added,existing,missing:result.data.length-added-existing});
  console.log('Open '+file('review.html'));
}
main().catch(e=>{console.error(e.message,e.cause?.message || '');process.exitCode=1;});
