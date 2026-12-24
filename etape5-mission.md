---
title: "5 · Définir sa mission"
nav_order: 6
---

# Étape 5 — Définir sa mission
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

- distinguer le message de l'utilisateur et le message système ;
- écrire une mission claire pour votre agent ;
- y glisser une valeur qui change toute seule.

---

## Deux messages, deux rôles

Votre agent est comme une nouvelle recrue.

- Le **message système** (*system message*, ou *system prompt*) est sa fiche de poste. Vous l'écrivez une
  fois, et elle vaut pour toute la conversation.
- Le **message utilisateur** (*user message*) est la demande du moment.

{% include simu-mission.html %}

---

## Ouvrir les réglages de l'agent

**Double-cliquez** sur le nœud **AI Agent**. À gauche et à droite, vous
retrouvez l'entrée et la sortie de votre dernière discussion.

Au milieu, le champ **Prompt (User Message)** contient déjà
`{% raw %}{{ $json.chatInput }}{% endraw %}`. C'est le texte tapé dans le chat, transmis par
le nœud précédent. **N'y touchez pas.**

---

## Ajouter le message système

1. Sous **Options**, cliquez sur **Add Option**.
2. Choisissez **System Message**.
3. Effacez le texte proposé et écrivez votre mission.

Par exemple :

```text
Tu es un assistant bienveillant.
Tu réponds toujours en français, en trois phrases maximum.
Si tu ne sais pas, tu le dis simplement.
```

### La recette d'une bonne mission

| Ingrédient | Question à se poser | Exemple |
|---|---|---|
| Le rôle | Qui est-il ? | *Tu es un assistant bienveillant.* |
| Le style | Comment répond-il ? | *En français, trois phrases maximum.* |
| Les limites | Que ne doit-il pas faire ? | *Si tu ne sais pas, dis-le.* |

---

## Y glisser une valeur dynamique

Passez le champ de **Fixed** à **Expression**. Vous pouvez alors utiliser les
doubles accolades, comme à l'étape 2 :

```text
{% raw %}Tes réponses doivent être récentes, c'est-à-dire au plus un an avant {{ $now }}{% endraw %}
```

{% include img.html src="05-system-message" alt="Le message système, avec la date du jour calculée par n8n." etroit=true %}

{: .note }
> Cette consigne oriente l'agent, mais ne lui donne pas accès à
> l'actualité : il ne connaît que ce qu'il a appris. **Vérifiez toujours
> une information importante.**

{: .rendu }
> **À vous de jouer.** Donnez à votre agent une personnalité bien à lui :
> un guide de musée, un pirate, un poète… Posez-lui deux fois la même question,
> avec deux missions différentes, et comparez.

{% include quiz.html q="Vous voulez que l'agent réponde toujours en français. Où l'écrire ?" a="Dans le message système" b="Dans chaque message du chat" c="Dans la mémoire" bonne="a" ok="Une règle permanente va dans la fiche de poste." non="C'est une règle permanente : elle a sa place dans la fiche de poste de l'agent." %}

---

## Ce que vous devez avoir à la fin

- [ ] J'ai ajouté l'option System Message
- [ ] La mission précise un rôle, un style et une limite
- [ ] L'agent respecte sa mission dans le chat

[Étape 6 : lui donner un outil](etape6-outil){: .btn .btn-primary }
