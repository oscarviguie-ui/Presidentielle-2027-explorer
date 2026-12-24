// ===== Mise à jour du 24 décembre 2026 =====
U.HARRIS20="https://www.bluewin.ch/fr/infos/monde/france-m-lenchon-et-lisnard-toujours-au-coude-coude-li.3721138";
U.HARRIS20B="https://www.lagazettefrance.fr/article/lisnard-talonne-toujours-melenchon-pour-une-qualification-au-second-tour-selon-un-sondage";
U.DATES23="https://www.ouest-france.fr/elections/presidentielle/presidentielle-2027-lelysee-a-avance-les-dates-du-scrutin-aux-11-et-25-avril-jean-luc-melenchon-denonce-une-situation-insupportable-8393151d-a7db-45e3-9e4b-7c72cbc202e8";
U.PHCOLMAR="https://www.boursedirect.fr/fr/actualites/categorie/politique/presidentielle-des-sondages-decevants-ne-veulent-pas-dire-que-c-est-plie-estime-edouard-philippe-afp-abb6374f663a9377ed1ce926642fe91d7ec64078";
U.ATTALFIG="https://www.journaldunet.com/business/action-publique/1560437-gabriel-attal-renonce-a-la-primaire-pour-2027/";

// Aucune mesure « ¤ » n'a plus de deux semaines (les plus anciennes datent du meeting de Lisnard à Lyon, le 13 déc.)

// ---- Sondages : Toluna Harris Interactive pour M6, RTL et L'Express (15–17 déc., publié le 20 déc.) ; retrait de la vague du 4 déc. (même institut, plus de deux semaines)
NOVP.splice(NOVP.findIndex(p=>p[0]==="Harris Interactive"&&p[1]==="4 déc."),1);
NOVP.unshift(["Harris Interactive","20 déc.",U.HARRIS20,{lepen:31,melenchon:19,lisnard:18,glucksmann:10,philippe:8,retailleau:3}]);
NOVP.sort((a,b)=>{const d=s=>{const m=s.match(/(\d+)(?:er)? (\S+)/);return (m[2].startsWith("déc")?100:0)+ +m[1]};return d(b[1])-d(a[1])});
{const fv={};POLLS.forEach(r=>{if(r[8])fv[r[8]]=r[3]});
 const rows=["lepen","melenchon","philippe","glucksmann","lisnard","retailleau","attal"].map(id=>{const v=NOVP.map(p=>p[3][id]).filter(x=>x!=null),avg=v.reduce((s,x)=>s+x,0)/v.length;
  return {id,avg:Math.round(avg*10)/10,n:v.length,lo:Math.min(...v),hi:Math.max(...v),d:fv[id]!=null?Math.round((avg-fv[id])*10)/10:null}}).sort((a,b)=>b.avg-a.avg);
 NOVAVG.length=0;rows.forEach(r=>{NOVAVG.push(r);POLLOF[r.id]={avg:r.avg,n:r.n,lo:r.lo,hi:r.hi,d:r.d,nov:true}});}
{const add2=(inst,dt,opp,a,b)=>{let e=SECOND.find(x=>x[0]===opp);if(!e){e=[opp,[]];SECOND.push(e)}e[1].unshift([inst,dt,a,b])};
 add2("Harris Interactive","15–17 déc.","Mélenchon",66,34);add2("Harris Interactive","15–17 déc.","Lisnard",50,50);}

// ---- Dates du scrutin avancées aux 11 et 25 avril (23 déc.)
news("melenchon",[["23 déc. 2026","Après l'annonce par l'Élysée d'un scrutin avancé aux 11 et 25 avril : « Cette situation est insupportable. » LFI demande une campagne nationale d'information et un relèvement du plafond des dépenses ; Mélenchon promet une autorité électorale indépendante.",U.DATES23],
 ["20 déc. 2026","Toluna Harris Interactive (15–17 déc.) : 19 % (18 à 19 % selon les hypothèses) ; battu 34–66 par Le Pen (31–69 début décembre).",U.HARRIS20B]]);
news("retailleau",[["23 déc. 2026","Sur le scrutin avancé aux 11 et 25 avril, qu'il avait demandé au Conseil constitutionnel : « Mieux vaut tard que jamais. »",U.DATES23],
 ["20 déc. 2026","Toluna Harris Interactive (15–17 déc.) : 3 %.",U.HARRIS20]]);
news("philippe",[["23 déc. 2026","Son entourage juge « bonne » la décision d'avancer le scrutin aux 11 et 25 avril.",U.DATES23],
 ["21 déc. 2026","À Colmar, devant environ 150 personnes : des sondages décevants ne veulent pas dire que « c'est plié » ; « Ce qui compte, ce n'est pas les instituts de sondage, c'est les urnes ».",U.PHCOLMAR],
 ["20 déc. 2026","Toluna Harris Interactive (15–17 déc.) : 6 à 8 % selon qu'il est présenté avec ou sans Gabriel Attal ; distancé par Lisnard.",U.HARRIS20B]]);
news("glucksmann",[["23 déc. 2026","Son équipe qualifie d'« ajustement pertinent » le scrutin avancé aux 11 et 25 avril.",U.DATES23],
 ["20 déc. 2026","Toluna Harris Interactive (15–17 déc.) : 10 % (10 à 11 % selon les hypothèses).",U.HARRIS20B]]);
news("lepen",[["23 déc. 2026","Scrutin avancé aux 11 et 25 avril : pour Jean-Philippe Tanguy (RN), « c'est un peu n'importe quoi », le parti ayant déjà réservé ses salles.",U.DATES23],
 ["20 déc. 2026","Toluna Harris Interactive (15–17 déc.) : 31 % (31 à 32 % selon les hypothèses) ; 50–50 face à Lisnard, 66–34 face à Mélenchon.",U.HARRIS20]]);
news("lisnard",[["20 déc. 2026","Toluna Harris Interactive (15–17 déc.) : 17 à 18 % (+1 point), juste derrière Mélenchon (18 à 19 %) ; 50–50 face à Le Pen au second tour.",U.HARRIS20B]]);
news("attal",[["14 déc. 2026","Dans Le Figaro, enterre la primaire : « Edouard Philippe a décidé de torpiller son organisation », « les ego ont tué la primaire » ; « Je continue ma campagne. » S'estime délié de l'accord prévoyant le ralliement du moins bien placé d'ici fin février.",U.ATTALFIG]]);
{const l=cOf("lisnard");
 l.line="Maire de Cannes, président de l'Association des maires de France (en réserve à partir du 15 janvier 2027) ; a quitté LR le 31 mars 2026. Troisième dans tous les sondages de décembre (14,5 à 18 % avec tous les candidats), loin devant Édouard Philippe ; 23 % en candidat unique de la droite et du centre chez Ifop-Fiducial. Au second tour face à Le Pen : 53–47 chez Odoxa, 51–49 chez OpinionWay, 50,5–49,5 chez Elabe, 50–50 chez Toluna Harris Interactive (15–17 déc.), mais 49–51 chez Ifop-Fiducial (14–16 déc.) et 47–53 chez YouGov. Premier grand meeting à Lyon le 13 décembre. Plaide pour une grande primaire ouverte.";}

UPDATED="24 décembre 2026";
