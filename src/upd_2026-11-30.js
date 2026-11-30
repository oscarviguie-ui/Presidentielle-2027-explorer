
// ===== Mise à jour du 30 novembre 2026 =====
U.ATT28="https://actu.orange.fr/politique/presidentielle-2027-gabriel-attal-ferme-la-porte-a-un-retrait-de-sa-candidature-l-express-via-6medias-CNT000002u6fIQ.html";
U.LARCH="https://www.titrespresse.com/31107232603/gerard-larcher-candidats";

// « ¤ » retiré des mesures de plus de deux semaines (plan écologique de Glucksmann du 9 nov.)
(cOf("glucksmann").t.energy||[]).forEach((s,i,a)=>{if(s.startsWith("¤")&&s.includes(U.GL100))a[i]=s.slice(1)});
["eco","inst","educ"].forEach(k=>(cOf("glucksmann").t[k]||[]).forEach((s,i,a)=>{if(s.startsWith("¤")&&s.includes(U.GL100))a[i]=s.slice(1)}));

// ---- Gabriel Attal (28 nov.)
news("attal",[["28 nov. 2026","À Verdun (Grand débat des Gracques), exclut « pas du tout » un retrait de sa candidature ; invite Édouard Philippe à une série de débats d'ici Noël.",U.ATT28]]);
{const a=cOf("attal");a.facts=["Déclaré le 22 mai 2026","Primaire en préparation","Exclut un retrait (28 nov.)"];}


// ---- Droite et centre : dîner chez Gérard Larcher (30 nov.)
["philippe","attal","retailleau","lisnard"].forEach(id=>news(id,[["30 nov. 2026","Dîner prévu le soir même chez le président du Sénat, Gérard Larcher, avec Philippe, Attal, Retailleau et Lisnard : première réunion des quatre en personne depuis le début de la campagne, sur fond de désaccord sur la primaire.",U.LARCH]]));

UPDATED="30 novembre 2026";
