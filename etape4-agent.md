---
title: "4 · Mon premier agent"
nav_order: 5
---

# Étape 4 — Mon premier agent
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

- créer un agent IA dans n8n ;
- lui brancher un modèle de langage et une mémoire ;
- discuter avec lui.

---

## Un agent, c'est quoi ?

Un workflow classique suit toujours le même chemin. Un **agent**, lui, lit
votre demande et décide quoi faire. Il a trois prises à brancher :

{% include simu-agent.html %}

---

## Créer l'agent

1. À gauche, cliquez sur **Personal**, puis sur **Create workflow**.
2. Nommez-le **Mon Premier Agent**.
3. Cliquez sur **Add first step…** et choisissez **AI Agent**.

n8n ajoute tout seul le déclencheur : **When chat message received**. L'agent
se réveillera à chaque message.

{% include img.html src="04-agent-vide" alt="L'agent et ses trois prises : Chat Model, Memory et Tool." %}

{: .note }
> Le triangle rouge est normal : l'agent n'a pas encore de cerveau.

---

## Brancher le cerveau

1. Cliquez sur le **(+)** sous **Chat Model**.
2. Choisissez **Google Gemini Chat Model**.

Une fenêtre de réglages s'ouvre.

{% include img.html src="04-gemini-parametres" alt="Le champ Credential indique avec quel compte n8n parle à Gemini." etroit=true %}

La version d'essai offre 2 $ de crédits (*Gateway credits*). Nous ne les aurons pas dans
la version du projet, alors apprenons tout de suite à utiliser
notre propre clé.

Cliquez sur **Gateway credits**, puis sur **Create new credential**.

{% include img.html src="04-credential" alt="n8n attend une clé dans le champ API Key." %}

Laissez cet onglet ouvert : nous allons chercher la clé.

---

## Obtenir une clé API

Une **clé API** est un badge d'accès. Elle permet à n8n d'utiliser Gemini en
votre nom.

1. Dans un nouvel onglet, ouvrez [aistudio.google.com](https://aistudio.google.com).
2. Connectez-vous avec le **même compte Google** que pour n8n.
3. À gauche, cliquez sur **Dashboard**, puis sur **Clés API**.
4. Cliquez sur **Créer une clé API**, en haut à droite.
5. Donnez-lui un nom, par exemple `N8N Test Key`, et validez.
6. **Copiez** la clé.

{% include img.html src="04-aistudio-menu" alt="Dashboard se trouve en bas du menu de gauche." etroit=true %}

{% include img.html src="04-cles-api" alt="Le bouton « Créer une clé API » est en haut à droite." %}

{% include img.html src="04-creer-cle" alt="Donnez un nom clair à votre clé." etroit=true %}

{: .warning }
> **Une clé API se protège comme un mot de passe.** Ne l'envoyez pas par
> message et ne la montrez pas sur une capture d'écran. Si elle fuite,
> supprimez-la dans AI Studio et créez-en une autre.

---

## Coller la clé et choisir le modèle

1. Revenez dans n8n et collez la clé dans **API Key**.
2. Cliquez sur **Save**, puis fermez cette fenêtre.
3. Dans **Model**, choisissez **Gemini 3.5 Flash Lite**, un modèle rapide et
   léger.

{: .note }
> Les noms de modèles changent souvent. Si celui-ci n'est plus dans la
> liste, prenez un autre modèle « Flash ».

Fermez la fenêtre : le modèle est branché.

{% include img.html src="04-modele-ajoute" alt="Gemini est relié à la prise Chat Model." etroit=true %}

---

## Brancher la mémoire

1. Cliquez sur le **(+)** sous **Memory**.
2. Choisissez **Simple Memory**.
3. Laissez **Context Window Length** à `5` : l'agent se souviendra de vos
   5 derniers échanges.
4. Fermez la fenêtre.

{% include img.html src="04-memoire" alt="Les réglages par défaut conviennent." etroit=true %}

{% include img.html src="04-memoire-ajoutee" alt="L'agent a maintenant un cerveau et une mémoire." etroit=true %}

---

## Lui parler

1. En bas de l'écran, repérez la zone **Chat**. Si elle est cachée, cliquez sur
   **Open chat**.
2. Écrivez `qui es-tu ?` et envoyez.

Le workflow devient vert, et la réponse arrive dans le chat.

{% include img.html src="04-premier-chat" alt="La réponse à gauche, le détail de ce que l'agent a fait à droite." %}

{: .rendu }
> **Testez sa mémoire.** Dites-lui votre prénom, puis demandez : « Comment
> je m'appelle ? ». Il doit s'en souvenir.

{: .warning }
> N'écrivez **aucune donnée personnelle ou confidentielle** dans ces essais.
> Vos messages sont envoyés à Google et, en version gratuite, ils peuvent
> servir à améliorer ses modèles.

{% include quiz.html q="Votre agent répond, mais oublie votre prénom d'un message à l'autre. Que manque-t-il ?" a="Chat Model" b="Memory" c="Tool" bonne="b" ok="Sans mémoire, chaque message est une première rencontre." non="Il répond, donc il a un cerveau. Se souvenir, c'est le rôle d'une autre prise." %}

---

## Ce que vous devez avoir à la fin

- [ ] Mon workflow s'appelle Mon Premier Agent
- [ ] Gemini est branché avec ma propre clé
- [ ] Simple Memory est branchée
- [ ] L'agent a répondu à « qui es-tu ? »
- [ ] Il se souvient de mon prénom

[Étape 5 : définir sa mission](etape5-mission){: .btn .btn-primary }
