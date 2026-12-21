// ===== Mise à jour du 21 décembre 2026 =====
U.IFOP17="https://www.sudradio.fr/sud-radio/exclu-presidentielle-2027-david-lisnard-confirme-la-tendance";
U.IFOP17B="https://www.touteleurope.eu/vie-politique-des-etats-membres/presidentielle-2027-marine-le-pen-toujours-en-tete-des-sondages-a-quatre-mois-du-premier-tour-david-lisnard-talonne-jean-luc-melenchon/";
U.YG17="https://ygo-assets-websites-editorial-emea.yougov.net/documents/R%C3%A9sultats_YouGov_pour_le_HuffPost_Intentions_de_vote_D%C3%A9cembre_2026_16.12.2026_VF.pdf";
U.NUNEZ20="https://www.ouest-france.fr/elections/presidentielle/presidentielle-2027-la-decision-sur-les-dates-de-lelection-sera-prise-dans-les-jours-qui-viennent-annonce-laurent-nunez-d24106c6-fc75-11f1-a606-fb5dc38b9a4b";
U.PIGASSE="https://www.ouest-france.fr/elections/presidentielle/presidentielle-2027-matthieu-pigasse-renonce-a-se-presenter-et-prone-une-coalition-a-gauche-autour-de-jean-luc-melenchon-83f0e4ac-fc5f-11f1-a606-fb5dc38b9a4b";
U.LISBAY="https://www.europe1.fr/politique/il-faut-partir-maintenant-accuse-de-connivence-avec-lextreme-droite-david-lisnard-cible-directement-francois-bayrou-1262132";
U.PHNORD="https://www.sudradio.fr/societe/presidentielle-dans-le-nord-edouard-philippe-deroule-sa-campagne-sans-renverser-la-table";
U.RETLIS="https://www.boursorama.com/actualite-economique/actualites/presidentielle-lisnard-une-porte-de-sortie-inesperee-pour-retailleau-ea1e80177408772a71cf9a54b089a651";
U.KNAFO="https://www.europe1.fr/politique/presidentielle-2027-pour-sarah-knafo-chacun-doit-apporter-sa-part-a-ledifice-que-ce-soit-eric-zemmour-que-ce-soit-david-lisnard-ou-les-autres-1259045";
U.GLGC="https://legrandcontinent.eu/fr/2026/12/18/comment-raphael-glucksmann-veut-presider-la-france-entretien-exclusif/";

// « ¤ » retiré des mesures de plus de deux semaines (meeting de Glucksmann du 6 déc., Le Pen à Rome)
["glucksmann","lepen"].forEach(id=>Object.values(cOf(id).t||{}).forEach(a=>{if(Array.isArray(a))a.forEach((s,i)=>{if(s.startsWith("¤"))a[i]=s.slice(1)})}));

// ---- Sondages : Ifop-Fiducial (14–16 déc.) et YouGov pour Le HuffPost (9–15 déc.) ; retrait de Cluster17 (30 nov.) et Ifop-Fiducial (1er déc.), plus de trois semaines
NOVP.splice(NOVP.findIndex(p=>p[0]==="Cluster17"&&p[1]==="30 nov."),1);
NOVP.splice(NOVP.findIndex(p=>p[0]==="Ifop-Fiducial"&&p[1]==="1er déc."),1);
NOVP.unshift(["YouGov","17 déc.",U.YG17,{lepen:31,melenchon:15,lisnard:15,glucksmann:12,philippe:5,attal:4,retailleau:4}]);
NOVP.unshift(["Ifop-Fiducial","17 déc.",U.IFOP17,{lepen:31.5,melenchon:19,lisnard:17,glucksmann:11.5,philippe:6,attal:3,retailleau:2.5}]);
NOVP.sort((a,b)=>{const d=s=>{const m=s.match(/(\d+)(?:er)? (\S+)/);return (m[2].startsWith("déc")?100:0)+ +m[1]};return d(b[1])-d(a[1])});
{const fv={};POLLS.forEach(r=>{if(r[8])fv[r[8]]=r[3]});
 const rows=["lepen","melenchon","philippe","glucksmann","lisnard","retailleau","attal"].map(id=>{const v=NOVP.map(p=>p[3][id]).filter(x=>x!=null),avg=v.reduce((s,x)=>s+x,0)/v.length;
  return {id,avg:Math.round(avg*10)/10,n:v.length,lo:Math.min(...v),hi:Math.max(...v),d:fv[id]!=null?Math.round((avg-fv[id])*10)/10:null}}).sort((a,b)=>b.avg-a.avg);
 NOVAVG.length=0;rows.forEach(r=>{NOVAVG.push(r);POLLOF[r.id]={avg:r.avg,n:r.n,lo:r.lo,hi:r.hi,d:r.d,nov:true}});}
{const add2=(inst,dt,opp,a,b)=>{let e=SECOND.find(x=>x[0]===opp);if(!e){e=[opp,[]];SECOND.push(e)}e[1].unshift([inst,dt,a,b])};
 add2("YouGov","9–15 déc.","Lisnard",53,47);add2("YouGov","9–15 déc.","Philippe",58,42);add2("YouGov","9–15 déc.","Glucksmann",56,44);
 add2("YouGov","9–15 déc.","Mélenchon",67,33);add2("YouGov","9–15 déc.","Attal",60,40);
 add2("Ifop-Fiducial","14–16 déc.","Lisnard",51,49);add2("Ifop-Fiducial","14–16 déc.","Glucksmann",55,45);
 add2("Ifop-Fiducial","14–16 déc.","Philippe",57,43);add2("Ifop-Fiducial","14–16 déc.","Mélenchon",66,34);}

// ---- Marine Le Pen
news("lepen",[["17 déc. 2026","Ifop-Fiducial (14–16 déc.) : 31,5 % ; repasse devant Lisnard au second tour (51–49) ; bat Glucksmann (55 %), Philippe (57 %) et Mélenchon (66 %). YouGov pour Le HuffPost (9–15 déc.) : 31 % ; 53–47 face à Lisnard.",U.IFOP17B]]);

// ---- David Lisnard
news("lisnard",[["20 déc. 2026","Après avoir jugé Sarah Knafo économiquement plus proche de lui que d'Éric Zemmour, est accusé par François Bayrou d'ouvrir « la porte à une entente avec l'extrême droite ». Lui répond : « Il faut partir maintenant ».",U.LISBAY],
 ["17 déc. 2026","Ifop-Fiducial (14–16 déc.) : 17 %, 23 % en candidat unique de la droite et du centre (devant Mélenchon) ; 49–51 face à Le Pen. YouGov (9–15 déc.) : 15 %, à égalité avec Mélenchon ; 47–53 face à Le Pen.",U.IFOP17B],
 ["15 déc. 2026","Sur RTL, à propos de Bruno Retailleau : « Nous avons vocation à gouverner ensemble ».",U.RETLIS]]);
{const l=cOf("lisnard");
 l.line="Maire de Cannes, président de l'Association des maires de France (en réserve à partir du 15 janvier 2027) ; a quitté LR le 31 mars 2026. Troisième dans tous les sondages de décembre (14,5 à 18 % avec tous les candidats), loin devant Édouard Philippe ; 23 % en candidat unique de la droite et du centre chez Ifop-Fiducial. Au second tour face à Le Pen : 53–47 chez Odoxa, 51–49 chez OpinionWay, 50,5–49,5 chez Elabe, mais 49–51 chez Ifop-Fiducial (14–16 déc.) et 47–53 chez YouGov. Premier grand meeting à Lyon le 13 décembre. Plaide pour une grande primaire ouverte.";}

// ---- Jean-Luc Mélenchon : ralliement de Matthieu Pigasse
news("melenchon",[["20 déc. 2026","Le banquier d'affaires Matthieu Pigasse renonce à se présenter et prône sur Sud Radio une « coalition » de la gauche menée par Mélenchon.",U.PIGASSE],
 ["17 déc. 2026","Ifop-Fiducial (14–16 déc.) : 19 % (21,5 % si Lisnard est seul candidat de la droite et du centre) ; battu 34–66 par Le Pen. YouGov (9–15 déc.) : 15 %.",U.IFOP17B]]);

// ---- Raphaël Glucksmann : entretien au Grand Continent (18 déc.)
add("glucksmann","inst","Vote de confiance obligatoire pour tout nouveau gouvernement ; président du Conseil constitutionnel élu par ses pairs ; référendum sur la proportionnelle si le Parlement ne l'adopte pas",null,U.GLGC);
add("glucksmann","europe","Utiliser les avoirs russes gelés (210 Md€) pour aider l'Ukraine ; un siège européen au Conseil de sécurité de l'ONU, sans remplacer celui de la France",null,U.GLGC);
news("glucksmann",[["20 déc. 2026","Matthieu Pigasse, ralliant Mélenchon, lui reproche de s'opposer à l'union des gauches.",U.PIGASSE],
 ["18 déc. 2026","Entretien au Grand Continent : proportionnelle avant toute dissolution, vote de confiance obligatoire, suppression du 49.3, avoirs russes gelés pour l'Ukraine, dimension européenne de la dissuasion.",U.GLGC],
 ["17 déc. 2026","Ifop-Fiducial (14–16 déc.) : 11,5 % ; YouGov (9–15 déc.) : 12 %.",U.IFOP17B]]);

// ---- Édouard Philippe : déplacement dans le Nord (19 déc.)
add("philippe","eco","4 millions de logements construits en dix ans ; fin de la « surtransposition » des normes européennes ; supprimer le code des marchés publics une fois le règlement européen adopté",null,U.PHNORD);
news("philippe",[["19 déc. 2026","Dans le Nord avec Gérald Darmanin (Douai, Templeuve-en-Pévèle) : fin des 35 heures par accord d'entreprise, 4 millions de logements en dix ans ; veut garder l'école et la Sécurité sociale. « Une fois qu'on a renversé la table, il faut savoir où est-ce qu'on mange. » Réunion publique à Colmar le 21 décembre, meeting à Arras le 14 janvier.",U.PHNORD],
 ["17 déc. 2026","Ifop-Fiducial (14–16 déc.) : 6 % (16,5 % en candidat unique, non qualifié) ; YouGov (9–15 déc.) : 5 %.",U.IFOP17B]]);

// ---- Bruno Retailleau, Gabriel Attal
news("retailleau",[["16 déc. 2026","Selon l'AFP, son entourage n'envisage aucun retrait avant Noël ; une décision « vers la fin janvier » est évoquée, avec un probable soutien à Lisnard. Lui répond : « Je continue ma campagne. »",U.RETLIS],
 ["17 déc. 2026","Ifop-Fiducial (14–16 déc.) : 2,5 % ; YouGov (9–15 déc.) : 4 %.",U.IFOP17B]]);
news("attal",[["17 déc. 2026","Ifop-Fiducial (14–16 déc.) : 3 % ; YouGov (9–15 déc.) : 4 %, battu 40–60 par Le Pen.",U.YG17]]);

// ---- Éric Zemmour
news("zemmour",[["16 déc. 2026","Sarah Knafo, à Paris : « Chacun doit apporter sa part à l'édifice, que ce soit Éric Zemmour, que ce soit David Lisnard ». YouGov (9–15 déc.) : 3 %.",U.KNAFO]]);

UPDATED="21 décembre 2026";
