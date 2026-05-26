/* ============================================================
   CASIDETTES — game.js
   ============================================================ */


/* ============================================================
   1. IMAGES DES CONFETTIS
   ============================================================ */
const IMG_CONFETTI_JAUNE = "Images/confeti-jaune.png";
const IMG_CONFETTI_BLEU = "Images/confetti-bleu.png";
const IMG_CONFETTI_ROUGE = "Images/confetti-rouge.png";
const IMG_CONFETTI_VERT = "Images/confetti-vert.png";

const CONFETTIS = [IMG_CONFETTI_JAUNE, IMG_CONFETTI_BLEU, IMG_CONFETTI_ROUGE, IMG_CONFETTI_VERT];


/* ============================================================
   2. VARIABLES DU JEU
   ============================================================ */
let mise = 5;
let argent = 100;
let tour = 1;
let enTrain = false;

const SYMBOLES = ["1", "2", "3", "4", "5", "6", "8", "9", "0"];

const MESSAGES_VICTOIRE = [
    "Félicitations tu as réussi à quitter! Tu viens de récupérer 10 % de tout ce que tu as perdu depuis le début. Encore un effort et tu seras à zéro !",
    "Jackpot tu as réussi à quitter! Tu as enfin de quoi payer une partie des dettes que tu as accumulées pour en arriver là.",
    "Incroyable, tu as réussi à quitter, tu es riche ! Enfin, assez riche pour t'acheter un ticket de bus pour rentrer chez toi.",
];

const MESSAGES_DEFAITE = [
    "Oui, tu as eu un Jackpot mais, tu as perdu... mais on sait tous les deux que tu vas réessayer. C'est ça, le pouvoir du 'juste une dernière fois'.",
    "Oui, tu as eu un Jackpot mais, Game Over. Mais ne t'inquiète pas, l'orgueil te fera croire que la chance va tourner au prochain clic.",
    "Oui, tu as eu un Jackpot mais mettre de l'argent dans une machine en espérant régler ses problèmes... Tu ne trouves pas qu'il y a un problème de logique ?",
    "Oui, tu as eu un Jackpot mais,tu as perdu. Est-ce que tu joues encore pour t'amuser, ou juste parce que tu ne sais plus comment t'arrêter ?",
    "Oui, tu as eu un Jackpot mais plus tu perds, plus tu joues pour te refaire. Plus tu joues pour te refaire, plus tu perds. Bienvenue dans la boucle."
];


/* ============================================================
   3. RÉCUPÉRATION DES ÉLÉMENTS HTML
   ============================================================ */

/* Les écrans */
const ecranAccueil = document.querySelector("#ecran-accueil");
const ecranCine = document.querySelector("#ecran-cine");
const ecranJeu = document.querySelector("#ecran-jeu");
const ecranJackpot = document.querySelector("#ecran-jackpot");
const ecranFin = document.querySelector("#ecran-fin");

/* Cinématique */
const cineFond = document.querySelector("#cine-fond");
const cineFondu = document.querySelector("#cine-fondu");

/* Jeu */
const rouleau1 = document.querySelector("#r1");
const rouleau2 = document.querySelector("#r2");
const rouleau3 = document.querySelector("#r3");
const valeurArgent = document.querySelector("#valeur-argent");
const btnParier = document.querySelector("#btn-parier");
const flashResult = document.querySelector("#flash-resultat");

/* Écran fin */
const finFond = document.querySelector("#fin-fond");
const finEmploye = document.querySelector("#fin-employe");
const bulleDialogue = document.querySelector("#bulle-dialogue");
const bulleTitre = document.querySelector("#bulle-titre");
const bulleTexte = document.querySelector("#bulle-texte");
const bulleCurseur = document.querySelector("#bulle-curseur");
const btnFinQuitter = document.querySelector("#btn-fin-quitter");

/* Confettis */
const zoneConfettis = document.querySelector("#zone-confettis");


/* ============================================================
   4. CHANGER D'ÉCRAN
   ============================================================ */
function afficherEcran(ecran) {
    const tousLesEcrans = document.querySelectorAll(".ecran");

    for (const e of tousLesEcrans) {
        e.classList.remove("actif");
    }

    ecran.classList.add("actif");
}


/* ============================================================
   5. BOUTONS DU MENU ACCUEIL
   ============================================================ */

/* JOUER → cache les messages et lance la cinématique */
const btnJouer = document.querySelector("#btn-jouer");

btnJouer.addEventListener("click", function () {
    sonDing();
    document.querySelector("#message-options").style.display = "none";
    document.querySelector("#message-quitter").style.display = "none";
    lancerCinemaTique();
});

/* OPTIONS → cache l'autre message et affiche le sien pendant 4 secondes */
const btnOptions = document.querySelector("#btn-options");

btnOptions.addEventListener("click", function () {
    sonDing();
    const msgOptions = document.querySelector("#message-options");
    const msgQuitter = document.querySelector("#message-quitter");

    msgQuitter.style.display = "none";
    msgOptions.style.display = "block";

    setTimeout(function () {
        msgOptions.style.display = "none";
    }, 4000);
});

/* QUITTER → cache l'autre message et affiche le sien pendant 4 secondes */
const btnQuitterMenu = document.querySelector("#btn-quitter-menu");

btnQuitterMenu.addEventListener("click", function () {
    sonDing();
    const msgOptions = document.querySelector("#message-options");
    const msgQuitter = document.querySelector("#message-quitter");

    msgOptions.style.display = "none";
    msgQuitter.style.display = "block";

    setTimeout(function () {
        msgQuitter.style.display = "none";
    }, 4000);
});

/* QUITTER NIVEAU → mène à la fin victoire (le joueur a pris la bonne décision) */
const btnQuitterNiveau = document.querySelector("#btn-quitter-niveau");

btnQuitterNiveau.addEventListener("click", function () {
    sonDing();
    afficherEcranFin(true);
});


/* ============================================================
   6. CINÉMATIQUE
   ============================================================ */
function lancerCinemaTique() {
    afficherEcran(ecranCine);

    cineFond.style.transition = "none";
    cineFond.style.transform = "scale(1)";

    cineFondu.style.transition = "none";
    cineFondu.style.opacity = "0";

    sonMachine();
    demarrerMusique();

    /* Démarre le zoom après 2 secondes */
    setTimeout(function () {
        cineFond.style.transition = "transform 3s cubic-bezier(0.2, 0, 0.15, 1)";
        cineFond.style.transform = "scale(4.5)";
    }, 2000);

    /* Fondu au noir après 4.6 secondes */
    setTimeout(function () {
        cineFondu.style.transition = "opacity 0.5s ease";
        cineFondu.style.opacity = "1";
    }, 4600);

    /* Lance le jeu après 5.2 secondes */
    setTimeout(function () {
        initialiserJeu();
        afficherEcran(ecranJeu);
    }, 5200);
}


/* ============================================================
   7. INITIALISATION DU JEU
   ============================================================ */
function initialiserJeu() {
    ecranJeu.style.backgroundImage = "url('Images/Fond-niveau.png')";

    mise = 5;
    argent = 100;
    tour = 1;
    enTrain = false;

    const boutonsMise = document.querySelectorAll(".btn-mise");
    for (const btn of boutonsMise) {
        btn.classList.remove("actif");
    }
    boutonsMise[0].classList.add("actif");

    mettreAJourArgent();
    btnParier.disabled = false;
    cacherFlash();
}

function mettreAJourArgent() {
    valeurArgent.textContent = argent;
}


/* ============================================================
   8. CHANGER LA MISE
   ============================================================ */
function changerMise(valeur, btnCliquer) {
    if (enTrain) return;

    mise = valeur;

    const boutonsMise = document.querySelectorAll(".btn-mise");
    for (const btn of boutonsMise) {
        btn.classList.remove("actif");
    }

    btnCliquer.classList.add("actif");
}


/* ============================================================
   9. LANCER LE SPIN
   ============================================================ */
function lancerSpin() {
    if (enTrain) return;

    enTrain = true;
    cacherFlash();
    btnParier.disabled = true;

    const rouleaux = [rouleau1, rouleau2, rouleau3];

    for (const r of rouleaux) {
        r.classList.add("tourne");
    }

    sonSpin();

    /* Change les chiffres rapidement pendant le spin */
    const animRouleaux = setInterval(function () {
        for (const r of rouleaux) {
            if (Math.random() < 0.3) {
                r.textContent = "7";
            } else {
                r.textContent = SYMBOLES[Math.floor(Math.random() * SYMBOLES.length)];
            }
        }
    }, 70);

    /* Arrête le spin après 1.1 seconde et calcule le résultat */
    setTimeout(function () {
        clearInterval(animRouleaux);

        for (const r of rouleaux) {
            r.classList.remove("tourne");
        }

        /* Tour 10 = jackpot garanti */
        if (tour >= 10) {
            for (const r of rouleaux) {
                r.textContent = "7";
            }
            sonCash();

            setTimeout(function () {
                declencherJackpot();
            }, 900);

            return;
        }

        /* Tirage aléatoire */
        const hasard = Math.random();
        let gains;

        if (hasard < 0.38) {
            /* Perte */
            gains = -mise;
            for (const r of rouleaux) {
                r.textContent = SYMBOLES[Math.floor(Math.random() * SYMBOLES.length)];
            }
        } else if (hasard < 0.68) {
            /* Petit gain */
            gains = Math.round(mise * 0.2);
            rouleaux[0].textContent = "7";
            rouleaux[1].textContent = SYMBOLES[Math.floor(Math.random() * SYMBOLES.length)];
            rouleaux[2].textContent = SYMBOLES[Math.floor(Math.random() * SYMBOLES.length)];
        } else {
            /* Gain moyen */
            gains = Math.round(mise * 0.5);
            rouleaux[0].textContent = "7";
            rouleaux[1].textContent = "7";
            rouleaux[2].textContent = SYMBOLES[Math.floor(Math.random() * SYMBOLES.length)];
        }

        argent = Math.max(0, argent + gains);
        mettreAJourArgent();

        sonCash();
        afficherFlash(gains);
        tour++;

        /* Cache le flash et réactive le bouton après 1.4 secondes */
        setTimeout(function () {
            cacherFlash();
            enTrain = false;
            btnParier.disabled = false;
        }, 1400);

    }, 1100);
}


/* ============================================================
   10. FLASH DE RÉSULTAT
   ============================================================ */
function afficherFlash(gains) {
    if (gains >= 0) {
        flashResult.textContent = "+" + gains;
        flashResult.className = "visible gain";
    } else {
        flashResult.textContent = String(gains);
        flashResult.className = "visible perte";
    }
}

function cacherFlash() {
    flashResult.textContent = "";
    flashResult.className = "";
}


/* ============================================================
   11. JACKPOT
   ============================================================ */
function declencherJackpot() {
    afficherEcran(ecranJackpot);
    sonJackpot();
    lancerConfettisJackpot();

    const imgJackpot = document.querySelector("#jackpot-img");
    imgJackpot.style.animation = "none";
    void imgJackpot.offsetWidth;
    imgJackpot.style.animation = "apparaitre 0.4s cubic-bezier(0.2, 0, 0.3, 1.4) forwards";

    imgJackpot.classList.remove("jackpot-brille");
    setTimeout(function () {
        imgJackpot.classList.add("jackpot-brille");
    }, 500);

    const jackpotBoutons = document.querySelector("#jackpot-boutons");
    jackpotBoutons.style.animation = "none";
    void jackpotBoutons.offsetWidth;
    jackpotBoutons.style.animation = "monterApparaitre 0.4s ease 0.9s forwards";
    jackpotBoutons.style.opacity = "0";
}

/* Confettis dans la zone jackpot */
function lancerConfettisJackpot() {
    zoneConfettis.innerHTML = "";

    for (let i = 0; i < 50; i++) {
        setTimeout(function () {
            const confetti = document.createElement("img");
            confetti.src = CONFETTIS[Math.floor(Math.random() * CONFETTIS.length)];
            confetti.className = "confetti";

            const taille = 14 + Math.random() * 28;
            confetti.style.cssText =
                "left:" + (Math.random() * 100) + "vw;" +
                "top:-60px;" +
                "width:" + taille + "px;" +
                "height:" + taille + "px;" +
                "animation-duration:" + (1.8 + Math.random() * 2.5) + "s;" +
                "position:absolute;";
            confetti.style.mixBlendMode = "screen";

            zoneConfettis.appendChild(confetti);

            setTimeout(function () {
                confetti.remove();
            }, 6000);
        }, i * 55);
    }
}

/* Confettis sur toute la page */
function lancerConfettisGlobaux() {
    for (let i = 0; i < 44; i++) {
        setTimeout(function () {
            const confetti = document.createElement("img");
            confetti.src = CONFETTIS[Math.floor(Math.random() * CONFETTIS.length)];
            confetti.className = "confetti";

            const taille = 15 + Math.random() * 25;
            confetti.style.cssText =
                "left:" + (Math.random() * 100) + "vw;" +
                "top:-60px;" +
                "width:" + taille + "px;" +
                "height:" + taille + "px;" +
                "animation-duration:" + (1.5 + Math.random() * 2.3) + "s;";

            document.body.appendChild(confetti);

            setTimeout(function () {
                confetti.remove();
            }, 5000);
        }, i * 60);
    }
}


/* ============================================================
   12. BOUTON CONTINUER AU JACKPOT
   ============================================================ */
const btnContinuer = document.querySelector("#btn-continuer");

/* CONTINUER = défaite, le jackpot c'est un piège */
btnContinuer.addEventListener("click", function () {
    sonDing();
    afficherEcranFin(false);
});


/* ============================================================
   13. ÉCRAN FIN
   ============================================================ */
let timerEcriture = null;

function afficherEcranFin(estVictoire) {
    afficherEcran(ecranFin);

    /* Arrête la musique seulement si c'est une défaite */
    if (!estVictoire) {
        arreterMusique();
    }

    finFond.src = "Images/Fond-niveau.png";

    bulleDialogue.style.opacity = "0";
    finEmploye.style.opacity = "0";
    btnFinQuitter.classList.remove("visible");
    bulleTexte.innerHTML = "";
    bulleCurseur.style.display = "inline-block";

    if (timerEcriture) {
        clearInterval(timerEcriture);
        timerEcriture = null;
    }

    const messages = estVictoire ? MESSAGES_VICTOIRE : MESSAGES_DEFAITE;
    const indexHasard = Math.floor(Math.random() * messages.length);
    const messageChoisi = "« " + messages[indexHasard] + " »";

    bulleTitre.textContent = estVictoire ? "VICTOIRE !" : "GAME OVER";
    bulleTitre.className = estVictoire ? "victoire" : "defaite";

    /* Commence très zoomé puis dé-zoome */
    finFond.style.transition = "none";
    finFond.style.transform = "scale(4.5)";

    /* requestAnimationFrame est obligatoire pour que le navigateur
       applique le zoom AVANT de démarrer la transition */
    requestAnimationFrame(function () {
        requestAnimationFrame(function () {
            finFond.style.transition = "transform 2.6s cubic-bezier(0, 0.1, 0.3, 1)";
            finFond.style.transform = "scale(1)";

            /* Le personnage apparaît après 2.1 secondes */
            setTimeout(function () {
                finEmploye.style.opacity = "1";
            }, 2100);

            /* La bulle apparaît et le texte s'écrit après 2.6 secondes */
            setTimeout(function () {
                bulleDialogue.style.opacity = "1";

                let index = 0;

                /* Écrit une lettre toutes les 22ms */
                timerEcriture = setInterval(function () {
                    if (index < messageChoisi.length) {
                        bulleTexte.textContent = messageChoisi.slice(0, index + 1);
                        index++;
                    } else {
                        clearInterval(timerEcriture);
                        timerEcriture = null;
                        bulleCurseur.style.display = "none";

                        setTimeout(function () {
                            btnFinQuitter.classList.add("visible");
                        }, 500);
                    }
                }, 22);

            }, 2600);
        });
    });
}

/* Retour à l'accueil depuis l'écran fin */
btnFinQuitter.addEventListener("click", function () {
    sonDing();
    arreterMusique();

    if (timerEcriture) {
        clearInterval(timerEcriture);
        timerEcriture = null;
    }

    afficherEcran(ecranAccueil);
});


/* ============================================================
   14. SONS
   ============================================================ */
let contexteAudio = null;

function obtenirContexteAudio() {
    if (!contexteAudio) {
        contexteAudio = new AudioContext();
    }

    /* Certains navigateurs mettent le son en pause, on le reprend */
    if (contexteAudio.state === "suspended") {
        contexteAudio.resume();
    }

    return contexteAudio;
}

function sonDing() {
    try {
        const ctx = obtenirContexteAudio();
        const t = ctx.currentTime;
        const oscillateur = ctx.createOscillator();
        const volume = ctx.createGain();

        oscillateur.type = "sine";
        oscillateur.frequency.setValueAtTime(1200, t);
        oscillateur.frequency.exponentialRampToValueAtTime(800, t + 0.1);
        volume.gain.setValueAtTime(0.15, t);
        volume.gain.linearRampToValueAtTime(0, t + 0.15);

        oscillateur.connect(volume);
        volume.connect(ctx.destination);
        oscillateur.start(t);
        oscillateur.stop(t + 0.15);
    } catch (e) { }
}

function sonMachine() {
    try {
        const ctx = obtenirContexteAudio();
        const t = ctx.currentTime;
        const oscillateur = ctx.createOscillator();
        const volume = ctx.createGain();

        oscillateur.type = "sawtooth";
        oscillateur.frequency.setValueAtTime(48, t);
        oscillateur.frequency.exponentialRampToValueAtTime(190, t + 1.5);
        oscillateur.frequency.exponentialRampToValueAtTime(52, t + 2.8);
        volume.gain.setValueAtTime(0.18, t);
        volume.gain.linearRampToValueAtTime(0, t + 3);

        oscillateur.connect(volume);
        volume.connect(ctx.destination);
        oscillateur.start(t);
        oscillateur.stop(t + 3);
    } catch (e) { }
}

function sonSpin() {
    try {
        const ctx = obtenirContexteAudio();

        for (let i = 0; i < 12; i++) {
            const oscillateur = ctx.createOscillator();
            const volume = ctx.createGain();
            const t = ctx.currentTime + i * 0.09;

            oscillateur.type = "square";
            oscillateur.frequency.value = 130 + Math.random() * 400;
            volume.gain.setValueAtTime(0.06, t);
            volume.gain.linearRampToValueAtTime(0, t + 0.08);

            oscillateur.connect(volume);
            volume.connect(ctx.destination);
            oscillateur.start(t);
            oscillateur.stop(t + 0.1);
        }
    } catch (e) { }
}

function sonCash() {
    try {
        const ctx = obtenirContexteAudio();
        const t = ctx.currentTime;
        const notes = [880, 1108, 1318];

        for (let i = 0; i < notes.length; i++) {
            const oscillateur = ctx.createOscillator();
            const volume = ctx.createGain();

            oscillateur.type = "sine";
            oscillateur.frequency.value = notes[i];
            volume.gain.setValueAtTime(0.16, t + i * 0.07);
            volume.gain.exponentialRampToValueAtTime(0.001, t + i * 0.07 + 0.2);

            oscillateur.connect(volume);
            volume.connect(ctx.destination);
            oscillateur.start(t + i * 0.07);
            oscillateur.stop(t + i * 0.07 + 0.22);
        }
    } catch (e) { }
}

function sonJackpot() {
    try {
        const ctx = obtenirContexteAudio();
        const t = ctx.currentTime;

        const tampon = ctx.createBuffer(1, ctx.sampleRate * 0.2, ctx.sampleRate);
        const donnees = tampon.getChannelData(0);
        for (let i = 0; i < donnees.length; i++) {
            donnees[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / donnees.length, 1.6);
        }
        const source = ctx.createBufferSource();
        const volBruit = ctx.createGain();
        volBruit.gain.value = 0.8;
        source.buffer = tampon;
        source.connect(volBruit);
        volBruit.connect(ctx.destination);
        source.start(t);

        const notes = [523, 659, 784, 659, 784, 1047, 1319, 1047, 1568, 2093];
        for (let i = 0; i < notes.length; i++) {
            const oscillateur = ctx.createOscillator();
            const volume = ctx.createGain();

            oscillateur.type = "sine";
            oscillateur.frequency.value = notes[i];
            volume.gain.setValueAtTime(0.18, t + 0.06 + i * 0.11);
            volume.gain.linearRampToValueAtTime(0, t + 0.06 + i * 0.11 + 0.18);

            oscillateur.connect(volume);
            volume.connect(ctx.destination);
            oscillateur.start(t + 0.06 + i * 0.11);
            oscillateur.stop(t + 0.06 + i * 0.11 + 0.2);
        }
    } catch (e) { }
}


/* ============================================================
   15. MUSIQUE DE FOND
   ============================================================ */
let musiqueInterval = null;

function demarrerMusique() {
    /* Si la musique joue déjà, on ne la redémarre pas */
    if (musiqueInterval) return;

    musiqueInterval = setInterval(function () {
        try {
            const ctx = obtenirContexteAudio();
            const t = ctx.currentTime;

            /* Mélodie qui tourne en boucle */
            const notes = [523, 659, 523, 784, 659, 523, 440, 523];

            for (let i = 0; i < notes.length; i++) {
                const oscillateur = ctx.createOscillator();
                const volume = ctx.createGain();

                oscillateur.type = "triangle";
                oscillateur.frequency.value = notes[i];
                volume.gain.setValueAtTime(0.06, t + i * 0.18);
                volume.gain.linearRampToValueAtTime(0, t + i * 0.18 + 0.15);

                oscillateur.connect(volume);
                volume.connect(ctx.destination);
                oscillateur.start(t + i * 0.18);
                oscillateur.stop(t + i * 0.18 + 0.18);
            }
        } catch (e) { }

    /* La mélodie dure 8 notes × 0.18s = 1.44s, on la répète */
    }, 1440);
}

function arreterMusique() {
    if (musiqueInterval) {
        clearInterval(musiqueInterval);
        musiqueInterval = null;
    }
}