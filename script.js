// =====================================================================
// 1. NAVIGATION ENTRE LES ONGLETS
// =====================================================================
const boutons = document.querySelectorAll(".lien-menu");
const onglets = document.querySelectorAll(".onglet");

function afficherOnglet(id, mettreAJourHash = true, cibleId = "") {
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

  if (cibleId) {
    const elementCible = document.getElementById(cibleId);
    if (elementCible) {
      elementCible.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
  }

  window.scrollTo({ top: 0 });
}

boutons.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    afficherOnglet(bouton.dataset.onglet, true, bouton.dataset.cible || "");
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
    icone.className = estClair ? "fa-solid fa-moon" : "fa-solid fa-sun";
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
    const adresse = "hugo.gley@edu.nexa.fr";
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

// =====================================================================
// 8. VISIONNEUSE (LIGHTBOX) POUR LES CAPTURES
// =====================================================================
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxLegende = document.getElementById("lightbox-legende");
const boutonFermerLightbox = document.getElementById("fermer-lightbox");
const captures = document.querySelectorAll(".capture");

function ouvrirLightbox(img) {
  if (!lightbox || !lightboxImage) return;
  lightboxImage.src = img.src;
  lightboxImage.alt = img.alt || "Capture agrandie";
  if (lightboxLegende) {
    lightboxLegende.textContent = img.alt || "";
  }
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function fermerLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  if (lightboxImage) lightboxImage.src = "";
  document.body.style.overflow = "";
}

if (lightbox && captures.length > 0) {
  captures.forEach(function (img) {
    img.addEventListener("click", function () {
      ouvrirLightbox(img);
    });
  });

  if (boutonFermerLightbox) {
    boutonFermerLightbox.addEventListener("click", fermerLightbox);
  }

  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) {
      fermerLightbox();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !lightbox.hidden) {
      fermerLightbox();
    }
  });
}

// =====================================================================
// 9. CARROUSEL DE CAPTURES (RÉALISATIONS E5 / E6)
// =====================================================================
const carrousels = document.querySelectorAll(".carrousel");

carrousels.forEach(function (carrousel) {
  const slides = carrousel.querySelectorAll(".slide");
  const btnPrecedent = carrousel.querySelector(".precedent");
  const btnSuivant = carrousel.querySelector(".suivant");
  const compteur = carrousel.querySelector(".carrousel-compteur");
  const conteneurPoints = carrousel.querySelector(".carrousel-points");
  let indexActuel = 0;

  if (slides.length === 0) return;

  // Masquer les flèches s'il n'y a qu'une seule image
  if (slides.length === 1) {
    if (btnPrecedent) btnPrecedent.style.display = "none";
    if (btnSuivant) btnSuivant.style.display = "none";
  }

  // Générer un point par slide
  slides.forEach(function (_, i) {
    if (!conteneurPoints) return;
    const point = document.createElement("button");
    point.type = "button";
    point.className = "carrousel-point" + (i === 0 ? " active" : "");
    point.setAttribute("aria-label", "Afficher l'image " + (i + 1));
    point.addEventListener("click", function () {
      allerASlide(i);
    });
    conteneurPoints.appendChild(point);
  });

  const points = carrousel.querySelectorAll(".carrousel-point");

  function allerASlide(nouvelIndex) {
    indexActuel = (nouvelIndex + slides.length) % slides.length;

    slides.forEach(function (slide, i) {
      slide.classList.toggle("active", i === indexActuel);
    });

    points.forEach(function (point, i) {
      point.classList.toggle("active", i === indexActuel);
    });

    if (compteur) {
      compteur.textContent = (indexActuel + 1) + " / " + slides.length;
    }
  }

  if (btnPrecedent) {
    btnPrecedent.addEventListener("click", function () {
      allerASlide(indexActuel - 1);
    });
  }

  if (btnSuivant) {
    btnSuivant.addEventListener("click", function () {
      allerASlide(indexActuel + 1);
    });
  }

  // Initialiser le compteur et la première slide au chargement
  allerASlide(0);
});