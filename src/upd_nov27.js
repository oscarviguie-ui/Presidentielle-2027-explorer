// ===== Mise à jour du 27 novembre 2026 =====
// « ¤ » en tête = nouveauté depuis la mise à jour précédente ; « @@url » en fin = source propre à la mesure.
const U={
 DEB:"https://www.connaissancedesenergies.org/afp/impots-logement-smic-ce-quil-faut-retenir-du-debat-entre-candidats-a-la-presidentielle-261116",
 LPR:"https://www.publicsenat.fr/actualites/politique/presidentielle-2027-que-contient-la-reforme-des-retraites-presentee-par-marine-le-pen",
 P27:"https://www.presidentielle-2027.com/candidats-a-la-presidentielle-2027/",
 PH18:"https://lepetitjournal.com/expat-politique/actualites/presidentielle-en-recul-dans-les-sondages-philippe-mise-sur-un-projet-radical-et-serieux-459183",
 PHEU:"https://fr.euronews.com/2026/11/18/immigration-retraites-ukraine-edouard-philippe-devoile-les-grandes-lignes-de-son-programme",
 GL100:"https://www.publicsenat.fr/actualites/politique/presidentielle-2027-raphael-glucksmann-met-200-milliards-sur-la-table-et-invite-le-senat-a-voter-en-faveur-dune-future-republique-ecologique",
 VIL:"https://votons-2027.fr/candidats/villepin/programme",
 VILF:"https://lcp.fr/actualites/presidentielle-2027-dominique-villepin-veut-une-nouvelle-abolition-des-privileges-et-un",
 TOND:"https://lcp.fr/actualites/presidentielle-2027-marine-tondelier-prete-a-une-coalition-autour-de-jean-luc-melenchon",
 TONDPS:"https://www.publicsenat.fr/actualites/politique/la-main-tendue-de-marine-tondelier-a-melenchon-peut-elle-faire-imploser-les-ecologistes",
 PRIM:"https://www.publicsenat.fr/actualites/politique/primaire-les-equipes-dattal-retailleau-et-lisnard-salignent-sur-un-vote-en-janvier-moins-sur-le-cas-deric-zemmour",
 IFOP:"https://www.sudradio.fr/sud-radio/presidentielle-2027-le-pen-et-melenchon-qualifies-dans-tous-les-scenarios-la-droite-et-le-centre-disperses",
 CL17:"https://www.i24news.tv/fr/actu/france/artc-presidentielle-2027-marine-le-pen-toujours-en-tete-des-sondages-jean-luc-melenchon-progresse",
 ELABE:"https://www.touteleurope.eu/?p=330034",
 OW:"https://lessentieldeleco.fr/9412-david-lisnard-un-programme-de-rupture-pour-la-droite/",
 T2:"https://en.wikipedia.org/wiki/Opinion_polling_for_the_2027_French_presidential_election",
 GLU19:"https://lepetitjournal.com/expat-politique/actualites/apres-le-pas-de-tondelier-vers-melenchon-glucksmann-en-appelle-la-tradition-pro-europeenne-des",
 LIS:"https://www.lagazettefrance.fr/article/presidentielle-apres-sa-campagne-virtuelle-lisnard-entre-dans-le-pays-du-reel",
 VILNS:"https://www.parlons-politique.fr/analyses-opinions/du-smic-aux-manifestations-les-choix-de-dominique-de-villepin-pourraient-ils-changer-concretement-la-vie-des-citoyens_29992/"
};
const cOf=id=>C.find(x=>x.id===id);
function add(id,k,text,how,url){const c=cOf(id);if(!c.t[k])c.t[k]=[];c.t[k].push("¤"+text+(url?"@@"+url:""));
  if(how){HOW[id]=HOW[id]||{};HOW[id][k]=HOW[id][k]||{};HOW[id][k][c.t[k].length-1]=how}}
function news(id,items){NEWS[id]=[...items,...(NEWS[id]||[]).filter(n=>!/^À venir/.test(n[1]))]}

// ---- Nouveau thème
THEMES.push(["educ","Éducation et jeunesse"]);

// ---- Retrait de François Ruffin
{const r=cOf("ruffin");r.out="21 nov. 2026";
 r.line="Député de la Somme, ancien LFI. A retiré sa candidature le 21 novembre 2026 sans soutenir d'autre candidat. Ses propositions restent consultables pour mémoire.";
 r.facts=["Retiré le 21 nov. 2026","Campagne lancée en avril 2026","Aucun ralliement"];
 news("ruffin",[["21 nov. 2026","Retire sa candidature, sans soutenir d'autre candidat.",U.P27]]);
 PROFILE.ruffin.path.push(["21 nov. 2026","Retire sa candidature"]);}

// ---- Dominique de Villepin, nouveau candidat (inséré au centre, après Cazeneuve)
C.splice(C.findIndex(c=>c.id==="attal"),0,{id:"villepin",n:"Dominique de Villepin",p:"La France humaniste",b:"c",isNew:true,poll:{pf:2.0,v:null},
 line:"Premier ministre de 2005 à 2007, ministre des Affaires étrangères lors de l'opposition française à la guerre d'Irak. Candidature annoncée le 20 novembre 2026 avec « Réussir à nouveau », 258 propositions en 25 chapitres. Se présente comme une « quatrième force », gaulliste et sociale.",
 facts:["Déclaré le 20 nov. 2026","1re candidature","258 propositions"],
 t:{eco:["Big bang fiscal : plus de 200 Md€ de cotisations salariales et patronales basculées vers la CSG@@"+U.VILF,"Une CSG à taux unique pour tous, assiette élargie aux dépenses d'intelligence artificielle@@"+U.VILF],
 fisc:["Supprimer toutes les niches fiscales et sociales par une « grande loi d'extinction » progressive@@"+U.VILF,"Système ramené à « neuf grands impôts », dont un impôt unique sur toutes les formes de patrimoine, censé rapporter plus qu'aujourd'hui@@"+U.VILF,"Droits de succession unifiés et renforcés ; donations du vivant entièrement exonérées@@"+U.VILF,"Déficit à 2,9 % du PIB en 2031, avec 0,8 % de croissance supposée ; trajectoire pluriannuelle fixée par loi organique"],
 ret:null,
 energy:["Prix du carburant plafonné à 2,50 €/L et maintenu au moins à 1,75 €/L, en ajustant les accises","Prix du gaz encadré entre le prix de l'électricité et le double de celui-ci","Poursuite des six EPR2, avec un examen des coûts avant toute nouvelle tranche","Neutralité carbone en 2050 et empreinte de 2 t éqCO2 par habitant inscrites dans la Constitution"],
 immig:["Traités bilatéraux de réadmission, d'abord pour les personnes sous OQTF jugées dangereuses","La moitié des centres de rétention spécialisés pour ces profils","Enregistrement biométrique obligatoire des étrangers sans titre de séjour","Livre blanc, puis loi de programmation pluriannuelle de l'immigration aux objectifs annuels publiés et évalués"],
 secu:["Recruter des magistrats pour rattraper en dix ans la moyenne européenne ; juges de paix bénévoles pour les litiges de proximité","Un Procureur général de la Nation élu pour six ans, indépendant de l'exécutif, chargé de la politique pénale","Affaires de viol jugées en cour d'assises, avec jurés","Plafonds de l'aide juridictionnelle relevés ; code de procédure pénale réécrit et simplifié"],
 europe:["« Pacte de souveraineté » : conseil de sécurité européen d'États volontaires (Allemagne, Espagne, Italie, Pologne)","Réformer l'Otan pour y inscrire un pilier européen doté d'un état-major","Une « DARPA européenne » : IA, drones, quantique, spatial, biotechnologies"],
 inst:["Quatre conseils présidentiels : territoires, outre-mer, intelligence artificielle, sécurité nationale","Domaine réservé du président étendu aux outre-mer, à la culture et à l'IA","Cinq chantiers suivis à l'Élysée, dont la grande pauvreté et les savoirs fondamentaux"],
 educ:["Dépense réelle par élève en hausse de 20 % en dix ans","Service public territorial de la petite enfance ; assistantes maternelles revalorisées","Un enseignant référent formé pilote l'école inclusive, avec davantage d'AESH","50 % de filles dans les nouvelles formations d'ingénieurs et du numérique d'ici 2035"]}});
HOW.villepin={eco:{0:"Texte « Big bang – la règle républicaine » publié le 28 août 2026. Le financement exact de la bascule vers la CSG n'est pas détaillé : l'idée est d'alléger le coût du travail en faisant porter la protection sociale sur tous les revenus."},
 fisc:{0:"Extinction progressive, évaluée tout au long du mandat. Une partie des sommes récupérées compense immédiatement l'effet sur l'emploi, les entreprises et les associations ; le reste finance l'emploi, la recherche, le logement et les outre-mer.",
  3:"Une loi organique fixerait la trajectoire de déficit sur la législature, contrôlée par le Conseil constitutionnel, avec des stabilisateurs automatiques ; une majorité des trois cinquièmes pourrait y déroger. Une commission d'enquête examinerait la dégradation des comptes depuis dix ans."},
 energy:{0:"Mécanisme d'accise flottante : la taxe baisse quand le prix monte et remonte quand il baisse, dans le couloir 1,75–2,50 €/L."},
 secu:{1:"Aujourd'hui, la politique pénale relève du garde des Sceaux. L'élection d'un procureur indépendant suppose une révision constitutionnelle."}};
DELIVERY.villepin={s:"Partiellement chiffré",d:"« Réussir à nouveau » : 258 propositions en 25 chapitres. Seule la trajectoire est chiffrée : déficit à 2,9 % du PIB en 2031 avec 0,8 % de croissance supposée, par une baisse « drastique » de la dépense et l'extinction de toutes les niches. Le rendement de l'impôt unique sur le patrimoine et le financement de la bascule de plus de 200 Md€ vers la CSG ne sont pas publiés ; rien sur l'âge de la retraite dans les extraits consultés. Il doit encore réunir 500 parrainages (il en revendiquait plus de 300 en octobre)."};
SRC.villepin={eco:U.VILF,fisc:U.VILF,energy:U.VIL,immig:U.VIL,secu:U.VIL,europe:U.VIL,inst:U.VIL,educ:U.VIL};
DSRC.villepin=U.VIL;
PROFILE.villepin={born:1953,role:"Fondateur de La France humaniste (2025) ; ancien Premier ministre",prev:[],
 path:[["1995–2002","Secrétaire général de l'Élysée auprès de Jacques Chirac"],["2002–2004","Ministre des Affaires étrangères ; discours à l'ONU contre la guerre d'Irak (février 2003)"],["2004–2005","Ministre de l'Intérieur"],["2005–2007","Premier ministre"],["Juin 2025","Fonde La France humaniste"],["20 nov. 2026","Annonce sa candidature"]]};
POS.villepin={ret:[6,""],nuc:[1,"Six EPR2, neutralité carbone dans la Constitution"],pat:[0,"Impôt unique sur toutes les formes de patrimoine"],eu:[1,"Conseil de sécurité européen d'États volontaires"],ukr:[3,""],nato:[2,"Réformer l'Otan avec un pilier européen"],imm:[2,"Réadmissions, rétention, loi de programmation"],smic:[1,"Bascule de 200 Md€ de cotisations vers la CSG"]};
news("villepin",[["20 nov. 2026","Annonce sa candidature (TF1 Info) et présente un programme de 258 propositions.",U.P27],["18 nov. 2026","Accuse Édouard Philippe de « courir après le Rassemblement national » sur l'immigration.",U.PHEU],["22 oct. 2026","Revendique plus de 300 parrainages d'élus sur les 500 nécessaires.",U.VILNS]]);

// ---- Marine Le Pen : réforme des retraites du 17 novembre
{const lp=cOf("lepen"),oldH=(HOW.lepen.ret||{})[3];
 lp.t.ret=["¤Âge légal ramené à 62 ans, par paliers de six mois entre 60 et 62 ans selon l'âge d'entrée dans la vie active@@"+U.LPR,
  "¤40 annuités pour qui a commencé avant 20 ans, 42 au-delà de 23 ans ; taux plein sans condition maintenu à 67 ans@@"+U.LPR,
  "¤Pilier de capitalisation obligatoire et universel, d'abord pour les actifs de 52 ans au plus ; objectif ~900 Md€ en une génération@@"+U.LPR,
  "¤Décote portée à 5 % par trimestre manquant ; majoration des mères portée à 12 %, celle des pères de trois enfants supprimée peu à peu@@"+U.LPR,
  "Pas de cotisations retraite et chômage pour les seniors qui travaillent au-delà de l'âge légal"];
 HOW.lepen.ret={0:"Cinq paliers de six mois de 60 à 62 ans, chacun avec son nombre de trimestres requis. La réforme de 2023 serait abrogée au 1er janvier 2028, pour laisser le temps à la concertation et au débat parlementaire, puis le nouveau système déployé jusqu'en 2032. Marine Le Pen n'exclut pas un référendum faute de majorité absolue.",
  1:"Le dispositif carrières longues est conservé là où il est plus favorable ; les mères gardent huit trimestres par enfant.",
  2:"Le Fonds de réserve pour les retraites servirait de socle ; des fonds aujourd'hui consacrés au logement et à la formation professionnelle seraient réorientés (mécanisme non détaillé). Les jeunes actifs se verraient promettre un capital de « plusieurs dizaines de milliers d'euros minimum ». Conçu avec l'UDR d'Éric Ciotti. En juin 2026, elle défendait encore une capitalisation « volontaire ».",
  3:"Chiffrage du RN : coût brut de 18,6 Md€ en 2032. En face : plancher de 160 trimestres (5,8 Md€), décote (2,7 Md€), puis ~9,7 Md€ via la moitié des excédents de l'Unédic, un trimestre validé seulement à partir d'un mi-temps, moins de droits acquis pendant le chômage et la suspension de l'APA et de l'Aspa au-delà de 3 000 € de pension. Excédent net projeté : 4,7 Md€ en 2032, hors gains de croissance. Aucune évaluation indépendante n'est encore publiée."};
 if(oldH)HOW.lepen.ret[4]=oldH;
 add("lepen","eco","TVA à 0 % sur les produits de première nécessité et à 5,5 % sur les carburants (débat du 16 nov.)",null,U.DEB);
 add("lepen","energy","Relancer la prospection pétrolière en France (25 oct.)",null,U.P27);
 add("lepen","inst","Supprimer les subventions aux associations jugées « politisées » (débat du 16 nov.)",null,U.DEB);
 add("lepen","educ","« Prime d'activité étudiante » ; permis de conduire et trains en heures creuses gratuits pour les jeunes",null,U.DEB);
 add("lepen","educ","Bureaux vides transformés en logements étudiants",null,U.DEB);
 DELIVERY.lepen.d+=" Retraites (17 nov.) : coût brut de 18,6 Md€ en 2032, compensé selon le RN par des durcissements (décote, validation des trimestres, Unédic) pour un excédent net projeté de 4,7 Md€.";
 POS.lepen.ret=[1,"62 ans, de 60 à 62 selon l'âge du premier emploi"];
 lp.facts=["Déclarée le 7 juil. 2026","4e candidature","Lancement public le 25 oct.","Pourvoi en cassation en cours"];
 news("lepen",[["17 nov. 2026","Présente sa réforme des retraites : retour à 62 ans, 60 pour les carrières longues, capitalisation obligatoire.",U.LPR],["16 nov. 2026","Débat TF1-LCI : TVA à 0 % sur les produits de première nécessité, 5,5 % sur les carburants ; priorité nationale dans le logement social.",U.DEB]]);}

// ---- Édouard Philippe : « volume 1 » du programme (18–19 nov.)
add("philippe","eco","Supprimer les 35 heures",null,U.PH18);
add("philippe","eco","Privatiser France Travail (ex-Pôle emploi)",null,U.PH18);
add("philippe","eco","Logement : moratoire de cinq ans sur l'interdiction de louer les passoires thermiques, flat tax de 30 % sur les revenus locatifs, 400 000 logements par an",null,U.P27);
add("philippe","fisc","Statut de fonctionnaire réservé aux missions régaliennes et aux enseignants ; « réduction massive » de la dépense publique",
 "Présenté le 18 novembre comme le « volume 1 » de son programme, qualifié de « massif », « sérieux » et « en rupture ». Aucun montant d'économies n'est donné dans les comptes rendus.",U.PH18);
add("philippe","immig","Diviser l'immigration par deux pour revenir au niveau d'avant 2010 ; durcir l'asile",null,U.PHEU);
add("philippe","europe","Renforcer les capacités de défense européennes ; renouveler le soutien à l'Ukraine",null,U.PHEU);
{const p=cOf("philippe");p.line="Maire du Havre et Premier ministre de 2017 à 2020 ; premier grand candidat déclaré, dès septembre 2024. A présenté le 18 novembre un « volume 1 » de programme (35 heures, fonction publique, immigration). Refuse toute primaire : selon lui, la droite et le centre doivent s'unir derrière lui.";
 p.facts=["Déclaré en sept. 2024","Programme « volume 1 » le 18 nov.","Refuse la primaire"];}
POS.philippe.imm=[2,"Diviser l'immigration par deux ; fin de l'accord de 1968"];
DELIVERY.philippe.d+=" Le « volume 1 » du 18 novembre (fin des 35 heures, statut de la fonction publique restreint) n'est pas chiffré.";
news("philippe",[["26 nov. 2026","Chute à 8 % dans le sondage OpinionWay pour CNews et le JDD, désormais derrière Lisnard (12 %).",U.JDD],["19 nov. 2026","Logement : flat tax de 30 % sur les loyers, moratoire de cinq ans sur les passoires thermiques, 400 000 logements par an.",U.P27],["18 nov. 2026","Présente le « volume 1 » de son programme : fin des 35 heures, privatisation de France Travail, immigration divisée par deux, retraite à 65 ans.",U.PH18],["16 nov. 2026","Absent du débat TF1-LCI, retenu au Havre.",U.DEB]]);

// ---- Raphaël Glucksmann : « 100 jours de la révolution écologique » (9 nov.)
add("glucksmann","energy","« 100 jours de la révolution écologique » : 200 Md€ d'investissements publics lancés dès le début du mandat",
 "Financement annoncé : contribution exceptionnelle d'un an de 5 % sur les patrimoines de plus de 100 M€ (CEPIC, ~50 Md€ pour un fonds climat), taxe européenne sur les superprofits pétroliers et gaziers, taxes sur l'aviation et la consommation ostentatoire, fin de l'exonération de kérosène sur les vols intérieurs, emprunt vert européen, et un « livret de souveraineté écologique et sociale » (fusion Livret A–LDDS, plafond doublé, taux de 2,5 %). La durée de l'enveloppe n'est pas précisée ; un second volet (eau, agriculture, santé) est annoncé.",U.GL100);
add("glucksmann","energy","Leasing social : 1 million de petites voitures électriques à 100 €/mois sans apport, pour les actifs sous 2 000 € net qui roulent plus de 30 km par jour",
 "Sur cinq ans. La première année, 100 000 véhicules iraient aux aides-soignantes, infirmières libérales et aides à domicile en zone rurale.",U.GL100);
add("glucksmann","energy","Chèque énergie de 500 € pour 6 millions de foyers et de 200 € pour 10 millions de familles des classes moyennes ; 1 million de pompes à chaleur à ~1 €/jour ; moratoire sur les taxes sur l'électricité",null,U.GL100);
add("glucksmann","inst","Inscrire la « République écologique » à l'article 1 de la Constitution dans les 100 premiers jours, avec une loi de programmation écologique",
 "Une révision par l'article 89 exige le vote des deux chambres, donc du Sénat, à majorité de droite. Glucksmann compte sur la mobilisation ; Yannick Jadot cite l'inscription de l'IVG dans la Constitution comme précédent.",U.GL100);
add("glucksmann","eco","Un statut pour les familles monoparentales : horaires de garde aménagés, places prioritaires en crèche, pension alimentaire (débat du 16 nov.)",null,U.DEB);
add("glucksmann","eco","Baisse de CSG sur les bas salaires",null,U.GL100);
add("glucksmann","fisc","Imposer davantage les très hauts revenus et les grandes entreprises, sans hausse pour les classes moyennes et les PME (débat du 16 nov.)",null,U.DEB);
add("glucksmann","educ","Pass mobilité à 1 € par jour pour les moins de 25 ans",null,U.GL100);
DELIVERY.glucksmann.d+=" Le plan écologique du 9 novembre (200 Md€) s'appuie sur un prélèvement exceptionnel de 5 % sur les patrimoines de plus de 100 M€ (~50 Md€) et sur un nouveau livret d'épargne.";
news("glucksmann",[["19 nov. 2026","Après l'ouverture de Tondelier vers Mélenchon, en appelle à « la tradition pro-européenne » des écologistes.",U.GLU19],["16 nov. 2026","Débat TF1-LCI : taxer très hauts revenus et grandes entreprises, statut des familles monoparentales.",U.DEB],["9 nov. 2026","Présente les « 100 jours de la révolution écologique » : 200 Md€ d'investissements.",U.GL100]]);

// ---- Jean-Luc Mélenchon
add("melenchon","fisc","Taxe de 100 % sur la part des héritages au-delà de 12 M€, pour financer une « allocation autonomie » des jeunes (débat du 16 nov.)",null,U.DEB);
add("melenchon","eco","Réquisition des logements vides par les préfets ; droits des locataires renforcés (débat du 16 nov.)",null,U.DEB);
add("melenchon","educ","Supprimer Parcoursup",null,U.DEB);
add("melenchon","educ","« Allocation autonomie » pour les jeunes, financée par la taxation des très gros héritages",null,U.DEB);
{const m=cOf("melenchon");m.facts=["Déclaré le 3 mai 2026","4e candidature","Programme publié le 6 nov.","Soutien de Génération.s (23 nov.)"];}
news("melenchon",[["23 nov. 2026","Génération.s se rallie à sa candidature après un vote interne (85 %).",U.P27],["18 nov. 2026","Marine Tondelier se dit « prête » à une coalition autour de sa candidature.",U.TOND],["16 nov. 2026","Débat TF1-LCI : 100 % de taxe sur les héritages au-delà de 12 M€, réquisition des logements vides.",U.DEB],["5 nov. 2026","Neuf élus du groupe GDR, dont quatre députés communistes, lui apportent leur soutien.",U.P27]]);

// ---- Gabriel Attal
add("attal","eco","Supprimer la CSG pour augmenter les salaires (débat du 16 nov.)",null,U.DEB);
add("attal","eco","Logement social prioritaire pour ceux qui travaillent, notamment dans les métiers essentiels ; pensions alimentaires des mères isolées défiscalisées",null,U.DEB);
POS.attal.smic=[1,"Supprimer la CSG sur les salaires"];
{const a=cOf("attal");a.line="Ancien Premier ministre et chef de Renaissance, qui prend ses distances avec Emmanuel Macron. Ses équipes préparent avec celles de Retailleau et Lisnard une primaire de la droite et du centre en janvier.";a.facts=["Déclaré le 22 mai 2026","Primaire en préparation"];}
news("attal",[["17 nov. 2026","Ses équipes s'accordent avec celles de Retailleau et Lisnard sur une primaire en janvier (17 et 24 ou 24 et 31), par vote électronique ; « aucun accord conclu » à ce stade selon Nouvelle Énergie.",U.PRIM],["16 nov. 2026","Débat TF1-LCI : supprimer la CSG, logement social prioritaire pour ceux qui travaillent.",U.DEB]]);

// ---- Bruno Retailleau
add("retailleau","eco","Allègement « massif » des charges pour gagner plus en « travaillant un peu plus » ; supprimer les normes qui bloquent la construction (débat du 16 nov.)",null,U.DEB);
add("retailleau","educ","Examen d'entrée en sixième et groupes de niveau révisables, sans fermer l'accès au collège",null,U.P27);
add("retailleau","educ","Supprimer Parcoursup",null,U.DEB);
add("retailleau","educ","Former des millions d'actifs à l'IA en deux ans",null,U.P27);
news("retailleau",[["18 nov. 2026","Recule dans le baromètre Ifop-Fiducial : 4 à 7 % selon les hypothèses.",U.IFOP],["17 nov. 2026","Accord de principe sur une primaire en janvier avec Attal et Lisnard.",U.PRIM],["16 nov. 2026","Débat TF1-LCI : allègement massif des charges, fin de Parcoursup.",U.DEB]]);

// ---- David Lisnard
{const l=cOf("lisnard");l.line="Maire de Cannes ; a quitté LR le 31 mars 2026. Percée dans les sondages de novembre (jusqu'à 12 %), il double Bruno Retailleau et rejoint Édouard Philippe dans certaines hypothèses. Favorable à une primaire ouverte ; grand meeting prévu à Lyon en décembre.";l.facts=["Déclaré le 31 mars 2026","Percée en novembre"];}
news("lisnard",[["26 nov. 2026","Troisième dans le sondage OpinionWay pour CNews et le JDD avec 12 %, devant Philippe (8 %) ; 45 % au second tour face à Le Pen.",U.JDD],["18 nov. 2026","Jusqu'à 12 % dans le baromètre Ifop-Fiducial ; 39 % des électeurs de Retailleau se reporteraient sur lui.",U.IFOP],["17 nov. 2026","Accord de principe sur une primaire en janvier ; son équipe prévient qu'« aucun accord n'a été conclu ».",U.PRIM],["12 nov. 2026","Testé pour la première fois par OpinionWay : 10 à 12 %.",U.OW]]);

// ---- Marine Tondelier
{const t=cOf("tondelier");t.line="Secrétaire nationale des Écologistes. Le 18 novembre, elle s'est dite « prête » à une coalition autour de Jean-Luc Mélenchon, sous conditions (programme partagé, accord de gouvernement, législatives). Les adhérents trancheront du 10 au 13 décembre : candidature autonome, soutien à Mélenchon ou rapprochement avec Glucksmann.";
 t.facts=["Déclarée le 22 oct. 2025","Ouverture vers Mélenchon le 18 nov.","Vote des adhérents 10–13 déc."];}
news("tondelier",[["10–13 déc. 2026","À venir : vote des adhérents entre trois scénarios — candidature autonome, soutien à Mélenchon ou rapprochement avec Glucksmann.",U.TONDPS],["18 nov. 2026","Sur France 2, se dit « prête » à travailler à une coalition autour de Jean-Luc Mélenchon ; Yannick Jadot juge l'ouverture « pathétique ».",U.TOND]]);
PROFILE.tondelier.path.splice(-1,0,["18 nov. 2026","Ouverture à une coalition autour de Mélenchon"]);

// ---- Fabien Roussel
news("roussel",[["5 nov. 2026","Quatre des huit députés communistes du groupe GDR soutiennent Mélenchon ; l'investiture PCF de Roussel est maintenue.",U.P27]]);

// ---- Autres déclarés
const OTHERS2="Olivier Becht (« Le Projet France »), Natacha Polony, Gilles Platret, Delphine Batho, Florian Philippot, François Asselineau, Anasse Kazib, Selma Labib, Juan Branco, Lydie Massard, Clara Egger, Mira Markovic, Antoine Mikolajczak, Benoît Mathieu, Francis Lalanne";

// ---- Sondages
POLLS.forEach(r=>{if(r[0]==="Dominique de Villepin")r[8]="villepin";if(r[8]==="ruffin")r[1]="Debout ! · retiré le 21 nov."});
POLLOF.villepin={avg:2.0,n:12,lo:1,hi:3.6,d:-1.2};
// Sondages de novembre (première hypothèse de chaque institut, relevé EPOC Info au 28 nov.)
U.EPOC="https://epocinfo.fr/ep2027.php";
U.JDD="https://www.lejdd.fr/politique/presidentielle-2027-philippe-en-chute-libre-lisnard-toujours-plus-haut-les-lecons-dun-nouveau-sondage-189777";
const NOVP=[ // [institut, date de publication, url, {id:score}]
 ["OpinionWay","26 nov.",U.JDD,{lepen:33,melenchon:16,philippe:8,glucksmann:10,lisnard:12,attal:4,retailleau:4}],
 ["Harris Interactive","23 nov.","https://www.cnews.fr/france/2026-11-23/presidentielle-2027-david-lisnard-double-edouard-philippe-pour-la-premiere-fois",{lepen:31,melenchon:18,philippe:9,glucksmann:11,lisnard:11,attal:4,retailleau:4}],
 ["YouGov","19 nov.",U.EPOC,{lepen:32,melenchon:19,philippe:8,glucksmann:9,lisnard:9,attal:5,retailleau:6}],
 ["Ifop-Fiducial","18 nov.",U.IFOP,{lepen:34,melenchon:19,philippe:11,glucksmann:10,lisnard:9,attal:4,retailleau:4}],
 ["Elabe","15 nov.",U.ELABE,{lepen:33,melenchon:17,philippe:15,glucksmann:13.5,retailleau:6}],
 ["OpinionWay","13 nov.",U.OW,{lepen:34,melenchon:17,philippe:11,glucksmann:11,lisnard:10,attal:4,retailleau:4}],
 ["Cluster17","12 nov.",U.CL17,{lepen:30.5,melenchon:20.5,glucksmann:10,lisnard:10,retailleau:5.5}]];
// Moyenne de novembre, comparée à la moyenne France-Vote du 10 nov.
const NOVAVG=["lepen","melenchon","philippe","glucksmann","lisnard","retailleau","attal"].map(id=>{const v=NOVP.map(p=>p[3][id]).filter(x=>x!=null),avg=v.reduce((s,x)=>s+x,0)/v.length,fv=(POLLOF[id]||{}).avg;
 return {id,avg:Math.round(avg*10)/10,n:v.length,lo:Math.min(...v),hi:Math.max(...v),d:fv!=null?Math.round((avg-fv)*10)/10:null}}).sort((a,b)=>b.avg-a.avg);
NOVAVG.forEach(r=>{POLLOF[r.id]={avg:r.avg,n:r.n,lo:r.lo,hi:r.hi,d:r.d,nov:true}});
// Second tour : [adversaire, [[institut, date, Le Pen, adversaire, mois]]]
const SECOND=[["Mélenchon",[["OpinionWay","26 nov.",69,31],["Harris Interactive","23 nov.",65,35],["Elabe","14–16 oct.",69,31],["OpinionWay","13–14 oct.",68,32]]],
 ["Lisnard",[["OpinionWay","26 nov.",55,45]]],
 ["Philippe",[["OpinionWay","26 nov.",59,41],["Elabe","14–16 oct.",52.5,47.5],["YouGov","12–15 oct.",52,48],["Harris Interactive","5–8 oct.",56,44]]],
 ["Glucksmann",[["OpinionWay","26 nov.",58,42],["Elabe","14–16 oct.",53.5,46.5],["YouGov","12–15 oct.",55,45]]]];
const SECOND_ID={"Mélenchon":"melenchon","Philippe":"philippe","Glucksmann":"glucksmann","Attal":"attal","Lisnard":"lisnard"};
// Ifop-Fiducial 13–16 nov. : certitude du choix et préoccupations
const CERT=[["lepen",88],["melenchon",85],["philippe",47],["attal",47],["lisnard",44],["glucksmann",41]];
const CONCERNS=[["Santé",79],["Pouvoir d'achat et salaires",75],["Sécurité",70],["Éducation",68],["Dette publique",61],["Terrorisme",59],["Chômage",52],["Immigration clandestine",51],["Environnement et climat",40]];
const UPDATED="27 novembre 2026";
