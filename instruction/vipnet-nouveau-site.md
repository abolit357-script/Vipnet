# Nouveau site VIPNET

## 0. Consignes pour l'agent

Tu crées un **site entièrement nouveau** pour VIPNET, opérateur télécom à Abidjan. Du site actuel, on garde **seulement les textes, les éléments de navigation et les couleurs**.

- Ne reproduis ni sa mise en page, ni ses images, ni ses composants.
- Utilise les textes de la section 6 tels quels. N'invente ni texte, ni chiffre, ni témoignage.
- Ce qui est marqué `[À COMPLÉTER]` reste un emplacement visible.
- Travaille phase par phase et attends ma validation entre chaque.

## 1. Technique

React avec Vite, React Router, GSAP + ScrollTrigger (`useGSAP`), CSS Modules. Les textes vivent dans `src/data/`, séparés des composants.

## 2. Couleurs

Valeurs provisoires, à remplacer par les codes exacts du logo.

```css
:root {
  --bleu: #0B3A82;
  --bleu-nuit: #061F4A;
  --orange: #F58220;
  --blanc: #FFFFFF;
}
```

## 3. Direction de design

- **Le fil** : une seule ligne orange, comme une fibre optique, traverse chaque page. Elle se trace pendant qu'on descend, et chaque section est un point d'arrêt sur cette ligne.
- Grands titres alignés à gauche, beaucoup d'espace, bandes pleine largeur en alternance blanc et bleu.
- Pas de carrousel : les trois messages d'accueil sont trois écrans qui se succèdent.
- Aucune photo : les visuels sont des lignes, des points et des formes dessinés en SVG.
- Des listes et des rangées plutôt que des grilles de cartes identiques.
- Polices : Sora pour les titres, Source Sans 3 pour le texte.

## 4. Transitions au défilement

| Endroit | Transition |
|---|---|
| Toutes les pages | Le fil se trace selon la position de défilement |
| Titres | Montée depuis un masque |
| Paragraphes et listes | Fondu montant, en cascade |
| Messages d'accueil | Écran épinglé, un message remplace l'autre |
| Chiffres | Compteurs à l'entrée dans l'écran |
| Solutions | Défilement horizontal le long du fil |
| Changement de section | Le fond passe progressivement du blanc au bleu |

Sur mobile : fondus simples, sans épinglage ni défilement horizontal. Avec `prefers-reduced-motion`, tout s'affiche directement.

## 5. Navigation

**Barre supérieure** : e-mail `[À COMPLÉTER]` · +225 27 22 52 62 00 · Anglais / Français · réseaux sociaux

**Menu**
- Accueil `/`
- A propos `/a-propos`
- Produits et services
  - Acces Internet `/acces-internet`
  - Interconnexion `/interconnexion`
  - Colocation `/colocation`
  - Cloud Computing `/cloud-computing`
  - Telecom/VoIP `/telecom-voip`
  - Web Hosting `/web-hosting`
- Nos solutions
  - Particuliers & Résidentiels `/particuliers-residentiels`
  - PME `/pme`
  - Grands Comptes `/grands-comptes`
  - Carrier Wholesale `/carrier-wholesale`
- Contacts `/contacts`

**Fil d'Ariane** sur les pages intérieures : Accueil / nom de la page

**Liens de renvoi** : « Voir + », « Lire + » et « Contacts » vers la page correspondante

**Footer**
- À Propos : « Aujourd'hui VIPNET, 3ème Fournisseur d'Accès Internet et 1er Opérateur Alternatif en Côte d'Ivoire est une société en pleine mutation suite à des récentes réorganisations. »
- Le Site : les liens du menu
- Nos Coordonnées : Cocody 2 Plateaux, Boulevard des Martyrs, 06 BP 6252 Abidjan 06 · + 225 27 22 52 62 00 · e-mail `[À COMPLÉTER]`
- © 2021 VIPNET CI, All Rights Reserved.

**Réseaux sociaux**
- https://www.facebook.com/VIPNET.CI/
- https://twitter.com/VIPNET_CI
- https://www.instagram.com/vipnet_ci/
- https://www.linkedin.com/company/vipnet-sa/
- https://www.youtube.com/channel/UCeWW2LZSjcWRET8njgi0pcg

## 6. Textes des pages

### 1 Accueil (`/`)

**Message 1** — PROXIMITÉ, INNOVATION, DYNAMISME ET RÉACTIVITÉ.
Telles sont les valeurs qui caractérisent **VIPNET** dans la collaboration avec son aimable clientèle depuis bientôt 22 ans.
Boutons : Voir+ (`/a-propos`), Contacts

**Message 2** — NOUS VOUS CONNECTONS
Vivez une expérience meilleure et unique de l'internet haut débit, des réseaux privés d'entreprise et des accès internet dédiés.
Boutons : Voir+ (`/acces-internet`), Contacts

**Message 3** — CONTACTEZ-NOUS
Un besoin ? Une suggestion ? Un devis ? Nous sommes disponibles 7J/7 et 24H/24
Bouton : Voir+ (`/contacts`)

**VIPNET possède plus de 20 ans d'existence**
avec un capital actuel de 304 millions F.CFA, depuis la conclusion d'un partenariat capitalistique avec le FONDS CAURIS CROISSANCE II, survenue le 04 septembre 2013 et un plus large champ d'action suite à sa sélection en tant qu'opérateur télécom exclusif du VITIB récemment en 2020.
Bouton : Voir + (`/a-propos`)

**Nos produits et services**
VIPNET met à votre disposition des offres et produits innovants adaptés à tous vos besoins, et un service de qualité exclusif.

- **Accès Internet** : Les offres d'accès Internet de VIPNET s'appuient sur notre modèle d'intégration des opérateurs, en vous offrant un choix et une flexibilité maximum en matière de technologies d'accès
- **Telecom / VoIP** : Avec une longue expérience acquise sur les projets d'intégration de solution Voix, Données et Vidéo, VIPNET propose aux entreprises les solutions qui leur permettent d'augmenter leur productivité
- **Cloud Computing** : Acteur majeur des transformations IT, nous nous positionnons comme opérateur de services Cloud et intégrateur d'infrastructures virtuelles de confiance capable de répondre aux besoins Cloud computing

**Chiffres** : 22 Ans d'existence · 500 Projets réalisés · 100 Concepts · 200 Clients et partenaires

**Web Hosting**
VIPNET vous accompagne dans la recherche et la gestion de votre domaine. Bénéficiez d'un large choix d'extensions au meilleur prix. Notre étroite collaboration avec les principaux registres, des centaines de clients satisfaits témoignent de notre expérience et de notre expertise.

**Nos Solutions**
Le portefeuille d'activités de VIPNET couvre les services de Télécommunications, Internet et services connexes pour la clientèle composée de particuliers, résidentiels, PME, ONG, administrations publiques, grandes entreprises et institutions internationales.

- **Grands Comptes** : Grâce à des solutions télécoms stables (VSAT, RADIO, CABLE, FIBRE OPTIQUE), VIPNET vous permet d'accéder à internet et aussi d'interconnecter vos bureaux distants, en national comme à l'international, au débit de votre choix ; favorisant ainsi un meilleur partage de vos ressources.
- **PME** : Accédez en permanence aux outils et aux ressources informatiques de votre entreprise, grâce au Très Haut Débit. Découvrez la solution de réseau privé VPN MPLS pour une interconnexion totalement cloisonnée et sécurisée de vos sites, nos offres hosting, HDI et FO internet.
- **Particuliers & Résidentiels** : Les offres d'accès Internet de VIPNET s'appuient sur notre modèle d'intégration des opérateurs et vous offrent un choix et une flexibilité maximum en matière de technologies, vous permettant la sélection de la méthode de connectivité qui vous correspond le mieux.
- **Carrier Wholesale** : VIPNET Carrier wholesale a été élaborée pour les clients, entreprises privées et publiques, les institutions nationales et internationales et les professionnels de tous secteurs d'activités sur l'ensemble du territoire. Ces différentes liaisons Last Miles sont construites sur une dorsale totalement résiliente avec un ring de 3 POPs principaux à 10GE.

**Écrivez-nous via ce formulaire** — bouton « Envoyer le message »

---

### 2 À propos (`/a-propos`)

**Notre entreprise**

À l'origine marque commerciale pour les activités Internet & Réseaux du Groupe AFRIQUE TECHNOLOGIES & SERVICES (ATS) en Côte d'Ivoire, VIPNET est un opérateur de télécommunications dont l'activité principale est la fourniture d'Accès et de Services Internet à travers une couverture nationale en Haut Débit.

VIPNET possède plus de 20 ans d'existence, avec un capital actuel de 304 millions F.CFA, depuis la conclusion d'un partenariat capitalistique avec le FONDS CAURIS CROISSANCE II, survenue le 04 septembre 2013 et un plus large champ d'action suite à sa sélection en tant qu'opérateur télécom exclusif du VITIB récemment en 2020.

L'usage de technologies avancées et la qualité de ses équipements ont permis à VIPNET de déployer un réseau robuste et fiable et d'offrir à ses clients un accès internet à haut débit et des services Télécoms de pointe.

Grâce au dynamisme, à la réactivité de son équipe et à la proximité avec ses clients, VIPNET est devenu l'un des fournisseurs majeurs d'accès à Internet en Côte d'Ivoire

**Nos acquis**

*Réglementation et Autorisations ARTCI :*
- Licences et Agréments de Fournisseur Internet et Télécom ;
- Autorisation d'Exploitation des Fréquences Radioélectriques :
- 3.5 GHz, bandes 10,11 et 18 GHZ (BLR, WiMax, LTE, FH, VSAT, etc.) ;
- Agréments pour la vente de matériels et équipements Réseaux & Télécom.

*Data Center & Centre d'Opérations 24H/7J :*
- NOC (Network Operation Center), Management et Surveillance des plateformes de Service et du réseau 24H/7J ;
- Supervision des Infrastructures Critiques des Clients 24H/7J ;
- Datacenter de dernière génération.

*Capacité Haut Débit Internationale :*
- VIPNET est connecté au câble SAT3 depuis 2004
- Le raccordement au câble WACS est effectif depuis 2013 à une capacité actuelle de 2,5 Gbps (STM16) ;
- Le raccordement au câble MAIN est achevé depuis le mois de janvier 2020 à une capacité initiale de 155 Mbps (STM1) en cours d'upgrade à 1 Gbps

**Valeurs**
- **Rigueur** : La précision de notre métier appelle à la plus grande conscience professionnelle et à la rigueur. Elles se traduisent par un haut niveau de savoir-faire et une vigilance sans faille en matière de qualité.
- **Transparence** : La transparence, la sincérité et l'ouverture au dialogue caractérisent la politique de communication de VIPNET. Ainsi, VIPNET s'attache à fournir une information fiable et pertinente permettant d'apprécier de façon objective les performances du groupe dans ses différents domaines de compétences.
- **Respect** : Le respect, une valeur forte de la culture de VIPNET. Il implique le respect de soi, d'autrui, des idées, des lois et règlements de l'entreprise et de l'environnement.
- **Solidarité** : La Solidarité est une valeur centrale qui fédère par la force des principes qui la forgent, les comportements et les actions, les polarisent et les inscrivent dans la vision de VIPNET.
- **Satisfaction du client** : Gage du développement de notre entreprise, de sa pérennité et donc de sa capacité à tenir ses engagements vis-à-vis de ses parties prenantes, la satisfaction du client mobilise l'ensemble des ressources et compétences de VIPNET.
- **Support** : Nous nous engageons continuellement à être disponible aussi bien les collaborateurs les uns pour les autres que pour nos partenaires et clients.

---

### 3 Accès Internet (`/acces-internet`)

**Résidentiel ou Internet Broadband**
Les offres d'accès Internet grand public de VIPNET s'appuient sur notre modèle d'intégration des opérateurs, en vous offrant un choix, un accès direct et une flexibilité.
Elles sont entre autres représentées par les valeurs suivantes :

- **Flexibilité** : Lorsque vos besoins évoluent, le service peut tout simplement être adapté. Nous vous guiderons à travers toutes les options et procédures, afin d'aboutir au changement que vous souhaitez et quand vous le souhaitez.
- **Durée de fonctionnement du service** : Nos services peuvent être conçus avec un haut niveau de disponibilité. Le service est géré 24 h/24, ce qui nous permet de nous concentrer sur la résolution des problèmes aussi rapidement que possible pour minimiser les conséquences sur votre organisation.
- **La solution la mieux adaptée** : Grâce à un large éventail de technologies d'accès (Radio, VSAT, et FIBRE), il est possible de concevoir un service sur mesure fiable et performante.
- **Avantage** : Large éventail de types d'accès. Choisissez le type d'accès qui répond le mieux aux exigences de performances, de fiabilité et de coût de votre site.
- **Gestion 24 h/24 et 7 jours/7** : Un suivi et un entretien proactifs du service permettent des délais de résolution plus courts en cas de changements ou de pannes.

**Grand Compte (Liaisons spécialisées)**
Les solutions Internet Dédiées de VIPNET (VIPNET LS) offrent à votre entreprise une efficacité optimale grâce à une connexion internet non partagée, passant par notre infrastructure robuste. Notre service exceptionnel, ajouté à un service après vente personnalisé, renforce votre entreprise et vos affaires tout en vous permettant de réaliser des économies.

Cette connectivité à l'Internet haut débit, disponible en **5 Mbps, 20 Mbps, 100 Mbps** et plus si nécessaire. Cela vous garantit des transmissions sécurisées et fiables à travers la couverture du réseau de VIPNET.

VIPNET LS s'adapte aux exigences de sécurité d'entreprises des plus rigoureuses. Nous gérons une infrastructure Internet de classe mondiale.

- **Flexibilité** : Pendant que vos besoins évoluent, le service peut tout simplement être adapté, que ce soit via l'ajout de bande passante à votre service actuel, ou la migration vers une autre technologie ou conception de réseau. Nous vous guiderons à travers toutes les options et procédures, afin d'aboutir au changement que vous souhaitez et quand vous le souhaitez.
- **Durée de fonctionnement du service** : Nos services peuvent être conçus avec un haut niveau de disponibilité. Le service est géré 24 h/24, ce qui nous permet de nous concentrer sur la résolution des problèmes aussi rapidement que possible pour minimiser les conséquences sur votre organisation.
- **Avantages pour l'entreprise** : Large éventail de types d'accès. Choisissez le type d'accès qui répond le mieux aux exigences de performances, de fiabilité et de coût de votre site.
- **Disponibilités adaptables** : Mixez n'importe quelles technologies d'accès avec n'importe quels opérateurs pour obtenir un temps de fonctionnement optimal.
- **Gestion 24 h/24 et 7 jours/7** : Un suivi et un entretien proactifs du service permettent des délais de résolution plus courts en cas de changements ou de pannes.
- **Assistance QoS en temps réel** : Lorsque cela est possible sur le plan technique, la définition des priorités des paquets vocaux pour les fournisseurs de VoIP garantit la qualité des appels de bout en bout
- **La solution la mieux adaptée** : Grâce à un large éventail de technologies d'accès (Radio, VSAT, FIBRE), il est possible de concevoir un service sur mesure qui répond aux besoins de votre organisation en termes de coûts, de performances et de fiabilité.
- **Outils de gestion du portail en ligne** : Il accroît votre contrôle et votre visibilité de l'accès avec une gamme d'outils qui couvrent les performances du service, l'inventaire, la facturation, les commandes et la gestion des problèmes.

**Offre sur mesure et temporaire**
Internet Temporaires ou Courte Durée : ADSL, WIRELESS DSL, VSAT, Solutions Télécom temporaires et évènementielles. Nous vous proposons des solutions adaptées pour mettre en place des services télécom durant vos évènements, congrès, manifestations, salons, concerts ainsi que pour la mise en place de connexions précaires : chantiers, une installation temporaire, lien de secours..
- WIRELESS DSL
- VSAT Internet
- Fibre optique
- WIFI ET HOTSPOT
- Espaces Collaboratifs Temporaires

---

### 4 Interconnexion (`/interconnexion`)

**Interconnexion ou réseaux privés d'entreprise**
Le fonctionnement en réseau est devenu critique pour les entreprises : sociétés multi sites voire affiliées à des fédérations professionnelles, organismes publics... Fort de son expérience auprès des entreprises de toute taille, VIPNET a su dégager les besoins courants et récurrents en terme de réseau d'entreprise.

**Caractéristiques**
- Interconnexion de sites
- Trafic isolé sur un réseau sécurisé
- Adresse IP fixe incluse
- Q.O.S. (Quality Of Service / Qualité de service)
- Evolution des débits aisée
- MPLS/VPN : les apports immédiats

Solutions & Service Provider

**Facilité d'évolution :** L'interconnexion des sites distants est réalisée via le réseau de VIPNET. Sa gestion centralisée et sa souplesse d'évolution permettent ainsi de réduire les coûts et les temps de mise en oeuvre de tout nouveau site.

**Des fondations solides pour bâtir l'avenir :** Dès lors, on peut aisément envisager la mise en oeuvre d'autres services, tels que :

**Solution de téléphonie VoIP :** Mise en place d'un service de téléphonie professionnelle sur lequel VIPNET assurera une qualité de service optimal. Opérateur et intégrateur reconnu, VIPNET vous accompagne dans vos projets de déploiement d'infrastructures VOIP (IPBX et CENTREX).

**Plans de continuité (PCA) et de reprise d'activité (PRA) :** Le MPLS / VPN facilite la mise en place de PRA/PCA et contribue à la pérennité des ressources de votre entreprise.

**Redondance et sécurisation des points d'accès :** Sur un réseau MPLS / VPN, VIPNET est capable de mixer plusieurs technologies afin d'assurer un service à la carte en fonction de vos besoins.

**VIPCONNECT — Interconnexion par VSAT, RADIO, Fibre Optique**
VIPNET est votre partenaire pour l'interconnexion de toutes vos structures entre elles par des moyens et techniques adaptés à chaque situation donnée. Cette gamme de solutions est basée sur le VSAT, la Fibre Optique, la Boucle Locale Radio

**Interconnexion par VSAT**
La technologie Vsat donne accès à différents services pouvant être individualisés tels que l'Internet Haut débit, l'interconnexion de sites distants, la Téléphonie (VOIP), la Visioconférence… La mise en service de la solution Vsat est très rapide et très adaptée pour les zones reculées.
Les réseaux VSAT apportent les avantages suivants :
- Disponible n'importe où (dans la couverture du satellite).
- Un niveau de fiabilité et une disponibilité du service.
- Une solution flexible et extensible.

**Interconnexion par Fibre optique**
La puissance de la Fibre Optique favorise la communication entre vos différents sites (de 2 à plus de 50 sites). Les échanges applicatifs et la communication au sein de l'entreprise deviennent instantanés : rendez votre travail collaboratif et simplifiez l'organisation de votre réseau informatique.

**Interconnexion par Radio**
Les solutions d'interconnexion de VIPNET permettent aux clients d'échanger rapidement et en toute sécurité des données entre plusieurs sites. Ces solutions se présentent comme suit :
Solutions d'interconnexion de réseaux LAN (Local Access Network)
Solutions d'interconnexion de réseaux WAN (Wide Access Network)
Services d'ingénierie et de configuration en réseaux

**Les Avantages**
Les arguments pour utiliser les technologies d'interconnexion de sites distants
- La sécurité des données avec des protocoles de cryptage
- Pérenniser l'investissement
- Simplifier les infrastructures
- Faciliter l'administration et la mobilité
- Faciliter l'intégration avec le système d'information

---

### 5 Colocation (`/colocation`)

Hébergez vos serveurs dans une salle sécurisée. Les emplacements de colocation VIPNET offrent des connexions de tier-1 avec une gamme étendue d'option réseau, avec interconnexions et alertes d'utilisation. Notre approche ouverte et sécuritaire se reflète aussi dans l'accès 24/7/365 avec sécurité biométrique.

**Avantages pour votre entreprise**
- Capacité de résistance à des intempéries.
- Alimentation électrique isolée et hautement sécurisée
- Transmission de données de haut débit
- Alimentation principale en électricité avec des groupes électrogènes N +1 de secours
- Système de climatisation de pièces informatiques
- Couloir de confinement pour maximiser l'efficacité du refroidissement.
- PDU divers soutenus par des UPS de haute capacité.
- Proactif et garanti

VIPNET garantit 100% de disponibilité réseau et d'alimentation. Lorsque nous exécutons de la maintenance et déployons des améliorations, nous nous assurons que nos travaux n'ont pas d'impact sur vos systèmes et nous vous tenons informés de nos actions.

---

### 6 Cloud Computing (`/cloud-computing`)

Acteur majeur des transformations IT, nous nous positionnons comme opérateur de services Cloud et intégrateur d'infrastructures virtuelles de confiance capable de répondre aux besoins Cloud computing d'entreprises de toutes tailles

**Vipnet cloud for business**
Conçoit, exploite et commercialise une gamme complète d'Infrastructure as a Service IaaS en cloud privé virtuel (ressources mutualisées, sécurité dédiée accessible par Internet ou VPN) Industrialise ses plates formes de stockage, processus et produits Cloud pour optimiser les coûts et les investissements IT, maîtriser la livraison et offrir à ses clients la meilleure qualité de service de bout en bout, Accompagne les entreprises dans la transformation de leurs systèmes d'information (en les aidant à gérer leurs ressources informatiques où qu'elles soient (cloud privé, cloud privé virtuel et cloud public) et de manière transparente pour l'utilisateur final grâce à un portail de gestion (cloud hybride) et assurant la sécurité de bout en bout

**Coûts et ressources maîtrisés**
Vous transformez vos dépenses d'investissement Capex en coûts de fonctionnement Opex vous n'avez pas à supporter le coût des infrastructures informatiques et des solutions,
Vous éliminez les immobilisations coûteuses et réduisez vos coûts d'exploitation Opex Vous payez uniquement ce que vous consommez vous êtes facturés à l'usage Vous réduisez le temps de déploiement de votre infrastructure IT plus de contraintes de disponibilité des serveurs, même en cas de pics de charges, Vous accélérez la mise sur le marché de vos produits et services en France et à l'international avec une garantie de continuité d'activité, Vous innovez grâce aux économies réalisées sur vos dépenses d'investissement en infrastructure Capex

**Garantie de haute performance et de sécurité de bout en bout**
Nous offrons des hauts niveaux de service (sur la gamme Flexible Computing Services 99,95 %
Vous bénéficiez de la sécurité des données de bout en bout, intégrée dès la conception de nos offres,
Vous nous confiez vos données en toute sécurité nous les protégeons tout au long de leur cycle de vie, depuis leur création jusqu'à leur archivage

---

### 7 Telecom / VoIP (`/telecom-voip`)

**Intégration VOIP**
Avec une longue expérience acquise sur les projets d'intégration de solution Voix, Données et Vidéo, VIPNET propose aux entreprises les solutions qui leur permettent d'augmenter leur productivité et de capitaliser sur leur infrastructure informatique et télécom pour bénéficier pleinement de la convergence Voix Données.

A la fois opérateur et intégrateur, VIPNET propose aux entreprises ses propres solutions de téléphonie hébergées (ToIP as a Service) ou déployées en interne.
Réduisant considérablement leurs coûts, celles ci peuvent s'appuyer sur des solutions performantes, telles que :
- le standard virtuel,
- le call center IP,
- le CTI (couplage Téléphonie Informatique),
- le fax to mail ...

---

### 8 Web Hosting (`/web-hosting`)

**Nom de Domaine et Messagerie**
Votre réussite en ligne commence avec votre nom de domaine VIPNET vous accompagne dans la recherche et la gestion de votre domaine. Bénéficiez d'un large choix d'extensions au meilleur prix. Notre étroite collaboration avec les principaux registres, des centaines de clients satisfaits témoignent de notre expérience et de notre expertise.

Rejoignez VIPNET, et bénéficiez de nombreux services inclus dans nos packs :
- redirections, gestion complète du domaine, création de sous-domaines,
- des prix toujours très compétitifs,
- un support expert 24h/24, 7j/7.

**Communiquez de manière optimale**
Les solutions de messagerie et de collaboration de VIPNET vous permettent de disposer d'adresses e-mail personnalisées du type `[À COMPLÉTER : exemple d'adresse]`. Vous diffusez ainsi une image de sérieux auprès de vos contacts et êtes plus facilement identifiable. Vous bénéficiez d'un espace de stockage volumineux afin que vous puissiez gérer votre messagerie en toute tranquillité.
La protection antispam dotée d'un système de filtrage performant vous permet de vous débarrasser des e-mails indésirables. Vous pouvez également constituer des listes blanches/noires pour n'autoriser que les adresses e-mail reconnues.

Autre point fort des solutions e-mail de VIPNET, le collecteur d'e-mails récupère les courriels qui vous sont destinés même s'ils contiennent une faute de frappe ! Ainsi, vous ne manquez plus un seul e-mail important !

**Site Web / FTP**
Trouver un hébergeur de qualité pour votre site web devrait toujours être aussi facile.
Nos offres incluent :
- 2 Go d'espace d'hébergement et plus
- Votre nom de domaine offert
- des sous-domaines
- Trafic illimité
- Protection antivirus + antispam de vos comptes mail
- Aucune publicité insérée sur votre site
- Support technique 7j/7 sans frais

Nous offrons un service exceptionnel et personnel pour tous vos projets Web. Notre hébergement est économique, performant et professionnel. Nos serveurs sont paramétrés de manière à vous offrir d'excellentes performances. Nous avons fait le choix des logiciels les plus performants et les plus sûrs du marché.

La configuration de nos serveurs vous garantit un temps d'accessibilité record. Notre réseau est architecturé de telle sorte que nous anticipons les besoins en augmentant continuellement et en avance nos capacités.

---

### 9 Particuliers & Résidentiels (`/particuliers-residentiels`)

VIPNET met à votre disposition des offres et produits innovants adaptés à tous vos besoins, et un service de qualité exclusif.

**Wireless DSL**
- Avec cette offre, profitez de meilleurs débits internet pouvant aller à 20Mo, incluant les frais d'installation.

*Prix affichés sous réserve d'étude de site*

**FTTH**
- Offre bientôt disponible

---

### 10 PME (`/pme`)

**Offres WIRELESS DSL office**
VIPNET met à votre disposition des offres et produits innovants adaptés à tous vos besoins, et un service de qualité exclusif.
WIRELESS DSL Office avec de meilleurs débits internet pouvant aller au-delà de 50Mo, incluant les frais d'installation selon les termes du contrat défini.

*Les prix sont faits sous réserve d'étude de site*

**Hébergement WEB**
Pour une meilleure visibilité, VIPNET met à votre disposition son offre Hébergement et nom de domaine à moindre coût incluant des bases de données, des adresses de messagerie...

**Conditions d'Abonnement**
- Paiement d'avance
- Copie RCCM
- Copie DFE
- Facture CIE ou SODECI / ou Contrat de Bail
- Pièce d'identité du représentant légal
- RIB

---

### 11 Grands Comptes (`/grands-comptes`)

**Vipconnect**
Grâce à des solutions télécoms stables (VSAT, RADIO, CABLE, FIBRE OPTIQUE), VIPNET vous permet d'interconnecter vos bureaux distants, en national comme à l'international, au débit de votre choix ; favorisant ainsi un meilleur partage de vos ressources.
Interconnexion par VSAT, BLR, WIRELESS DSL, Fibre Optique

VIPNET est votre partenaire pour l'interconnexion de toutes vos structures entre elles par des moyens et techniques adaptés à chaque situation donnée. Cette gamme de solutions est basée sur le VSAT, la Fibre Optique pour les grandes distances, la Boucle Locale Radio, le WIRELESS DSL et la Fibre Optique pour les petites et moyennes distances

**Interconnexion par VSAT**
La technologie Vsat donne accès à différents services pouvant être individualisés tels que l'Internet Haut débit, l'interconnexion de sites distants, la Téléphonie (VOIP), la Visioconférence… La mise en service de la solution Vsat est très rapide et très adaptée aux entreprises.
- Solution compétitive en terme de coût.
- Disponible n'importe où (dans la couverture du satellite).
- Un niveau de fiabilité très élevé et une haute disponibilité du service.
- Une solution flexible et extensible.
- Une gestion et une administration centralisées de la chaîne de transmission de bout en bout.

**Interconnexion par Fibre optique**
La puissance de la Fibre Optique favorise la communication entre vos différents sites (de 2 à plus de 50 sites). Les échanges applicatifs et la communication au sein de l'entreprise deviennent instantanés : rendez votre travail collaboratif et simplifiez l'organisation de votre réseau informatique. De plus, la disponibilité accrue de la Fibre Optique vous permet de sécuriser votre activité grâce à une forte disponibilité du service X.

**Interconnexion par BLR WIRELESS DSL**
Les solutions d'interconnexion de VIPNET permettent aux clients d'échanger rapidement et en toute sécurité des données entre plusieurs sites. Ces solutions se présentent comme suit :
Solutions d'interconnexion de réseaux LAN (Local Access Network)
Solutions d'interconnexion de réseaux WAN (Wide Access Network)
Services d'ingénierie et de configuration en réseaux : VPN (Virtual Private Network), BLR (Boucle Locale Radio).
Nos Solutions d'interconnexion de réseaux s'appuient sur votre propre réseau ultra moderne basé sur des technologies BLR (Boucle Locale Radio). Le Réseau d'interconnexion en Boucle Locale Radio (BLR) s'adresse essentiellement aux entreprises et autres organismes multi sites.

**Les Avantages**
Avec l'interconnexion de vos différents sites :
- les factures de télécommunications sont considérablement réduites.
- La sécurité des données avec des protocoles de cryptage
- Pérennité de l'investissement
- Simplification des infrastructures
- Facilitation de l'administration et la mobilité
- Facilitation de l'intégration avec le système d'information

**Liaisons Spécialisées**
La solution liaison spécialisée de VIPNET garantit une connexion Internet, permanente, rapide, stable et dédiée. Les technologies de transmission de données utilisées sont la radio, le satellite, le câble ou la fibre optique. C'est un produit dédié aux entreprises afin de leur permettre de bénéficier d'un service sur mesure avec une qualité de service (QoS) quantifiable. Les débits offerts varient de 128 Kbps à plusieurs dizaines de Mbps.

La gestion granulaire de la bande passante souscrite est possible à partir de notre coeur de réseau de façon à fournir au client une qualité d'Internet conforme à ses exigences (Priorisation de certains flux). Les technologies de transmission de données utilisées pour ce type de service peuvent varier de la radio (WIRELESS DSL, Microwave), en passant par le satellite, et la fibre optique avec un débit allant de 128 Kbps à 200 Mbps.

**Datacenter**
La colocation dans notre centre de données permet aux entreprises d'obtenir la redondance et la résistance d'un centre de données de qualité supérieure, sans les investissements majeurs nécessaires au refroidissement, à l'alimentation, au câblage et à la sécurité associés à la mise en place d'un centre de données. Profitez de notre infrastructure existante pour maximiser la disponibilité de vos serveurs, et ce, que vous ayez besoin d'espace pour un serveur, des routeurs ou pour des équipements réseaux.

*Vous envisagez :*
- l'hébergement de vos serveurs, en garantissant la disponibilité de vos données et applicatifs
- fiabiliser l'accès à vos applications et système d'information
- d'entreposer vos ressources informatiques dans un site sécurisé
- la création d'un site de back-up ou de PRA / PCA

*Nous vous proposons pour répondre à vos besoins, notre solution VIPNET Colocate :*
- Location de baies avec énergie redondée (AC/DC)
- Peering hautement performant : plus de 700+ accords et 3 interconnexions de type tiers 1
- Accès Internet Haut débit
- Sécurisation des accès aux serveurs par biométrie, caméras, badges et codes
- Interconnexion aisée entre les clients et les fournisseurs de boucles locales (LAP : Local Access Provider)
- Système de supervision général pour garantir la sécurité des personnes et du matériel.
- Détection d'incendie, aspiration des fumées
- Détection des fuites de liquide
- Alarmes pour prévenir des défaillances électriques ou de climatisation
- ...

*Réseau redondant* : Restez connecté à Internet grâce à notre réseau de qualité supérieure 100 % redondant.

*Centre de données moderne* : Vos serveurs sont logés dans notre propre centre de données privé sécurisé, doté de refroidissement redondant et d'alimentation.

*Graphiques d'utilisation* : Votre utilisation quotidienne de la bande passante est illustrée en détail.

*Soutien 24/7* : Le soutien technique est disponible 24 heures par jour, 7 jours par semaine, 365 jours par année par courriel, téléphone ou clavardage en temps réel.

*Tarification sur mesure* : Des offres modulées pour répondre parfaitement à vos besoins techniques et financiers

*L'objectif pour vous est typiquement de :*
- passer d'un mode d'investissement en capital vers un loyer mensuel
- réduire les frais d'exploitation de vos machines
- vous appuyer sur des équipes présentes 24h/24, sans gérer les problématiques de ressources humaines et de planning
- gagner en souplesse pour la gestion dans vos infrastructures, pour accompagner l'augmentation de vos besoins, ou leur ralentissement de manière évolutive et modulaire
- bénéficier de solutions efficaces de climatisation ou de système électrique pour garantir la continuité de service sans supporter le poids financier des infrastructures
- profiter de solutions de protection incendie, de sécurité, de vidéo surveillance et contrôle d'accès sans investir en propre

**Supervision**
Téléphoner via l'Internet avec une qualité d'écoute parfaite est aujourd'hui une réalité. Les solutions de téléphonie de VIPNET vous permettent de réduire votre budget de communication téléphonique de plus de 50%. Son alliance avec les leaders mondiaux de la téléphonie sur Internet lui permet de transmettre avec une qualité d'écoute exceptionnelle tout votre trafic de téléphonie vers plus de 200 destinations.

*Caractéristiques*
- Une surveillance complète et permanente en tout point de l'infrastructure
- clusters de monitoring répartis dans nos différents Datacenter
- supervision applicative et matérielle
- un lien direct vers nos équipes d'exploitation au Network Operation Center (NOC)
- système de suivi et de journalisation des événements
- suivi et réception des alertes en temps réel par mail & SMS
- analyse proactive grâce à des seuils de déclenchement adaptés
- configuration de valeurs seuil pour anticipation des incidents
- information liées aux performances des applications
- Monitoring des sondes réseau et système

L'alliance de VIPNET avec les leaders mondiaux de la téléphonie sur Internet lui permet de transmettre avec une qualité d'écoute exceptionnelle tout votre trafic de téléphonie vers plus de 200 destinations.

---

### 12 Carrier Wholesale (`/carrier-wholesale`)

Depuis plus de vingt ans, VIPNET offre des solutions de connectivité de classes internationales basées sur des partenariats solides sur la zone Afrique avec des Carriers mondiaux de type Tier 1.

**Voice Interconnect**
Parce que nous avons notre propre infrastructure, nous ne comptons pas sur les autres. Donc, nous pouvons garantir des liaisons directes de haute qualité dans et hors de l'Afrique.
Nous sommes présents dans tous les grands points de connexion du monde et offrons IP ou circuits vocaux traditionnels avec des SLA garantis.
Nous sommes flexibles, offrant des services de voix sur fibre ou satellite.

**IPLC**
La Connexion Internationale Privée (IPLC) donne à votre entreprise son propre réseau. Si vous effectuez vos opérations à partir d'un certain nombre de bureaux, à travers la région ou dans le monde entier, ce service interconnecte vos succursales ou partenaires, où qu'ils soient.
Cela permet non seulement un transfert optimal de données multimédias entre les bureaux régionaux et le siège social, mais aussi une sauvegarde centralisée de vos données importantes.

**International MPLS**
VIPNET construit et gère la connectivité de plusieurs clients internationaux via la technologie **MPLS** (Multi Protocol Label Switching) à la demande.
Les liens sont installés entièrement de bout en bout, depuis les réseaux des routeurs de périphérie client, des boucles locales, des routeurs de périphérie du fournisseur d'accès et de la dorsale réseau de transmission. Tous les éléments sont supervisés et surveillés 24/7 par notre centre d'opération réseau (NOC), à l'aide d'un outil de gestion de réseau de qualité industrielle.

**IP Transit**
Notre service Transit IP Global offre une connectivité de haute qualité à 10 Mbps et au-dessus. Que vous ayez besoin de plusieurs mégabits pour votre opération de fournisseur de services Internet ou d'une plate-forme distribuée pour votre PME et grandes entreprises clientes, nous pouvons fournir la bonne solution. Pour être admissible à cette option, vous devez avoir votre propre numéro de système autonome (AS).
Avec notre dorsale Internet établie, nous pouvons offrir 99,99 % de disponibilité et nous avons plus de 300 pairs à Londres et en Afrique sur les échanges Internet établis - et nous connecter à plusieurs bourses de l'Internet en Afrique que tout autre opérateur.

---

### 13 Contacts (`/contacts`)

- **Adresse** : Cocody 2 Plateaux, Boulevard des Martyrs, 06 BP 6252 Abidjan 06
- **Téléphone** : + 225 27 22 52 62 00 · +225 27 20 25 69 09
- **E-mail** : `[À COMPLÉTER : e-mail 1]` · `[À COMPLÉTER : e-mail 2]`

**Avez-vous des questions ?** — formulaire, bouton « Envoyer le message »

Champs du formulaire : Nom, E-mail, Objet, Message. Service d'envoi : `[À COMPLÉTER]`.

## 7. Phases

1. Projet, couleurs, routes, navigation et footer.
2. Accueil avec le fil et les transitions.
3. Les autres pages.
4. Vérification : mobile, accessibilité, performance, liens et textes.
