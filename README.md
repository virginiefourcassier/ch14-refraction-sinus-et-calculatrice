# Apprends à utiliser la fonction sinus de ta calculatrice

Application web statique (HTML, CSS et JavaScript natifs) pour des élèves de seconde. Elle leur apprend à :
1. régler leur calculatrice en degrés (et en affichage décimal sur la TI) ;
2. calculer le sinus d'un angle ;
3. vérifier qu'ils savent le faire seuls (deux angles tirés au hasard, résultat arrondi au millième).

Calculatrices prises en charge : **TI-83 Premium CE Édition Python**, **NumWorks** et **Casio Graph 35+E II**.

Autrice : Virginie Fourcassier, lycée Pierre de Fermat, Toulouse.

## Contenu du dossier

| Fichier | Rôle |
|---|---|
| `index.html` | Page de l'application |
| `style.css` | Mise en forme (police Comic Sans MS, couleurs, affichage sur smartphone) |
| `data.js` | Contenu des tutoriels : consignes, images, position des encadrés |
| `script.js` | Fonctionnement : navigation, vérification des réponses, plein écran |
| `images/` | Photos des calculatrices et captures d'écran des émulateurs |
| `sources.md` | Notices consultées et crédits des images |

Aucune installation, aucun serveur particulier, aucun compte, aucune base de données, aucune bibliothèque externe. Aucune donnée personnelle n'est demandée ni collectée.

## Publication sur GitHub Pages

1. Créer un dépôt public sur GitHub (par exemple `sinus-calculatrice`).
2. Déposer **le contenu** du dossier (et non le dossier lui-même) à la racine du dépôt : `index.html` doit être à la racine.
3. Dans le dépôt : **Settings → Pages → Branch : main, dossier / (root) → Save**.
4. L'adresse de l'application s'affiche quelques minutes plus tard, de la forme `https://NOM-UTILISATEUR.github.io/sinus-calculatrice/`.

Tous les chemins sont relatifs : aucune modification du code n'est nécessaire.

## Intégration dans ÉLÉA

Ajouter une ressource « Page » (ou une étiquette), passer l'éditeur en mode code HTML et coller :

```html
<iframe src="https://NOM-UTILISATEUR.github.io/sinus-calculatrice/"
        width="100%" height="800" style="border:0;max-width:100%;"
        allow="fullscreen" allowfullscreen
        title="Apprends à utiliser la fonction sinus de ta calculatrice"></iframe>
<p><a href="https://NOM-UTILISATEUR.github.io/sinus-calculatrice/" target="_blank" rel="noopener">Ouvrir l'activité dans un nouvel onglet</a></p>
```

Remplacer `NOM-UTILISATEUR` par votre identifiant GitHub.

- Le bouton **⛶ Plein écran** utilise l'API Fullscreen du navigateur. Il ne fonctionne dans l'iframe que si celle-ci porte `allow="fullscreen"` et `allowfullscreen`, et si ÉLÉA ne retire pas ces attributs.
- Si le plein écran est impossible, l'application affiche un bouton **↗ Ouvrir dans un nouvel onglet**. Ce bouton est toujours visible quand l'application est affichée dans une iframe.

## Fonctionnement

- **Progression conservée** dans le stockage local du navigateur (s'il est disponible) : un rafraîchissement de la page ne fait pas perdre l'avancement. Sans stockage local (certaines iframes), l'application fonctionne normalement mais la progression est perdue au rechargement.
- **Recommencer l'activité** (deux clics pour confirmer) efface tout : réponses, compteurs d'erreurs, angles, stockage local.
- **Angles de la vérification autonome** : question 1 entre 20° et 50°, question 2 entre 51° et 85°. Sont exclus : 30°, 45°, 60° (angles remarquables), 37° (utilisé en exemple dans les captures) et 28°, 66°, 67°, 71°, 83°, 84°. Pour ces six angles, le sinus tombe presque au milieu de deux millièmes, et l'arrondi rendrait la correction ambiguë. Une nouvelle série d'entraînement tire des angles différents de la série précédente.
- **Correction** : point et virgule acceptés. La réponse attendue est calculée en interne avec `Math.sin(angle × π / 180)`, puis arrondie au millième. L'application repère les cas suivants : arrondi oublié ou faux, réglage possible en radians ou en grades, utilisation possible de cos, erreur de saisie. L'aide devient plus précise à chaque erreur, sans jamais donner la réponse. L'angle et la réponse saisie sont conservés.
- L'application vérifie les **résultats saisis** : elle ne peut pas savoir quelles touches l'élève a réellement utilisées.

## Modifier le contenu

Les consignes, les captures et la position des encadrés se trouvent dans `data.js`. Chaque encadré est défini en pixels de l'image d'origine : `"b": [x, y, largeur, hauteur]`. L'application convertit ces valeurs en pourcentages : les encadrés restent bien placés quelle que soit la taille de l'écran.
