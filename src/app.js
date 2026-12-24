const state={view:"cands",bloc:null,sort:"spectrum",follow:false,theme:"energy",a:"glucksmann",b:"philippe",open:null,q:"ret",pmode:"groups"};
const ACTIVE=C.filter(c=>!c.out),OUT=C.filter(c=>c.out);
let starred=new Set();
try{starred=new Set(JSON.parse(localStorage.getItem("p27stars")||"[]"))}catch(e){}
const saveStars=()=>{try{localStorage.setItem("p27stars",JSON.stringify([...starred]))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
const col=c=>`--c:var(${BLOCS[c.b].c})`;
const cById=id=>C.find(c=>c.id===id);
const pollOf=c=>(POLLOF[c.id]||{}).avg??null;
const num=v=>(Math.round(v*10)/10).toFixed(1).replace(".",",").replace(",0","");
const num1=v=>v.toFixed(1).replace(".",",");
const fmt=v=>v==null?"—":num1(v)+" %";
const stClass=s=>s==="Chiffré"?"ok":s==="Partiellement chiffré"?"part":"";
const S=40;
const MO={janv:0,"févr":1,mars:2,avr:3,mai:4,juin:5,juil:6,"août":7,sept:8,oct:9,nov:10,"déc":11};
function dval(s){const m=String(s).match(/(\d+)(?:er)?(?:–\d+)?\s+([a-zéû]+)\.?\s+(\d{4})/i);return m&&MO[m[2]]!=null?new Date(+m[3],MO[m[2]],+m[1]).getTime():0}
function delta(d){if(d==null)return "";const s=d>0?"▲ ":d<0?"▼ ":"= ";return `<span class="delta ${d>0?"up":d<0?"down":""}">${s}${num1(Math.abs(d))}</span>`}
function rangeBar(p){if(!p)return "";return `<div class="range"><i style="left:${p.lo/S*100}%;width:${Math.max((p.hi-p.lo)/S*100,.6)}%"></i><em style="left:${p.avg/S*100}%"></em></div>`}
function parseB(s0){let s=s0,u=null,n=false;const at=s.indexOf("@@");if(at>=0){u=s.slice(at+2);s=s.slice(0,at)}if(s.startsWith("¤")){n=true;s=s.slice(1)}return {s,u,n}}
function bulletText(s0){const {s,n}=parseB(s0);return (s.endsWith("§")?`${esc(s.slice(0,-1))}<span class="old">2022</span>`:esc(s))+(n?`<span class="new">Nouveau</span>`:"")}
function plus(u){return u?`<a class="src" href="${esc(u)}" target="_blank" rel="noopener" title="Source : ${esc(host(u))}" aria-label="Ouvrir la source (${esc(host(u))})">+</a>`:""}
function list(c,k){
  if(k==="__all__"){const ks=Object.keys(c.t).filter(x=>c.t[x]&&c.t[x].length);return ks.length?ks.map(x=>list(c,x)).join(""):`<p class="none">Pas encore de mesures publiées.</p>`}
  const a=c.t[k];if(!a||!a.length)return `<p class="none">Pas de position documentée à ce jour.</p>`;
  const h=(HOW[c.id]||{})[k]||{};
  return `<ul class="m" style="${col(c)}">${a.map((s,i)=>`<li>${h[i]?`<details class="how ptxt"><summary>${bulletText(s)}<span class="howtag">Comment</span></summary><div class="howbody"><b>Mise en œuvre</b>${esc(h[i])}</div></details>`:`<span class="ptxt">${bulletText(s)}</span>`}${plus(srcFor(c.id,k,s))}</li>`).join("")}</ul>`;
}
const countNew=c=>Object.values(c.t).reduce((n,a)=>n+(a||[]).filter(s=>s.startsWith("¤")).length,0);
// en-tête : compte à rebours et bandeau d'actualité
(function(){
  const now=new Date(),iso=["2027-03-05T18:00:00+01:00","2027-04-11T08:00:00+02:00","2027-04-25T08:00:00+02:00"];
  document.querySelectorAll("#dates .date").forEach((el,i)=>{const d=Math.ceil((new Date(iso[i])-now)/864e5);if(d>0)el.insertAdjacentHTML("beforeend",`<span class="cd">J−${d}</span>`)});
  const j=Math.ceil((new Date(iso[1])-now)/864e5),jd=document.getElementById("jday");if(jd&&j>0)jd.innerHTML=`<b>J−${j}</b><span>avant le 1er tour</span>`;
  const items=[];Object.entries(NEWS).forEach(([id,l])=>l.forEach(([d,t])=>{if(!/^À venir/.test(t))items.push([dval(d),d,id,t])}));
  items.sort((a,b)=>b[0]-a[0]);
  const one=items.slice(0,10).map(([,d,id,t])=>{const c=cById(id);return `<button class="tk-item" data-open="${id}" style="${col(c)}"><span class="dot"></span><b>${esc(c.n)}</b> ${esc(t)} <time>${esc(d.replace(/ 2026$/,""))}</time></button>`}).join("");
  const tk=document.getElementById("ticker");if(tk)tk.innerHTML=`<span class="tk-label">À la une</span><div class="tk-track"><div class="tk-move">${one}<span aria-hidden="true" class="tk-dup">${one}</span></div></div>`;
})();
function render(){
  document.querySelectorAll("nav.tabs button").forEach(b=>b.setAttribute("aria-selected",b.dataset.v===state.view));
  const v=document.getElementById("view");
  v.innerHTML=state.view==="cands"?(state.open?profile():cands()):state.view==="pos"?positions():state.view==="issues"?issues():state.view==="compare"?compare():polls();
}
function blocChips(){
  return `<div class="scroller"><button class="chip" data-bloc="" aria-pressed="${!state.bloc}">Tous</button>`+
   Object.entries(BLOCS).map(([k,b])=>`<button class="chip" data-bloc="${k}" aria-pressed="${state.bloc===k}"><span class="dot" style="--c:var(${b.c})"></span>${b.n}</button>`).join("")+
   `<button class="chip" data-follow aria-pressed="${state.follow}">★ Suivis (${starred.size})</button></div>`;
}
function filtered(){
  let l=ACTIVE.filter(c=>(!state.bloc||c.b===state.bloc)&&(!state.follow||starred.has(c.id)));
  if(state.sort==="poll")l=[...l].sort((a,b)=>(pollOf(b)??-1)-(pollOf(a)??-1));
  return l;
}
function h2(t,sub){return `<h2 class="sec"><span>${t}</span>${sub?`<small>${sub}</small>`:""}</h2>`}
function topBars(){
  const top=ACTIVE.filter(c=>pollOf(c)!=null).sort((a,b)=>pollOf(b)-pollOf(a)).slice(0,5);
  return `<section class="scoreboard"><div class="sb-head"><span class="sb-title">Le rapport de force</span><button class="sb-more" data-v="polls">Tous les sondages →</button></div>
   ${top.map((c,i)=>`<button class="sb-row" data-open="${c.id}" style="${col(c)}"><span class="sb-rank">${i+1}</span><span class="sb-name">${esc(c.n)}</span><span class="sb-bar"><i style="width:${pollOf(c)/S*100}%"></i></span><span class="sb-val">${num1(pollOf(c))}<small>%</small></span></button>`).join("")}
   <p class="sb-note">Moyenne des ${NOVP.length} sondages publiés du 4 au 17 décembre. Derniers en date : Ifop-Fiducial pour LCI, Le Figaro et Sud Radio (17 déc.), Le Pen 31,5 %, Mélenchon 19 %, Lisnard 17 %, Glucksmann 11,5 %, Philippe 6 % ; YouGov pour Le HuffPost (17 déc.), Le Pen 31 %, Mélenchon et Lisnard 15 %.</p></section>`;
}
function cands(){
  const l=filtered();
  return `${!state.bloc&&!state.follow?topBars():""}${h2("Les candidats",`${ACTIVE.length} en lice · mis à jour le ${UPDATED}`)}
  ${blocChips()}
  <div class="bar"><span class="count">${l.length} candidat${l.length>1?"s":""} · touchez une carte pour la fiche</span>
   <div class="seg"><button data-sort="spectrum" aria-pressed="${state.sort==="spectrum"}">Gauche → droite</button><button data-sort="poll" aria-pressed="${state.sort==="poll"}">Par sondage</button></div></div>
  <div class="list">${l.length?l.map(c=>{const p=pollOf(c),d=DELIVERY[c.id],nn=countNew(c);return `<div class="row-c" tabindex="0" role="button" data-open="${c.id}" style="${col(c)}">
     <span class="bloc">${BLOCS[c.b].n}${c.isNew?`<span class="flag">Nouveau candidat</span>`:nn?`<span class="flag soft">${nn} nouveauté${nn>1?"s":""}</span>`:""}</span>
     <h3>${esc(c.n)}</h3>
     <span class="pnum${p==null?" na":""}">${p==null?"—":num1(p)}${p!=null?"<small>%</small>":""}</span>
     <button class="star" data-star="${c.id}" aria-pressed="${starred.has(c.id)}" aria-label="Suivre ${esc(c.n)}">${starred.has(c.id)?"★":"☆"}</button>
     <span class="party">${esc(c.p)}</span>
     <div class="meta"><div class="pbar"><i style="width:${p?Math.min(p/S*100,100):0}%"></i></div><span class="status ${stClass(d.s)}">${d.s}</span></div></div>`}).join(""):`<p class="none">Aucun candidat ici. Touchez ☆ pour suivre un candidat.</p>`}</div>
  ${OUT.length&&!state.bloc&&!state.follow?`<div class="withdrawn"><span class="label">Retirés</span>${OUT.map(c=>`<button data-open="${c.id}">${esc(c.n)} <small>${esc(c.out)}</small></button>`).join("")}</div>`:""}
  <p class="others"><b>Également déclarés, pas encore couverts :</b> ${OTHERS2}. Le site presidentielle-2027.com recense 36 personnalités au 24 novembre.</p>
  <p class="note">Pourcentage : moyenne des sondages publiés du 4 au 17 déc. pour les sept premiers ; moyenne France-Vote au 10 novembre pour les autres. L'étiquette indique jusqu'où le programme est chiffré. <span class="new">Nouveau</span> signale une mesure ajoutée depuis le 13 décembre.</p>`;
}
const SECS=[["essentiel","L'essentiel"],["positions","Positions"],["programme","Programme"],["financement","Financement"],["parcours","Parcours"],["actualite","Actualité"]];
function profile(){
  const c=cById(state.open),d=DELIVERY[c.id],pr=PROFILE[c.id],p=POLLOF[c.id],pos=POS[c.id],news=NEWS[c.id]||[];
  const ring=c.out?C:ACTIVE,i=ring.indexOf(c),prev=ring[(i-1+ring.length)%ring.length],next=ring[(i+1)%ring.length];
  const answered=QUESTIONS.filter(q=>!/Non précisé/.test(q.cats[pos[q.k][0]])).length;
  const fem=["arthaud","tondelier","lepen"].includes(c.id);
  return `<button class="back" data-back>← Tous les candidats</button>
  ${c.out?`<div class="outbanner">Candidature retirée le ${esc(c.out)}. Fiche conservée pour mémoire.</div>`:""}
  <div class="prof-head" style="${col(c)}">
   <div class="lower3"><span class="bloc">${BLOCS[c.b].n}</span><h2>${esc(c.n)}</h2><span class="party">${esc(c.p)}</span></div>
   ${p?`<div class="bigpoll"><b>${num1(p.avg)}<small>%</small></b><span>moyenne ${delta(p.d)}</span></div>`:""}
  </div>
  <p class="lede">${esc(c.line)}</p>
  <dl class="fiche">
    <div><dt>Né${fem?"e":""} en</dt><dd><b>${pr.born}</b></dd></div>
    <div><dt>Candidature</dt><dd>${esc(c.facts[0])}</dd></div>
    <div><dt>Sondages</dt><dd>${p?`<div style="${col(c)}">${rangeBar(p)}</div><span class="party">${p.n>1?`${p.n} sondages, de ${num1(p.lo)} à ${num1(p.hi)} %`:"1 sondage"}</span>`:`<span class="party">pas de moyenne</span>`}</dd></div>
    <div><dt>Chiffrage</dt><dd><span class="status ${stClass(d.s)}">${d.s}</span></dd></div>
    <div class="wide"><dt>Fonction actuelle</dt><dd>${esc(pr.role)}</dd></div>
    <div class="wide"><dt>Présidentielles passées</dt><dd>${pr.prev.length?pr.prev.map(([y,r])=>`${y} : <b class="sm">${r}</b>`).join(" · "):"Première candidature"}</dd></div>
  </dl>
  <div class="facts">${c.facts.slice(1).map(f=>`<span>${esc(f)}</span>`).join("")}<button class="chip" data-star="${c.id}" aria-pressed="${starred.has(c.id)}">${starred.has(c.id)?"★ Suivi":"☆ Suivre"}</button></div>
  <nav class="secnav" aria-label="Sections de la fiche"><div class="scroller">${SECS.map(([k,l])=>`<a href="#${k}" data-jumpto="${k}">${l}</a>`).join("")}</div></nav>
  <section class="psec" id="essentiel" style="${col(c)}"><h3>L'essentiel</h3>
   <div class="label" style="margin-bottom:4px">Mesures phares</div>${list({...c,t:Object.fromEntries(["eco","ret","energy"].map(k=>[k,(c.t[k]||[]).slice(0,1)]))},"__all__")}
   <div class="qa">${["ret","nuc","imm"].map(k=>qaRow(c,QUESTIONS.find(q=>q.k===k))).join("")}</div></section>
  <section class="psec" id="positions"><h3>Positions clés <small>${answered} sur ${QUESTIONS.length} documentées</small></h3>
   <div class="qa">${QUESTIONS.map(q=>qaRow(c,q,true)).join("")}</div></section>
  <section class="psec" id="programme"><h3>Programme <small>${THEMES.reduce((n,[k])=>n+(c.t[k]||[]).length,0)} mesures</small></h3>
   <div class="themes">${THEMES.map(([k,lab],j)=>{const a=c.t[k]||[],nn=a.filter(s=>s.startsWith("¤")).length;return `<details class="theme"${j<2||nn?" open":""}><summary>${lab}${nn?`<span class="new">+${nn}</span>`:""}<span class="cnt">${a.length||"—"}</span></summary><div class="body">${list(c,k)}</div></details>`}).join("")}</div></section>
  <section class="psec" id="financement"><h3>Gouverner et financer</h3>
   <div class="deliv"><div class="label">Méthode et chiffrage <span class="status ${stClass(d.s)}">${d.s}</span></div><div class="dl"><p>${esc(d.d)}</p>${plus(DSRC[c.id])}</div></div></section>
  <section class="psec" id="parcours" style="${col(c)}"><h3>Parcours</h3>
   <ol class="tl">${pr.path.map(([y,t])=>`<li><time>${esc(y)}</time>${esc(t)}</li>`).join("")}</ol></section>
  <section class="psec" id="actualite"><h3>Actualité</h3>
   ${news.length?`<ul class="news">${news.map(([dt,t,u])=>`<li><time>${esc(dt)}</time><p>${esc(t)}</p>${plus(u)}</li>`).join("")}</ul>`:`<p class="none">Rien de notable depuis le début novembre.</p>`}</section>
  <div class="pager"><button data-open="${prev.id}"><small>← Précédent</small><span>${esc(prev.n)}</span></button><button data-open="${next.id}"><small>Suivant →</small><span>${esc(next.n)}</span></button></div>`;
}
function qaRow(c,q,link){
  const [ci,det]=POS[c.id][q.k],cat=q.cats[ci],np=/Non précisé/.test(cat);
  return `<div><span class="q">${link?`<button class="linkish" data-q="${q.k}">${esc(q.q)}</button>`:esc(q.q)}</span><span class="a${np?" np":""}"><b>${esc(cat)}</b>${det?`<span>${esc(det)}</span>`:""}</span></div>`;
}
function positions(){
  const q=QUESTIONS.find(x=>x.k===state.q);
  const head=`${h2("Positions","chaque candidat rangé dans une réponse type")}<p class="intro">Classement établi à partir des propositions publiées. Touchez un nom pour sa fiche.</p>
  <div style="display:flex;justify-content:flex-end;margin-bottom:6px"><div class="seg"><button data-pmode="groups" aria-pressed="${state.pmode==="groups"}">Par question</button><button data-pmode="matrix" aria-pressed="${state.pmode==="matrix"}">Tableau complet</button></div></div>`;
  if(state.pmode==="matrix"){
    return head+`<div class="mx-wrap"><table class="mx"><thead><tr><th>Candidat</th>${QUESTIONS.map(x=>`<th>${esc(x.q)}</th>`).join("")}</tr></thead><tbody>${ACTIVE.map(c=>`<tr><th><button class="linkish mxn" data-open="${c.id}" style="${col(c)}"><span class="dot"></span>${esc(c.n)}</button></th>${QUESTIONS.map(x=>{const [ci]=POS[c.id][x.k],cat=x.cats[ci];return `<td class="${/Non précisé/.test(cat)?"np":""}">${esc(cat)}</td>`}).join("")}</tr>`).join("")}</tbody></table></div><p class="note">Faites défiler le tableau horizontalement sur téléphone.</p>`;
  }
  const groups=q.cats.map((cat,i)=>({cat,np:/Non précisé/.test(cat),items:ACTIVE.filter(c=>POS[c.id][q.k][0]===i)})).filter(g=>g.items.length);
  const tot=ACTIVE.length;
  return head+`<div class="scroller qchips">${QUESTIONS.map(x=>`<button class="chip" data-q="${x.k}" aria-pressed="${state.q===x.k}">${esc(x.q)}</button>`).join("")}</div>
  <h3 class="qtitle">${esc(q.q)}</h3>
  <div class="qsplit" aria-hidden="true">${groups.filter(g=>!g.np).map(g=>`<span style="flex:${g.items.length}" title="${esc(g.cat)}">${g.items.map(c=>`<i style="${col(c)}"></i>`).join("")}</span>`).join("")}</div>
  <div class="buckets">${groups.map(g=>g.np?`<div class="bucket np"><h4>${esc(g.cat)} <small>${g.items.length}/${tot}</small></h4><div class="np-names">${g.items.map(c=>`<button data-open="${c.id}">${esc(c.n)}</button>`).join(", ")}</div></div>`
   :`<div class="bucket"><h4>${esc(g.cat)} <small>${g.items.length}/${tot}</small></h4><div class="who-list">${g.items.map(c=>`<div class="who-row" style="${col(c)}"><button data-open="${c.id}"><span class="dot"></span>${esc(c.n)}</button><span>${esc(POS[c.id][q.k][1])}</span></div>`).join("")}</div></div>`).join("")}</div>`;
}
const INTRO={eco:"Salaire minimum, pouvoir d'achat, logement et droit du travail. Le débat TF1-LCI du 16 novembre, consacré à la pauvreté et au pouvoir d'achat, a ajouté plusieurs propositions.",fisc:"Comment chacun compte taxer, dépenser et réduire le déficit.",ret:"La réforme de 2023 a porté l'âge légal à 64 ans ; son application a été suspendue fin 2025. Les positions vont de 60 à 65 ans, voire à la suppression de tout âge légal. Marine Le Pen a détaillé sa réforme le 17 novembre.",energy:"Parc nucléaire, renouvelables, prix de l'énergie et adaptation. Le clivage le plus net porte sur le nucléaire : sortie (LFI, Écologistes) contre nouveaux EPR2 dans la majeure partie du champ.",immig:"Asile, régularisations, droit du sol et recours au référendum.",secu:"Police, narcotrafic, peines et fonctionnement de la justice.",europe:"Intégration européenne, Ukraine, Otan et dissuasion nucléaire.",inst:"Référendums, proportionnelle, durée du mandat présidentiel et Constitution.",educ:"Nouveau thème : école, enseignement supérieur et mesures pour les jeunes. Encore peu de candidats ont publié un volet complet."};
function issues(){
  const l=ACTIVE.filter(c=>(!state.bloc||c.b===state.bloc)&&(!state.follow||starred.has(c.id)));
  const withM=l.filter(c=>(c.t[state.theme]||[]).length),without=l.filter(c=>!(c.t[state.theme]||[]).length);
  return `<div class="scroller">${THEMES.map(([k,lab])=>`<button class="chip" data-theme="${k}" aria-pressed="${state.theme===k}">${lab}</button>`).join("")}</div>
  ${blocChips()}
  ${h2(THEMES.find(t=>t[0]===state.theme)[1],`${withM.length} candidats avec des mesures`)}<p class="intro">${INTRO[state.theme]}</p>
  <div class="icards">${withM.map(c=>`<div class="icard" style="${col(c)}"><div class="who"><button class="linkish" data-open="${c.id}"><h3>${esc(c.n)}</h3></button><span class="bloc">${BLOCS[c.b].n}</span></div>${list(c,state.theme)}</div>`).join("")||`<p class="none">Aucun candidat ici.</p>`}</div>
  ${without.length?`<p class="note"><b>Rien de publié sur ce thème :</b> ${without.map(c=>`<button class="inl" data-open="${c.id}">${esc(c.n)}</button>`).join(", ")}.</p>`:""}`;
}
function compare(){
  const opt=sel=>ACTIVE.map(c=>`<option value="${c.id}"${c.id===sel?" selected":""}>${esc(c.n)}</option>`).join("");
  if(!ACTIVE.some(c=>c.id===state.a))state.a=ACTIVE[0].id;if(!ACTIVE.some(c=>c.id===state.b))state.b=ACTIVE[1].id;
  const A=cById(state.a),B=cById(state.b),pa=pollOf(A),pb=pollOf(B);
  const qcell=(X,q)=>{const [ci,det]=POS[X.id][q.k];return `<div class="ccell" style="${col(X)}"><div class="who">${esc(X.n)}</div><b>${esc(q.cats[ci])}</b>${det?`<div class="party">${esc(det)}</div>`:""}</div>`};
  const vs=(X,p)=>`<div class="vs-side" style="${col(X)}"><span class="bloc">${BLOCS[X.b].n}</span><b>${esc(X.n)}</b><span class="vs-num">${p==null?"—":num1(p)+"<small>%</small>"}</span></div>`;
  return `${h2("Face à face","positions clés, puis programme thème par thème")}
  <div class="cmp-pick"><select id="selA" aria-label="Premier candidat">${opt(state.a)}</select><select id="selB" aria-label="Second candidat">${opt(state.b)}</select></div>
  <div class="vs">${vs(A,pa)}<span class="vs-x">VS</span>${vs(B,pb)}</div>
  <div class="crow"><h3>Positions clés</h3>${QUESTIONS.map(q=>`<div style="margin-bottom:12px"><div class="label" style="margin-bottom:4px">${esc(q.q)}</div><div class="cgrid">${qcell(A,q)}${qcell(B,q)}</div></div>`).join("")}</div>
  <div class="deliv"><div class="label">Chiffrage</div><p><b>${esc(A.n)}</b> <span class="status ${stClass(DELIVERY[A.id].s)}">${DELIVERY[A.id].s}</span> · <b>${esc(B.n)}</b> <span class="status ${stClass(DELIVERY[B.id].s)}">${DELIVERY[B.id].s}</span></p></div>
  ${THEMES.map(([k,lab])=>`<div class="crow"><h3>${lab}</h3><div class="cgrid">
   <div class="ccell" style="${col(A)}"><div class="who">${esc(A.n)}</div>${list(A,k)}</div>
   <div class="ccell" style="${col(B)}"><div class="who">${esc(B.n)}</div>${list(B,k)}</div></div></div>`).join("")}`;
}
function polls(){
  const LP=cById("lepen");
  const row=(i,c,avg,n,lo,hi,d,meta,qual)=>`${qual?`<div class="qline"><span>Ligne de qualification · les deux premiers accèdent au second tour</span></div>`:""}<div class="pr2${c&&c.out?" out":""}" style="${c?col(c):""}"><span class="rk">${i+1}</span><span class="nm">${c?`<button class="linkish" data-open="${c.id}">${esc(c.n)}</button>`:n}<small>${c?esc(c.p):""}</small></span><span class="v">${num1(avg)}<small>%</small></span><span class="dl2">${delta(d)}</span>${rangeBar({avg,lo,hi})}<span class="meta">${meta}</span></div>`;
  const novRows=NOVAVG.map((r,i)=>row(i,cById(r.id),r.avg,r.n,r.lo,r.hi,r.d,`${r.n} sondages · de ${num1(r.lo)} à ${num1(r.hi)} %`,i===2)).join("");
  const novIds=new Set(NOVAVG.map(r=>r.id));
  const restRows=POLLS.filter(p=>!novIds.has(p[8])).map(([n,pt,b,avg,cnt,lo,hi,d,id],i)=>`<div class="pr2 small${id&&cById(id).out?" out":""}" style="--c:var(${BLOCS[b].c})"><span class="nm">${id?`<button class="linkish" data-open="${id}">${n}</button>`:n}<small>${pt}</small></span><span class="v">${num1(avg)}<small>%</small></span>${rangeBar({avg,lo,hi})}<span class="meta">${cnt>1?`${cnt} sondages · de ${num1(lo)} à ${num1(hi)} %`:"1 sondage (Elabe, 15 nov.)"}</span></div>`).join("");
  const latest=`<div class="mx-wrap lt-wrap"><table class="lt"><thead><tr><th>Candidat</th>${NOVP.map(([inst,dt,u])=>`<th><a href="${esc(u)}" target="_blank" rel="noopener">${inst}</a><small>${dt}</small></th>`).join("")}</tr></thead><tbody>${NOVAVG.map(({id})=>{const c=cById(id);return `<tr style="${col(c)}"><th><button class="linkish mxn" data-open="${id}"><span class="dot"></span>${esc(c.n)}</button></th>${NOVP.map(p=>{const x=p[3][id];return `<td class="${x!=null?"":"na"}">${x!=null?num(x):"·"}</td>`}).join("")}</tr>`}).join("")}</tbody></table></div>`;
  const duels=SECOND.map(([opp,l])=>{const c=cById(SECOND_ID[opp]),av=l.reduce((s,r)=>s+r[2],0)/l.length;return `<div class="duel"><div class="duel-h"><b style="${col(LP)}">Le Pen</b><span>contre</span><button class="linkish" data-open="${c.id}" style="${col(c)}"><b>${esc(c.n)}</b></button><small>${l.length} sondage${l.length>1?"s":""} · Le Pen en moyenne ${num1(av)} %</small></div>
   ${l.map(([inst,dt,a,b])=>`<div class="split"><span class="sp-l" style="width:${a}%;${col(LP)}">${num(a)}</span><span class="sp-r" style="width:${b}%;${col(c)}">${num(b)}</span><span class="sp-mid"></span></div><div class="sp-src">${inst} · ${dt}</div>`).join("")}</div>`}).join("");
  const hb=(l,max,fn)=>l.map(([k,v])=>`<div class="hb">${fn(k)}<span class="hb-bar"><i style="width:${v/max*100}%"></i></span><b>${v} %</b></div>`).join("");
  return `<div class="polls"><div style="min-width:0">
  ${h2("Intentions de vote · 1er tour",`moyenne des ${NOVP.length} sondages publiés du 30 novembre au 16 décembre`)}
  <p class="intro">Le trait marque la moyenne, la bande l'écart entre le plus bas et le plus haut sondage. La flèche compare avec la moyenne France-Vote du 10 novembre.</p>
  ${novRows}
  <p class="note">Calcul : moyenne simple de la première hypothèse publiée par chaque institut (relevés d'<a href="${esc(U.EPOC)}" target="_blank" rel="noopener">EPOC Info</a> et de <a href="${esc(U.T2)}" target="_blank" rel="noopener">Wikipédia</a>, recoupés avec la presse). Écarté : le sondage Ifop pour Sud Radio publié le 20 novembre, réalisé du 2 au 4 novembre et fondé sur des scénarios de candidature unique à droite (Philippe 19 %). Les agrégateurs divergent parfois d'un point selon l'hypothèse retenue. Les instituts testent des configurations différentes : les totaux ne font pas 100 %.</p>
  ${h2("Autres candidats","moyenne France-Vote au 10 novembre")}
  <p class="intro">Pour les candidats sous 5 %, je n'ai pas encore les chiffres détaillés de novembre.</p>
  ${restRows}
  ${h2("Sondage par sondage","première hypothèse de chaque institut, en %")}
  ${latest}
  <p class="note">Toluna Harris Interactive pour M6, RTL et L'Express (15–17 déc., 2 059 inscrits), hypothèse avec Philippe seul candidat du centre : Le Pen 31 %, Mélenchon 19 %, Lisnard 18 %, Glucksmann 10 %, Philippe 8 %, Retailleau 3 % ; selon les hypothèses, Le Pen 31–32 %, Mélenchon 18–19 %, Lisnard 17–18 %, Glucksmann 10–11 %, Philippe 6–8 %. Ifop-Fiducial pour LCI, Le Figaro et Sud Radio (14–16 déc., 1 605 inscrits), offre élargie : Le Pen 31,5 %, Mélenchon 19 %, Lisnard 17 %, Glucksmann 11,5 %, Philippe 6 %, Attal 3 %, Retailleau 2,5 % ; Lisnard seul candidat de la droite et du centre : Le Pen 33 %, Lisnard 23 %, Mélenchon 21,5 %, Glucksmann 15 % ; Philippe seul : Le Pen 35,5 %, Mélenchon 21,5 %, Philippe 16,5 %. YouGov pour Le HuffPost (9–15 déc., 1 045 inscrits, votants décidés) : Le Pen 31 %, Mélenchon et Lisnard 15 %, Glucksmann 12 %, Philippe 5 %, Attal et Retailleau 4 %, Zemmour, Roussel et Dupont-Aignan 3 %. OpinionWay pour CNews (14–15 déc., 1 032 personnes) : Le Pen 32 %, Mélenchon 19 %, Lisnard 18 %, Glucksmann 12 %, Philippe 7 %, Retailleau 3 %, Attal, Zemmour et Villepin 2 % ; Lisnard gagne 6 points depuis le 26 novembre. Elabe pour BFMTV et La Tribune Dimanche (10–11 déc., 1 506 personnes) : Le Pen 30 %, Mélenchon 17 %, Lisnard 14,5 %, Glucksmann 11,5 %, Philippe 6,5 %, Attal 3 %, Retailleau 2,5 % avec tous les candidats ; selon les hypothèses, Le Pen 30–33 % (38,5 % si Philippe est seul candidat de la droite et du centre), Lisnard jusqu'à 21 % en candidat unique, Philippe 15,5 % en candidat unique, Glucksmann 11,5–17 %, François Hollande 8 % quand il est testé. Ifop-Fiducial pour LCI et Sud Radio (7–9 déc., 1 884 inscrits), hypothèse « offre élargie » retenue : Le Pen 31 %, Mélenchon 18 %, Lisnard 17 %, Glucksmann 10 %, Philippe 7 % ; avec quatre candidats de la droite et du centre, Le Pen 32 %, Mélenchon 18,5 %, Lisnard 18 % ; Lisnard 23 % et Philippe 17 % en candidat unique. Odoxa pour Public Sénat, la presse régionale et Le Nouvel Obs (2–3 déc., 1 202 inscrits) : Le Pen 30,5 %, Mélenchon 19,5 %, Lisnard 17,5 %, Glucksmann 11,5 %, Philippe 9 % avec tous les candidats (Attal et Retailleau non testés) ; Lisnard 20 % en candidat unique de la droite et du centre (Le Pen 31,5 %, Mélenchon 21 %) ; Philippe 15,5 % en candidat unique, non qualifié (Le Pen 37 %, Mélenchon 21 %). Ipsos bva pour Le Monde (26 nov.–3 déc., 12 490 inscrits), selon les hypothèses : Le Pen 29,5–34 %, Mélenchon 17,5 % partout, Lisnard 13,5–17 %, Glucksmann 11–14 %, Philippe 7,5–12 %, Attal 3–7,5 %, Retailleau 3–9 %.</p>
  ${h2("Second tour","duels testés d'octobre à mi-décembre")}
  <div class="duels">${duels}</div>
  <p class="note">Décembre : <a href="${esc(U.HARRIS20)}" target="_blank" rel="noopener">Toluna Harris Interactive</a> (15–17 déc.), <a href="${esc(U.IFOP17)}" target="_blank" rel="noopener">Ifop-Fiducial</a> (14–16 déc.), <a href="${esc(U.YG17)}" target="_blank" rel="noopener">YouGov</a> (9–15 déc.), <a href="${esc(U.OW16)}" target="_blank" rel="noopener">OpinionWay</a> (14–15 déc.), <a href="${esc(U.ELABED)}" target="_blank" rel="noopener">Elabe</a> (10–11 déc.), <a href="${esc(U.IFOP9PDF)}" target="_blank" rel="noopener">Ifop-Fiducial</a> (7–9 déc.), <a href="${esc(U.ODOXAD2)}" target="_blank" rel="noopener">Odoxa</a> (2–3 déc.) et <a href="${esc(U.HARRISD)}" target="_blank" rel="noopener">Toluna Harris Interactive</a> (2–3 déc.). Novembre : <a href="${esc(U.IFOP8)}" target="_blank" rel="noopener">Ifop-Fiducial</a> (27–30 nov.), OpinionWay (26 nov.) et Harris Interactive (23 nov.), d'après <a href="${esc(U.EPOC)}" target="_blank" rel="noopener">EPOC Info</a>. Octobre : <a href="${esc(U.T2)}" target="_blank" rel="noopener">compilation Wikipédia</a>.</p>
  </div>
  <div style="min-width:0">
  <div class="panel"><h3>Où en est la course</h3><ul>
   <li><b>Le Pen loin devant, Mélenchon deuxième.</b> En moyenne sur les trois dernières semaines, Marine Le Pen est à ${num1(NOVAVG[0].avg)} % et Jean-Luc Mélenchon à ${num1(NOVAVG[1].avg)} %. Au second tour, Le Pen bat tous les adversaires testés sauf, selon les instituts, Lisnard : il l'emporte 53–47 chez Odoxa, 51–49 chez OpinionWay (14–15 déc.) et 50,5–49,5 chez Elabe (10–11 déc.), fait jeu égal (50–50) chez Toluna Harris Interactive (15–17 déc.), mais perd 49–51 chez Ifop-Fiducial (14–16 déc.) et 47–53 chez YouGov (9–15 déc.). Le 16 décembre, la Cour de cassation a refusé de transmettre ses QPC au Conseil constitutionnel : l'audience sur son pourvoi reste fixée au 4 mars, décision attendue fin mars ou début avril. Elle tiendra un meeting à Vannes le 16 janvier.</li>
   <li><b>Lisnard troisième partout.</b> Le maire de Cannes est à 14,5 % chez Elabe, 15 % chez YouGov (à égalité avec Mélenchon), 17 % chez Ifop-Fiducial, 17,5 % chez Odoxa, 18 % chez OpinionWay et chez Toluna Harris Interactive (un point derrière Mélenchon) ; 23 % en candidat unique chez Ifop-Fiducial, devant Mélenchon. Édouard Philippe recule à 5–9 %, Attal et Retailleau à 2–5 % ; à Colmar le 21 décembre, Philippe a assuré que « ce n'est pas plié ». Marine Le Pen l'attaque désormais directement ; le 20 décembre, il a répondu à François Bayrou, qui l'accusait d'ouvrir la porte à l'extrême droite : « Il faut partir maintenant ». Le 13 décembre, il a réuni environ 15 000 personnes à Lyon (selon les organisateurs) et détaillé ses priorités : fin des 35 heures, CSG des actifs −3 points, impôts de production divisés par deux, allocation sociale unique, réformes par ordonnances dans les 200 premiers jours. Programme complet attendu en janvier.</li>
   <li><b>Primaire à droite et au centre.</b> Toujours pas d'accord. Philippe refuse une primaire et, le 15 décembre, a écarté tout retrait : les candidats « prendront leurs responsabilités » en mars ou avril ; Attal a reconnu le 2 décembre que sans lui « la primaire n'aura pas lieu » ; Lisnard réclame une primaire ouverte mais admet que la perspective s'éloigne. 187 parlementaires ont invité les quatre à débattre devant eux (le 12 janvier selon Les Echos) : Philippe, Attal et Retailleau acceptent. Selon l'AFP, l'entourage de Retailleau évoque une décision « vers la fin janvier » et un probable soutien à Lisnard ; lui « continue » sa campagne.</li>
   <li><b>Les Écologistes rallient Mélenchon.</b> Le 13 décembre, les adhérents ont approuvé à 67 % (participation 75 %) l'accord de coalition avec LFI : Marine Tondelier retire sa candidature. Ruffin s'était retiré le 21 novembre et Génération.s avait rallié Mélenchon. Le 9 décembre, Mediapart a révélé que des publications antisémites ou complotistes avaient été relayées par les comptes Facebook de Mélenchon ; LFI invoque des erreurs de modération. Premier meeting commun LFI–Écologistes à Lille le 15 décembre ; le 20 décembre, Matthieu Pigasse a renoncé à se présenter et appelé à une coalition derrière Mélenchon. À gauche restent aussi Glucksmann (programme complet en janvier) et Roussel, qui exclut tout retrait.</li>
   <li><b>Scrutin avancé d'une semaine.</b> Le 23 décembre, l'Élysée a annoncé que l'élection aura lieu les 11 et 25 avril 2027 (10 et 24 avril dans plusieurs territoires d'outre-mer), et non plus les 18 avril et 2 mai, pour éloigner le second tour du 1er-Mai ; le décret est attendu fin janvier. La date limite des parrainages est avancée d'autant (5 mars au lieu du 12). Retailleau, qui avait saisi le Conseil constitutionnel, salue une décision « mieux vaut tard que jamais » ; l'entourage de Philippe la juge « bonne », celui de Glucksmann parle d'« ajustement pertinent ». Mélenchon dénonce une situation « insupportable », Marine Tondelier « l'amateurisme » de l'exécutif ; au RN, Jean-Philippe Tanguy trouve cela « un peu n'importe quoi ».</li>
  </ul></div>
  <div class="panel"><h3>Calendrier</h3><ol class="cal">
   <li><time>12 janv.</time>Débat des candidats de la droite et du centre devant les parlementaires (date évoquée)</li>
   <li><time>14 janv.</time>Meeting d'Édouard Philippe à Arras</li>
   <li><time>15 janv.</time>David Lisnard se met en réserve de la présidence de l'AMF</li>
   <li><time>16 janv.</time>Meeting de Marine Le Pen à Vannes</li>
   <li><time>Janvier</time>Programmes complets de Raphaël Glucksmann et David Lisnard</li>
   <li><time>Fin janv.</time>Décret de convocation des électeurs (scrutin les 11 et 25 avril)</li>
   <li><time>Janv.–févr.</time>Primaire de la droite et du centre : toujours pas d'accord</li>
   <li><time>4 mars 2027</time>Cour de cassation : audience annoncée sur le pourvoi de Marine Le Pen</li>
   <li class="key"><time>5 mars</time>Fin du dépôt des parrainages, 18 h (avancée d'une semaine)</li>
   <li><time>Mi-mars</time>Liste officielle publiée (avancée d'une semaine)</li>
   <li class="key"><time>11 avril</time>Premier tour (10 avril dans plusieurs territoires d'outre-mer)</li>
   <li class="key"><time>25 avril</time>Second tour (24 avril dans plusieurs territoires d'outre-mer)</li>
  </ol></div>
  <div class="panel"><h3>Choix définitif ?</h3><p class="pnote">Part des électeurs de chaque candidat sûrs de leur choix (Ifop-Fiducial, 13–16 nov.)</p>
   ${hb(CERT,100,id=>{const c=cById(id);return `<button class="linkish hb-n" data-open="${id}" style="${col(c)}">${esc(c.n)}</button>`})}</div>
  <div class="panel"><h3>Ce qui pèse dans le vote</h3><p class="pnote">Enjeux jugés importants (Ifop-Fiducial, 13–16 nov.). La dette publique gagne 21 points depuis 2021, l'environnement en perd 13.</p>
   ${hb(CONCERNS,100,k=>`<span class="hb-n">${esc(k)}</span>`)}</div>
  <div class="panel"><h3>Lire les sondages si tôt</h3><ul>
   <li>À moins de quatre mois du scrutin, les intentions de vote peuvent encore bouger de plusieurs points, et la liste des candidats n'est pas arrêtée.</li>
   <li>Moins de la moitié des électeurs de Philippe, Attal, Lisnard et Glucksmann se disent sûrs de leur choix, contre plus de 85 % pour Le Pen et Mélenchon.</li>
   <li>Les marges d'erreur vont de ±1,5 à ±3,5 points selon le score.</li>
  </ul></div></div></div>`;
}
document.addEventListener("click",e=>{
  const j=e.target.closest("[data-jumpto]");if(j){e.preventDefault();const el=document.getElementById(j.dataset.jumpto);if(el)el.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});return}
  const t=e.target.closest("button,[data-open]");if(!t)return;
  if(t.dataset.v){state.view=t.dataset.v;state.open=null;render();scrollTo(0,0);return}
  if(t.dataset.star){e.stopPropagation();const id=t.dataset.star;starred.has(id)?starred.delete(id):starred.add(id);saveStars();render();return}
  if(t.dataset.bloc!==undefined){state.bloc=t.dataset.bloc||null;render();return}
  if(t.hasAttribute("data-follow")){state.follow=!state.follow;render();return}
  if(t.dataset.sort){state.sort=t.dataset.sort;render();return}
  if(t.dataset.theme){state.theme=t.dataset.theme;render();return}
  if(t.dataset.pmode){state.pmode=t.dataset.pmode;render();return}
  if(t.dataset.q){state.view="pos";state.open=null;state.q=t.dataset.q;state.pmode="groups";render();scrollTo(0,0);return}
  if(t.hasAttribute("data-back")){state.open=null;render();return}
  if(t.dataset.open){state.view="cands";state.open=t.dataset.open;render();scrollTo(0,0);return}
});
document.addEventListener("keydown",e=>{const t=e.target.closest(".row-c[data-open]");if(t&&(e.key==="Enter"||e.key===" ")&&e.target===t){e.preventDefault();state.open=t.dataset.open;render();scrollTo(0,0)}});
document.addEventListener("change",e=>{if(e.target.id==="selA"){state.a=e.target.value;render()}if(e.target.id==="selB"){state.b=e.target.value;render()}});
render();
