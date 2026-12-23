# Animation 3D immersive de l'accueil VIPNET

Ce fichier complète `vipnet-nouveau-site.md`. Pour l'accueil, la séquence ci-dessous **remplace le fil orange** et les transitions des messages et des solutions. Le reste du fichier principal reste valable.

## 1. Principe

Référence : une page produit où un clavier en 3D est exploré au défilement (survol de l'intérieur, vue d'ensemble, vue éclatée, gros plans, plan final).

Ici, le produit est **la radio qui capte la connexion VIPNET**. Le défilement pilote la caméra : on avance en descendant, on recule en remontant. La scène 3D reste fixe à l'écran pendant toute la séquence.

## 2. Technique

- `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`
- GSAP ScrollTrigger avec `scrub` : une seule valeur `progress` de 0 à 1
- Dans `useFrame`, la caméra et les pièces s'interpolent à partir de `progress`, avec un léger amorti
- Séquence épinglée sur environ 6 hauteurs d'écran
- Textes et boutons en éléments de page par-dessus la 3D, pas dans le canvas

```
src/scenes/radio/
├── RadioScene.jsx      canvas, lumières, effets
├── RadioModel.jsx      modèle et pièces nommées
├── CameraRig.jsx       positions de caméra par scène
├── SignalWaves.jsx     ondes orange
└── timeline.js         bornes de progress
```

## 3. Ambiance

- Fond bleu nuit `#061F4A` qui s'assombrit vers les bords.
- Radio blanche et gris clair, matière mate, détails métalliques.
- Lumières : une froide de face, un contre-jour **orange** `#F58220`.
- Effets : halo sur les voyants et les ondes, profondeur de champ sur les gros plans.
- En-tête fixe et discret au-dessus de la scène.

## 4. Storyboard

### Scène 1 : à l'intérieur de la radio (0 à 0,15)
La caméra survole de très près la carte électronique. Les pistes s'allument en orange. Elle remonte et sort par le radôme. Aucun texte.

### Scène 2 : vue d'ensemble (0,15 à 0,30)
La radio entière flotte au centre et tourne lentement. Des ondes orange en partent. Titre en haut au centre.
- **NOUS VOUS CONNECTONS**
- « Vivez une expérience meilleure et unique de l'internet haut débit, des réseaux privés d'entreprise et des accès internet dédiés. »
- Boutons : Voir + (`/acces-internet`), Contacts (`/contacts`)

### Scène 3 : vue éclatée (0,30 à 0,50)
Les 7 pièces s'écartent sur un axe, chacune avec une étiquette reliée par un trait : radôme, source, réflecteur parabolique, carte radio, boîtier étanche, port Ethernet, support de fixation. Texte en bas à droite.
- **Interconnexion par Radio**
- « Les solutions d'interconnexion de VIPNET permettent aux clients d'échanger rapidement et en toute sécurité des données entre plusieurs sites. »

### Scène 4 : les voyants (0,50 à 0,68)
La radio se réassemble, puis gros plan sur 4 voyants. Ils s'allument un par un, et chacun affiche une solution avec un lien « Lire + ».
- Titre en bas à gauche : **Nos Solutions**
1. Particuliers & Résidentiels
2. PME
3. Grands Comptes
4. Carrier Wholesale

### Scène 5 : la liaison radio (0,68 à 0,85)
La caméra suit une impulsion orange qui quitte la radio, traverse une ville stylisée de nuit et atteint la radio d'un bâtiment client. Les fenêtres s'allument à l'arrivée.
- **VIPCONNECT : Interconnexion par VSAT, RADIO, Fibre Optique**
- « VIPNET est votre partenaire pour l'interconnexion de toutes vos structures entre elles par des moyens et techniques adaptés à chaque situation donnée. »

### Scène 6 : plan final (0,85 à 1)
Le pylône avec ses radios, les ondes, la ville connectée. Titre en haut au centre.
- **CONTACTEZ-NOUS**
- « Un besoin ? Une suggestion ? Un devis ? Nous sommes disponibles 7J/7 et 24H/24 »
- Bouton : Contacts (`/contacts`)

La page reprend ensuite son défilement normal avec le reste du contenu de l'accueil.

## 5. Modèle 3D

- Fichier `public/models/radio.glb`, moins de 3 Mo, compressé (Draco ou Meshopt).
- Pièces séparées et nommées : `radome`, `source`, `reflecteur`, `carte`, `boitier`, `port`, `support`, `led_1` à `led_4`.
- Modèle de radio : `[À COMPLÉTER : marque et référence utilisées par VIPNET]`.
- Tant que le fichier n'est pas fourni, construire une antenne parabolique provisoire avec des formes simples, en gardant les mêmes noms de pièces.

## 6. Mobile et performance

- Charger la 3D à la demande, avec une barre de progression.
- Limiter la résolution (`dpr` à 1,5 au maximum).
- Sur mobile : séquence plus courte, pas de profondeur de champ, scène 5 simplifiée.
- Sans WebGL ou avec `prefers-reduced-motion` : une image fixe par scène, avec les mêmes textes.

## 7. Ordre de travail

1. Scène 2 seule : modèle, lumières, fond. Attendre ma validation.
2. Défilement et caméra pour les scènes 2 et 3.
3. Scènes 4, 1 et 6.
4. Scène 5.
5. Mobile et performance.

## 8. À valider avec VIPNET

- [ ] Modèle exact des radios et logo autorisé sur le modèle.
- [ ] Noms des 7 pièces (ils ne viennent pas du site).
