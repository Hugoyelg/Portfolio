// =====================================================================
// 1. NAVIGATION ENTRE LES ONGLETS
// =====================================================================
const boutons = document.querySelectorAll(".lien-menu");
const onglets = document.querySelectorAll(".onglet");

function afficherOnglet(id, mettreAJourHash = true) {
  const cible = document.getElementById(id) || document.getElementById("accueil");
  if (!cible) return;

  const idValide = cible.id;

  onglets.forEach(function (section) {
    section.classList.remove("active");
  });
  cible.classList.add("active");

  boutons.forEach(function (bouton) {
    bouton.classList.toggle("actif", bouton.dataset.onglet === idValide);
  });

  if (mettreAJourHash && window.location.hash !== "#" + idValide) {
    history.replaceState(null, "", "#" + idValide);
  }

  window.scrollTo({ top: 0 });
}

boutons.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    afficherOnglet(bouton.dataset.onglet);
  });
});

window.addEventListener("hashchange", function () {
  const hashId = window.location.hash.replace("#", "");
  if (hashId) {
    afficherOnglet(hashId, false);
  }
});

// =====================================================================
// 2. MENU BURGER (MOBILE)
// =====================================================================
const boutonBurger = document.querySelector(".burger");
const menuPrincipal = document.getElementById("menu-principal");

function fermerMenuBurger() {
  if (!boutonBurger || !menuPrincipal) return;
  menuPrincipal.classList.remove("ouvert");
  boutonBurger.setAttribute("aria-expanded", "false");
}

if (boutonBurger && menuPrincipal) {
  boutonBurger.addEventListener("click", function (e) {
    e.stopPropagation();
    const estOuvert = menuPrincipal.classList.toggle("ouvert");
    boutonBurger.setAttribute("aria-expanded", estOuvert);
  });

  boutons.forEach(function (bouton) {
    bouton.addEventListener("click", fermerMenuBurger);
  });

  document.addEventListener("click", function (e) {
    if (!menuPrincipal.contains(e.target) && !boutonBurger.contains(e.target)) {
      fermerMenuBurger();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      fermerMenuBurger();
    }
  });
}

// =====================================================================
// 3. BOUTON MODE CLAIR
// =====================================================================

const boutonTheme = document.getElementById("theme");

function mettreAJourBoutonTheme() {
  if (!boutonTheme) return;
  const estClair = document.body.classList.contains("clair");
  const icone = boutonTheme.querySelector("i");
  const texte = boutonTheme.querySelector(".texte-theme");

  if (icone) {
    icone.className = estClair ? "fa fa-moon-o" : "fa fa-sun-o";
  }
  if (texte) {
    texte.textContent = estClair ? "Mode sombre" : "Mode clair";
  }
}

if (localStorage.getItem("theme") === "clair") { // choix précédent
  document.body.classList.add("clair");
}
mettreAJourBoutonTheme();

if (boutonTheme) {
  boutonTheme.addEventListener("click", function () {
    const clair = document.body.classList.toggle("clair");
    localStorage.setItem("theme", clair ? "clair" : "sombre");
    mettreAJourBoutonTheme();
  });
}

// =====================================================================
// 4. BOUTON REVENIR EN HAUT
// =====================================================================

const boutonHaut = document.getElementById("haut");

if (boutonHaut) {
  window.addEventListener("scroll", function () {
    boutonHaut.classList.toggle("visible", window.scrollY > 300);
  }, { passive: true });

  boutonHaut.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// =====================================================================
// 5. VEILLE TECHNOLOGIQUE
// =====================================================================
const articlesVeille = [
  {
    titre: "Campagne React2Keys : vol massif de clés API et secrets via la faille React2Shell (CVE-2025-55182)",
    source: "Solutions Numériques",
    date: "30/11/2026",
    lien: "https://www.solutions-numeriques.com/react2keys-les-pirates-derobent-50-000-identifiants-et-utilisent-les-ressources-de-leurs-victimes/",
    resume: "Entre le 9 et le 19 novembre 2026, la campagne automatisée React2Keys a exploité la vulnérabilité critique CVE-2025-55182 (RCE sans authentification sur React Server Components / Next.js) pour exfiltrer plus de 50 000 identifiants (cloud, bases de données, GitHub, clés API IA comme OpenAI, Anthropic et Gemini) sur plus de 19 000 hôtes dans plus de 400 organisations, tout en déployant une persistance SSH.",
    interet: "Cela montre qu'une vulnérabilité déjà patchée reste fortement exploitée lorsqu'elle est automatisée et couplée à l'IA, et rappelle qu'il ne suffit pas de mettre à jour les applications web (React/Next.js) ou serveurs — il faut aussi vérifier l'absence de persistance (comme une clé SSH ajoutée) et effectuer une rotation complète de tous les secrets potentiellement exposés."
  },
  {
    titre: "NFS2ROOT (CVE-2026-99362) : une faille NFS Linux vieille de 12 ans permettant un accès root à distance",
    source: "Dataconomy FR",
    date: "30/11/2026",
    lien: "https://fr.dataconomy.com/2026/11/30/une-faille-nfs-linux-vieille-de-12-ans-permet-a-des-attaquants-distants-dobtenir-un-acces-root-2/",
    resume: "Publiée le 19 novembre 2026 et décrite comme NFS2ROOT par OpenSec, la vulnérabilité critique CVE-2026-99362 est une écriture hors limites dans le tas (heap out-of-bounds write) du serveur NFS du noyau Linux (nfsd) présente depuis 2014 (noyaux 3.16+). Elle permet à un attaquant distant non authentifié de corrompre la mémoire du noyau et d'obtenir les droits root via NFSv4.1/4.2 sur le port TCP 2049, sans exploitation active signalée à ce stade.",
    interet: "Cela montre qu'un composant cœur du système (le serveur NFS dans le noyau Linux) peut abriter pendant plus de dix ans une faille critique d'accès root, et rappelle l'importance de la mise à jour des noyaux, du filtrage réseau (port TCP 2049), de la désactivation des services inutiles et de la surveillance des logs noyau."
  },
  {
    titre: "Des attaquants exploitent une faille critique de Drupal (CVE-2026-132165) pour prendre le contrôle de sites web",
    source: "ITdaily",
    date: "30/11/2026",
    lien: "https://itdaily.fr/nouvelles/securite/faille-drupal-installateur-exploitee/",
    resume: "Une vulnérabilité très critique référencée CVE-2026-132165, corrigée par la Drupal Security Team le 18 novembre, fait l'objet d'exploitations par des attaquants cherchant à prendre le contrôle de sites web Drupal sans authentification.",
    interet: "Cela illustre la rapidité avec laquelle les vulnérabilités critiques de CMS web sont exploitées après leur divulgation ou correctif, et souligne l'importance d'une veille régulière et de l'application rapide des mises à jour de sécurité sur les applications hébergées."
  }
];

// Construit le HTML de chaque article (ou d'une liste filtrée) et l'insère dans la page
function afficherVeille(liste) {
  const zone = document.getElementById("liste-veille");
  const compteur = document.getElementById("compteur-veille");

  if (compteur) {
    if (liste.length === 0) {
      compteur.textContent = "0 article trouvé";
    } else if (liste.length === articlesVeille.length) {
      compteur.textContent = liste.length + (liste.length > 1 ? " articles affichés" : " article affiché");
    } else {
      compteur.textContent = liste.length + " résultat(s) sur " + articlesVeille.length;
    }
  }

  if (liste.length === 0) {
    zone.innerHTML = "<p>Aucun article ne correspond.</p>";
    return;
  }

  let html = "";
  liste.forEach(function (article) {
    html += `
      <article class="carte">
        <h3>${article.titre}</h3>
        <p class="date-article">${article.source} | ${article.date}</p>
        <p><strong>Résumé :</strong> ${article.resume}</p>
        <p><strong>Intérêt :</strong> ${article.interet}</p>
        <a href="${article.lien}" target="_blank" rel="noopener">Lire l'article</a>
      </article>`;
  });
  zone.innerHTML = html;
}

document.getElementById("recherche-veille").addEventListener("input", function () {
  const mot = this.value.toLowerCase();
  const resultats = articlesVeille.filter(function (article) {
    return (article.titre + " " + article.resume).toLowerCase().includes(mot);
  });
  afficherVeille(resultats);
});

// Au chargement de la page : on affiche la veille et l'onglet Accueil
afficherVeille(articlesVeille);
const ongletInitial = window.location.hash.replace("#", "") || "accueil";
afficherOnglet(ongletInitial, false);

// =====================================================================
// 6. ANNEE DANS LE FOOTER
// =====================================================================
document.getElementById("annee").textContent = new Date().getFullYear();

// =====================================================================
// 7.COPIER L'ADRESSE E-MAIL (ONGLET CONTACT)
// =====================================================================
const boutonCopierMail = document.getElementById("copier-mail");

if (boutonCopierMail) {
  boutonCopierMail.addEventListener("click", function () {
    const adresse = "gleyhugo6@gmail.com";
    const texteCopier = boutonCopierMail.querySelector(".texte-copier");

    navigator.clipboard.writeText(adresse).then(function () {
      if (texteCopier) {
        const texteInitial = texteCopier.textContent;
        texteCopier.textContent = "Copié !";
        setTimeout(function () {
          texteCopier.textContent = texteInitial;
        }, 1800);
      }
    }).catch(function () {
      window.location.href = "mailto:" + adresse;
    });
  });
}