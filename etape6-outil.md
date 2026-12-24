---
title: "6 · Lui donner un outil"
nav_order: 7
---

# Étape 6 — Lui donner un outil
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

- brancher un outil à votre agent ;
- lui expliquer quand s'en servir ;
- le laisser remplir un tableau Google Sheets.

Jusqu'ici, votre agent parle. Maintenant, il va **agir** :

{% include simu-tableau.html %}

---

## Préparer le tableau

1. Ouvrez [sheets.google.com](https://sheets.google.com) avec le même compte
   Google.
2. Créez une feuille de calcul vide et nommez-la **Test N8N**.
3. Dans la case **A1**, écrivez `Message`.

{% include img.html src="06-feuille-vide" alt="Une seule colonne, avec son titre dans la case A1." %}

{: .warning }
> Le titre en **A1** est indispensable : c'est lui que n8n utilise pour
> reconnaître la colonne.

---

## Brancher l'outil

1. Revenez à votre agent et cliquez sur le **(+)** sous **Tool**.
2. Cherchez et choisissez **Google Sheets Tool**.
3. Cliquez sur **Sign in with Google**.
4. Choisissez votre compte et autorisez n8n à accéder à vos feuilles.

{% include img.html src="06-outil-initial" alt="Commencez par « Sign in with Google »." etroit=true %}

{: .note }
> Vous donnez ici à n8n le droit de modifier vos feuilles Google. Pour le
> retirer un jour, allez dans les paramètres de votre compte Google, à la
> rubrique des applications tierces.

---

## Régler l'outil

Remplissez les champs de haut en bas :

| Champ | Ce que vous choisissez |
|---|---|
| **Tool Description** | *Set Manually* |
| **Description** | `Insérer le message dans Google Sheets.` |
| **Operation** | *Append Row* (ajouter une ligne) |
| **Document** | *From list*, puis **Test N8N** |
| **Sheet** | *From list*, puis **Feuille 1** |

{% include img.html src="06-outil-regle" alt="La feuille créée à l'instant apparaît en premier dans la liste." etroit=true %}

{: .note }
> **La description est essentielle.** C'est elle que l'agent lit pour savoir
> quand et comment utiliser l'outil. Écrivez-la comme une consigne
> à un collègue.

---

## Laisser l'IA remplir la colonne

Une fois la feuille choisie, **Mapping Column Mode** apparaît. n8n demande quoi
écrire dans chaque colonne.

1. Gardez **Map Each Column Manually**.
2. Votre colonne **Message** a été reconnue.
3. À droite de sa valeur, cliquez sur le **bouton violet**. Il signifie : « laisse
   le modèle décider ».

{% include img.html src="06-colonne-ia" alt="Le bouton violet confie le contenu de la colonne à l'IA." etroit=true %}

Fermez la fenêtre.

---

## Le grand test

Dans le chat, envoyez :

```text
écris dans le fichier le mot : Hello!
```

L'agent appelle son outil, puis vous répond quelque chose comme
« C'est fait ! ».

{% include img.html src="06-agent-ecrit" alt="L'agent utilise tour à tour sa mémoire, Gemini et Google Sheets." %}

Ouvrez votre feuille : **Hello!** est écrit sous **Message**.

{% include img.html src="06-feuille-remplie" alt="L'agent a rempli la case A2 tout seul." %}

{% include quiz.html q="L'agent répond « C'est fait ! », mais comment en être sûr ?" a="S'il le dit, c'est vrai" b="Ouvrir le tableau et vérifier" bonne="b" ok="Une IA peut se tromper avec assurance. On vérifie toujours le résultat." non="Une IA peut affirmer avoir fait quelque chose sans l'avoir fait. On vérifie toujours." %}

---

## Ce que vous devez avoir à la fin

- [ ] Ma feuille Test N8N a une colonne Message
- [ ] L'outil Google Sheets est branché à l'agent
- [ ] Sa description explique à quoi il sert
- [ ] Le mot Hello! est apparu dans ma feuille

Vous savez maintenant déclencher, enchaîner, partager, et confier une tâche à
un agent. **Vous avez les bases pour le projet Impact'Hum.**

---

## Si vous avez terminé en avance

1. Ajoutez une colonne **Date** à votre feuille et faites-la remplir aussi.
   Rouvrez l'outil et rafraîchissez la liste des colonnes si elle n'apparaît
   pas.
2. Découvrez l'outil **HTTP Request**. Il permet à l'agent d'interroger un
   service en ligne qui n'a pas de nœud dédié dans n8n.
