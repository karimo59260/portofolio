{
document.documentElement.classList.add('js');
const $=s=>document.querySelector(s);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),1800)};
const copy=async(txt,label)=>{try{await navigator.clipboard.writeText(txt);toast(label+' copié ✓')}catch(e){toast(txt)}};

// ===== Données =====
const sits=[
 {f:'situation-01.md',c:'var(--cyan)',t:'Monter une maquette de virtualisation sous Hyper-V',m:'MCX · PME fictive de la métropole lilloise · décembre 2026',big:'3 VM',bl:'dont 1 créée en une commande PowerShell',url:'https://karimo59260.github.io/situation-01.html',
  ctx:"MCX compte une trentaine de salariés et un service informatique de deux personnes. L'entreprise veut tester des serveurs Linux et Windows 11 sans toucher à la production, mais n'a pas de laboratoire de test. Le responsable m'a demandé une maquette sous Hyper-V : un serveur Ubuntu et un poste Windows 11 qui communiquent, des points de contrôle, et une VM Linux créée en une seule commande PowerShell.",
  dem:"Activation d'Hyper-V sur Windows Éducation et arborescence C:\\HyperV. VM MCX-LNX01 en génération 2 (Ubuntu Server 24.04.3, OpenSSH), recréée proprement après un problème de connexion. VM Windows 11 avec TPM virtuel, démarrage sécurisé et session avancée. Exploitation avec les points de contrôle et PowerShell (Get-VM, Checkpoint-VM, Restore-VMSnapshot), puis script New-MaquetteLinux.ps1.",
  res:"Ubuntu à jour, connexion SSH et ping depuis Windows réussis, TPM 2.0 et démarrage sécurisé actifs sur la VM Windows 11. Le script crée en une fois une VM Ubuntu prête à installer : 2 Go de RAM, 2 vCPU, disque de 25 Go, ISO montée.",
  bil:"Je suis passé de VirtualBox à Hyper-V, demandé en entreprise. Recréer la première VM m'a fait mieux comprendre le réseau virtuel, et un seul backtick mal placé suffit à casser une commande PowerShell. Pour aller plus loin : commutateur interne avec IP fixes et un vrai service sur le serveur Ubuntu.",
  tools:['Hyper-V','Ubuntu Server 24.04','Windows 11','PowerShell','SSH'],comp:"Gérer le patrimoine informatique · Mettre à disposition des utilisateurs un service informatique · Organiser son développement professionnel · Installer, tester, exploiter une infrastructure réseau (bloc 2 SISR)"},
 {f:'situation-02.md',c:'var(--green)',t:'Préparer un poste pour une nouvelle utilisatrice',m:'PME · 45 postes · service informatique · mars 2026',big:'Lundi 9 h',bl:'poste prêt à l\'arrivée',url:'https://karimo59260.github.io/situation-02.html',
  ctx:"Une assistante commerciale arrivait le lundi suivant à 9 h. Je devais lui préparer un portable rendu trois semaines plus tôt par un ancien salarié, avec ses documents encore dessus. Plutôt que de réinitialiser directement, j'ai choisi de tout sauvegarder avant de réinstaller.",
  dem:"Sauvegarde des documents sur le serveur de fichiers et copie au responsable, réinstallation de Windows 11 par clé USB, logiciels standards, jonction au domaine, compte Active Directory dans le groupe commerce, imprimante réseau, mise à jour de la fiche GLPI (numéro de série, nouveau nom).",
  res:"1,2 Go de données sauvegardées puis effacées, ancien compte supprimé, poste opérationnel le lundi à 9 h, mot de passe changé par l'utilisatrice à sa première connexion.",
  bil:"J'aurais dû vérifier la licence Office avant de réinstaller : 40 minutes perdues à la retrouver. Je note désormais les licences du poste avant toute réinstallation.",
  tools:['Windows 11','Active Directory','GLPI 10','clé USB'],comp:"Gérer le patrimoine informatique · Mettre à disposition des utilisateurs un service informatique · Répondre aux incidents et aux demandes d'assistance"},
 {f:'situation-03.md',c:'var(--pink)',t:'Diagnostiquer des redémarrages répétés',m:'Autotech · pièces automobiles · 80 postes · mai 2026',big:'350 → 550 W',bl:'plus aucun redémarrage',url:'https://karimo59260.github.io/situation-03.html',
  ctx:"Depuis quinze jours, un poste du bureau d'études redémarrait trois à quatre fois par jour, et l'utilisateur perdait tout son travail en cours.",
  dem:"Observateur d'événements et mises à jour Windows pour écarter le logiciel, MemTest sans erreur pour écarter la RAM. En ouvrant le poste : alimentation poussiéreuse et ventilateur bruyant. À la prise wattmètre, le poste tirait jusqu'à 310 W pour 350 W, près de 90 % de la capacité.",
  res:"Alimentation remplacée par un modèle de 550 W (charge ramenée à environ 56 %), poste surveillé plusieurs jours : plus aucun redémarrage ni perte de travail.",
  bil:"J'ai enchaîné les tests et redémarré le poste 22 fois avant de penser à l'alimentation. Face à des redémarrages brutaux sans erreur claire, je vérifie maintenant l'alimentation et la consommation en premier.",
  tools:["observateur d'événements",'Windows Update','MemTest','wattmètre'],comp:"Gérer le patrimoine informatique · Répondre aux incidents et aux demandes d'assistance"},
 {f:'situation-04.md',c:'var(--amber)',t:'Passer à Windows Éducation pour utiliser Hyper-V',m:'Poste personnel · PC Gigabyte A16 · avant le TP de virtualisation',big:'Famille → Éducation',bl:'sans réinstallation',url:'https://karimo59260.github.io/situation-04.html',
  ctx:"Le TP de virtualisation demande Hyper-V, mais mon PC portable était livré avec Windows 11 Famille, qui ne l'inclut pas. L'école fournit une licence Windows Éducation à ses étudiants.",
  dem:"Vérification que l'édition Famille n'a pas Hyper-V, récupération de la clé Éducation sur Azure Dev Tools for Teaching avec mon compte étudiant, changement de clé dans Paramètres > Système > Activation, redémarrage, puis activation d'Hyper-V.",
  res:"Windows 11 Éducation activé, Hyper-V disponible, fichiers et logiciels conservés. Le TP a pu être réalisé : une VM Ubuntu Server et une VM Windows 11.",
  bil:"Les éditions de Windows n'ont pas les mêmes fonctionnalités. Le changement s'est bien passé, mais sans sauvegarde ni point de restauration avant : je les ferai systématiquement, comme sur le poste d'un utilisateur.",
  tools:['Windows 11 Éducation','Azure Dev Tools for Teaching','Hyper-V'],comp:"Gérer le patrimoine informatique · Répondre aux incidents et aux demandes d'assistance · Organiser son développement professionnel"}
];
const steps=[
 {y:'2002',c:'var(--amber)',t:'Bac pro Plasturgie',s:'Lycée',m:'2000 → 2002 · Lycée Le Barrault, Paris 13e',big:'Bac',l:['Réglage et conduite de machines','Contrôle qualité','Maintenance et sécurité']},
 {y:'2004',c:'var(--pink)',t:'Chauffeur porteur',s:'OGF · 22 ans',m:'2004 → 2026 · OGF, Lille · CDI',big:'22 ans',l:['Organisation des obsèques avec les intervenants','Communication et répartition des tâches en équipe','Transport dans le respect du protocole et du code de la route','Accompagnement des familles avec discrétion et empathie']},
 {y:'2026',c:'var(--cyan)',t:'BTS SIO SISR',s:'Je suis ici',m:'2026 → 2028 · MyDigitalSchool Lille · alternance',big:'BTS',l:['Installation et configuration de postes','Administration Windows et Linux','Virtualisation, serveurs, sauvegardes','Cybersécurité et droits d\'accès']},
 {y:'2028',c:'var(--green)',t:'Admin systèmes et réseaux',s:'Objectif',m:'Après le BTS',big:'Objectif',l:['Contribuer à la performance des infrastructures','Renforcer leur sécurité','Continuer à apprendre sur le terrain']}
];
const atouts=[
 {c:'var(--cyan)',t:'Procédures',d:'22 ans à suivre un protocole strict, sans erreur.'},
 {c:'var(--pink)',t:'Relation humaine',d:'Écoute et empathie, même dans les moments difficiles.'},
 {c:'var(--green)',t:'Sang-froid',d:"Calme face à l'imprévu et aux urgences."},
 {c:'var(--violet)',t:'Discrétion',d:'Habitué aux informations sensibles.'}
];
const nodes=[
 {id:'wan',l:'Internet',s:'fibre',x:.5,y:.11,c:'--soft',ic:'cloud'},
 {id:'rt',l:'Routeur',s:'ACL',x:.5,y:.33,c:'--pink',ic:'router',p:'res'},
 {id:'sw',l:'Switch',s:'VLAN',x:.5,y:.56,c:'--cyan',ic:'switch',p:'res'},
 {id:'glpi',l:'GLPI',s:'Docker',x:.14,y:.84,c:'--green',ic:'server',p:'glpi'},
 {id:'nas',l:'NAS',s:'Synology',x:.38,y:.84,c:'--amber',ic:'nas',p:'nas'},
 {id:'hv',l:'Hyper-V',s:'VM',x:.62,y:.84,c:'--violet',ic:'server',p:'vm'},
 {id:'map',l:'draw.io',s:'carto',x:.86,y:.84,c:'--cyan',ic:'pc',p:'map'}
];
const links=[['wan','rt'],['rt','sw'],['sw','glpi'],['sw','nas'],['sw','hv'],['sw','map']];
const projects={
 res:{c:'var(--pink)',k:'cisco packet tracer',t:"Réseau d'agence",l:['Découpage du réseau en VLAN','Attribution automatique des adresses par DHCP','Filtrage du trafic avec des ACL'],s:'Terminé'},
 glpi:{c:'var(--green)',k:'docker · glpi',t:'GLPI sous Docker',l:['Déploiement de GLPI dans des conteneurs Docker','Inventaire du parc informatique','Traitement des demandes des utilisateurs (tickets)'],s:'Terminé'},
 nas:{c:'var(--amber)',k:'synology dsm',t:'NAS Synology DS423',l:['Création des comptes et des groupes','Droits d\'accès et dossiers partagés','Mise en place de la sauvegarde'],s:'Terminé'},
 vm:{c:'var(--violet)',k:'hyper-v · virtualbox',t:'Virtualisation',l:['VM Ubuntu et VM Windows 11 sous Hyper-V','Connexion SSH de Windows vers Linux','Points de contrôle et création de VM en PowerShell'],s:'En cours'},
 map:{c:'var(--cyan)',k:'draw.io',t:'Cartographie du parc',l:["Schéma du parc d'une PME sur 3 sites",'Équipements, liens et adressage documentés','Support pour les décisions de renouvellement'],s:'Terminé'}
};
const skills=[
 ['GLPI, parc et tickets','outils','pratiqué',70,'var(--green)'],['Docker','systeme','pratiqué',55,'var(--cyan)'],['Cisco Packet Tracer','reseau','VLAN · DHCP · ACL',65,'var(--pink)'],
 ['NAS Synology (DSM)','systeme','pratiqué',65,'var(--amber)'],['Windows et Linux','systeme','initiation',45,'var(--cyan)'],['Virtualisation Hyper-V','systeme','en cours',40,'var(--violet)'],
 ['draw.io, cartographie','outils','pratiqué',75,'var(--cyan)'],['PowerShell','outils','débutant',30,'var(--violet)'],
 ['Rigueur et responsabilités','humain','22 ans',90,'var(--green)'],['Gestion du stress','humain','urgences',90,'var(--pink)'],['Écoute et communication','humain','familles, équipe',85,'var(--cyan)'],['Discrétion','humain','données sensibles',90,'var(--violet)']
];

// ===== Hero : texte tapé + effet de décodage du nom =====
const roles=['Technicien support informatique','Étudiant BTS SIO SISR','Futur admin systèmes et réseaux','22 ans de terrain, 0 % de panique'];
const typed=$('#typed');let ri=0;
if(!reduce){const cycle=()=>{const word=roles[ri];let i=word.length;const del=setInterval(()=>{typed.textContent=word.slice(0,--i);if(i<=0){clearInterval(del);ri=(ri+1)%roles.length;const nw=roles[ri];let j=0;const add=setInterval(()=>{typed.textContent=nw.slice(0,++j);if(j>=nw.length){clearInterval(add);setTimeout(cycle,2200)}},55)}},28)};setTimeout(cycle,2600);
 const nm=$('#name'),fin=nm.dataset.text,ch='!<>-_\\/[]{}=+*^?#01';let f=0;const sc=setInterval(()=>{nm.textContent=fin.split('').map((c,i)=>c===' '?' ':i<f/2?c:ch[Math.floor(Math.random()*ch.length)]).join('');if(++f>fin.length*2){clearInterval(sc);nm.textContent=fin}},38);}

// ===== Terminal interactif =====
const screen=$('#screen'),input=$('#cmd');
const out=(html,cls='o')=>{const p=document.createElement('p');p.className=cls;p.innerHTML=html;screen.appendChild(p);screen.scrollTop=screen.scrollHeight};
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const go=id=>{const el=document.getElementById(id);if(el)setTimeout(()=>el.scrollIntoView({behavior:reduce?'auto':'smooth'}),400)};
const cmds={
 help:()=>out(`<span class="h">Commandes disponibles :</span>
  whoami        qui suis-je
  profil        ma reconversion
  parcours      mon parcours (git log)
  situations    mes situations pro
  projets       mes projets réseau
  skills        mes compétences
  contact       me joindre
  cv            résumé express
  clear         effacer l'écran
  <span class="w">sudo recruter karim</span>   …à tester`),
 whoami:()=>out(`<span class="ok">Karim Touati</span> — technicien support informatique en devenir
BTS SIO option SISR · MyDigitalSchool Lille · alternance 2026 → 2028`),
 profil:()=>out(`22 ans chez OGF comme chauffeur porteur, puis reconversion
vers les systèmes et réseaux, un domaine qui me passionne.
Atouts : rigueur, sang-froid, discrétion, sens du service.`),
 parcours:()=>{out(`<span class="w">f3a9c21</span> (HEAD → objectif) Admin systèmes et réseaux · 2028
<span class="w">b71e0d4</span> (main) BTS SIO SISR en alternance · 2026
<span class="w">9c4d2a8</span> Chauffeur porteur chez OGF · 2004 → 2026
<span class="w">1e07b55</span> initial commit : Bac pro Plasturgie · 2002`);go('parcours')},
 situations:()=>{out(sits.map((s,i)=>`<span class="h">${s.f}</span>  ${s.t}`).join('\n')+`\n→ ouverture de l'éditeur…`);go('situations')},
 projets:()=>{out(`CONTAINER   PROJET                 STATUS
a1c8e3f0    Cartographie du parc   <span class="ok">Up</span>
5b2f9d17    GLPI sous Docker       <span class="ok">Up</span>
e4d07a92    NAS Synology DS423     <span class="ok">Up</span>
7f31c6b8    Réseau d'agence        <span class="ok">Up</span>
c09e44d5    Virtualisation         <span class="w">Restarting</span>`);go('reseau')},
 skills:()=>{out(skills.filter(s=>s[1]!=='humain').map(s=>`${s[0].padEnd(24,' ')} [${'█'.repeat(Math.round(s[3]/10))}${'░'.repeat(10-Math.round(s[3]/10))}]`).join('\n'));go('skills')},
 contact:()=>out(`email     karimo94450@hotmail.fr
tel       06 63 67 27 19
linkedin  linkedin.com/in/karim-touati-it
github    github.com/karimo59260`),
 cv:()=>out(`Karim Touati · Lille (59) · véhiculé
Recherche : alternance 18 mois, 3 j école / 2 j entreprise
Compétences : GLPI, Docker, Packet Tracer, NAS Synology, Hyper-V
Langue : anglais A2`),
 ls:()=>out(`<span class="h">profil/</span>  <span class="h">situations/</span>  <span class="h">projets/</span>  cv.pdf  contact.conf`),
 clear:()=>{screen.innerHTML=''},
 'sudo recruter karim':()=>{out(`[sudo] mot de passe pour recruteur : ********`);setTimeout(()=>out(`<span class="ok">✓ Accès accordé.</span> Excellent choix ! Karim est disponible immédiatement.
→ Redirection vers le contact…`),500);go('contact')},
 sudo:()=>out(`Essaie : sudo recruter karim`,'w')
};
const run=raw=>{const c=raw.trim().toLowerCase();if(!c)return;out(`<span>karim@portfolio:~$</span> ${esc(raw)}`,'c');
 const f=c.startsWith('cat ')?c.slice(4).replace(/\..*$/,'').replace(/\/$/,''):null;
 if(cmds[c])cmds[c]();else if(f&&cmds[f])cmds[f]();else if(f)out(`cat: ${esc(c.slice(4))}: fichier introuvable`,'e');
 else out(`commande introuvable : ${esc(c)} — tape <span class="h">help</span>`,'e')};
const hist=[];let hi=0;
$('#prompt').addEventListener('submit',e=>{e.preventDefault();const v=input.value;if(v.trim()){hist.push(v);hi=hist.length}run(v);input.value=''});
input.addEventListener('keydown',e=>{if(e.key==='ArrowUp'&&hist.length){e.preventDefault();hi=Math.max(0,hi-1);input.value=hist[hi]}else if(e.key==='ArrowDown'){e.preventDefault();hi=Math.min(hist.length,hi+1);input.value=hist[hi]||''}else if(e.key==='Tab'){e.preventDefault();const m=Object.keys(cmds).find(k=>k.startsWith(input.value.toLowerCase()));if(m)input.value=m}});
$('#term').addEventListener('click',e=>{if(!e.target.closest('a'))input.focus({preventScroll:true})});
['help','whoami','situations','projets','skills','contact','sudo recruter karim'].forEach(c=>{const b=document.createElement('button');b.type='button';b.textContent=c;b.addEventListener('click',()=>run(c));$('#chips').appendChild(b)});
out(`Bienvenue sur le portfolio de <span class="ok">Karim Touati</span> v3.0`,'h');out(`Tape <span class="h">help</span> pour voir les commandes.`);
run('whoami');

// ===== Parcours =====
const tl=$('#tl'),tlCard=$('#tlCard');
const showStep=i=>{const s=steps[i];tl.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-selected',i===j));
 tlCard.style.setProperty('--c',s.c);tlCard.innerHTML=`<div class="big">${s.big}</div><div><h3>${s.t}</h3><p class="m">${s.m}</p><ul>${s.l.map(x=>`<li>${x}</li>`).join('')}</ul></div>`};
tl.innerHTML=steps.map((s,i)=>`<button type="button" role="tab" style="--c:${s.c}"><span class="n">${s.y}</span><b>${s.t}</b><small>${s.s}</small></button>`).join('');
tl.querySelectorAll('button').forEach((b,i)=>b.addEventListener('click',()=>showStep(i)));
showStep(2);

// ===== Atouts =====
$('#atouts').innerHTML=atouts.map(a=>`<div class="at" style="--c:${a.c}"><i></i><b>${a.t}</b><span>${a.d}</span></div>`).join('');

// ===== IDE situations =====
const tree=$('#tree'),tabs=$('#tabs'),doc=$('#doc');
const openSit=i=>{const s=sits[i];
 [...tree.querySelectorAll('button'),...tabs.querySelectorAll('button')].forEach(b=>b.setAttribute('aria-selected',+b.dataset.i===i));
 doc.style.setProperty('--c',s.c);doc.style.animation='none';void doc.offsetWidth;doc.style.animation='';
 doc.innerHTML=`<div class="top"><div><h3>${s.t}</h3><p class="m">${s.m}</p></div><div class="kpi"><strong>${s.big}</strong><span>${s.bl}</span></div></div>
 <div class="steps"><div><h4>Contexte</h4><p>${s.ctx}</p></div><div><h4>Démarche</h4><p>${s.dem}</p></div><div><h4>Résultat</h4><p>${s.res}</p></div><div><h4>Bilan personnel</h4><p>${s.bil}</p></div></div>
 <div class="tags">${s.tools.map(t=>`<span>${t}</span>`).join('')}</div><p class="comp">Compétences : ${s.comp}</p><p class="comp"><a href="${s.url}" target="_blank" rel="noreferrer" style="color:var(--c)">Voir la fiche complète →</a></p>`};
tree.innerHTML=`<div class="dir">▾ SITUATIONS</div>`+sits.map((s,i)=>`<button type="button" role="tab" data-i="${i}" style="--c:${s.c}">${s.f}</button>`).join('');
tabs.innerHTML=sits.map((s,i)=>`<button type="button" data-i="${i}" style="--c:${s.c}">${s.f}</button>`).join('');
[...tree.querySelectorAll('button'),...tabs.querySelectorAll('button')].forEach(b=>b.addEventListener('click',()=>openSit(+b.dataset.i)));
openSit(0);

// ===== Topologie =====
const svg=$('#topoSvg'),box=$('#topo'),panel=$('#panel');let sel='res';
const icon=(t,c)=>({
 cloud:`<path d="M-14,6 a8,8 0 0 1 2,-15 a10,10 0 0 1 19,-2 a8,8 0 0 1 7,17 z" fill="none" stroke="${c}" stroke-width="2.2"/>`,
 router:`<circle r="11" fill="none" stroke="${c}" stroke-width="2.2"/><path d="M-6,0 H6 M0,-6 V6" stroke="${c}" stroke-width="2"/>`,
 switch:`<rect x="-14" y="-7" width="28" height="14" rx="3" fill="none" stroke="${c}" stroke-width="2.2"/><path d="M-9,0 h3 M-3,0 h3 M3,0 h3" stroke="${c}" stroke-width="2.4"/>`,
 server:`<rect x="-9" y="-12" width="18" height="24" rx="2" fill="none" stroke="${c}" stroke-width="2.2"/><path d="M-5,-5 h10 M-5,1 h10" stroke="${c}" stroke-width="2"/>`,
 nas:`<rect x="-11" y="-11" width="22" height="22" rx="3" fill="none" stroke="${c}" stroke-width="2.2"/><circle cx="-4" cy="-3" r="2" fill="${c}"/><circle cx="4" cy="-3" r="2" fill="${c}"/>`,
 pc:`<rect x="-12" y="-10" width="24" height="15" rx="2" fill="none" stroke="${c}" stroke-width="2.2"/><path d="M-5,10 h10 M0,5 v5" stroke="${c}" stroke-width="2"/>`
}[t]);
const showProj=k=>{sel=k;const p=projects[k];panel.style.setProperty('--c',p.c);panel.style.animation='none';void panel.offsetWidth;panel.style.animation='';
 panel.innerHTML=`<span class="k">$ ${p.k}</span><h3>${p.t}</h3><ul>${p.l.map(x=>`<li>${x}</li>`).join('')}</ul><span class="st">${p.s==='En cours'?'◐':'●'} ${p.s}</span>`;drawTopo()};
const drawTopo=()=>{const W=box.clientWidth,H=box.clientHeight;if(!W)return;const nar=W<480,bw=nar?60:86,bh=nar?58:68,pos=n=>[n.x*W,n.y*H];let o='';
 links.forEach(([a,b])=>{const A=pos(nodes.find(n=>n.id===a)),B=pos(nodes.find(n=>n.id===b)),my=(A[1]+B[1])/2,d=`M${A[0]},${A[1]} V${my} H${B[0]} V${B[1]}`;
  const on=nodes.find(n=>n.id===b).p===sel;
  o+=`<path d="${d}" stroke="${css('--line')}" stroke-width="3" fill="none"/><path d="${d}" stroke="${on?css('--cyan'):css('--green')}" stroke-width="${on?3:2}" fill="none" stroke-dasharray="4 20" class="flow" opacity="${on?1:.6}"/>`});
 nodes.forEach(n=>{const [x,y]=pos(n),c=css(n.c);
  o+=`<g class="node${n.p===sel?' sel':''}" transform="translate(${x},${y})"${n.p?` tabindex="0" role="button" aria-label="${n.l}" data-p="${n.p}"`:''}>
  <rect x="${-bw/2}" y="${-bh/2}" width="${bw}" height="${bh}" rx="12" fill="${css('--panel')}" stroke="${c}" stroke-width="1.6"/>
  <g transform="translate(0,${-bh/2+20})">${icon(n.ic,c)}</g>
  <text y="${bh/2-21}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="${nar?11:13}" font-weight="800" fill="${css('--ink')}">${n.l}</text>
  <text y="${bh/2-8}" text-anchor="middle" font-family="Inter,sans-serif" font-size="${nar?9.5:11}" fill="${css('--soft')}">${n.s}</text></g>`});
 svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=o};
const topoRo=new ResizeObserver(drawTopo);topoRo.observe(box);
const pick=t=>{const g=t.closest('[data-p]');if(g)showProj(g.dataset.p)};
svg.addEventListener('click',e=>pick(e.target));
svg.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(e.target)}});
showProj('res');

// ===== Skills avec filtres =====
const cats=[['tout','Tout'],['reseau','Réseau'],['systeme','Systèmes'],['outils','Outils'],['humain','Savoir-être']];
const grid=$('#skillGrid');
const renderSkills=f=>{grid.innerHTML=skills.filter(s=>f==='tout'||s[1]===f).map(s=>`<div class="sk" style="--c:${s[4]}"><div class="row"><b>${s[0]}</b><em>${s[2]}</em></div><div class="track"><i style="width:${s[3]}%"></i></div></div>`).join('');
 $('#filters').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f))};
$('#filters').innerHTML=cats.map(([k,l])=>`<button type="button" data-f="${k}">${l}</button>`).join('');
$('#filters').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>renderSkills(b.dataset.f)));
renderSkills('tout');

// ===== Contact =====
$('#copyMail').addEventListener('click',()=>copy('karimo94450@hotmail.fr','E-mail'));
$('#copyTel').addEventListener('click',()=>copy('06 63 67 27 19','Numéro'));

// ===== Apparition au défilement + menu actif =====
const secs=[...document.querySelectorAll('section')];
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.remove('hide');document.querySelectorAll('.nav ul a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+en.target.id))}}),{threshold:.15});
secs.forEach(s=>{s.classList.add('reveal');if(s.getBoundingClientRect().top>innerHeight)s.classList.add('hide');io.observe(s)});

// ===== Fond réseau animé =====
const cv=$('#net'),ctx=cv.getContext('2d');let W2,H2,pts=[],mouse={x:-999,y:-999};
const size=()=>{const r=devicePixelRatio||1;W2=innerWidth;H2=innerHeight;cv.width=W2*r;cv.height=H2*r;ctx.setTransform(r,0,0,r,0,0);
 const n=Math.min(90,Math.round(W2*H2/16000));pts=Array.from({length:n},()=>({x:Math.random()*W2,y:Math.random()*H2,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))};
addEventListener('resize',size);addEventListener('pointermove',e=>{mouse.x=e.clientX;mouse.y=e.clientY});
const cyan='34,211,238',vio='167,139,250';
const frame=()=>{ctx.clearRect(0,0,W2,H2);
 for(const p of pts){if(!reduce){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W2)p.vx*=-1;if(p.y<0||p.y>H2)p.vy*=-1;const dx=mouse.x-p.x,dy=mouse.y-p.y,d=Math.hypot(dx,dy);if(d<160){p.x-=dx/d*.6;p.y-=dy/d*.6}}}
 for(let i=0;i<pts.length;i++){const a=pts[i];for(let j=i+1;j<pts.length;j++){const b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<130){ctx.strokeStyle=`rgba(${cyan},${(1-d/130)*.22})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}
  const md=Math.hypot(a.x-mouse.x,a.y-mouse.y);if(md<180){ctx.strokeStyle=`rgba(${vio},${(1-md/180)*.5})`;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(mouse.x,mouse.y);ctx.stroke()}
  ctx.fillStyle=`rgba(${cyan},.7)`;ctx.beginPath();ctx.arc(a.x,a.y,1.8,0,7);ctx.fill()}
 if(!reduce)requestAnimationFrame(frame)};
size();frame();
}
