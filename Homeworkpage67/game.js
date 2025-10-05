const SAVE_KEY='cc_save_v3_3';
let state={cookies:0,cps:0,bakeryName:'My Bakery',bakeryColor:'#6b3e00',version:'v3.3'};
function save(){localStorage.setItem(SAVE_KEY,JSON.stringify(state));}
function load(){const s=localStorage.getItem(SAVE_KEY);if(s){Object.assign(state,JSON.parse(s));}render();}
function render(){document.getElementById('cookies').textContent=state.cookies+' cookies';
 document.getElementById('cps').textContent=state.cps+' cps';
 document.getElementById('bakery-name').textContent=state.bakeryName;
 document.getElementById('bakery-name').style.color=state.bakeryColor;
 document.getElementById('versionFooter').textContent='Current Version: '+state.version;}
document.addEventListener('DOMContentLoaded',()=>{
 document.getElementById('big-cookie').addEventListener('click',()=>{state.cookies++;save();render();});
 document.getElementById('export').addEventListener('click',()=>navigator.clipboard.writeText(JSON.stringify(state)));
 document.getElementById('import').addEventListener('click',()=>{const s=prompt('Paste save');if(s){Object.assign(state,JSON.parse(s));save();render();}});
 document.getElementById('download-save').addEventListener('click',()=>{const blob=new Blob([JSON.stringify(state)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='cc_save.json';a.click();});
 document.getElementById('reset').addEventListener('click',()=>{if(confirm('Reset?')){localStorage.removeItem(SAVE_KEY);location.reload();}});
 document.getElementById('open-changelog').addEventListener('click',()=>loadChangelog(true));
 load();loadChangelog(false);
});
async function loadChangelog(show){try{const r=await fetch('changelog.json');const d=await r.json();let c=document.getElementById('changelogContent');c.innerHTML='';for(let v of Object.keys(d).reverse()){let e=document.createElement('div');e.innerHTML='<h4>'+v+' - '+d[v].title+'</h4>';let ul=document.createElement('ul');d[v].changes.forEach(ch=>{let li=document.createElement('li');li.textContent=ch;ul.appendChild(li);});e.appendChild(ul);c.appendChild(e);}if(show){document.getElementById('changelog-modal').classList.remove('hidden');document.getElementById('changelog-close').onclick=()=>document.getElementById('changelog-modal').classList.add('hidden');}}catch(e){console.error(e);}}
