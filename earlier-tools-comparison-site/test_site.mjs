import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm';
const root='public'; const files=[]; (function w(d){for(const f of fs.readdirSync(d)){const p=path.join(d,f);fs.statSync(p).isDirectory()?w(p):files.push(p)}})(root);
const set=new Set(files.map(f=>'/'+path.relative(root,f))); let bad=[],refs=0,ld=0,ldbad=0,noCanon=[],noOg=[];
for(const f of files.filter(f=>f.endsWith('.html'))){const h=fs.readFileSync(f,'utf8');
 for(const m of h.matchAll(/(?:href|src)="(\/[^"#]*)"/g)){refs++;if(m[1]!=='/'&&!set.has(m[1]))bad.push(f+' -> '+m[1])}
 for(const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)){ld++;try{JSON.parse(m[1])}catch{ldbad++}}
 if(!/rel="canonical"/.test(h)&&!f.endsWith('404.html'))noCanon.push(f); if(!/og:image/.test(h))noOg.push(f);
 if(/<h1/.test(h)===false)bad.push('no h1 '+f);}
console.log('files',files.length,'refs',refs,'broken',bad.length,bad.slice(0,5),'jsonld',ld,'invalid',ldbad,'noCanon',noCanon.length,'noOg',noOg.length);
// functional test of tool scripts with a stub DOM
function mkdom(vals){const els={};const mk=(id)=>{const e={id,value:vals[id]??'',textContent:'',children:[],className:'',style:{},appendChild(c){this.children.push(c);return c},addEventListener(){},set oninput(f){},set onclick(f){},set onchange(f){}};return e};
 return {getElementById:(id)=>els[id]||(els[id]=mk(id)),createElement:()=>mk('x'),createTextNode:(t)=>({t}),els}}
for(const [file,vals,check] of [
 ['public/tools/invoice-generator.html',{from:'A',to:'B',no:'1',date:'2026-12-01',due:'2026-12-15',notes:'n',disc:'50',tax:'10',cur:'$'},(d)=>d.els.pv_sub.textContent==='850.00'&&d.els.pv_tax.textContent==='80.00'&&d.els.pv_tot.textContent==='880.00'],
 ['public/tools/stack-cost-calculator.html',{},(d)=>d.els.mo.textContent==='35.00'&&d.els.yr.textContent==='420.00']]){
 const h=fs.readFileSync(file,'utf8'); const js=h.match(/<script>([\s\S]*?)<\/script>/)[1]; const d=mkdom(vals);
 const ctx={document:d,window:{print(){}},Date,Math,parseFloat,isNaN,String,Number,console}; vm.createContext(ctx);
 try{vm.runInContext(js,ctx);console.log(file,check(d)?'PASS':'FAIL',d.els.pv_sub?.textContent,d.els.pv_tot?.textContent,d.els.mo?.textContent)}catch(e){console.log(file,'ERROR',e.message)}}
