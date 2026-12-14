// ===== Mise à jour du 14 décembre 2026 =====
U.ELABED="https://elabe.fr/presidentielle-2027-decembre/";
U.ELABED2="https://www.lejdd.fr/politique/sondage-presidentielle-2027-david-lisnard-teste-jusqua-21-au-premier-tour-et-a-505-face-a-marine-le-pen-au-second-191263";
U.SONDAX="https://sondax.fr/";
U.IFOP9="https://www.ifopgroup.com/article/les-intentions-de-vote-a-lelection-presidentielle-6/";
U.IFOP9PDF="https://www.ifopgroup.com/wp-content/uploads/2026/12/123014-resultats-ensemble.pdf";
U.ECOOUI="https://www.publicsenat.fr/actualites/politique/presidentielle-67-des-adherents-ecologistes-approuvent-la-coalition-avec-lfi-et-jean-luc-melenchon";
U.ECOOUI2="https://lcp.fr/actualites/presidentielle-2027-les-ecologistes-approuvent-leur-accord-de-coalition-avec-la-france";
U.TONDRET="https://fr.news.yahoo.com/sport/pr%C3%A9sidentielle-2027-promesse-marine-pen-185413048.html";
U.LISLYON2="https://www.lyonmag.com/article/155440/presidentielle-a-lyon-david-lisnard-defend-sa-candidature-de-rupture-pour-2027";
U.MELFB="https://www.lcp.fr/actualites/mediapart-accuse-les-comptes-facebook-de-jean-luc-melenchon-d-avoir-partage-des";
U.OMDEC="https://www.trtfrancais.com/article/fe4c8e9a47c2";
U.LPCASS="https://publicsenat.fr/actualites/politique/presidentielle-2027-le-calendrier-judiciaire-de-marine-le-pen-laisse-au-conseil-constitutionnel-le-soin-de-trancher-la-question-de-son-ineligibilite";
U.PHMAY="https://www.tendanceouest.com/actualite-444951-presidentielle-2027-edouard-philippe-attendu-samedi-en-mayenne-bruno-retailleau-annule-sa-visite-lundi";

// « ¤ » retiré des mesures de plus de deux semaines (projet outre-mer de Marine Le Pen, 27 nov.)
C.forEach(c=>Object.values(c.t||{}).forEach(a=>{if(Array.isArray(a))a.forEach((s,i)=>{if(s.startsWith("¤")&&s.includes(U.LPOM))a[i]=s.slice(1)})}));

// ---- Sondages : Elabe (10–11 déc.) et Ifop-Fiducial (7–9 déc.) ; retrait de YouGov (19 nov.) et Harris Interactive (23 nov.), plus de trois semaines
NOVP.splice(NOVP.findIndex(p=>p[0]==="YouGov"&&p[1]==="19 nov."),1);
NOVP.splice(NOVP.findIndex(p=>p[0]==="Harris Interactive"&&p[1]==="23 nov."),1);
NOVP.unshift(
 ["Elabe","12 déc.",U.ELABED,{lepen:30,melenchon:17,lisnard:14.5,glucksmann:11.5,philippe:6.5,attal:3,retailleau:2.5}],
 // Hypothèse 1 « offre élargie »
 ["Ifop-Fiducial","10 déc.",U.IFOP9PDF,{lepen:31,melenchon:18,lisnard:17,glucksmann:10,philippe:7,attal:3,retailleau:2}]);
NOVP.sort((a,b)=>{const d=s=>{const m=s.match(/(\d+)(?:er)? (\S+)/);return (m[2].startsWith("déc")?100:0)+ +m[1]};return d(b[1])-d(a[1])});
{const fv={};POLLS.forEach(r=>{if(r[8])fv[r[8]]=r[3]});
 const rows=["lepen","melenchon","philippe","glucksmann","lisnard","retailleau","attal"].map(id=>{const v=NOVP.map(p=>p[3][id]).filter(x=>x!=null),avg=v.reduce((s,x)=>s+x,0)/v.length;
  return {id,avg:Math.round(avg*10)/10,n:v.length,lo:Math.min(...v),hi:Math.max(...v),d:fv[id]!=null?Math.round((avg-fv[id])*10)/10:null}}).sort((a,b)=>b.avg-a.avg);
 NOVAVG.length=0;rows.forEach(r=>{NOVAVG.push(r);POLLOF[r.id]={avg:r.avg,n:r.n,lo:r.lo,hi:r.hi,d:r.d,nov:true}});}
// Seconds tours : Ifop-Fiducial (7–9 déc.) puis Elabe (10–11 déc.), le plus récent en premier
{const add2=(inst,dt,opp,a,b)=>{let e=SECOND.find(x=>x[0]===opp);if(!e){e=[opp,[]];SECOND.push(e)}e[1].unshift([inst,dt,a,b])};
 add2("Ifop-Fiducial","7–9 déc.","Lisnard",50,50);add2("Ifop-Fiducial","7–9 déc.","Philippe",57,43);add2("Ifop-Fiducial","7–9 déc.","Glucksmann",56,44);add2("Ifop-Fiducial","7–9 déc.","Mélenchon",67,33);
 add2("Elabe","10–11 déc.","Lisnard",49.5,50.5);add2("Elabe","10–11 déc.","Philippe",56,44);add2("Elabe","10–11 déc.","Glucksmann",56,44);add2("Elabe","10–11 déc.","Mélenchon",67.5,32.5);}

// ---- Marine Tondelier : retrait après le vote des adhérents (13 déc.)
{const t=cOf("tondelier");t.out="13 déc. 2026";
 t.line="Secrétaire nationale des Écologistes. Le 13 décembre 2026, les adhérents ont approuvé à 67 % (participation 75 %) l'accord de coalition avec La France insoumise : elle renonce à sa candidature au profit de Jean-Luc Mélenchon. Ses propositions restent consultables pour mémoire.";
 t.facts=["Retirée le 13 déc. 2026","Accord avec LFI approuvé à 67 %","Soutient Mélenchon"];
 news("tondelier",[["13 déc. 2026","Résultat du vote des adhérents (10–13 déc.) : l'accord de coalition avec LFI est approuvé à 67 %, avec 75 % de participation. Elle renonce à sa candidature au profit de Jean-Luc Mélenchon ; les Écologistes obtiendraient 95 circonscriptions aux législatives et des ministres en cas de victoire.",U.ECOOUI],
  ["10 déc. 2026","Après l'enquête de Mediapart sur des publications relayées par les comptes Facebook de Mélenchon, appelle à « redoubler d'exigence et de vigilance » contre l'antisémitisme. La députée Léa Balage El Mariky annonce voter contre l'accord.",U.MELFB]]);
 NEWS.tondelier=NEWS.tondelier.filter(n=>!/^À venir/.test(n[1]));
 PROFILE.tondelier.path.push(["13 déc. 2026","Retire sa candidature et soutient Jean-Luc Mélenchon"]);}
POLLS.forEach(r=>{if(r[8]==="tondelier")r[1]="Les Écologistes · retirée le 13 déc."});

// ---- Jean-Luc Mélenchon
news("melenchon",[["13 déc. 2026","Les adhérents écologistes approuvent à 67 % la coalition avec LFI : Marine Tondelier se retire en sa faveur. Le même week-end, il est en Martinique (marché le 12, meeting le 13), avant la Guadeloupe ; il y défend la souveraineté alimentaire contre la vie chère.",U.OMDEC],
 ["12 déc. 2026","Elabe (10–11 déc.) : 17 à 20 % selon les hypothèses ; battu 32,5–67,5 par Le Pen. Ifop-Fiducial (7–9 déc.) : 18 à 21 %, battu 33–67.",U.ELABED],
 ["10 déc. 2026","Mediapart révèle qu'une demi-douzaine de publications antisémites ou complotistes ont été relayées depuis juin par ses comptes Facebook. LFI invoque des erreurs de modérateurs, « aucune malveillante » ; il juge l'article injuste. Critiques de Jadot, Vallaud (PS) et de la majorité.",U.MELFB]]);
{const m=cOf("melenchon");m.facts=(m.facts||[]).filter(f=>!/Écologistes|coalition/i.test(f)).concat(["Soutenu par les Écologistes (13 déc.)"]);}

// ---- David Lisnard : meeting de Lyon (13 déc.)
add("lisnard","eco","Sortir du « carcan » des 35 heures : temps de travail renvoyé à la négociation d'entreprise ; réécrire le code du travail",null,U.LISLYON2);
add("lisnard","eco","Baisser de 3 points la CSG des actifs ; 12 mois d'exonération de cotisations pour les jeunes entrepreneurs",null,U.LISLYON2);
add("lisnard","eco","Remplacer les prestations sociales par une allocation unique plafonnée",null,U.LISLYON2);
add("lisnard","fisc","Diviser par deux les impôts de production ; supprimer la part de l'État dans l'accise sur l'électricité",null,U.LISLYON2);
add("lisnard","inst","Grandes réformes par ordonnances dans les 200 premiers jours ; le silence de l'administration vaut accord",null,U.LISLYON2);
add("lisnard","immig","Immigration fixée par quotas ; déchéance de nationalité élargie ; droit d'asile restreint",null,U.LISLYON2);
add("lisnard","secu","Exécution des courtes peines de prison ; vidéoprotection avec analyse par intelligence artificielle",null,U.LISLYON2);
add("lisnard","educ","Plus d'autonomie pour les établissements ; financement public qui suit le choix des parents (avec critères sociaux) ; hausse de la rémunération des enseignants",null,U.LISLYON2);
NEWS.lisnard=NEWS.lisnard.filter(n=>!/^À venir/.test(n[1]));
news("lisnard",[["13 déc. 2026","Premier grand meeting, à Eurexpo (Lyon) : environ 15 000 personnes selon les organisateurs. Discours de 1 h 45 sur une « candidature de rupture, de vérité et de liberté » : fin des 35 heures, CSG des actifs −3 points, impôts de production divisés par deux, allocation sociale unique, suppression des ARS, guichet unique Sécurité sociale–complémentaires, réformes par ordonnances, quotas d'immigration.",U.LISLYON2],
 ["12 déc. 2026","Elabe pour BFMTV et La Tribune Dimanche (10–11 déc.) : 14,5 % avec tous les candidats, 21 % en candidat unique de la droite et du centre ; 50,5–49,5 face à Le Pen, duel testé pour la première fois par l'institut.",U.ELABED2],
 ["10 déc. 2026","Ifop-Fiducial pour LCI et Sud Radio (7–9 déc.) : 17 à 19 % selon les hypothèses, 23 % en candidat unique ; 50–50 face à Le Pen.",U.IFOP9]]);
{const l=cOf("lisnard");l.facts=["Déclaré le 31 mars 2026","3e dans les sondages","Meeting à Lyon le 13 déc. (15 000 pers.)"];
 l.line="Maire de Cannes, réélu président de l'Association des maires de France ; a quitté LR le 31 mars 2026. Troisième dans tous les sondages de décembre (14,5 à 17,5 % avec tous les candidats), loin devant Édouard Philippe. Au second tour face à Le Pen : 53–47 chez Odoxa, 50,5–49,5 chez Elabe, 50–50 chez Ifop-Fiducial et Harris Interactive. Premier grand meeting à Lyon le 13 décembre. Plaide pour une grande primaire ouverte.";}

// ---- Droite et centre
news("philippe",[["12 déc. 2026","Réunion publique à Château-Gontier-sur-Mayenne, puis déplacement en Ille-et-Vilaine.",U.PHMAY],
 ["12 déc. 2026","Elabe (10–11 déc.) : 6,5 à 10,5 % avec plusieurs candidats, 15,5 % en candidat unique ; battu 44–56 par Le Pen. Ifop-Fiducial (7–9 déc.) : 7 à 9 %, 17 % en candidat unique.",U.ELABED]]);
news("attal",[["12 déc. 2026","Elabe (10–11 déc.) : 3 % ; Ifop-Fiducial (7–9 déc.) : 3 %.",U.SONDAX]]);
news("retailleau",[["12 déc. 2026","Elabe (10–11 déc.) : 2,5 % ; Ifop-Fiducial (7–9 déc.) : 2 %. Reporte un déplacement prévu le 14 décembre en Mayenne.",U.PHMAY]]);

// ---- Marine Le Pen
news("lepen",[["13 déc. 2026","Déplacement à Mayotte, veille du deuxième anniversaire du cyclone Chido : visite de l'hôpital, réunion publique à Boueni ; désigne l'immigration comme « le problème numéro un » des services publics de l'île.",U.OMDEC],
 ["12 déc. 2026","Elabe (10–11 déc.) : 30 à 33 %, 38,5 % si Philippe est seul candidat de la droite et du centre ; battue 49,5–50,5 par Lisnard, gagnante face à Philippe et Glucksmann (56 %) et Mélenchon (67,5 %).",U.ELABED],
 ["11 déc. 2026","La Cour de cassation examinera ses QPC le 16 décembre ; l'audience sur les pourvois est annoncée pour le 4 mars 2027, décision attendue fin mars ou début avril. Si une QPC est transmise au Conseil constitutionnel, l'examen serait repoussé à juin. La liste des candidats doit être publiée au plus tard le 26 mars.",U.LPCASS],
 ["10 déc. 2026","Ifop-Fiducial (7–9 déc.) : 31 à 35 %, en baisse de 1 à 4 points ; 50–50 face à Lisnard.",U.IFOP9]]);
{const p=cOf("lepen");p.facts=["Déclarée le 7 juil. 2026","4e candidature, la dernière en cas de défaite","Lancement public le 25 oct.","Cassation : audience annoncée le 4 mars"];}
news("glucksmann",[["12 déc. 2026","Elabe (10–11 déc.) : 11,5 à 17 % selon les hypothèses ; battu 44–56 par Le Pen. Ifop-Fiducial (7–9 déc.) : 10 à 15,5 %.",U.ELABED]]);

UPDATED="14 décembre 2026";
