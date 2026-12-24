---
title: "2 · Mon projet Hello World"
nav_order: 3
---

# Étape 2 — Mon projet Hello World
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

- relier deux nœuds ;
- régler un nœud et lui donner des valeurs ;
- lancer un workflow et lire son résultat.

Voici ce que vous allez construire :

{% include simu-hello.html %}

---

## Poser le déclencheur

1. Sur la toile vide, cliquez sur **Add first step…**
2. Choisissez **Trigger manually**.

Le workflow démarrera quand vous cliquerez sur un bouton. C'est le plus
pratique pour apprendre.

---

## Ajouter un deuxième nœud

1. Cliquez sur le petit **(+)** à droite du déclencheur.
2. Dans la barre de recherche, tapez `Edit`.
3. Choisissez **Edit Fields (Set)**.

{% include img.html src="02-chercher-edit" alt="Tapez « Edit », puis choisissez Edit Fields (Set)." %}

Ce nœud fabrique des **champs** : des petites étiquettes avec un nom et une
valeur.

---

## Comprendre la fenêtre d'un nœud

Une fenêtre s'ouvre. Tous les nœuds ont la même, en trois parties :

| À gauche : **Input** | Au milieu : **Parameters** | À droite : **Output** |
|---|---|---|
| Ce qui arrive du nœud précédent | Vos réglages | Ce qui part vers le nœud suivant |

{% include img.html src="02-fenetre-noeud" alt="Ce qui entre à gauche, les réglages au milieu, ce qui sort à droite." %}

{: .note }
> Perdu dans un nœud ? Le lien **Docs**, en haut à droite de la fenêtre,
> ouvre son mode d'emploi (en anglais).

---

## Écrire « Hello World »

1. Cliquez sur **Add Field**.
2. Comme nom, tapez `message`.
3. Comme valeur, tapez `Hello World`.

{% include img.html src="02-champ-message" alt="Le champ message contient le texte Hello World." etroit=true %}

---

## Ajouter la date du jour

Cette fois, la valeur doit changer toute seule.

1. À gauche, cliquez sur **Execute previous nodes** pour faire apparaître
   les données d'entrée.
2. Ajoutez un deuxième champ, nommé `date`.
3. À gauche, sous **Variables and context**, attrapez **$now** et
   **glissez-le** dans la valeur du champ `date`.
4. Changez le type du champ : **String** à la place d'Object.

{% include img.html src="02-champ-date" alt="Après le glisser-déposer, le type est encore Object : remplacez-le par String." %}

{: .warning }
> N'oubliez pas de passer le type en **String** (du texte). Sinon, une
> erreur s'affiche au lancement.

### Fixed ou Expression ?

En déposant $now, vous avez vu la valeur passer de **Fixed** à
**Expression**. Voyez la différence :

{% include simu-expression.html %}

Les doubles accolades disent à n8n : « ne recopie pas, calcule ».

---

## Lancer le workflow

1. Fermez la fenêtre du nœud.
2. Cliquez sur **Execute**, en bas de la toile.

Les nœuds deviennent verts : tout s'est bien passé.

{% include img.html src="02-execution-ok" alt="Vert et coché : le nœud a réussi." etroit=true %}

---

## Lire le résultat

Cliquez sur la **petite flèche grise en bas à droite** de l'écran. Le journal
s'ouvre. Sélectionnez **Edit Fields** : vos deux champs sont là, avec leurs
valeurs.

{% include img.html src="02-journal" alt="Le journal montre message et date, remplis." %}

{: .note }
> L'onglet **Executions**, en haut, garde la trace de vos lancements.
> C'est là qu'il faut chercher quand quelque chose a mal tourné.

{% include quiz.html q="Vous relancez le workflow demain. Que contiendra le champ date ?" a="La date d'aujourd'hui" b="La date de demain" c="Le texte $now" bonne="b" ok="C'est une expression : n8n la recalcule à chaque lancement." non="Le champ est une Expression, pas une valeur Fixed. Il est recalculé à chaque lancement." %}

---

## Ce que vous devez avoir à la fin

- [ ] Mon workflow contient deux nœuds reliés
- [ ] Le champ message contient Hello World
- [ ] Le champ date est de type String
- [ ] Les deux nœuds sont verts après le lancement
- [ ] J'ai retrouvé mes deux champs dans le journal

[Étape 3 : importer un projet](etape3-importer){: .btn .btn-primary }

---

## Si vous avez terminé en avance

Remplacez le clic par une horloge :

1. Ajoutez un nœud **Schedule Trigger** et réglez sa fréquence, par exemple
   tous les jours à 9 h.
2. Reliez-le à **Edit Fields**.

{: .note }
> Un déclencheur horaire ne part tout seul que si le workflow est publié,
> avec le bouton **Publish** en haut à droite. Pour un simple essai,
> laissez-le non publié.
