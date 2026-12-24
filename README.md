# n8n pas à pas

Tutoriel n8n pour non-informaticiens, dans le cadre du projet Impact'Hum.
Site Jekyll (thème Just the Docs), publié avec GitHub Pages.

## Modifier le site

- Une page = un fichier `.md` à la racine (`etape1-decouvrir.md`, etc.).
- Les captures sont dans `images/`, l'exercice à importer dans `fichiers/`.
- Encadrés : `{: .note }`, `{: .warning }` ou `{: .rendu }` avant une citation `>`.
- Listes `- [ ]` : elles deviennent cochables, et la progression est retenue
  dans le navigateur de chaque lecteur.
- Pour écrire `{{ ... }}` dans une page, l'entourer de `{% raw %}` et `{% endraw %}`.
- Si une page « ressource » est ajoutée en fin de menu, augmenter
  `$nb-ressources` dans `_sass/custom/custom.scss`.

**Avant d'ajouter une capture**, masquer adresse e-mail, clés API et noms de fichiers personnels.

## Voir le site sur son ordinateur

```
bundle install
bundle exec jekyll serve
```
