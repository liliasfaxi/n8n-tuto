---
title: "L'antisèche"
nav_order: 80
---

# L'antisèche
{: .no_toc }

Les mots et les gestes de n8n, en clair.
{: .fs-5 .fw-300 }

<details markdown="block">
  <summary>Sommaire</summary>
  {: .text-delta }
- TOC
{:toc}
</details>

---

## Les mots de n8n

| Mot | En clair | Vu à l'étape |
|---|---|---|
| **Workflow** | Une suite de blocs reliés qui s'enchaînent | [1](etape1-decouvrir) |
| **Node** (nœud) | Un bloc, qui fait une seule chose | [1](etape1-decouvrir) |
| **Trigger** (déclencheur) | Ce qui lance le workflow | [1](etape1-decouvrir) |
| **Field** (champ) | Une étiquette : un nom et une valeur | [2](etape2-hello-world) |
| **Input / Output** | Ce qui entre dans un nœud / ce qui en sort | [2](etape2-hello-world) |
| **String** | Du texte | [2](etape2-hello-world) |
| **Fixed** | Une valeur recopiée telle quelle | [2](etape2-hello-world) |
| **Expression** | Une valeur calculée à chaque lancement | [2](etape2-hello-world) |
| **JSON** | Le format du fichier qui contient un workflow | [3](etape3-importer) |

## Les mots de l'IA

| Mot | En clair | Vu à l'étape |
|---|---|---|
| **LLM** (modèle de langage) | L'IA qui comprend et écrit du texte, comme Gemini | [4](etape4-agent) |
| **Agent** | Une IA qui décide quoi faire et utilise des outils | [4](etape4-agent) |
| **Chat Model** | Le cerveau de l'agent | [4](etape4-agent) |
| **Memory** | Son carnet : les derniers échanges | [4](etape4-agent) |
| **Credential** | Un accès enregistré dans n8n | [4](etape4-agent) |
| **Clé API** | Un badge d'accès secret | [4](etape4-agent) |
| **System Message** | Sa fiche de poste | [5](etape5-mission) |
| **Tool** | Un outil, pour agir | [6](etape6-outil) |

## Les gestes utiles

| Je veux… | Je fais… |
|---|---|
| Créer un workflow | **(+)** en haut à gauche → **New workflow** |
| Ajouter un nœud | **(+)** à droite du nœud précédent |
| Régler un nœud | Double-clic dessus |
| Lire son mode d'emploi | **Docs**, en haut à droite de sa fenêtre |
| Lancer le workflow | **Execute**, en bas de la toile |
| Voir le résultat | La flèche en bas à droite, qui ouvre **Logs** |
| Voir les anciens lancements | Onglet **Executions** |
| Exporter | **•••** → **Download** |
| Importer | **•••** → **Import from file…** |

## Les formules à copier

La date et l'heure du moment :

```text
{% raw %}{{ $now }}{% endraw %}
```

Un champ reçu du nœud précédent, ici `prenom` :

```text
{% raw %}{{ $json.prenom }}{% endraw %}
```

Le message tapé dans le chat :

```text
{% raw %}{{ $json.chatInput }}{% endraw %}
```

---

## Les trois réflexes

1. **Tester après chaque nœud ajouté.** L'erreur vient presque toujours du
   dernier changement.
2. **Lire ce qui entre et ce qui sort.** La réponse est souvent dans Input ou
   Output.
3. **Protéger ses clés et ses données.** Aucune clé dans un message,
   aucune donnée sensible dans un essai.
