---
title: Les pannes connues
nav_order: 90
---

# Les pannes connues
{: .no_toc }

<details markdown="block">
  <summary>Sommaire</summary>
  {: .text-delta }
- TOC
{:toc}
</details>

---

Une erreur n'est pas une punition : c'est n8n qui vous indique où regarder.
**Le nœud en rouge est celui qui a échoué.** Ouvrez-le et lisez le message en
entier.

---

## Premiers workflows

### Une erreur s'affiche sur le champ date

**Cause.** Le champ est resté de type **Object**.

**Solution.** Ouvrez **Edit Fields** et passez le type de `date` en
**String**. Voir l'[étape 2](etape2-hello-world).

### Le résultat affiche les accolades au lieu de la valeur

**Cause.** Le champ est en **Fixed** : n8n recopie le texte tel quel.

**Solution.** Survolez le champ et cliquez sur **Expression**.

### Je ne vois aucune donnée à gauche, dans Input

**Cause.** Le nœud précédent n'a pas encore tourné.

**Solution.** Cliquez sur **Execute previous nodes**.

### Mon déclencheur horaire ne part pas tout seul

**Cause.** Le workflow n'est pas publié.

**Solution.** Cliquez sur **Publish**, en haut à droite.

---

## Agent IA

### Un triangle rouge apparaît sur l'agent

**Cause.** Il lui manque un modèle, la seule prise obligatoire.

**Solution.** Branchez **Chat Model**. Voir l'[étape 4](etape4-agent).

### La clé API est refusée

**Cause.** La clé est mal copiée, ou elle a été supprimée.

**Solution.** Recopiez-la en entier depuis AI Studio, sans espace au début ni
à la fin. Au besoin, créez-en une nouvelle.

### Un message parle de quota, de limite ou de « too many requests »

**Cause.** Vous avez atteint la limite d'utilisation gratuite de Gemini.

**Solution.** Attendez une minute et réessayez. Si cela persiste, essayez un
autre modèle « Flash » ou reprenez le lendemain.

### Je ne trouve pas la fenêtre de chat

**Solution.** Cliquez sur **Open chat**, en bas de la toile.

### L'agent a oublié le début de la conversation

**Cause.** Simple Memory ne garde que les 5 derniers échanges.

**Solution.** Ouvrez **Simple Memory** et augmentez **Context Window Length**.

---

## Google Sheets

### Ma feuille n'apparaît pas dans la liste

**Cause.** Vous n'êtes sans doute pas connecté au bon compte Google.

**Solution.** Vérifiez que la feuille est bien dans le compte choisi avec
**Sign in with Google**, puis rouvrez la liste.

### La colonne Message n'est pas détectée

**Cause.** La case A1 est vide, ou le titre a été ajouté après le réglage.

**Solution.** Écrivez `Message` en A1, puis choisissez à nouveau la feuille
dans l'outil.

### L'agent dit « C'est fait ! » mais rien n'est écrit

**Cause.** Il a répondu sans utiliser son outil.

**Solution.** Regardez dans **Logs** si Google Sheets apparaît. Sinon,
précisez la **Description** de l'outil, et soyez plus direct dans le chat :
« Utilise Google Sheets pour écrire… ».

---

Votre panne n'y figure pas ? Signalez-la, elle servira aux suivants.
