
// ===== Mise à jour du 3 décembre 2026 =====
U.IFOP8="https://ifopgroup.com/article/barometre-de-lelection-presidentielle-vague-8-2";
U.IFOPSR="https://sudradio.fr/sud-radio/exclusif-presidentielle-2027-lisnard-au-second-tour-en-cas-de-candidature-unique-droite-centre";
U.CL17N="https://cluster17.com/sondage-exclusif-pour-politico-presidentielle-2027-david-lisnard-se-place-en-troisieme-homme-devant-edouard-philippe/";
U.LARCH2="https://www.publicsenat.fr/actualites/politique/primaire-de-la-droite-les-divergences-demeurent-gerard-larcher-ne-parvient-pas-a-mettre-daccord-edouard-philippe-et-david-lisnard";
U.LARCH3="https://actu.orange.fr/politique/presidentielle-2027-ce-qu-il-faut-retenir-du-diner-organise-par-gerard-larcher-l-express-via-6medias-CNT000002u8HrS.html";
U.ECOLFI="https://publicsenat.fr/actualites/politique/la-fracture-raphael-glucksmann-la-construite-lui-meme-laccord-entre-les-ecologistes-et-lfi-complique-le-pari-du-candidat-ps-place-publique";
U.ECOLFI2="https://fr.euronews.com/2026/12/01/presidentielle-la-cheffe-des-ecologistes-marine-tondelier-sallie-a-melenchon";
U.LPOM="https://entrevue.fr/politique/presidentielle-2027-marine-le-pen-devoile-son-programme-pour-les-outre-mer/";
U.LPOM2="https://outremers360.com/bassin-atlantique-appli/presidentielle-2027-marine-le-pen-presente-son-projet-pour-les-outre-mer-structure-autour-de-la-vie-chere-de-la-securite-et-de-la-souverainete-maritime";
U.RINER="https://www.sudradio.fr/politique/presidentielle-departs-en-cascade-au-sein-de-la-team-riner";
U.PHMAC="https://entrevue.fr/politique/le-plus-rate-de-la-ve-republique-edouard-philippe-etrille-le-second/";

// « ¤ » retiré des mesures de plus de deux semaines (toutes celles ajoutées jusqu'au 19 nov.)
C.forEach(c=>Object.values(c.t||{}).forEach(a=>{if(Array.isArray(a))a.forEach((s,i)=>{if(s.startsWith("¤"))a[i]=s.slice(1)})}));

// ---- Sondages : Ifop-Fiducial (27–30 nov.) et Cluster17 (24–26 nov.) ; retrait des sondages des 12 et 13 nov.
NOVP.splice(NOVP.findIndex(p=>p[0]==="OpinionWay"&&p[1]==="13 nov."),1);
NOVP.splice(NOVP.findIndex(p=>p[0]==="Cluster17"&&p[1]==="12 nov."),1);
NOVP.unshift(
 ["Ifop-Fiducial","1er déc.",U.IFOP8,{lepen:34,melenchon:17,lisnard:15,glucksmann:8,philippe:8,attal:3,retailleau:3}],
 ["Cluster17","30 nov.",U.CL17N,{lepen:28.5,melenchon:20,lisnard:10,glucksmann:9,philippe:8,attal:2.5,retailleau:5}]);
{const fv={};POLLS.forEach(r=>{if(r[8])fv[r[8]]=r[3]});
 const rows=["lepen","melenchon","philippe","glucksmann","lisnard","retailleau","attal"].map(id=>{const v=NOVP.map(p=>p[3][id]).filter(x=>x!=null),avg=v.reduce((s,x)=>s+x,0)/v.length;
  return {id,avg:Math.round(avg*10)/10,n:v.length,lo:Math.min(...v),hi:Math.max(...v),d:fv[id]!=null?Math.round((avg-fv[id])*10)/10:null}}).sort((a,b)=>b.avg-a.avg);
 NOVAVG.length=0;rows.forEach(r=>{NOVAVG.push(r);POLLOF[r.id]={avg:r.avg,n:r.n,lo:r.lo,hi:r.hi,d:r.d,nov:true}});}
// Second tour Ifop-Fiducial (27–30 nov.)
SECOND_ID["Retailleau"]="retailleau";
{const add2=(opp,a,b)=>{let e=SECOND.find(x=>x[0]===opp);if(!e){e=[opp,[]];SECOND.push(e)}e[1].unshift(["Ifop-Fiducial","27–30 nov.",a,b])};
 add2("Mélenchon",68,32);add2("Lisnard",53,47);add2("Philippe",57,43);add2("Glucksmann",59,41);add2("Attal",60,40);add2("Retailleau",61,39);
 const order=["Lisnard","Philippe","Glucksmann","Attal","Retailleau","Mélenchon"];SECOND.sort((x,y)=>order.indexOf(x[0])-order.indexOf(y[0]));}

// ---- Droite et centre : pas d'accord au dîner chez Gérard Larcher (30 nov.)
["philippe","attal","retailleau","lisnard"].forEach(id=>{NEWS[id]=(NEWS[id]||[]).filter(n=>n[2]!==U.LARCH);
 news(id,[["30 nov. 2026","Dîner chez Gérard Larcher avec Philippe, Attal, Retailleau et Lisnard : aucun accord sur une primaire ni sur des débats. Larcher reste disponible pour une nouvelle rencontre ; aucune date fixée.",U.LARCH2]])});
news("philippe",[["2 déc. 2026","Juge le second quinquennat d'Emmanuel Macron « le plus raté de la Ve République » (entretien au média Le Crayon).",U.PHMAC],
 ["1er déc. 2026","Baromètre Ifop-Fiducial : 8 à 10 % avec tous les candidats, 19 % en candidat unique ; ne se qualifie dans aucun scénario.",U.IFOPSR],
 ["30 nov. 2026","Reste opposé à une primaire mais favorable à des débats entre les quatre ; envisagerait un « départage » sous trois conditions, qu'il juge non réunies.",U.LARCH3]]);
{const p=cOf("philippe");p.facts=["Déclaré en sept. 2024","Programme « volume 1 » le 18 nov.","Refuse la primaire, accepte des débats"];}
news("lisnard",[["1er déc. 2026","Baromètre Ifop-Fiducial : 15 % avec tous les candidats, 22 % en candidat unique ; seul qualifié face à Le Pen dans ce cas, battu 53–47 au second tour.",U.IFOP8],
 ["30 nov. 2026","Refuse des débats sans primaire, plaide pour « une grande primaire ouverte » et propose d'attendre février pour trancher. Cluster17 pour Politico le place troisième (10 %).",U.LARCH2]]);
{const l=cOf("lisnard");l.line="Maire de Cannes, réélu président de l'Association des maires de France ; a quitté LR le 31 mars 2026. Troisième dans tous les sondages de fin novembre (10 à 15 %), devant Édouard Philippe. Plaide pour une grande primaire ouverte et refuse des débats sans vote.";
 l.facts=["Déclaré le 31 mars 2026","3e dans les sondages","Ifop : 15 % (1er déc.)"];}
news("retailleau",[["1er déc. 2026","Son porte-parole Pierre-Henri Dumont dénonce la « logique kamikaze » de Lisnard après l'échec du dîner. Ifop-Fiducial : 3 % avec tous les candidats, 13 % en candidat unique.",U.LARCH2]]);
news("attal",[["1er déc. 2026","Baromètre Ifop-Fiducial : 3 à 3,5 % avec tous les candidats, 13 % en candidat unique.",U.IFOPSR]]);

// ---- Gauche : accord Écologistes–LFI (30 nov.)
{const t=cOf("tondelier");t.line="Secrétaire nationale des Écologistes. Le 30 novembre, elle a annoncé un accord de coalition avec La France insoumise (programme, législatives, gouvernement) pour faire gagner Jean-Luc Mélenchon. Si les adhérents l'approuvent du 10 au 13 décembre, elle renonce à sa candidature.";
 t.facts=["Déclarée le 22 oct. 2025","Accord avec LFI le 30 nov.","Vote des adhérents 10–13 déc."];}
NEWS.tondelier=(NEWS.tondelier||[]).filter(n=>!/^10–13 déc/.test(n[0]));
news("tondelier",[["10–13 déc. 2026","À venir : vote des adhérents sur l'accord avec LFI ; en cas de « oui », elle n'est plus candidate.",U.ECOLFI2],
 ["30 nov. 2026","Annonce au 20 h de France 2 un « accord historique » avec LFI après douze jours de négociation : 95 circonscriptions pour les Écologistes aux législatives (16 de plus qu'en 2024), soutien à Mélenchon.",U.ECOLFI]]);
PROFILE.tondelier.path.splice(-1,0,["30 nov. 2026","Accord de coalition avec LFI autour de Mélenchon"]);
news("melenchon",[["30 nov. 2026","Les Écologistes de Marine Tondelier annoncent un accord de coalition pour le soutenir ; il doit être validé par leurs adhérents du 10 au 13 décembre. L'accord réaffirme l'inviolabilité des frontières de l'Ukraine.",U.ECOLFI2],
 ["30 nov. 2026","Cluster17 pour Politico : 20 à 22 % selon les hypothèses, deuxième partout.",U.CL17N]]);
{const m=cOf("melenchon");m.facts=["Déclaré le 3 mai 2026","4e candidature","Soutien de Génération.s (23 nov.)","Accord avec les Écologistes (30 nov.)"];}
news("glucksmann",[["1er déc. 2026","L'accord Écologistes–LFI, qu'il espérait éviter, est vu comme un revers par son entourage ; son équipe assure que la campagne « ne change pas de cap ». Ifop-Fiducial : 8 % avec tous les candidats.",U.ECOLFI]]);

// ---- Marine Le Pen : projet pour les outre-mer (27 nov.)
add("lepen","inst","Outre-mer : un ministère d'État des outre-mer et de la mer, une loi de programmation sur 12 ans et environ 3 Md€ de plus d'ici 2032",
 "Hausse présentée comme +10 % des moyens de l'État, revue chaque année par le Parlement. Le financement reste à préciser selon les comptes rendus. Un conseil interministériel des outre-mer serait réuni deux fois par an.",U.LPOM);
add("lepen","eco","Outre-mer : octroi de mer limité aux importations qui concurrencent la production locale, compensé à l'euro près (~1,8 Md€) ; un aller-retour vers l'Hexagone à prix plafonné par habitant",null,U.LPOM);
add("lepen","immig","Supprimer le droit du sol à Mayotte et en Guyane ; suspendre l'aide au développement aux Comores tant qu'elles ne reprennent pas leurs ressortissants expulsés",null,U.LPOM);
add("lepen","secu","Outre-mer : renforts de police, gendarmerie, douanes et justice, moyens navals et aériens contre les trafics ; base militaire interarmées renforcée à Nouméa",null,U.LPOM);
news("lepen",[["1er déc. 2026","Baromètre Ifop-Fiducial : 34 à 39 % au premier tour ; l'emporte dans les six duels testés (53 à 68 %).",U.IFOP8],
 ["27 nov. 2026","Présente son projet pour les outre-mer : vie chère, sécurité, souveraineté maritime ; environ 3 Md€ de plus d'ici 2032.",U.LPOM2]]);

// ---- Teddy Riner
news("riner",[["1er déc. 2026","Départs en série dans son équipe (communication, relations presse, collecte des parrainages) ; il avait affirmé le 29 nov. sur France 2 maintenir sa candidature.",U.RINER]]);
{const r=cOf("riner");if(r)r.facts=(r.facts||[]).filter(f=>!/départ/i.test(f)).concat(["Départs dans l'équipe (fin nov.)"]);}

UPDATED="3 décembre 2026";
