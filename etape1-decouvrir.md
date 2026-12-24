---
title: "1 · Découvrir n8n"
nav_order: 2
---

# Étape 1 — Découvrir n8n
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

- expliquer ce qu'est un workflow ;
- reconnaître les grandes familles de nœuds ;
- vous repérer dans n8n, avec votre propre compte.

---

## L'idée en une image

Pensez à une rangée de dominos. Le premier tombe, et il entraîne tous les
autres.

| Dans n8n | C'est… |
|---|---|
| Un **nœud** (*node*) | un domino : il fait une seule chose |
| Le **déclencheur** (*trigger*) | le doigt qui pousse le premier domino |
| Un **workflow** | la rangée entière, du début à la fin |

{% include hero.html %}

Ici, l'arrivée d'un message déclenche tout. L'agent IA le lit, puis le
tableau se remplit. Personne n'a touché au clavier.

---

## Les familles de nœuds

<div class="familles">
<div>{% include ic.html n="clic" %}<p><strong>Déclencheurs</strong><br>Ils lancent le workflow : une date, un formulaire, un clic.</p></div>
<div>{% include ic.html n="crayon" %}<p><strong>Actions</strong><br>Ils exécutent une tâche, comme préparer un texte.</p></div>
<div>{% include ic.html n="fourche" %}<p><strong>Logique</strong><br>Ils choisissent un chemin ou répètent : If, Switch, Loop.</p></div>
<div>{% include ic.html n="robot" %}<p><strong>Agents IA</strong><br>Ils comprennent une demande et décident quoi faire.</p></div>
<div>{% include ic.html n="web" %}<p><strong>Requêtes HTTP</strong><br>Ils parlent aux services qui n'ont pas de nœud dédié.</p></div>
<div>{% include ic.html n="code" %}<p><strong>Code</strong><br>Pour les cas particuliers. Nous n'en aurons pas besoin.</p></div>
</div>

{% include quiz.html q="Vous voulez recevoir un rappel tous les lundis à 9 h. Par quel nœud commencez-vous ?" a="Un agent IA" b="Un déclencheur" c="Un nœud de logique" bonne="b" ok="C'est la date qui pousse le premier domino." non="Demandez-vous ce qui lance le workflow : ici, c'est une date." %}

---

## Créer son compte

1. Ouvrez [n8n.io](https://n8n.io/) et cliquez sur **Get started**.
2. Inscrivez-vous avec votre **adresse Gmail personnelle**.
3. Recopiez le code reçu par e-mail.
4. Choisissez un mot de passe.

{: .note }
> Ce compte d'essai sert à vous entraîner. Il est gratuit, mais limité
> à quelques jours. Pour le projet, nous aurons **notre propre version
> de n8n** : vous y retrouverez les mêmes écrans.

{: .warning }
> Choisissez un mot de passe que vous n'utilisez nulle part ailleurs, et
> attendez d'être prêt à pratiquer avant de créer le compte : la période
> d'essai démarre tout de suite.

---

## Ouvrir son premier workflow

Sur la page d'accueil, cliquez sur le **(+)** en haut à gauche, puis sur
**New workflow**. Vous arrivez sur une page presque vide : c'est votre
**toile**.

{% include img.html src="01-espace-vide" alt="La toile vide. Tout commence par « Add first step… »." %}

Repérez ces quatre endroits :

| Où | À quoi ça sert |
|---|---|
| Au centre | La toile, où vous posez vos nœuds |
| À gauche, **Personal** | Tous vos workflows |
| En haut, **Executions** | L'historique de tout ce qui a tourné |
| En bas, **Logs** | Le détail de la dernière exécution |

---

## Ce que vous devez avoir à la fin

- [ ] Je sais ce que sont un nœud, un déclencheur et un workflow
- [ ] Mon compte n8n est créé
- [ ] J'ai ouvert un workflow vide
- [ ] J'ai trouvé Personal, Executions et Logs

[Étape 2 : Hello World](etape2-hello-world){: .btn .btn-primary }
