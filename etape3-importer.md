---
title: "3 · Importer un projet"
nav_order: 4
---

# Étape 3 — Importer un projet
{: .no_toc }

<details markdown="block">
  <summary>Sommaire</summary>
  {: .text-delta }
- TOC
{:toc}
</details>

---

## Objectifs

À la fin de cette étape, vous saurez :

- importer un workflow préparé par quelqu'un d'autre ;
- le modifier sans rien casser ;
- exporter le vôtre pour le partager.

Un workflow tient dans un seul fichier, au format **JSON**. C'est comme une
recette : on peut l'envoyer, et chacun la refait dans sa cuisine.

---

## Télécharger l'exercice

<a class="btn btn-primary" href="{{ '/fichiers/carte-de-bienvenue.json' | relative_url }}" download>Télécharger carte-de-bienvenue.json</a>

Inutile d'ouvrir le fichier : c'est n8n qui va le lire.

---

## L'importer dans n8n

1. Créez un nouveau workflow : **(+)**, puis **New workflow**.
2. En haut, à côté du nom, cliquez sur les **trois points (•••)**.
3. Choisissez **Import from file…**
4. Sélectionnez `carte-de-bienvenue.json`.

Trois nœuds apparaissent : **Démarrer**, **Mes informations** et **Ma carte**.

{: .warning }
> Importez toujours dans un **workflow vide**, sinon les nœuds importés
> s'ajoutent à ceux qui sont déjà là. Et n'importez que des fichiers venant de
> personnes de confiance : regardez ce que font les nœuds avant de lancer.

---

## Le faire tourner

Cliquez sur **Execute**, puis ouvrez le journal et sélectionnez **Ma carte**.
Vous lisez un message de ce genre :

> Bienvenue Amira ! Nous sommes le 05/01/2027, et il fait bon automatiser à Tunis.

{: .rendu }
> **À vous de jouer.** Double-cliquez sur **Mes informations**, remplacez le
> prénom et la ville par les vôtres, puis relancez. La carte change, et
> pourtant vous n'avez pas touché au nœud **Ma carte**.

### Pourquoi ça marche

Ouvrez **Ma carte**. Le message contient `{% raw %}{{ $json.prenom }}{% endraw %}`.
Cela veut dire : « prends ici le champ `prenom` reçu du nœud précédent ».

**Chaque nœud passe ses champs au suivant.** Toute la force de n8n est là.

---

## Partager son propre workflow

1. Ouvrez le workflow à partager.
2. Cliquez sur les **trois points (•••)**.
3. Choisissez **Download**.

Vous obtenez un fichier `.json`, à envoyer à vos collègues.

{: .note }
> Vos mots de passe et clés ne partent pas avec le fichier : la personne
> qui l'importe devra connecter **ses propres comptes**. Relisez quand même ce
> que vous avez écrit à la main dans les nœuds avant de partager.

{% include quiz.html q="Une collègue importe votre workflow, qui écrit dans Google Sheets. Que doit-elle faire ?" a="Rien, tout est prêt" b="Vous demander votre mot de passe" c="Connecter son propre compte Google" bonne="c" ok="Le fichier contient la recette, pas les clés de la cuisine." non="Le fichier contient la recette, mais jamais vos accès. Et un mot de passe ne se partage pas." %}

---

## Ce que vous devez avoir à la fin

- [ ] J'ai importé la carte de bienvenue
- [ ] Elle affiche mon prénom et ma ville
- [ ] J'ai téléchargé un de mes workflows en JSON

[Étape 4 : mon premier agent](etape4-agent){: .btn .btn-primary }
