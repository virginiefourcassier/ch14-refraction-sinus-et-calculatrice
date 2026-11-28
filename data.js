window.CALCS = {
  "ti": {
    "name": "TI-83 Premium CE Édition Python",
    "brand": "Texas Instruments",
    "card": "images/photo_ti83.png",
    "cardAlt": "Photographie de face de la calculatrice TI-83 Premium CE Édition Python.",
    "single": true,
    "screenCrop": [18, 36, 276, 212],
    "imgW": 312,
    "imgH": 720,
    "steps": [
      {
        "stage": 1,
        "title": "J'ouvre les réglages",
        "instr": "Appuie sur la touche mode.",
        "img": "images/ti_02_n.png",
        "boxes": [{"label": "mode", "b": [76, 308, 48, 35]}],
        "expect": "L'écran des réglages s'affiche. En haut, la barre indique RAD (radians) ou DEGRÉ.",
        "alt": "Capture de l'émulateur TI : l'écran des réglages (mode) est affiché. La barre du haut indique RAD."
      },
      {
        "stage": 1,
        "title": "Je choisis DEGRÉ",
        "instr": "Avec les flèches ▼ puis ►, place le curseur sur le mot DEGRÉ (4e ligne : RADIAN DEGRÉ).",
        "img": "images/ti_04_n.png",
        "boxes": [
          {"label": "▼", "b": [227, 361, 28, 24]},
          {"label": "►", "b": [256, 334, 24, 26]},
          {"label": "ligne RADIAN DEGRÉ", "b": [19, 98, 200, 15], "zone": true}
        ],
        "expect": "Le mot DEGRÉ clignote.",
        "alt": "Capture de l'émulateur TI : sur l'écran des réglages, le curseur clignote sur le mot DEGRÉ de la ligne RADIAN DEGRÉ."
      },
      {
        "stage": 1,
        "title": "Je valide DEGRÉ",
        "instr": "Appuie sur la touche entrer.",
        "img": "images/ti_05_n.png",
        "boxes": [{"label": "entrer", "b": [244, 663, 48, 35]}],
        "expect": "DEGRÉ est surligné. En haut, la barre affiche DEGRÉ à la place de RAD.",
        "alt": "Capture de l'émulateur TI : DEGRÉ est surligné et la barre du haut affiche DEGRÉ."
      },
      {
        "stage": 1,
        "title": "Je choisis l'affichage décimal",
        "instr": "Avec les flèches ▼ puis ►, place le curseur sur DÉC (ligne RÉSULTATS).",
        "why": "En physique, on veut un résultat écrit en nombre décimal (par exemple 0.5), pas une fraction (1/2).",
        "img": "images/ti_10_n.png",
        "boxes": [
          {"label": "▼", "b": [227, 361, 28, 24]},
          {"label": "►", "b": [256, 334, 24, 26]},
          {"label": "ligne RÉSULTATS", "b": [19, 182, 250, 15], "zone": true}
        ],
        "expect": "Le mot DÉC clignote.",
        "alt": "Capture de l'émulateur TI : écran des réglages, la ligne RÉSULTATS propose AUTO et DÉC."
      },
      {
        "stage": 1,
        "title": "Je valide DÉC",
        "instr": "Appuie sur la touche entrer.",
        "img": "images/ti_11_n.png",
        "boxes": [{"label": "entrer", "b": [244, 663, 48, 35]}],
        "expect": "DÉC est surligné. En haut, la barre affiche DÉC et DEGRÉ.",
        "alt": "Capture de l'émulateur TI : DÉC est surligné, la barre du haut affiche DÉC et DEGRÉ. La touche entrer apparaît en rouge."
      },
      {
        "stage": 1,
        "title": "Je prépare la sortie des réglages",
        "instr": "Appuie sur la touche 2nde.",
        "img": "images/ti_13_n.png",
        "boxes": [{"label": "2nde", "b": [20, 308, 48, 35]}],
        "expect": "Une petite flèche ↑ apparaît en haut à droite de l'écran.",
        "alt": "Capture de l'émulateur TI : la touche 2nde apparaît en rouge, une petite flèche apparaît en haut à droite de l'écran."
      },
      {
        "stage": 1,
        "title": "Je quitte les réglages",
        "instr": "Appuie sur la touche mode. Au-dessus de cette touche, il est écrit « quitter ».",
        "img": "images/ti_14_n.png",
        "boxes": [{"label": "mode (quitter)", "b": [76, 308, 48, 35]}],
        "expect": "Tu reviens à l'écran de calcul. En haut, la barre affiche DÉC et DEGRÉ.",
        "note": "Sur cette capture, l'écran de calcul contient un ancien calcul. Sur ta calculatrice, il peut être vide.",
        "alt": "Capture de l'émulateur TI : retour à l'écran de calcul ; la barre du haut affiche DÉC et DEGRÉ. La touche mode apparaît en rouge."
      },
      {
        "stage": 2,
        "title": "J'ouvre le menu trig",
        "instr": "Appuie sur la touche trig.",
        "why": "Ta calculatrice n'a pas de touche sin : la fonction sinus se trouve dans le menu de la touche trig.",
        "img": "images/ti_06_n.png",
        "boxes": [{"label": "trig", "b": [76, 441, 48, 34]}],
        "expect": "Un petit menu s'ouvre : 1:sin, 2:cos, 3:tan…",
        "note": "Cette capture a été faite avant le réglage DÉC : la barre affiche AUTO. Sur ta calculatrice, elle affiche DÉC.",
        "alt": "Capture de l'émulateur TI : le menu trig est ouvert avec les choix 1:sin, 2:cos, 3:tan, 4:sin⁻¹, 5:cos⁻¹, 6:tan⁻¹. La touche trig apparaît en rouge."
      },
      {
        "stage": 2,
        "title": "Je choisis sin",
        "instr": "Appuie sur la touche 1 pour choisir 1:sin.",
        "img": "images/ti_07_n.png",
        "boxes": [{"label": "1", "b": [76, 618, 48, 34]}],
        "expect": "L'écran affiche sin(",
        "alt": "Capture de l'émulateur TI : l'écran de calcul affiche sin( suivi du curseur. La touche 1 apparaît en rouge."
      },
      {
        "stage": 2,
        "title": "Je tape l'angle",
        "instr": "Tape 3 puis 0.",
        "img": "images/ti_07_n.png",
        "boxes": [{"label": "3", "b": [188, 618, 48, 34]}, {"label": "0", "b": [76, 663, 48, 35]}],
        "expect": "L'écran affiche sin(30. Tu n'as pas besoin de fermer la parenthèse.",
        "note": "L'image montre l'écran avant de taper 30.",
        "alt": "Capture de l'émulateur TI : l'écran affiche sin( ; les touches 3 et 0 sont encadrées."
      },
      {
        "stage": 2,
        "title": "Je lance le calcul",
        "instr": "Appuie sur la touche entrer.",
        "img": "images/ti_15_n.png",
        "boxes": [{"label": "entrer", "b": [244, 663, 48, 35]}],
        "expect": "Le résultat s'affiche à droite, sous le calcul.",
        "note": "Sur cette capture, le même calcul a été fait deux fois : la 1re ligne avant le réglage DÉC (résultat 1/2), la 2e ligne après (résultat 0.5).",
        "alt": "Capture de l'émulateur TI : deux calculs sin(30 ; le premier donne 1/2, le second donne 0.5. La barre du haut affiche DÉC et DEGRÉ."
      }
    ]
  },
  "nw": {
    "name": "NumWorks graphique (Python)",
    "brand": "NumWorks",
    "card": "images/photo_numworks.png",
    "cardAlt": "Photographie de face de la calculatrice NumWorks.",
    "photo": "images/photo_numworks.png",
    "photoAlt": "Photographie du clavier de la calculatrice NumWorks",
    "imgW": 384,
    "imgH": 751,
    "steps": [
      {
        "stage": 1,
        "title": "Je vais à l'écran d'accueil",
        "instr": "Appuie sur la touche maison (accueil).",
        "boxes": [{"label": "maison", "b": [163, 307, 58, 38]}],
        "screen": "images/nw_02_parametres_selectionne.png",
        "expect": "L'écran APPLICATIONS s'affiche. En haut à gauche, tu lis rad (radians) ou deg (degrés).",
        "alt": "Capture du simulateur NumWorks : écran APPLICATIONS, l'indicateur rad est en haut à gauche."
      },
      {
        "stage": 1,
        "title": "Je sélectionne Paramètres",
        "instr": "Avec les flèches, sélectionne l'application Paramètres (tout en bas de la liste).",
        "boxes": [{"label": "▼", "b": [69, 365, 38, 34]}, {"label": "►", "b": [101, 332, 36, 37]}],
        "screen": "images/nw_02_parametres_selectionne.png",
        "expect": "Le mot Paramètres est surligné en jaune.",
        "alt": "Capture du simulateur NumWorks : l'application Paramètres est sélectionnée."
      },
      {
        "stage": 1,
        "title": "J'ouvre Paramètres",
        "instr": "Appuie sur la touche OK.",
        "boxes": [{"label": "OK", "b": [245, 329, 49, 42]}],
        "screen": "images/nw_03_unite_angle.png",
        "expect": "Le menu PARAMETRES s'ouvre. La ligne Unité d'angle est sélectionnée.",
        "alt": "Capture du simulateur NumWorks : menu PARAMETRES, la ligne Unité d'angle (Radians) est sélectionnée."
      },
      {
        "stage": 1,
        "title": "J'ouvre Unité d'angle",
        "instr": "Appuie sur la touche OK.",
        "boxes": [{"label": "OK", "b": [245, 329, 49, 42]}],
        "screen": "images/nw_04_choix_radians.png",
        "expect": "Trois choix s'affichent : Radians, Degrés, Grades.",
        "alt": "Capture du simulateur NumWorks : liste Unité d'angle avec Radians sélectionné, puis Degrés et Grades."
      },
      {
        "stage": 1,
        "title": "Je sélectionne Degrés",
        "instr": "Appuie sur la flèche ▼ jusqu'à sélectionner Degrés.",
        "boxes": [{"label": "▼", "b": [69, 365, 38, 34]}],
        "screen": "images/nw_05_degres_selectionne.png",
        "expect": "La ligne Degrés est sélectionnée.",
        "alt": "Capture du simulateur NumWorks : la ligne Degrés est sélectionnée."
      },
      {
        "stage": 1,
        "title": "Je valide Degrés",
        "instr": "Appuie sur la touche OK.",
        "boxes": [{"label": "OK", "b": [245, 329, 49, 42]}],
        "screen": "images/nw_06_degres_valide.png",
        "expect": "Unité d'angle : Degrés. En haut à gauche, tu lis deg.",
        "alt": "Capture du simulateur NumWorks : Unité d'angle indique Degrés, l'indicateur deg est en haut à gauche."
      },
      {
        "stage": 1,
        "title": "Je reviens à l'accueil",
        "instr": "Appuie sur la touche maison (accueil).",
        "boxes": [{"label": "maison", "b": [163, 307, 58, 38]}],
        "screen": "images/nw_07_calculs_selectionne.png",
        "expect": "L'écran APPLICATIONS s'affiche. En haut à gauche, tu lis deg.",
        "note": "Sur ta calculatrice, l'application surlignée peut être différente.",
        "alt": "Capture du simulateur NumWorks : écran APPLICATIONS avec l'indicateur deg en haut à gauche."
      },
      {
        "stage": 2,
        "title": "Je sélectionne Calculs",
        "instr": "Avec les flèches, sélectionne l'application Calculs (la première de la liste).",
        "boxes": [{"label": "▲", "b": [69, 301, 38, 34]}, {"label": "◄", "b": [37, 332, 36, 37]}],
        "screen": "images/nw_07_calculs_selectionne.png",
        "expect": "Le mot Calculs est surligné en jaune.",
        "alt": "Capture du simulateur NumWorks : l'application Calculs est sélectionnée."
      },
      {
        "stage": 2,
        "title": "J'ouvre Calculs",
        "instr": "Appuie sur la touche OK.",
        "boxes": [{"label": "OK", "b": [245, 329, 49, 42]}],
        "screen": "images/nw_08_calculs_vide.png",
        "expect": "L'écran CALCULS s'affiche.",
        "alt": "Capture du simulateur NumWorks : écran CALCULS vide, indicateur deg en haut à gauche."
      },
      {
        "stage": 2,
        "title": "J'utilise la touche sin",
        "instr": "Appuie sur la touche sin.",
        "boxes": [{"label": "sin", "b": [39, 496, 57, 35]}],
        "screen": "images/nw_09_sin_saisi.png",
        "expect": "L'écran affiche sin( ). La calculatrice écrit les deux parenthèses : le curseur est entre elles.",
        "alt": "Capture du simulateur NumWorks : la ligne de saisie affiche sin() avec le curseur entre les parenthèses."
      },
      {
        "stage": 2,
        "title": "Je tape l'angle",
        "instr": "Tape 3 puis 0.",
        "boxes": [{"label": "3", "b": [163, 629, 59, 39]}, {"label": "0", "b": [39, 675, 57, 38]}],
        "screen": "images/nw_10_sin30_saisi.png",
        "expect": "L'écran affiche sin(30).",
        "alt": "Capture du simulateur NumWorks : la ligne de saisie affiche sin(30)."
      },
      {
        "stage": 2,
        "title": "Je lance le calcul",
        "instr": "Appuie sur la touche EXE.",
        "boxes": [{"label": "EXE", "b": [288, 675, 58, 38]}],
        "screen": "images/nw_11_sin30_resultat.png",
        "expect": "À droite, tu lis 1/2 = 0.5. La valeur 0.5, en gris, est l'écriture décimale : c'est elle qu'on utilise en physique.",
        "alt": "Capture du simulateur NumWorks : le calcul sin(30) donne 1/2 = 0.5, le nombre 0.5 est écrit en gris."
      }
    ]
  },
  "casio": {
    "name": "Casio Graph 35+E II",
    "brand": "Casio",
    "card": "images/photo_casio_graph35.png",
    "cardAlt": "Photographie de face de la calculatrice Casio Graph 35+E II.",
    "photo": "images/photo_casio_graph35.png",
    "photoAlt": "Photographie du clavier de la calculatrice Casio Graph 35+E II",
    "imgW": 1200,
    "imgH": 1200,
    "steps": [
      {
        "stage": 1,
        "title": "J'ouvre le menu principal",
        "instr": "Appuie sur la touche MENU.",
        "boxes": [{"label": "MENU", "b": [600, 528, 82, 48]}],
        "screen": "images/casio35_01_menu_exemat.png",
        "expect": "Le menu principal (MENU PR) s'affiche avec des icônes.",
        "note": "Sur ta calculatrice, l'icône surlignée peut être différente.",
        "alt": "Capture de l'émulateur Casio : menu principal MENU PR, l'icône EXE-MAT est surlignée."
      },
      {
        "stage": 1,
        "title": "Je sélectionne EXE-MAT",
        "instr": "Avec les flèches, sélectionne l'icône EXE-MAT.",
        "boxes": [{"label": "▼", "b": [731, 603, 72, 40]}, {"label": "►", "b": [798, 543, 40, 74]}],
        "screen": "images/casio35_01_menu_exemat.png",
        "expect": "L'icône EXE-MAT est surlignée.",
        "note": "Si ta calculatrice est réglée en anglais, cette icône s'appelle RUN-MAT.",
        "alt": "Capture de l'émulateur Casio : l'icône EXE-MAT est surlignée dans le menu principal."
      },
      {
        "stage": 1,
        "title": "J'ouvre EXE-MAT",
        "instr": "Appuie sur la touche EXE.",
        "boxes": [{"label": "EXE", "b": [750, 1056, 90, 62]}],
        "screen": "images/casio35_02_exemat_vide.png",
        "expect": "L'écran de calcul s'affiche.",
        "alt": "Capture de l'émulateur Casio : écran de calcul vide avec le curseur en haut à gauche."
      },
      {
        "stage": 1,
        "title": "Je prépare l'ouverture des réglages",
        "instr": "Appuie sur la touche SHIFT.",
        "why": "La touche SHIFT donne accès aux fonctions écrites en jaune au-dessus des touches.",
        "boxes": [{"label": "SHIFT", "b": [359, 528, 82, 48]}],
        "screen": null,
        "expect": "Pas de changement important à l'écran. Passe à la suite.",
        "alt": ""
      },
      {
        "stage": 1,
        "title": "J'ouvre les réglages (SET UP)",
        "instr": "Appuie sur la touche MENU. Au-dessus de cette touche, il est écrit SET UP en jaune.",
        "boxes": [{"label": "MENU (SET UP)", "b": [600, 528, 82, 48]}],
        "screen": "images/casio35_03_setup.png",
        "expect": "La liste des réglages s'affiche.",
        "alt": "Capture de l'émulateur Casio : liste des réglages SET UP (Saisie/Résul, Mode, Résul Fract, Type Fonc., Type Tracé, Dérivée, Angle)."
      },
      {
        "stage": 1,
        "title": "Je vais sur la ligne Angle",
        "instr": "Appuie sur la flèche ▼ plusieurs fois, jusqu'à la ligne Angle.",
        "boxes": [{"label": "▼", "b": [731, 603, 72, 40]}],
        "screen": "images/casio35_04_setup_angle_radians.png",
        "expect": "La ligne Angle est surlignée. En bas de l'écran, tu lis Deg, Rad, Gra.",
        "alt": "Capture de l'émulateur Casio : la ligne Angle (Radians) est surlignée ; en bas de l'écran, les choix Deg, Rad, Gra."
      },
      {
        "stage": 1,
        "title": "Je choisis Deg",
        "instr": "Appuie sur la touche F1 (sous Deg).",
        "boxes": [{"label": "F1", "b": [359, 433, 82, 48]}],
        "screen": "images/casio35_05_setup_angle_degres.png",
        "expect": "La ligne indique : Angle : Degrés.",
        "alt": "Capture de l'émulateur Casio : la ligne Angle indique Degrés."
      },
      {
        "stage": 1,
        "title": "Je reviens à l'écran de calcul",
        "instr": "Appuie sur la touche EXIT.",
        "boxes": [{"label": "EXIT", "b": [600, 596, 82, 48]}],
        "screen": "images/casio35_02_exemat_vide.png",
        "expect": "L'écran de calcul s'affiche.",
        "note": "Cet écran n'affiche pas l'unité d'angle : on vérifiera le réglage grâce à un calcul.",
        "alt": "Capture de l'émulateur Casio : écran de calcul vide."
      },
      {
        "stage": 2,
        "title": "J'utilise la touche sin",
        "instr": "Appuie sur la touche sin.",
        "boxes": [{"label": "sin", "b": [600, 666, 82, 48]}],
        "screen": "images/casio35_06_sin_saisi.png",
        "expect": "L'écran affiche sin. Il n'y a pas de parenthèse : c'est normal.",
        "alt": "Capture de l'émulateur Casio : l'écran affiche sin suivi du curseur."
      },
      {
        "stage": 2,
        "title": "Je tape l'angle",
        "instr": "Tape 3 puis 0.",
        "boxes": [{"label": "3", "b": [557, 976, 88, 60]}, {"label": "0", "b": [360, 1056, 90, 62]}],
        "screen": "images/casio35_07_sin30_saisi.png",
        "expect": "L'écran affiche sin 30.",
        "alt": "Capture de l'émulateur Casio : l'écran affiche sin 30."
      },
      {
        "stage": 2,
        "title": "Je lance le calcul",
        "instr": "Appuie sur la touche EXE.",
        "boxes": [{"label": "EXE", "b": [750, 1056, 90, 62]}],
        "screen": "images/casio35_08_sin30_resultat_fraction.png",
        "expect": "Le résultat s'affiche sous forme de fraction : 1/2. C'est une valeur exacte.",
        "alt": "Capture de l'émulateur Casio : sous sin 30, le résultat 1/2 s'affiche à droite."
      },
      {
        "stage": 2,
        "title": "J'obtiens l'écriture décimale",
        "instr": "Appuie sur la touche S↔D.",
        "why": "En physique, on veut un résultat écrit en nombre décimal. La touche S↔D change l'écriture du résultat.",
        "boxes": [{"label": "S↔D", "b": [440, 736, 82, 48]}],
        "screen": "images/casio35_09_sin30_resultat_decimal.png",
        "expect": "Le résultat devient 0.5.",
        "note": "Pour la plupart des angles, la calculatrice affiche directement un nombre décimal.",
        "alt": "Capture de l'émulateur Casio : sous sin 30, le résultat est maintenant 0.5."
      }
    ]
  }
};
