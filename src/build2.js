const fs=require('fs');const d=process.argv[2],out=process.argv[3];
const rd=f=>fs.readFileSync(d+'/'+f,'utf8');
let t=rd('template_fr.html');
const data=rd('data_fr.js'),how=rd('how_fr.js'),src=rd('src.js'),prof=rd('profile.js'),upd=rd('upd_nov27.js'),upd2=rd('upd_2026-11-30.js'),upd3=rd('upd_2026-12-03.js'),upd4=rd('upd_2026-12-07.js'),upd5=rd('upd_2026-12-10.js'),upd6=rd('upd_2026-12-14.js'),upd7=rd('upd_2026-12-17.js'),upd8=rd('upd_2026-12-21.js'),upd9=rd('upd_2026-12-24.js'),app=rd('app.js');
const D=new Function(data+how+src+prof+upd+upd2+upd3+upd4+upd5+upd6+upd7+upd8+upd9+";return {C,BLOCS,THEMES,DELIVERY,DSRC,srcFor,HOW,PROFILE,POS,QUESTIONS};")();
const esc=s=>String(s).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
const bt=s0=>{let s=s0.split("@@")[0],n=s.startsWith("¤");if(n)s=s.slice(1);return (s.endsWith("§")?esc(s.slice(0,-1))+' <span class="old">2022</span>':esc(s))+(n?' <span class="new">Nouveau</span>':'')};
let st='<div class="static"><p class="intro">Fiches complètes de tous les candidats.</p>';
for(const c of D.C){const dl=D.DELIVERY[c.id],pr=D.PROFILE[c.id];
 st+=`<section><div class="prof-head"><span class="bloc">${D.BLOCS[c.b].n}</span><h2>${esc(c.n)}</h2><span class="party">${esc(c.p)} · né(e) en ${pr.born} · ${esc(pr.role)}</span><p>${esc(c.line)}</p></div>`;
 st+=`<div class="qa">${D.QUESTIONS.map(q=>{const [ci,det]=D.POS[c.id][q.k];return `<div><span class="q">${esc(q.q)}</span><span class="a"><b>${esc(q.cats[ci])}</b>${det?`<span>${esc(det)}</span>`:''}</span></div>`}).join('')}</div>`;
 st+=`<div class="deliv" style="margin-top:14px"><div class="label">Gouverner et financer · ${dl.s}</div><div class="dl"><p>${esc(dl.d)}</p><a class="src" href="${esc(D.DSRC[c.id])}" target="_blank" rel="noopener">+</a></div></div>`;
 for(const [k,lab] of D.THEMES){const a=c.t[k],h=(D.HOW[c.id]||{})[k]||{};
  st+=`<details class="theme" open><summary>${lab}</summary><div class="body">`+(a?`<ul class="m">${a.map((s,i)=>{const u=D.srcFor(c.id,k,s);return `<li><span class="ptxt">${bt(s)}${h[i]?`<span class="howbody"><b>Mise en œuvre</b>${esc(h[i])}</span>`:''}</span>${u?`<a class="src" href="${esc(u)}" target="_blank" rel="noopener">+</a>`:''}</li>`}).join('')}</ul>`:'<p class="none">Pas de position documentée à ce jour.</p>')+'</div></details>';}
 st+=`<ol class="tl" style="margin-top:14px">${pr.path.map(([y,x])=>`<li><time>${esc(y)}</time>${esc(x)}</li>`).join('')}</ol></section>`;}
st+='</div>';
t=t.replace('/*DATA*/',data).replace('/*HOW*/',how).replace('/*SRC*/',src).replace('/*PROFILE*/',prof+'\n'+upd+'\n'+upd2+'\n'+upd3+'\n'+upd4+'\n'+upd5+'\n'+upd6+'\n'+upd7+'\n'+upd8+'\n'+upd9).replace('/*APP*/',app).replace('<!--STATIC-->',st);
fs.writeFileSync(out,t);
fs.writeFileSync(d+'/check.js',t.slice(t.indexOf('<script>')+8,t.lastIndexOf('</script>')));
console.log('bytes',t.length);
