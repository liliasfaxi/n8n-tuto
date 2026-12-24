/* Interactions du tuto n8n. Aucune donnée n'est envoyée :
   la progression reste dans le navigateur (localStorage). */
document.addEventListener("DOMContentLoaded", () => {
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pause = (ms) => new Promise((r) => setTimeout(r, calme ? 0 : ms));
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- Progression ---------- */
  const CLE = "tuto-n8n";
  let etat = {};
  try { etat = JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { /* stockage indisponible */ }
  const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (e) { /* idem */ } };
  const nomPage = (url) => new URL(url, location.href).pathname.split("/").pop().replace(".html", "");
  const page = nomPage(location.href);

  function marquer() {
    $$(".nav-list-link, .parcours a").forEach((a) => {
      const nom = a.hasAttribute("href") ? nomPage(a.href) : page;
      const fini = Boolean(etat[nom] && etat[nom].fini);
      (a.closest(".parcours li") || a).classList.toggle("est-finie", fini);
    });
  }

  const cases = $$(".task-list-item-checkbox");
  if (cases.length) {
    const bilan = document.createElement("p");
    bilan.className = "bilan";
    bilan.setAttribute("role", "status");
    cases[cases.length - 1].closest("ul").after(bilan);
    const coches = (etat[page] && etat[page].coches) || [];

    const compter = () => {
      const n = cases.filter((c) => c.checked).length;
      const fini = n === cases.length;
      bilan.textContent = fini ? "Bravo, étape terminée ! Vous pouvez passer à la suite."
        : n + " sur " + cases.length + " : cochez au fur et à mesure.";
      bilan.classList.toggle("est-fini", fini);
      etat[page] = { coches: cases.map((c) => c.checked), fini };
      marquer();
    };

    cases.forEach((c, i) => {
      c.disabled = false;
      c.checked = Boolean(coches[i]);
      const li = c.closest("li");
      const label = document.createElement("label");
      label.append(...li.childNodes);
      li.append(label);
      c.addEventListener("change", () => { compter(); garder(); });
    });
    compter();
  }
  marquer();

  /* ---------- Quiz ---------- */
  $$(".quiz").forEach((q) => {
    const retour = $(".quiz__retour", q);
    $$("button", q).forEach((b, i) => b.addEventListener("click", () => {
      const juste = "abc"[i] === q.dataset.bonne;
      $$("button", q).forEach((x) => x.classList.remove("est-juste", "est-faux"));
      b.classList.add(juste ? "est-juste" : "est-faux");
      retour.textContent = juste ? "Exact ! " + retour.dataset.ok : "Pas tout à fait. " + retour.dataset.non;
    }));
  });

  /* ---------- Captures agrandies ---------- */
  $$(".capture__zoom").forEach((b) => b.addEventListener("click", () => {
    const d = document.createElement("dialog");
    d.className = "loupe";
    d.setAttribute("aria-label", "Image agrandie, Échap pour fermer");
    const im = $("img", b).cloneNode();
    d.append(im);
    d.addEventListener("click", () => d.close());
    d.addEventListener("close", () => d.remove());
    document.body.append(d);
    d.showModal();
  }));

  /* ---------- Bascules ---------- */
  function bascule(el, quand) {
    const bs = $$("[data-mode]", el);
    const choisir = (b) => {
      bs.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      quand(b.dataset.mode);
    };
    bs.forEach((b) => b.addEventListener("click", () => choisir(b)));
    choisir(bs[0]);
  }

  /* ---------- Simulations ---------- */
  const simus = {
    hello(el) {
      const sortie = $("[data-sortie]", el), bouton = $("[data-lancer]", el), fil = $(".fil", el);
      const [n1, n2] = $$(".noeud", el);
      bouton.addEventListener("click", async () => {
        bouton.disabled = true;
        [n1, n2, fil].forEach((x) => x.classList.remove("est-ok"));
        sortie.textContent = "Le déclencheur démarre…";
        await pause(500);
        n1.classList.add("est-ok");
        fil.classList.add("en-cours");
        await pause(800);
        fil.classList.remove("en-cours");
        fil.classList.add("est-ok");
        sortie.textContent = "Edit Fields prépare les champs…";
        await pause(500);
        n2.classList.add("est-ok");
        const t = document.createElement("table");
        t.innerHTML = "<thead><tr><th>message</th><th>date</th></tr></thead><tbody><tr><td>Hello World</td><td></td></tr></tbody>";
        t.querySelectorAll("td")[1].textContent = new Date().toLocaleString("fr-FR");
        sortie.replaceChildren(t);
        bouton.disabled = false;
      });
    },

    expression(el) {
      const sortie = $("[data-sortie]", el);
      bascule(el, (m) => {
        sortie.textContent = m === "fixed"
          ? "Résultat : {{ $now }}. n8n recopie le texte tel quel."
          : "Résultat : " + new Date().toLocaleString("fr-FR") + ". n8n calcule la valeur.";
      });
    },

    agent(el) {
      const sortie = $("[data-sortie]", el), prises = $$(".prise", el);
      const dire = () => {
        const p = {};
        prises.forEach((b) => { p[b.dataset.prise] = b.getAttribute("aria-pressed") === "true"; });
        if (!p.modele) {
          sortie.textContent = p.memoire || p.outil
            ? "Sans cerveau, l'agent ne peut rien faire du reste. Branchez Chat Model."
            : "L'agent est vide. Commencez par Chat Model : c'est la seule prise obligatoire.";
          return;
        }
        const s = ["Il sait répondre à vos questions."];
        s.push(p.memoire ? "Il se souvient de vos derniers échanges." : "Mais il oublie tout d'un message à l'autre.");
        s.push(p.outil ? "Et il peut agir, par exemple remplir un tableau." : "Il parle, mais ne peut pas encore agir.");
        sortie.textContent = s.join(" ");
      };
      prises.forEach((b) => b.addEventListener("click", () => {
        b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"));
        dire();
      }));
      dire();
    },

    mission(el) {
      const sortie = $("[data-sortie]", el);
      const textes = {
        aucune: "n8n est une plateforme d'automatisation de workflows. Elle permet de relier des applications et des services entre eux, de traiter des données et de créer des agents IA au moyen d'une interface visuelle…",
        bref: "n8n relie vos applications pour qu'elles travaillent à votre place.",
        enfant: "Imagine des dominos : tu pousses le premier, et tous les autres tombent tout seuls. n8n, c'est pareil, mais avec des tâches sur l'ordinateur !"
      };
      bascule(el, (m) => { sortie.textContent = textes[m]; });
    },

    tableau(el) {
      const sortie = $("[data-sortie]", el), lignes = $("[data-lignes]", el), champ = $("input", el), bouton = $("button", el);
      $("form", el).addEventListener("submit", async (e) => {
        e.preventDefault();
        const mot = champ.value.trim();
        if (!mot) { sortie.textContent = "Écrivez d'abord un mot."; return; }
        if (lignes.rows.length >= 6) lignes.deleteRow(1);
        bouton.disabled = true;
        sortie.textContent = "L'agent lit votre demande et choisit l'outil Google Sheets…";
        await pause(1100);
        const tr = lignes.insertRow(), th = document.createElement("th");
        tr.append(th);
        tr.insertCell().textContent = mot;
        tr.className = "ligne-neuve";
        [...lignes.rows].forEach((r, i) => { r.cells[0].textContent = i + 1; });
        sortie.textContent = "C'est fait !";
        bouton.disabled = false;
      });
    }
  };
  $$("[data-simu]").forEach((el) => simus[el.dataset.simu](el));
});
