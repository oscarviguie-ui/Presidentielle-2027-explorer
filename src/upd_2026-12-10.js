
// ===== Mise à jour du 10 décembre 2026 =====
U.ODOXAD="https://www.publicsenat.fr/actualites/politique/sondage-la-fusee-lisnard-bouscule-le-jeu-a-droite-et-fait-chuter-edouard-philippe";
U.ODOXAD2="https://www.publicsenat.fr/actualites/politique/sondage-exclusif-david-lisnard-donne-gagnant-au-second-tour-a-53-des-voix-contre-47-pour-marine-le-pen";
U.ODOXAD3="https://www.blick.ch/fr/monde/france/presidentielle-2027-pour-la-premiere-fois-depuis-mars-un-sondage-donne-le-pen/krgv42g";
U.LPLAST="https://www.horizonactu.fr/actualite-50775-presidentielle-2027-marine-le-pen-annonce-que-ce-sera-sa-derniere-candidature-en-cas-de-defaite";
U.ECOVOTE="https://www.sudradio.fr/societe/les-ecologistes-votent-jusqua-dimanche-sur-laccord-de-coalition-avec-lfi";
U.LISSECU="https://lcp.fr/actualites/presidentielle-2027-david-lisnard-veut-il-ou-non-privatiser-la-securite-sociale-446580";

// ---- Sondages : Odoxa (2–3 déc., publié le 8 déc.) ; retrait d'Ifop-Fiducial du 18 nov. (plus de trois semaines)
NOVP.splice(NOVP.findIndex(p=>p[0]==="Ifop-Fiducial"&&p[1]==="18 nov."),1);
// Attal et Retailleau non testés dans l'hypothèse 1 d'Odoxa
NOVP.unshift(["Odoxa","8 déc.",U.ODOXAD,{lepen:30.5,melenchon:19.5,lisnard:17.5,glucksmann:11.5,philippe:9}]);
NOVP.sort((a,b)=>{const d=s=>{const m=s.match(/(\d+)(?:er)? (\S+)/);return (m[2].startsWith("déc")?100:0)+ +m[1]};return d(b[1])-d(a[1])});
{const fv={};POLLS.forEach(r=>{if(r[8])fv[r[8]]=r[3]});
 const rows=["lepen","melenchon","philippe","glucksmann","lisnard","retailleau","attal"].map(id=>{const v=NOVP.map(p=>p[3][id]).filter(x=>x!=null),avg=v.reduce((s,x)=>s+x,0)/v.length;
  return {id,avg:Math.round(avg*10)/10,n:v.length,lo:Math.min(...v),hi:Math.max(...v),d:fv[id]!=null?Math.round((avg-fv[id])*10)/10:null}}).sort((a,b)=>b.avg-a.avg);
 NOVAVG.length=0;rows.forEach(r=>{NOVAVG.push(r);POLLOF[r.id]={avg:r.avg,n:r.n,lo:r.lo,hi:r.hi,d:r.d,nov:true}});}
// Seconds tours Odoxa (2–3 déc.) : Le Pen en premier
{const add2=(opp,a,b)=>{let e=SECOND.find(x=>x[0]===opp);if(!e){e=[opp,[]];SECOND.push(e)}e[1].unshift(["Odoxa","2–3 déc.",a,b])};
 add2("Lisnard",47,53);add2("Philippe",53.5,46.5);add2("Glucksmann",54,46);add2("Mélenchon",64,36);}

// ---- David Lisnard
news("lisnard",[["13 déc. 2026","À venir : grand meeting à Eurexpo Lyon (Chassieu), 15 h.",U.LISLYON],
 ["10 déc. 2026","Invité de « L'Heure de vérité » sur France 2. Son idée de mise en concurrence de la Sécurité sociale (modèle néerlandais, évoquée fin août et dans la FAQ de son mouvement) est critiquée par Retailleau, Philippe et Bayrou ; son porte-parole dit qu'il n'y a « pas de position arrêtée », programme attendu en janvier.",U.LISSECU],
 ["8 déc. 2026","Sondage Odoxa (2–3 déc.) : 17,5 % avec tous les candidats, 20 % en candidat unique de la droite et du centre ; il battrait Le Pen 53–47 au second tour, premier sondage depuis mars à donner la candidate RN perdante.",U.ODOXAD2]]);
{const l=cOf("lisnard");l.facts=["Déclaré le 31 mars 2026","3e dans les sondages","Odoxa : bat Le Pen 53–47 (8 déc.)"];
 l.line="Maire de Cannes, réélu président de l'Association des maires de France ; a quitté LR le 31 mars 2026. Troisième dans tous les sondages de fin novembre et début décembre (13,5 à 17,5 %), devant Édouard Philippe. Donné vainqueur de Le Pen au second tour par Odoxa (53–47), à égalité chez Harris Interactive. Plaide pour une grande primaire ouverte et refuse des débats sans vote.";}

// ---- Édouard Philippe
news("philippe",[["10 déc. 2026","Répond à l'idée de Lisnard de mettre en concurrence la Sécurité sociale : il ne veut pas « casser » la Sécu.",U.LISSECU],
 ["8 déc. 2026","Odoxa (2–3 déc.) : 9 % avec tous les candidats (17 % en octobre), 15,5 % en candidat unique, sans se qualifier ; battu 53,5–46,5 par Le Pen au second tour.",U.ODOXAD]]);
news("retailleau",[["10 déc. 2026","Dit ne pas proposer de privatiser la Sécurité sociale, en réponse aux idées de Lisnard. Sur le sondage Odoxa : « les sondages de l'automne ne sont pas les suffrages du printemps ».",U.LISSECU]]);

// ---- Marine Le Pen
news("lepen",[["8 déc. 2026","Odoxa (2–3 déc.) : 30,5 % avec tous les candidats, 37 % si Philippe est seul candidat de la droite et du centre ; battue 47–53 par Lisnard, gagnante face à Philippe (53,5 %), Glucksmann (54 %) et Mélenchon (64 %).",U.ODOXAD3],
 ["5 déc. 2026","Sur LCI, depuis Rome : en cas de défaite, 2027 sera sa dernière candidature présidentielle (« je pense que je peux vous le dire tranquillement »).",U.LPLAST]]);
{const p=cOf("lepen");p.facts=["Déclarée le 7 juil. 2026","4e candidature, la dernière en cas de défaite","Lancement public le 25 oct.","Pourvoi en cassation en cours"];}

// ---- Gauche
news("tondelier",[["10–13 déc. 2026","À venir : vote électronique des adhérents, du jeudi 10 décembre 9 h au dimanche 13 décembre 9 h, sur l'accord avec LFI et son retrait au profit de Mélenchon.",U.ECOVOTE],
 ["10 déc. 2026","Ouverture du vote. Yannick Jadot parle de « trahison », Noël Mamère de « capitulation » ; Tondelier juge que l'accord « ne renie en rien nos combats écologistes ».",U.ECOVOTE]]);
news("melenchon",[["8 déc. 2026","Odoxa (2–3 déc.) : 19,5 % avec tous les candidats, 21 % dans les hypothèses de candidat unique de la droite et du centre ; battu 36–64 par Le Pen au second tour.",U.ODOXAD3]]);
news("glucksmann",[["8 déc. 2026","Odoxa (2–3 déc.) : 11,5 % ; battu 46–54 par Le Pen au second tour.",U.ODOXAD3]]);

UPDATED="10 décembre 2026";
