// ===== Mise à jour du 17 décembre 2026 =====
U.OW16="https://www.europe1.fr/politique/sondage-presidentielle-2027-david-lisnard-talonne-jean-luc-melenchon-au-premier-tour-et-pourrait-battre-marine-le-pen-au-second-1258739";
U.OW16B="https://sondax.fr/";
U.LPQPC="https://www.europe1.fr/politique/la-cour-de-cassation-rejette-la-question-prioritaire-de-constitutionnalite-de-marine-le-pen-son-pourvoi-examine-le-4-mars-2027-1259777";
U.LPLIS="https://www.europe1.fr/politique/presidentielle-2027-marine-le-pen-durcit-le-ton-contre-david-lisnard-1259123";
U.NUNEZ="https://www.europe1.fr/politique/presidentielle-2027-vers-un-avancement-des-dates-du-scrutin-aux-11-et-25-avril-le-ministre-de-linterieur-tranchera-avant-noel-1259396";
U.OFDIRECT="https://ouest-france.fr/elections/presidentielle/direct-presidentielle-2027-laurent-nunez-va-recevoir-les-partis-politiques-pour-une-nouvelle-consultation-sur-les-dates-du-scrutin-bfd9d516-2405-4484-ac5a-d91c7120ad53";
U.LILLE="https://www.sudradio.fr/societe/insoumis-et-verts-peuvent-gagner-la-presidentielle-dit-tondelier-en-meeting-avec-lfi";
U.RINERL="https://lanouvelletribune.info/2026/12/presidentielle-2027-teddy-riner-expose-ses-priorites-dans-une-lettre-adressee-aux-francais/";
U.ODOXAADH="https://www.ouest-france.fr/elections/presidentielle/sondage-presidentielle-2027-lisnard-talonne-le-pen-et-bardella-envol-de-melenchon-macron-tres-impopulaire-le-tour-des-cotes-dadhesion-de0b49d8-f7d1-11f1-a42a-9e0dd52ecb90";

// ---- Sondages : OpinionWay pour CNews (14–15 déc.) ; retrait d'OpinionWay du 26 nov. (trois semaines)
NOVP.splice(NOVP.findIndex(p=>p[0]==="OpinionWay"&&p[1]==="26 nov."),1);
NOVP.unshift(["OpinionWay","16 déc.",U.OW16,{lepen:32,melenchon:19,lisnard:18,glucksmann:12,philippe:7,attal:2,retailleau:3}]);
NOVP.sort((a,b)=>{const d=s=>{const m=s.match(/(\d+)(?:er)? (\S+)/);return (m[2].startsWith("déc")?100:0)+ +m[1]};return d(b[1])-d(a[1])});
{const fv={};POLLS.forEach(r=>{if(r[8])fv[r[8]]=r[3]});
 const rows=["lepen","melenchon","philippe","glucksmann","lisnard","retailleau","attal"].map(id=>{const v=NOVP.map(p=>p[3][id]).filter(x=>x!=null),avg=v.reduce((s,x)=>s+x,0)/v.length;
  return {id,avg:Math.round(avg*10)/10,n:v.length,lo:Math.min(...v),hi:Math.max(...v),d:fv[id]!=null?Math.round((avg-fv[id])*10)/10:null}}).sort((a,b)=>b.avg-a.avg);
 NOVAVG.length=0;rows.forEach(r=>{NOVAVG.push(r);POLLOF[r.id]={avg:r.avg,n:r.n,lo:r.lo,hi:r.hi,d:r.d,nov:true}});}
{const add2=(inst,dt,opp,a,b)=>{let e=SECOND.find(x=>x[0]===opp);if(!e){e=[opp,[]];SECOND.push(e)}e[1].unshift([inst,dt,a,b])};
 add2("OpinionWay","14–15 déc.","Lisnard",49,51);add2("OpinionWay","14–15 déc.","Glucksmann",55,45);add2("OpinionWay","14–15 déc.","Mélenchon",68,32);}

// ---- Marine Le Pen
news("lepen",[["16 déc. 2026","La Cour de cassation refuse de transmettre ses questions prioritaires de constitutionnalité au Conseil constitutionnel. L'examen des pourvois contre l'arrêt de la cour d'appel de Paris reste fixé au 4 mars 2027.",U.LPQPC],
 ["16 déc. 2026","OpinionWay pour CNews (14–15 déc.) : 32 % au premier tour ; battue 49–51 par Lisnard, gagnante face à Glucksmann (55 %) et Mélenchon (68 %).",U.OW16],
 ["15 déc. 2026","En déplacement à La Réunion, attaque David Lisnard : « la liberté du renard dans le poulailler » ; juge sa déchéance de nationalité élargie « absurde ». Annonce un meeting à Vannes le 16 janvier et affirme qu'aucune décision ne l'empêchera de se présenter.",U.LPLIS],
 ["15 déc. 2026","Odoxa (9–10 déc.) : première au classement des cotes d'adhésion (35 %), devant Jordan Bardella (32 %) et David Lisnard (29 %).",U.ODOXAADH]]);
{const p=cOf("lepen");p.facts=["Déclarée le 7 juil. 2026","4e candidature, la dernière en cas de défaite","QPC rejetées le 16 déc.","Cassation : audience le 4 mars"];}

// ---- David Lisnard
news("lisnard",[["16 déc. 2026","OpinionWay pour CNews (14–15 déc.) : 18 % (+6 depuis le 26 nov.), à un point de Mélenchon ; 51–49 face à Le Pen au second tour.",U.OW16],
 ["15 déc. 2026","Se met en réserve de la présidence de l'Association des maires de France à partir du 15 janvier. Souhaite avancer les dates du scrutin ; ne ferme pas la porte à une alliance avec Bruno Retailleau. Visé par Marine Le Pen depuis La Réunion.",U.OFDIRECT]]);
{const l=cOf("lisnard");l.facts=["Déclaré le 31 mars 2026","3e dans les sondages","En réserve de l'AMF à partir du 15 janv."];
 l.line="Maire de Cannes, président de l'Association des maires de France (en réserve à partir du 15 janvier 2027) ; a quitté LR le 31 mars 2026. Troisième dans tous les sondages de décembre (14,5 à 18 % avec tous les candidats), loin devant Édouard Philippe. Au second tour face à Le Pen : 53–47 chez Odoxa, 51–49 chez OpinionWay, 50,5–49,5 chez Elabe, 50–50 chez Ifop-Fiducial et Harris Interactive. Premier grand meeting à Lyon le 13 décembre. Plaide pour une grande primaire ouverte.";}

// ---- Jean-Luc Mélenchon
news("melenchon",[["16 déc. 2026","OpinionWay pour CNews (14–15 déc.) : 19 % (+3 depuis le 26 nov.) ; battu 32–68 par Le Pen.",U.OW16],
 ["15 déc. 2026","Premier meeting commun LFI–Écologistes à Lille, avec Marine Tondelier et Clémence Guetté : « Ensemble, nous pouvons gagner ». Les Écologistes prêteront de l'argent à sa campagne. Meeting prévu le 17 décembre en Guadeloupe.",U.LILLE]]);
news("tondelier",[["15 déc. 2026","À Lille, premier meeting commun avec LFI : Mélenchon est selon elle le seul candidat de gauche capable d'accéder au second tour. La veille, elle lui avait demandé une « clarification » sur l'antisémitisme.",U.LILLE]]);

// ---- Droite et centre
news("philippe",[["16 déc. 2026","OpinionWay pour CNews (14–15 déc.) : 7 %.",U.OW16],
 ["15 déc. 2026","Sur BFMTV, écarte tout retrait : fera campagne « de manière extrêmement déterminée » ; les candidats « prendront leurs responsabilités » en mars ou avril. Dit ses « désaccords » avec Lisnard sur la refondation de la Sécurité sociale.",U.OFDIRECT]]);
news("attal",[["16 déc. 2026","OpinionWay pour CNews (14–15 déc.) : 2 %.",U.OW16]]);
news("retailleau",[["16 déc. 2026","OpinionWay pour CNews (14–15 déc.) : 3 %.",U.OW16]]);
news("glucksmann",[["16 déc. 2026","OpinionWay pour CNews (14–15 déc.) : 12 % (+2) ; battu 45–55 par Le Pen.",U.OW16],
 ["15 déc. 2026","Critique l'alliance entre LFI et les Écologistes.",U.OFDIRECT]]);

// ---- Teddy Riner : lettre aux Français (15 déc.)
news("riner",[["15 déc. 2026","Publie sur X une lettre aux Français où il se présente en « président de rassemblement » et annonce « huit ambitions » ; les mesures concrètes viendront au fil de la campagne.",U.RINERL]]);

// ---- Nicolas Dupont-Aignan
news("nda",[["15 déc. 2026","Veut instaurer un référendum d'initiative citoyenne.",U.OFDIRECT]]);

UPDATED="17 décembre 2026";
