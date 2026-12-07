
// ===== Mise à jour du 7 décembre 2026 =====
U.IPSOS4="https://www.ipsos.com/fr-fr/presidentielle-2027-intentions-de-vote-enquete-electorale-decembre-2026";
U.IPSOS4B="https://www.lessentiel.lu/fr/story/presidentielle-en-france-lisnard-serait-le-mieux-place-face-a-le-pen-au-second-tour-103680453";
U.HARRISD="https://lpost.be/france-un-nouveau-sondage-voit-david-lisnard-faire-jeu-egal-avec-marine-le-pen-au-second-tour/";
U.HARRISD2="https://www.pollingforecast.com/fr/polls/1001719";
U.ATTHEC="https://www.publicsenat.fr/actualites/politique/presidentielle-2027-si-edouard-philippe-ne-veut-pas-de-la-primaire-la-primaire-naura-pas-lieu-estime-gabriel-attal";
U.DEB187="https://www.boursorama.com/actualite-economique/actualites/france-presidentielle-pres-de-190-elus-demandent-un-debat-du-centre-et-de-la-droite-la-tribune-dimanche-5108bca5a3760dedfbbc489d7138c060";
U.DEB187B="https://stephanelarue.com/presidentielle-philippe-attal-et-retailleau-disent-oui-au-debat-lisnard-reste-muet/";
U.RETCC="https://actu.orange.fr/politique/retailleau-saisit-le-conseil-constitutionnel-sur-les-dates-de-la-presidentielle-CNT000002udgx2.html";
U.MELHAV="https://www.tendanceouest.com/actualite-444778-election-presidentielle-2027-en-meeting-au-havre-jean-luc-melenchon-attaque-edouard-philippe-et-david-lisnard";
U.GLVIL="https://www.bluewin.ch/fr/infos/monde/un-second-tour-suicidaire-en-meeting-a-paris-raphael-glucksmann-renvoie-dos-a-dos-le-pen-et-melenchon-li.3701236";
U.GLVIL2="https://fr.news.yahoo.com/presidentielle-raphael-glucksmann-assure-france-162338486.html";
U.LPROME="https://www.aljazeera.com/news/2026/12/6/frances-le-pen-to-meet-italys-meloni-with-eyes-on-european-alliance";
U.ROUAV="https://www.lagazettefrance.fr/article/on-ira-jusqu-au-bout-au-meeting-de-fabien-roussel-le-camp-communiste-determine-a-garder-son-candidat";
U.LISLYON="https://www.unenouvelleenergie.fr/event/meeting-de-david-lisnard-a-lyon/";

// ---- Sondages : Ipsos bva (26 nov.–3 déc.) et Toluna Harris Interactive (2–3 déc.) ; retrait d'Elabe (15 nov., plus de trois semaines)
NOVP.splice(NOVP.findIndex(p=>p[0]==="Elabe"&&p[1]==="15 nov."),1);
NOVP.unshift(
 ["Ipsos bva","6 déc.",U.IPSOS4,{lepen:29.5,melenchon:17.5,lisnard:13.5,glucksmann:11,philippe:7.5,attal:3,retailleau:3}],
 // Glucksmann non repris : 9 ou 10 % selon les relevés consultés
 ["Harris Interactive","4 déc.",U.HARRISD2,{lepen:31,melenchon:17,lisnard:16,philippe:6,attal:5,retailleau:4}]);
NOVP.sort((a,b)=>{const d=s=>{const m=s.match(/(\d+)(?:er)? (\S+)/);return (m[2].startsWith("déc")?100:0)+ +m[1]};return d(b[1])-d(a[1])});
{const fv={};POLLS.forEach(r=>{if(r[8])fv[r[8]]=r[3]});
 const rows=["lepen","melenchon","philippe","glucksmann","lisnard","retailleau","attal"].map(id=>{const v=NOVP.map(p=>p[3][id]).filter(x=>x!=null),avg=v.reduce((s,x)=>s+x,0)/v.length;
  return {id,avg:Math.round(avg*10)/10,n:v.length,lo:Math.min(...v),hi:Math.max(...v),d:fv[id]!=null?Math.round((avg-fv[id])*10)/10:null}}).sort((a,b)=>b.avg-a.avg);
 NOVAVG.length=0;rows.forEach(r=>{NOVAVG.push(r);POLLOF[r.id]={avg:r.avg,n:r.n,lo:r.lo,hi:r.hi,d:r.d,nov:true}});}
// Second tour Toluna Harris Interactive (2–3 déc.)
{const add2=(opp,a,b)=>{let e=SECOND.find(x=>x[0]===opp);if(!e){e=[opp,[]];SECOND.push(e)}e[1].unshift(["Harris Interactive","2–3 déc.",a,b])};
 add2("Mélenchon",69,31);add2("Lisnard",50,50);}

// ---- David Lisnard
news("lisnard",[["13 déc. 2026","À venir : grand meeting à Eurexpo Lyon (Chassieu), 15 h.",U.LISLYON],
 ["6 déc. 2026","Sondage Ipsos bva pour Le Monde (26 nov.–3 déc.) : 13,5 à 17 % selon les hypothèses, troisième ; le mieux placé face à Le Pen au second tour selon l'institut.",U.IPSOS4B],
 ["6 déc. 2026","Pas de réponse à l'appel de 187 parlementaires à un débat des quatre candidats de la droite et du centre ; il conditionne tout débat à une primaire.",U.DEB187B],
 ["4 déc. 2026","Toluna Harris Interactive (M6, RTL, L'Express) : 16 % au premier tour (11 % mi-novembre) ; 50–50 face à Le Pen au second tour.",U.HARRISD]]);
{const l=cOf("lisnard");l.facts=["Déclaré le 31 mars 2026","3e dans les sondages","Harris : 50–50 face à Le Pen (4 déc.)"];
 l.line="Maire de Cannes, réélu président de l'Association des maires de France ; a quitté LR le 31 mars 2026. Troisième dans tous les sondages de fin novembre et début décembre (13,5 à 16 %), devant Édouard Philippe. À égalité avec Le Pen au second tour chez Harris Interactive. Plaide pour une grande primaire ouverte et refuse des débats sans vote.";}

// ---- Droite et centre : appel de 187 parlementaires à un débat (6 déc.)
news("philippe",[["6 déc. 2026","Accepte « avec plaisir » l'invitation de 187 parlementaires (LR, Renaissance, Horizons, MoDem, Liot) à un débat des quatre candidats devant eux, évoqué pour le 12 janvier. Ipsos bva : 7,5 % dans l'hypothèse la plus large, opinions défavorables à 58 % (+11 depuis avril).",U.DEB187],
 ["5 déc. 2026","Visé par Jean-Luc Mélenchon, en meeting dans sa ville du Havre (« Tu es cuit »).",U.MELHAV]]);
news("attal",[["6 déc. 2026","Prêt à participer au débat proposé par 187 parlementaires, selon son entourage.",U.DEB187B],
 ["2 déc. 2026","Sur HEC Débats (Public Sénat) : « Si Édouard Philippe ne veut pas de la primaire, la primaire n'aura pas lieu ». Juge « absurde » l'idée de Lisnard d'y inclure Éric Zemmour.",U.ATTHEC]]);
news("retailleau",[["6 déc. 2026","Prêt à participer au débat proposé par 187 parlementaires, selon son entourage.",U.DEB187B],
 ["5 déc. 2026","Saisit le Conseil constitutionnel pour avancer l'élection d'une semaine (11 et 25 avril au lieu du 18 avril et du 2 mai), estimant que les manifestations du 1er-Mai, la veille du second tour, porteraient atteinte à la sincérité du scrutin.",U.RETCC]]);
{const r=cOf("retailleau");r.facts=["Investi par LR le 19 avr. 2026","73,8 % des adhérents","Demande d'avancer le scrutin (5 déc.)"];}

// ---- Gauche
add("glucksmann","eco","Hausse de 80 à 150 € nets par mois pour les salariés gagnant moins de 4 000 €, dès le 1er septembre 2027, par une baisse de CSG financée par une contribution sur les « méga-héritages »",
 "Annoncé au meeting de Paris du 6 décembre. Montant de la baisse de CSG, seuil et taux de la contribution sur les héritages non précisés. Programme complet annoncé pour janvier.",U.GLVIL);
add("glucksmann","inst","Adopter la proportionnelle avant toute dissolution de l'Assemblée nationale",null,U.GLVIL);
add("glucksmann","educ","Loi de programmation éducation-culture (annoncée parmi ses priorités, sans chiffrage)",null,U.GLVIL);
news("glucksmann",[["6 déc. 2026","Premier grand meeting, à La Villette (Paris) : environ 12 000 personnes selon son équipe. Refuse « un second tour suicidaire » Le Pen–Mélenchon ; annonce une hausse des salaires sous 4 000 €, la proportionnelle, une loi sur l'égal accès aux soins, une réforme des retraites « juste », un plan handicap, un statut des mères isolées et un plan de relance du logement social. Programme complet en janvier.",U.GLVIL],
 ["6 déc. 2026","Ipsos bva pour Le Monde : 11 à 14 % selon les hypothèses.",U.IPSOS4B]]);
{const g=cOf("glucksmann");g.facts=(g.facts||[]).filter(f=>!/meeting/i.test(f)).concat(["Meeting à Paris le 6 déc."]);}
news("melenchon",[["6 déc. 2026","Ipsos bva pour Le Monde : 17,5 % dans toutes les hypothèses (+2 points depuis septembre), qualifié pour le second tour dans les cinq. Harris Interactive : battu 69–31 par Le Pen.",U.IPSOS4B],
 ["5 déc. 2026","Meeting au Havre, ville d'Édouard Philippe (4 000 personnes à l'intérieur et 6 000 dehors selon les organisateurs) : attaque Philippe (moratoire sur les normes, 250 000 postes de fonctionnaires en moins) et Lisnard, qu'il met au même niveau que Le Pen.",U.MELHAV]]);
news("roussel",[["6 déc. 2026","Meeting à Avion (Pas-de-Calais) devant au moins 2 000 militants : exclut une candidature commune avec LFI, « j'y serai jusqu'au bout ». Prochains meetings à Paris en février et à Marseille en avril.",U.ROUAV]]);

// ---- Marine Le Pen
add("lepen","europe","Réduire de 60 % en cinq ans la contribution de la France au budget de l'UE ; chercher avec l'Italie à repousser l'accord sur le prochain budget européen après la présidentielle",null,U.LPROME);
news("lepen",[["6 déc. 2026","Reçue à Rome par Giorgia Meloni, puis intervient au rassemblement annuel de Fratelli d'Italia avec Marion Maréchal ; évoque une minorité de blocage au Conseil européen si elle est élue.",U.LPROME],
 ["6 déc. 2026","Ipsos bva pour Le Monde : 29,5 à 34 % (−3,5 points depuis septembre). Harris Interactive : 31 % ; à égalité 50–50 avec Lisnard au second tour.",U.IPSOS4B]]);

UPDATED="7 décembre 2026";
