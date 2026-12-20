import { Personne, PresentationGenerale } from '../models/personne.model';
import { Competence } from '../models/competence.model';
import { Realisation } from '../models/realisation.model';
import { Experience } from '../models/experience.model';

// Convention de rédaction : chaînes entre guillemets doubles (apostrophes libres),
// citations en « guillemets français ». Tout passage marqué [À COMPLÉTER : …]
// attend une précision factuelle avant publication.

export const PERSONNE: Personne = {
  prenom: "William",
  nom: "Mota Gomes",
  titre: "Expert en ingénierie du logiciel",
  photoUrl: "assets/img/photo.jpg",
  accroche: "Développeur full-stack à l'œil design : entre game dev et architecture logicielle, je conçois chaque interface en pensant UX avant tout.",
  email: "william.mota75@gmail.com",
  localisation: "Île-de-France",
  reseaux: [
    { label: "GitHub", url: "https://github.com/WilliamMotaGomes" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/william-mota-gomes/" },
  ],
};

// =====================================================================
// ARTICLE DE PRÉSENTATION — 4 notions, plusieurs paragraphes chacune
// =====================================================================
export const PRESENTATION: PresentationGenerale = {
  valeurs: [
    "La qualité avant la quantité. Un logiciel livré vite mais fragile finit toujours par coûter plus cher qu'il n'a rapporté : en corrections urgentes, en confiance perdue chez les utilisateurs et en dette technique pour l'équipe qui en hérite. Sur un jeu multijoueur, la leçon est immédiate : une désynchronisation entre deux joueurs se voit à l'écran dans la seconde. Dans une application de conformité bancaire, elle est plus silencieuse mais tout aussi réelle : un filtre qui renvoie de mauvais résultats peut fausser un contrôle réglementaire. Dans les deux cas, prendre le temps de bien concevoir est la façon la plus rapide d'arriver à un résultat qui tient.",
    "La créativité au service de la technique, et non l'inverse. Quatre années de formation au jeu vidéo ont ancré un réflexe : partir de ce que la personne cherche à accomplir avant de penser à la structure du code. Une solution techniquement élégante qui n'est pas adoptée par ses utilisateurs reste un échec ; à l'inverse, une interface simple, pensée pour un usage réel, crée de la valeur dès le premier jour.",
    "Enfin, l'honnêteté sur ce qui ne fonctionne pas. Reconnaître une erreur, documenter un incident ou dire qu'une estimation était trop optimiste fait partie du métier. C'est ce qui permet à une équipe de progresser plutôt que de reproduire les mêmes problèmes d'un sprint à l'autre.",
  ],
  projet: [
    "À court terme, l'objectif est de terminer la certification « Expert en ingénierie du logiciel » en consolidant le profil full-stack .NET / Angular construit en alternance, puis de rester dans le secteur financier sur un poste de développeur avec une dimension analyse plus marquée : participer au cadrage des besoins, rédiger les spécifications et faire les choix techniques, plutôt que d'intervenir uniquement en aval sur l'implémentation.",
    "À moyen terme, l'ambition est d'évoluer vers un rôle de lead technique : garant de l'architecture d'une application, capable d'accompagner la montée en compétence d'autres développeurs et de faire le lien entre les équipes métier et l'équipe de développement. Deux axes de formation soutiennent ce projet. Le premier est le cloud, avec les certifications Microsoft Azure (AI-200, qui remplace l'AZ-204 retirée en juillet 2026, puis AZ-104 et AZ-305 pour le titre d'architecte), puisque les systèmes d'information financiers migrent massivement vers ces plateformes. Le second est la finance elle-même, avec la certification AMF puis, à plus long terme, le programme CFA, pour comprendre en profondeur les métiers que les applications servent.",
    "Le passage par deux grandes sociétés de gestion d'actifs a confirmé cet attrait pour la finance : la rigueur qu'impose un environnement réglementé, la complexité des flux de données et le fait que chaque fonctionnalité réponde à un enjeu concret pour l'entreprise en font un terrain où la qualité logicielle compte réellement.",
  ],
  qualitesHumaines: [
    "L'adaptabilité d'abord : le parcours en témoigne, avec un passage du jeu vidéo (C#, Unity, petites équipes de studio) à la finance institutionnelle (.NET, Angular, Azure, grandes équipes réglementées). Ce changement de secteur, de stack et de culture professionnelle s'est fait en quelques semaines, sans période d'improductivité prolongée.",
    "L'esprit d'équipe ensuite : binôme de développement dans des studios de deux ou trois développeurs, puis équipes Agile pluridisciplinaires mêlant développeurs, analystes et profils métier de la conformité. Dans les deux configurations, la même conviction : un blocage partagé tôt coûte moins cher qu'un problème découvert en fin de sprint.",
    "La curiosité enfin, qui se traduit aussi dans les langues : le portugais (langue maternelle), le français, l'anglais (TOEIC niveau C1) et l'espagnol. Cette aisance facilite le travail dans des environnements internationaux comme ceux de la gestion d'actifs, où une partie des échanges et de la documentation se fait en anglais.",
  ],
  centresInteret: [
    "La musculation et l'escalade occupent une place importante au quotidien. Les deux reposent sur une progression mesurable et patiente : en escalade, une voie se lit avant d'être grimpée, et un passage bloquant se résout en décomposant le problème et en essayant une autre approche. C'est une façon de raisonner très proche du débogage.",
    "Le jeu vidéo reste une passion autant qu'un sujet d'analyse : il est à l'origine du parcours professionnel et continue d'aiguiser le regard sur l'ergonomie, le rythme et le ressenti d'une interface. Les films et les séries complètent ce goût pour les univers construits et les directions artistiques soignées, une sensibilité qui se retrouve dans l'attention portée au design des applications développées.",
  ],
  langues: ["Français", "Anglais", "Espagnol", "Portugais"],
};

// =====================================================================
// COMPÉTENCES — 5 techniques, 5 humaines
// =====================================================================
export const COMPETENCES: Competence[] = [
  {
    id: "fullstack",
    slug: "developpement-fullstack",
    nom: "Développement full-stack",
    domaine: "technique",
    niveau: 70,
    definition: [
      "Concevoir et développer des applications complètes, du backend .NET à l'interface Angular, dans un environnement d'entreprise structuré. Maîtriser les deux extrémités de la chaîne permet de prendre des décisions cohérentes de bout en bout : le choix d'une structure de données côté API a un impact direct sur la façon dont elle sera consommée et affichée côté client.",
      "Cette vision transversale évite les allers-retours entre équipes et permet de livrer une fonctionnalité complète sans dépendre d'un autre développeur pour la finaliser. Dans un contexte où les équipes sont réduites et les délais serrés, c'est souvent ce qui fait la différence entre une fonctionnalité livrée dans le sprint et une fonctionnalité reportée.",
    ],
    preuves: [
      {
        titre: "Des pages de contrôle livrées de la base de données à l'écran",
        contexte: "Chez BNP Paribas Asset Management, les équipes conformité et transactions non réglementaires avaient besoin de nouvelles pages de contrôle dans leur application interne, utilisée quotidiennement, pour repérer plus rapidement les opérations à vérifier.",
        action: "J'ai pris en charge ces fonctionnalités de bout en bout : conception du modèle de données, création ou modification d'une trentaine d'endpoints .NET (une dizaine créés, une vingtaine adaptés), requêtes SQL Server, puis développement des composants Angular (tableaux de données, filtres, formulaires) consommant ces endpoints. Chaque page était présentée en revue de sprint et ajustée avec les utilisateurs avant la mise en production.",
        resultat: "Pages livrées et adoptées par les deux équipes métier sans retouche majeure ; elles servent aujourd'hui à produire entre 10 et 20 rapports par trimestre.",
        valeurAjoutee: "Une seule personne responsable de la fonctionnalité de bout en bout : moins de points de coordination, des délais de livraison réduits et une cohérence garantie entre ce que renvoie l'API et ce qu'affiche l'écran.",
        realisationId: "supervision-transactions",
      },
      {
        titre: "Une migration d'API sans interruption de service",
        contexte: "Toujours sur la même plateforme, un changement de version de l'API backend imposait de modifier la forme de plusieurs réponses, alors que les écrans existants étaient utilisés en production chaque jour.",
        action: "J'ai adapté les endpoints côté .NET et, en parallèle, les services Angular qui les appelaient, en maintenant temporairement les deux formats pour que chaque écran puisse basculer progressivement. Les parcours critiques ont été vérifiés avec les tests E2E avant chaque mise en production.",
        resultat: "Transition réalisée sans interruption de service ni régression signalée par les utilisateurs.",
        valeurAjoutee: "Continuité de service garantie malgré un changement structurant côté backend : les équipes métier n'ont pas eu à adapter leur façon de travailler.",
        realisationId: "supervision-transactions",
      },
      {
        titre: "Un système d'énergie sécurisé côté serveur pour un jeu mobile",
        contexte: "Chez Apostrophe, studio de deux développeurs, le jeu (un visual novel mobile autour des œuvres de Shakespeare) utilisait une jauge d'énergie qui limite le nombre de scènes lisibles, à la manière de « vies ». Calculée sur l'horloge du téléphone, elle pouvait être contournée en avançant simplement l'heure de l'appareil.",
        action: "J'ai déplacé la logique de recharge de l'énergie côté serveur, via PlayFab : l'heure de référence est celle du serveur, et le client se contente d'afficher l'état renvoyé. J'ai également développé la sauvegarde cloud de la progression et la connexion des comptes joueurs via Facebook et Google.",
        resultat: "Triche par changement d'heure rendue inopérante, progression conservée d'un appareil à l'autre.",
        valeurAjoutee: "Protection directe du modèle économique du jeu : l'énergie étant la ressource que le joueur peut racheter, son intégrité conditionne les revenus du studio.",
      },
    ],
    autocritique: {
      maitrise: "À l'aise sur les deux couches et capable de passer rapidement de l'une à l'autre sur une même fonctionnalité sans perdre de vue la cohérence d'ensemble. Je progresse encore sur les patterns d'architecture avancés côté Angular, notamment la gestion d'état à grande échelle (stores, signals partagés entre de nombreux composants), que je n'ai pratiquée que sur des applications de taille moyenne.",
      importance: "C'est la compétence centrale de mon poste actuel et du profil d'expert visé. Elle conditionne ma capacité à prendre en charge une fonctionnalité de façon autonome et à dialoguer avec n'importe quel membre de l'équipe, qu'il travaille sur l'API, la base de données ou l'interface.",
      vitesseAcquisition: "Acquisition progressive sur un peu plus de deux ans. La logique client-serveur est venue tôt, dès les projets de jeu en réseau. La stack .NET / Angular a été prise en main en quelques semaines au début de l'alternance chez AXA Investment Managers, puis consolidée chez BNP Paribas Asset Management, où la responsabilité de fonctionnalités complètes est devenue la norme.",
      recul: "La polyvalence a un piège : le réflexe de tout faire seul. Une fonctionnalité full-stack développée sans échange peut être cohérente en elle-même mais mal alignée avec les choix du reste de l'équipe. J'ai appris à présenter les choix structurants (forme d'une API, modèle de données) avant de les implémenter, et non après.",
    },
    actualite: {
      titre: "Angular 21 : le mode zoneless devient la norme",
      date: "20 novembre 2025",
      source: "Ninja Squad, « What's new in Angular 21.0? »",
      url: "https://blog.ninja-squad.com/2025/11/20/what-is-new-angular-21.0",
      analyse: [
        "Avec la version 21, les nouvelles applications Angular sont créées sans zone.js : la mise à jour de l'affichage repose sur les signals. La version introduit aussi les Signal Forms (encore expérimentaux) et fait de Vitest l'outil de test par défaut.",
        "Ce portfolio a été construit dès le départ dans ce mode, ce qui m'a permis d'en mesurer les effets : moins de mises à jour inutiles de l'écran, mais l'obligation de rendre explicite chaque état réactif. Pour une application d'entreprise déjà en production, la bascule demande de repérer tout le code qui comptait implicitement sur zone.js : c'est un chantier à planifier, pas une simple montée de version.",
      ],
    },
    evolution: {
      niveauVise: "Concevoir des applications cloud-native et des services découplés dans un contexte financier, capables d'évoluer et d'être déployés indépendamment les uns des autres, au-delà du monolithe applicatif actuel.",
      formations: [
        { intitule: "Certification Microsoft Azure AI Cloud Developer Associate (AI-200)", echeance: "Court terme", pourquoi: "elle remplace l'AZ-204, retirée par Microsoft le 31 juillet 2026 : valider la conception et le déploiement d'applications sur Azure (services, fonctions serverless, conteneurs, sécurité, supervision), la plateforme de mes deux alternances, avec en plus l'intégration de services d'IA." },
        { intitule: "Formation Docker et conteneurisation", echeance: "Court terme", pourquoi: "comprendre le déploiement de services découplés et préparer le passage à une architecture en microservices." },
      ],
      miseEnPratique: "Déployer un projet personnel complet sur Azure (API .NET conteneurisée, fonction serverless, stockage) pendant la préparation de l'AI-200, puis proposer en entreprise une première brique conteneurisée sur un périmètre non critique.",
      responsabilites: "Je porte déjà des fonctionnalités complètes de bout en bout et je relis chaque pull request de mon binôme. L'étape suivante est de devenir référent d'un module : relire les contributions de tous les développeurs sur ce module et valider les choix d'API avant leur implémentation.",
      mesure: "Obtention de l'AI-200 ; part des fonctionnalités validées en recette sans retour ; mise en production d'un premier service conteneurisé ; nombre de revues de code menées sur le module.",
    },
    realisationIds: ["portfolio-competences"],
  },
  {
    id: "archi-logicielle",
    slug: "architecture-logicielle",
    nom: "Architecture logicielle",
    domaine: "technique",
    niveau: 65,
    definition: [
      "Concevoir des systèmes maintenables et évolutifs en séparant les responsabilités et en faisant des choix structurants cohérents : découpage en couches, interfaces entre modules, choix de l'endroit où réside chaque règle métier.",
      "Dans un contexte où les exigences évoluent vite, l'architecture détermine le coût du changement. Une couche métier isolée de l'infrastructure se modifie sans effet de bord, tandis qu'un système trop couplé transforme chaque évolution en risque de régression généralisée. L'architecture est aussi une question de sécurité : décider qu'une règle vit côté serveur plutôt que côté client, c'est décider qui peut la contourner.",
    ],
    preuves: [
      {
        titre: "Une architecture en 4 couches pour garder la persistance réversible",
        contexte: "Sur le projet de digitalisation d'une épicerie de proximité, la solution cible devait rester simple à faire évoluer, alors que le choix définitif de l'hébergement et de la base de données dépendait encore du budget et des contraintes RGPD.",
        action: "J'ai modélisé un diagramme de composants UML en 4 couches (identification, passerelle API, fonctionnalités métier réparties en 6 modules, données), en définissant les interfaces entre chaque couche. Lors de l'implémentation du backend, j'ai appliqué le même principe en architecture « ports et adaptateurs » : le moteur de recommandation est écrit en Java pur, sans dépendance au framework ni à la base de données.",
        resultat: "Des composants testables et remplaçables indépendamment : changer d'algorithme de recommandation ou de source de données revient à ajouter une classe.",
        valeurAjoutee: "Un changement de SGBD ou d'hébergeur n'impacte plus la couche métier : la décision technique peut être prise plus tard, avec plus d'informations, sans remettre en cause la conception.",
        realisationId: "shopwise",
      },
      {
        titre: "Des endpoints pensés pour être réutilisés par d'autres équipes",
        contexte: "Chez BNP Paribas Asset Management, d'autres équipes avaient besoin de données déjà exposées par notre API, et s'apprêtaient à recoder la même logique métier de leur côté.",
        action: "Plutôt que de laisser cette logique se dupliquer, j'ai conçu des endpoints supplémentaires génériques, documentés et rétrocompatibles, pensés dès le départ pour être consommés à la fois par notre application et par ces équipes.",
        resultat: "API étendue sans rupture pour les consommateurs existants et adoptée par plusieurs équipes.",
        valeurAjoutee: "Une seule implémentation de la règle métier : une correction ou une évolution profite à tous les consommateurs en même temps, au lieu de diverger d'une équipe à l'autre.",
        realisationId: "supervision-transactions",
      },
      {
        titre: "Le serveur comme source de vérité contre la triche",
        contexte: "Chez Apostrophe, la jauge d'énergie d'un jeu mobile était calculée sur l'heure du téléphone, ce qui permettait de la recharger instantanément en modifiant l'horloge de l'appareil.",
        action: "J'ai revu la répartition des responsabilités entre client et serveur : le calcul de la recharge et l'horodatage sont passés côté serveur (PlayFab), le client n'étant plus qu'un afficheur de l'état renvoyé.",
        resultat: "Triche par manipulation de l'horloge rendue impossible.",
        valeurAjoutee: "Une règle de sécurité placée au bon endroit de l'architecture plutôt que corrigée par des contrôles côté client, toujours contournables.",
      },
    ],
    autocritique: {
      maitrise: "Bonne maîtrise des patterns courants : architecture en couches, séparation métier / infrastructure, interfaces entre modules, conception d'API réutilisables. Je suis moins expérimenté sur les architectures orientées événements et les systèmes distribués, que j'ai étudiés mais peu pratiqués en conditions réelles.",
      importance: "C'est la compétence qui distingue un développeur d'un expert en ingénierie logicielle : elle détermine si un système reste maintenable après plusieurs années d'évolutions et de changements d'équipe.",
      vitesseAcquisition: "Acquisition plus lente que les compétences de développement pur, car elle demande du recul : les bons réflexes viennent souvent après avoir subi les conséquences d'une mauvaise structure. Les premières bases viennent des projets de jeu (séparation client/serveur, architecture ECS), puis se sont structurées pendant la formation ISCOD et sur les applications d'entreprise.",
      recul: "Une belle abstraction sur le papier peut se révéler inutilement complexe si elle n'est pas confrontée à un besoin concret. Je m'efforce de valider une architecture par un cas d'usage réel avant de la généraliser, et d'éviter d'ajouter des couches « au cas où ».",
    },
    actualite: {
      titre: "Entrée en application du règlement DORA pour le secteur financier",
      date: "17 janvier 2025",
      source: "Autorité des marchés financiers, dossier thématique DORA",
      url: "https://www.amf-france.org/fr/actualites-publications/dossiers-thematiques/dora",
      analyse: [
        "Le règlement européen DORA (2022/2554) impose aux entités financières, dont les sociétés de gestion, de maîtriser leur risque informatique : recenser leurs systèmes et leurs dépendances, tester leur résilience, notifier les incidents majeurs à l'AMF ou à l'ACPR et encadrer leurs prestataires techniques.",
        "Pour un architecte, cela change la nature de certaines décisions : une dépendance non documentée n'est plus seulement une dette technique, c'est un risque réglementaire. L'incident de l'API interne passée de « null » à « 0 » illustre à petite échelle ce que DORA demande de maîtriser à l'échelle de l'entreprise : connaître ses dépendances et prévoir leur défaillance dès la conception.",
      ],
    },
    evolution: {
      niveauVise: "Concevoir des architectures distribuées dans un contexte financier, où la volumétrie, la traçabilité et les contraintes réglementaires imposent une rigueur particulière, puis tenir le rôle de référent architecture dans une équipe.",
      formations: [
        { intitule: "Certification Azure Administrator Associate (AZ-104), puis Azure Solutions Architect Expert (AZ-305)", echeance: "Moyen terme", pourquoi: "le titre d'expert exige de détenir l'AZ-104 en plus de réussir l'AZ-305. L'AZ-104 apporte la maîtrise de l'infrastructure (identité, réseau, stockage), l'AZ-305 la conception d'architectures cloud complètes (sécurité, résilience, continuité) sur la plateforme utilisée dans la finance." },
        { intitule: "Lecture de « Designing Data-Intensive Applications » (Martin Kleppmann)", echeance: "Court terme", pourquoi: "ouvrage de référence sur les systèmes distribués, pour combler l'écart entre la théorie et ma pratique actuelle, plutôt centralisée." },
      ],
      miseEnPratique: "Rédiger une fiche de décision d'architecture (ADR) pour chaque choix structurant des modules reconstruits chez BNP Paribas Asset Management, en y listant les dépendances externes et le comportement prévu en cas de panne, et la soumettre à la relecture du lead technique.",
      responsabilites: "Passer de l'application d'une architecture existante à la proposition de choix : être consulté sur le découpage d'un nouveau module, puis porter l'architecture d'un module de bout en bout, de la conception à sa défense devant l'équipe.",
      mesure: "Nombre de fiches de décision rédigées et acceptées ; obtention de l'AZ-104 puis de l'AZ-305 ; évolutions livrées sans régression sur les modules que j'ai structurés.",
    },
    realisationIds: ["shopwise", "portfolio-competences"],
  },
  {
    id: "analyse-conception",
    slug: "analyse-et-conception",
    nom: "Analyse et conception",
    domaine: "technique",
    niveau: 70,
    definition: [
      "Traduire un besoin métier en solution technique structurée : recueil des besoins, modélisation UML, étude de faisabilité, rédaction de spécifications et de User Stories avec leurs critères d'acceptation.",
      "Un cadrage rigoureux en amont évite les allers-retours coûteux en phase de développement, en particulier lorsque la personne qui exprime le besoin n'a pas de culture technique et doit être guidée pour formuler ce dont elle a réellement besoin, plutôt que ce qu'elle imagine comme solution.",
    ],
    preuves: [
      {
        titre: "Cadrer le besoin d'une commerçante non technique",
        contexte: "Pour la digitalisation d'une épicerie indépendante, la gérante, Marie, exprimait des difficultés générales (stock, clients, temps perdu) mais sans pouvoir les traduire en besoins précis, avec un budget limité à 10 000 €.",
        action: "J'ai conçu un guide d'entretien qui associe à chaque zone d'ombre la personne à interroger et la question à poser. J'ai ensuite étudié la faisabilité de deux pistes (une plateforme SaaS web et mobile, ou un logiciel installé sur une nouvelle caisse), comparé 3 solutions du marché (Hiboutik, Square Point of Sale, Lightspeed Retail), puis modélisé la solution cible en UML avant tout développement.",
        resultat: "Périmètre fonctionnel entièrement cadré avant toute ligne de code, budget respecté (6 240 € la première année) et ROI estimé à 122 % sur 3 ans.",
        valeurAjoutee: "Les re-spécifications coûteuses ont été évitées, et la démarche (guide d'entretien, grille de benchmark, calcul de ROI) est réutilisable pour d'autres commerces.",
        realisationId: "shopwise",
      },
      {
        titre: "Des User Stories validées avant le sprint",
        contexte: "Chez BNP Paribas Asset Management, les demandes des équipes conformité arrivaient souvent sous forme de besoins généraux (« pouvoir contrôler telle catégorie de transactions »), difficiles à développer tels quels.",
        action: "J'ai rédigé les User Stories correspondantes, de 1 à 5 par sprint de deux semaines selon la complexité, en formalisant avec les utilisateurs les critères d'acceptation, les cas limites et les données de test avant le début du développement.",
        resultat: "Développements alignés sur le besoin dès le premier sprint ; la grande majorité des User Stories a été validée en revue de sprint sans retouche majeure.",
        valeurAjoutee: "Moins d'itérations correctives et une recette plus rapide, puisque les critères de validation étaient connus et partagés à l'avance.",
        realisationId: "supervision-transactions",
      },
    ],
    autocritique: {
      maitrise: "À l'aise sur la modélisation et le recueil de besoins, y compris face à des interlocuteurs non techniques. Mon point faible reste l'estimation des charges : mes premières estimations étaient régulièrement trop optimistes, et je les fiabilise désormais en les découpant en tâches plus fines.",
      importance: "Indispensable pour garantir que ce qui est développé répond vraiment au besoin : une heure de cadrage en amont fait souvent gagner plusieurs jours de développement et de correction.",
      vitesseAcquisition: "Compétence acquise en deux temps : la modélisation et les études de cas pendant la formation ISCOD, puis la rédaction de User Stories en situation réelle chez BNP Paribas Asset Management, où la confrontation à de vrais utilisateurs a accéléré l'apprentissage.",
      recul: "Il ne faut pas sur-spécifier : s'arrêter au niveau de détail nécessaire pour démarrer sereinement, sans chercher à anticiper chaque cas limite avant d'avoir confronté la solution au terrain.",
    },
    actualite: {
      titre: "BNP Paribas finalise l'acquisition d'AXA Investment Managers",
      date: "1er juillet 2025",
      source: "BNP Paribas, communiqué de presse",
      url: "https://group.bnpparibas/communique-de-presse/bnp-paribas-cardif-a-finalise-lacquisition-daxa-investment-managers",
      analyse: [
        "En finalisant l'acquisition d'AXA Investment Managers, BNP Paribas réunit AXA IM, BNP Paribas Asset Management et BNP Paribas Real Estate Investment Management au sein d'une plateforme de gestion d'actifs qui gère plus de 1 500 milliards d'euros.",
        "Pour les équipes informatiques, un tel rapprochement se traduit par des années d'analyse : pour chaque application, il faut comprendre ce que fait l'existant, ce qui doit être conservé et ce que les utilisateurs des deux entités attendent. C'est mon travail depuis août 2026 : je reconstruis des modules de l'application AXA IM dans l'application BNP en repartant du besoin plutôt que du code, ce qui suppose de distinguer les règles métier réelles des habitudes héritées de l'ancien outil.",
      ],
    },
    evolution: {
      niveauVise: "Mener en autonomie des ateliers de cadrage complets réunissant parties prenantes métier et techniques, sur des périmètres plus larges qu'une fonctionnalité.",
      formations: [
        { intitule: "Certification IREB CPRE Foundation Level (ingénierie des exigences)", echeance: "Moyen terme", pourquoi: "structurer une pratique aujourd'hui acquise sur le terrain avec une méthode reconnue de recueil, de documentation et de validation des exigences." },
        { intitule: "Certification AMF", echeance: "Court terme", pourquoi: "maîtriser le vocabulaire et le cadre réglementaire de la gestion d'actifs, pour mieux comprendre et challenger les besoins exprimés par les équipes conformité." },
      ],
      miseEnPratique: "Appliquer la méthode IREB à la reprise des modules AXA IM : pour chaque module, formaliser les exigences, les écarts entre les pratiques des deux entités et les critères d'acceptation avant le développement.",
      responsabilites: "Animer moi-même les ateliers de recueil avec les utilisateurs d'un module, plutôt que d'y participer, puis cadrer des périmètres plus larges qu'une fonctionnalité.",
      mesure: "Part des User Stories validées sans retouche en revue de sprint ; écart entre estimation et temps réellement passé ; obtention de l'IREB CPRE.",
    },
    realisationIds: ["shopwise", "portfolio-competences"],
  },
  {
    id: "automatisation-tests",
    slug: "automatisation-et-tests",
    nom: "Automatisation et tests",
    domaine: "technique",
    niveau: 60,
    definition: [
      "Automatiser les tâches récurrentes et mettre en place des tests pour garantir la qualité logicielle dans le temps.",
      "En environnement d'entreprise, l'automatisation réduit les erreurs humaines et libère du temps pour des tâches à plus forte valeur, tandis que les tests évitent que chaque nouvelle fonctionnalité ne fragilise silencieusement l'existant. Dans un contexte réglementé, c'est aussi une question de traçabilité : un traitement automatisé est reproductible et vérifiable, une saisie manuelle ne l'est pas.",
    ],
    preuves: [
      {
        titre: "Une quinzaine de scénarios E2E sur les parcours critiques",
        contexte: "L'application de conformité de BNP Paribas Asset Management évoluait à chaque sprint, mais sa vérification avant mise en production reposait en grande partie sur des tests manuels.",
        action: "J'ai mis en place une quinzaine de scénarios de tests E2E avec Playwright couvrant les parcours critiques : génération de rapport par module, chargement de fichiers, vérification de la présence des modules attendus. J'ai choisi de prioriser les parcours dont la panne aurait le plus d'impact pour les équipes métier.",
        resultat: "Régressions détectées automatiquement avant mise en production sur les parcours couverts.",
        valeurAjoutee: "Qualité maintenue lors des mises à jour sans mobiliser de temps de test manuel à chaque sprint.",
        realisationId: "supervision-transactions",
      },
      {
        titre: "Une semaine de saisie manuelle par trimestre supprimée",
        contexte: "Chez AXA Investment Managers, les positions des fonds de private equity étaient récupérées chaque trimestre via un template rempli à la main, une tâche longue et source d'erreurs de saisie.",
        action: "J'ai développé une fonction Azure qui se connecte automatiquement à une API interne en début de trimestre pour récupérer l'équivalent d'environ 2 000 lignes de données, puis 6 à 7 autres fonctions pour automatiser la génération et la récupération de rapports récurrents de l'équipe conformité.",
        resultat: "Tâche manuelle éliminée, pour un gain estimé à environ une semaine de travail par trimestre sur ce seul cas.",
        valeurAjoutee: "Temps libéré pour l'analyse et fiabilité des données renforcée par rapport à la saisie manuelle.",
        realisationId: "automatisation-donnees",
      },
      {
        titre: "Un incident qui a révélé un angle mort des tests",
        contexte: "Une API interne utilisée par notre application a changé de comportement sans préavis, en renvoyant « 0 » au lieu de « null » sur un champ servant à un filtre.",
        action: "Après avoir corrigé le filtre en urgence, j'ai ajouté des tests vérifiant explicitement le format des données reçues de cette API, pour qu'un changement de ce type soit détecté par nos tests plutôt que par les utilisateurs.",
        resultat: "Anomalie corrigée en production et cas désormais couvert par les tests.",
        valeurAjoutee: "Un incident transformé en protection durable, plutôt qu'en simple correctif ponctuel.",
        realisationId: "supervision-transactions",
      },
    ],
    autocritique: {
      maitrise: "À l'aise sur les tests E2E et l'automatisation de tâches récurrentes via Azure Functions. Je suis moins expérimenté sur les stratégies de tests unitaires et d'intégration à grande échelle : sur les projets rejoints, l'existant était déjà en place et je l'ai complété plutôt que conçu.",
      importance: "Critique pour maintenir la qualité sur des applications en évolution constante, en particulier dans un contexte réglementé où une régression a un coût élevé.",
      vitesseAcquisition: "Acquisition rapide pour l'automatisation, déjà pratiquée en scripts dans les projets de jeu, puis appliquée en quelques mois sur Azure. Les tests automatisés sont venus plus tard, au contact d'une application en production, où leur valeur devient évidente dès le premier incident évité.",
      recul: "Les tests ne protègent que de ce qu'on a imaginé : l'incident « null / 0 » l'a montré. Il faut investir dans les tests dès le début et surveiller aussi les dépendances externes, pas seulement son propre code.",
    },
    actualite: {
      titre: "Panne mondiale causée par une mise à jour de CrowdStrike",
      date: "19 juillet 2024",
      source: "CrowdStrike, rapport préliminaire d'incident",
      url: "https://www.crowdstrike.com/en-us/blog/falcon-content-update-preliminary-post-incident-report/",
      analyse: [
        "Une mise à jour de contenu du logiciel de sécurité CrowdStrike a provoqué le plantage de millions de postes Windows dans le monde, immobilisant notamment des compagnies aériennes, des banques et des hôpitaux. Selon le rapport de l'éditeur, le fichier défectueux avait passé la validation automatique à cause d'un bug du validateur lui-même. Parmi les mesures annoncées : des tests élargis et un déploiement progressif des mises à jour.",
        "La leçon rejoint, à une tout autre échelle, celle de l'incident « null / 0 » : un contrôle automatique ne protège que de ce qu'il vérifie, et la confiance qu'on lui accorde doit elle-même être testée. Elle montre aussi l'intérêt d'un déploiement progressif : une erreur qui touche d'abord quelques utilisateurs se corrige avant de toucher tout le monde.",
      ],
    },
    evolution: {
      niveauVise: "Concevoir une stratégie de tests complète (unitaires, intégration, E2E, contrats d'API) sur un projet de A à Z, plutôt que de la construire par ajouts successifs.",
      formations: [
        { intitule: "Certification ISTQB Foundation Level", echeance: "Court terme", pourquoi: "acquérir un cadre méthodologique pour définir une stratégie de tests, au-delà de la pratique des outils." },
        { intitule: "Approfondissement des tests unitaires en .NET (xUnit)", echeance: "Court terme", pourquoi: "combler l'écart entre ma maîtrise des tests E2E et celle des tests unitaires." },
      ],
      miseEnPratique: "Introduire des tests de contrat sur les API partagées dont dépend notre application, pour qu'un changement de format soit détecté par nos tests, et proposer un déploiement progressif des changements les plus sensibles.",
      responsabilites: "Devenir le référent tests de l'équipe : définir avec elle les parcours à couvrir avant chaque mise en production et aider les autres développeurs à écrire leurs premiers tests.",
      mesure: "Nombre de parcours critiques couverts ; nombre de régressions découvertes en production avant et après ; obtention de l'ISTQB Foundation Level.",
    },
    realisationIds: [],
  },
  {
    id: "sql-donnees",
    slug: "sql-et-gestion-de-donnees",
    nom: "SQL & gestion de données",
    domaine: "technique",
    niveau: 65,
    definition: [
      "Interroger, analyser et transformer des données en environnement d'entreprise via SQL, Python et des plateformes cloud (Azure Data Platform, Databricks).",
      "Dans le secteur financier, la fiabilité des données n'est pas négociable : un rapport de conformité erroné peut engager la responsabilité de l'entreprise. Cela impose une rigueur particulière à chaque requête écrite, et un réflexe de vérification des résultats avant qu'ils ne soient utilisés.",
    ],
    preuves: [
      {
        titre: "Des requêtes qui alimentent les rapports de conformité",
        contexte: "Chez AXA Investment Managers, les rapports de conformité générés automatiquement dépendaient de requêtes SQL croisant plusieurs sources de données volumineuses.",
        action: "J'ai rédigé et optimisé ces requêtes en vérifiant la cohérence des jointures et en confrontant les résultats obtenus aux chiffres connus de l'équipe métier avant leur mise en production.",
        resultat: "Données exploitables mises à disposition des équipes métier dans les délais.",
        valeurAjoutee: "Moins de traitement manuel et une source unique de vérité pour les rapports de conformité.",
        realisationId: "automatisation-donnees",
      },
      {
        titre: "Retrouver la cause d'un traitement cassé par une migration",
        contexte: "Une migration de schéma côté Databricks a renommé certains champs sans préavis, cassant silencieusement une partie des traitements.",
        action: "J'ai analysé les tables et les scripts impactés en croisant plusieurs sources via SQL et Python, pour remonter jusqu'aux champs renommés et identifier l'ensemble des traitements concernés, puis appliquer une correction ciblée.",
        resultat: "Cause identifiée et correction appliquée rapidement sur l'ensemble des scripts touchés.",
        valeurAjoutee: "Une analyse structurée plutôt qu'empirique, qui réduit le temps de résolution et évite de corriger un symptôme en laissant d'autres traitements cassés.",
        realisationId: "automatisation-donnees",
      },
      {
        titre: "Un schéma qui protège l'historique des ventes",
        contexte: "Pour le backend ShopWise, il fallait modéliser les ventes d'un commerce de façon à ce que le chiffre d'affaires passé reste exact, même si le catalogue évolue.",
        action: "J'ai conçu un schéma relationnel produits / ventes / lignes de vente avec plusieurs choix délibérés : prix unitaire figé dans chaque ligne, totaux stockés mais toujours calculés par le serveur, montants en décimal exact (jamais en flottant), interdiction de supprimer un produit déjà vendu, et index sur la date de vente et les clés de jointure.",
        resultat: "Un changement de prix au catalogue ne réécrit plus le chiffre d'affaires passé, et la base refuse les incohérences même en cas d'erreur applicative.",
        valeurAjoutee: "Une intégrité garantie par la base elle-même, en complément des contrôles applicatifs : une défense en profondeur.",
        realisationId: "shopwise",
      },
    ],
    autocritique: {
      maitrise: "Bonne maîtrise du SQL au quotidien (jointures complexes, agrégations, analyse d'incidents) et de Python pour le traitement de données. Je progresse sur l'optimisation des requêtes à grande échelle (plans d'exécution, index), un sujet encore peu creusé en profondeur.",
      importance: "Incontournable dans un contexte financier où toutes les décisions s'appuient sur des données : une donnée mal interrogée se répercute directement sur un rapport de conformité.",
      vitesseAcquisition: "Les bases du SQL étaient acquises en formation ; la pratique intensive sur des volumes réels est venue en quelques mois chez AXA Investment Managers, avec la découverte de Databricks et d'Azure Data Platform sur le tas.",
      recul: "Une requête qui s'exécute sans erreur n'est pas forcément une requête juste. Je valide toujours la cohérence des résultats avant de les transmettre, notamment en comparant les totaux avec une source indépendante.",
    },
    actualite: {
      titre: "L'AMF rappelle les règles de qualité des données dans les déclarations de transactions",
      date: "1er février 2024",
      source: "Autorité des marchés financiers",
      url: "https://www.amf-france.org/en/news-publications/news/amf-reminds-investment-firms-rules-identifying-retail-investors-when-reporting-transactions",
      analyse: [
        "Lors d'une campagne de contrôle de la qualité des données déclarées au titre de l'article 26 du règlement MiFIR, l'AMF a relevé des erreurs récurrentes dans l'identification des investisseurs particuliers : codes d'identification, noms et dates de naissance. Elle annonce des demandes de correction aux déclarants les plus concernés et attend d'eux qu'ils renforcent leurs propres contrôles.",
        "Pour un développeur qui travaille sur des données financières, la qualité d'une donnée n'est donc pas un sujet de confort mais une obligation réglementaire. Cela conforte le réflexe que je décris dans mon autocritique : ne jamais considérer qu'une requête qui s'exécute sans erreur produit un résultat juste, et contrôler la complétude et la cohérence des données avant de les transmettre.",
      ],
    },
    evolution: {
      niveauVise: "Passer de requêtes ponctuelles à des traitements de données industrialisés : pipelines sur Azure Data Platform et Databricks, avec supervision et gestion des erreurs.",
      formations: [
        { intitule: "Certification Microsoft Azure Data Fundamentals (DP-900)", echeance: "Court terme", pourquoi: "consolider les fondamentaux des services de données Azure." },
        { intitule: "Certification Databricks Certified Data Engineer Associate", echeance: "Moyen terme", pourquoi: "maîtriser la plateforme rencontrée en alternance pour concevoir des pipelines robustes plutôt que des scripts ponctuels." },
      ],
      miseEnPratique: "Ajouter des contrôles de qualité automatisés (complétude, formats, cohérence des totaux avec une source indépendante) en sortie des traitements de données que je développe, à la place de vérifications ponctuelles à la main.",
      responsabilites: "Prendre en charge un pipeline de données de bout en bout, de l'ingestion au rapport final, avec sa supervision et ses alertes.",
      mesure: "Nombre d'anomalies détectées par les contrôles avant d'atteindre les utilisateurs ; délai de résolution des incidents de données ; obtention de la DP-900 puis de la certification Databricks.",
    },
    realisationIds: [],
  },
  {
    id: "communication",
    slug: "communication",
    nom: "Communication",
    domaine: "humaine",
    niveau: 65,
    definition: [
      "Transmettre une idée technique à un public non technique, et pratiquer l'écoute active pour comprendre ce qui est réellement demandé.",
      "C'est indispensable pour éviter les malentendus entre équipes métier et équipes de développement, où un même mot peut recouvrir des réalités différentes selon l'interlocuteur : un « contrôle » pour un analyste conformité n'est pas un « contrôle » pour un développeur.",
    ],
    preuves: [
      {
        titre: "Un entretien de cadrage sans jargon",
        contexte: "Pour la digitalisation d'une épicerie, l'interlocutrice principale, Marie, n'avait aucune culture technique et risquait de valider des choix sans les comprendre.",
        action: "J'ai conçu un guide d'entretien centré sur son quotidien plutôt que sur la technique : quelle durée est perdue sur Excel pour suivre le stock ? Quelles demandes doivent être disponibles dès le début ? Souhaite-t-elle être formée, ou une documentation suffit-elle ? J'ai complété ce guide par un questionnaire destiné aux clients sur leur intérêt pour une fidélité numérique, à diffuser avant toute décision.",
        resultat: "Zones d'ombre (budget, volumétrie, priorités, hébergement des données) identifiées et associées chacune à une question et à un interlocuteur, avant toute décision technique. L'entretien et le sondage étant conçus dans le cadre d'une étude de cas, ils n'ont pas été menés.",
        valeurAjoutee: "Une démarche prête à l'emploi pour impliquer une cliente non technique, et donc limiter le risque de non-adoption, principal risque identifié du projet.",
        realisationId: "shopwise",
      },
      {
        titre: "Expliquer un compromis technique aux équipes métier",
        contexte: "Chez BNP Paribas Asset Management, certaines demandes des équipes conformité étaient coûteuses à développer telles quelles, ou entraient en conflit avec des contraintes techniques.",
        action: "J'ai pris l'habitude de présenter ces contraintes en termes d'impact pour l'utilisateur (délai, fiabilité, ergonomie) et de proposer des alternatives, plutôt que de simplement refuser ou d'accepter sans discuter.",
        resultat: "Fonctionnalités validées dès la première présentation dans la grande majorité des cas.",
        valeurAjoutee: "Moins d'allers-retours entre métier et technique, et une relation de confiance avec les utilisateurs.",
        realisationId: "supervision-transactions",
      },
    ],
    autocritique: {
      maitrise: "À l'aise à l'oral comme à l'écrit, pour vulgariser un sujet technique comme pour recueillir un besoin. Je travaille la concision dans les échanges écrits, que j'ai tendance à trop détailler.",
      importance: "Indispensable au quotidien d'un expert logiciel travaillant avec des équipes pluridisciplinaires : la clarté des échanges conditionne directement la qualité de ce qui est développé ensuite.",
      vitesseAcquisition: "Compétence développée progressivement : d'abord dans les équipes pluridisciplinaires du jeu vidéo (artistes, game designers, développeurs), puis accélérée en finance au contact d'utilisateurs métier exigeants.",
      recul: "Je reformule systématiquement pour vérifier la compréhension partagée avant d'avancer, plutôt que de supposer qu'un point a été compris de la même façon par tous.",
    },
    actualite: {
      titre: "Scandale Horizon : publication du premier volume du rapport d'enquête publique",
      date: "8 juillet 2025",
      source: "Post Office Horizon IT Inquiry (Royaume-Uni)",
      url: "https://www.postofficehorizoninquiry.org.uk/news/inquiry-publish-volume-1-its-final-report-8-july",
      analyse: [
        "Au Royaume-Uni, des centaines de gérants de bureaux de poste ont été poursuivis pendant plus de quinze ans pour des écarts de caisse qui provenaient en réalité d'erreurs du logiciel Horizon. Leurs signalements ont longtemps été ignorés. Le premier volume du rapport de l'enquête publique, publié le 8 juillet 2025, porte sur les conséquences humaines du scandale et sur l'indemnisation des victimes.",
        "Ce scandale est d'abord un échec de communication : des utilisateurs disaient que les chiffres étaient faux, et ni l'éditeur ni le donneur d'ordre ne les ont écoutés. Il donne tout son poids à ma valeur d'honnêteté sur ce qui ne fonctionne pas : quand un utilisateur signale une anomalie, la première hypothèse doit être que le logiciel peut se tromper, et une équipe technique doit savoir le dire clairement.",
      ],
    },
    evolution: {
      niveauVise: "Animer des ateliers de cadrage réunissant plusieurs parties prenantes, en gérant des points de vue parfois contradictoires.",
      formations: [
        { intitule: "Formation à la facilitation d'ateliers (Design Thinking, Event Storming)", echeance: "Moyen terme", pourquoi: "disposer de techniques d'animation structurées pour les ateliers de cadrage à plusieurs parties prenantes." },
        { intitule: "Formation à la prise de parole en public", echeance: "Court terme", pourquoi: "gagner en impact lors des démonstrations de sprint et des présentations à des managers." },
      ],
      miseEnPratique: "Systématiser un compte rendu écrit court après chaque atelier ou incident, validé par les utilisateurs concernés, pour que chacun reparte avec la même compréhension et que les signalements soient tracés.",
      responsabilites: "Présenter moi-même les démonstrations de sprint, puis devenir l'interlocuteur technique principal d'une équipe métier.",
      mesure: "Nombre d'allers-retours avant la validation d'une fonctionnalité ; retours des utilisateurs sur la clarté des démonstrations ; première animation d'atelier en autonomie.",
    },
    realisationIds: ["shopwise"],
  },
  {
    id: "adaptabilite",
    slug: "adaptabilite",
    nom: "Adaptabilité",
    domaine: "humaine",
    niveau: 80,
    definition: [
      "Intégrer rapidement de nouveaux environnements, technologies et cultures professionnelles, et rester efficace quand le contexte change.",
      "Passer du jeu vidéo à la finance institutionnelle a rendu cette compétence centrale dans mon parcours : deux secteurs aux méthodologies, aux enjeux et aux rythmes très différents, qu'il a fallu apprendre à décoder rapidement pour rester utile à l'équipe.",
    ],
    preuves: [
      {
        titre: "Du jeu vidéo à la finance en quelques semaines",
        contexte: "En entrant en alternance chez AXA Investment Managers, je changeais simultanément de secteur (du jeu vidéo à la gestion d'actifs), de stack (de C# / Unity à .NET, Angular, Azure, SQL) et de culture d'entreprise (d'un studio de quelques personnes à un grand groupe réglementé).",
        action: "J'ai commencé par les tâches de données et d'automatisation, plus proches de mes acquis, en apprenant en parallèle le vocabulaire métier de la conformité et les outils de l'équipe, puis j'ai progressivement pris des sujets plus larges.",
        resultat: "Opérationnel sur les premières fonctionnalités en quelques semaines, sans formation dédiée.",
        valeurAjoutee: "Aucune période prolongée d'improductivité pour l'équipe, malgré un changement complet d'environnement.",
        realisationId: "automatisation-donnees",
      },
      {
        titre: "Passer d'une application à l'autre pendant un rapprochement d'entreprises",
        contexte: "Depuis août 2026, avec le rapprochement de BNP Paribas Asset Management et d'AXA Investment Managers, des modules de l'application AXA IM doivent être reconstruits dans l'application BNP, alors que les deux entités produisent encore chacune leurs propres rapports.",
        action: "Je reconstruis ces modules de zéro dans l'application BNP, en m'appuyant sur ma connaissance de la version AXA IM pour en corriger les défauts, tout en maintenant en parallèle les anciennes applications AXA IM.",
        resultat: "Deux environnements maintenus en même temps sans interruption pour les équipes de l'une ou l'autre entité.",
        valeurAjoutee: "Mon passage dans les deux entreprises devient un atout pour la fusion : je connais à la fois l'existant à migrer et l'application cible.",
        realisationId: "supervision-transactions",
      },
      {
        titre: "S'intégrer sur une technologie rare : Unity DOTS ECS",
        contexte: "Chez Furious Bounce, le jeu multijoueur en 1v1v1v1 reposait sur Unity DOTS ECS, une approche orientée données radicalement différente du C# orienté objet classique, peu documentée, au sein d'une équipe de deux développeurs sans sprints formalisés.",
        action: "J'ai étudié l'architecture de la codebase existante, reproduit les patterns déjà en place et sollicité mon tuteur sur les points bloquants, tout en prenant des tâches réelles dès les premières semaines.",
        resultat: "Fonctionnalités client et serveur livrées dans les délais du projet.",
        valeurAjoutee: "Aucun retard lié à la courbe d'apprentissage, sur une équipe trop réduite pour absorber un développeur non productif.",
        realisationId: "multijoueur-competitif",
      },
    ],
    autocritique: {
      maitrise: "Forte capacité d'adaptation démontrée sur cinq environnements très différents : réalité virtuelle, jeu mobile, jeu multijoueur, puis deux sociétés de gestion d'actifs.",
      importance: "C'est un différenciateur clé dans un secteur technologique en évolution permanente, où les outils et les pratiques changent plus vite que les formations initiales.",
      vitesseAcquisition: "Compétence construite par l'enchaînement des expériences : chaque changement de contexte a été plus rapide que le précédent, car j'ai appris à identifier vite ce qui est transférable et ce qui doit être réappris.",
      recul: "L'adaptabilité ne dispense pas d'approfondir. Le risque est de rester en surface de chaque sujet : j'alterne donc phases d'adaptation rapide et phases de consolidation, comme les certifications envisagées.",
    },
    actualite: {
      titre: "Microsoft retire l'examen AZ-204 et le remplace par l'AI-200",
      date: "31 juillet 2026",
      source: "Microsoft Learn, examens retirés",
      url: "https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams",
      analyse: [
        "Microsoft a retiré l'examen AZ-204 (Azure Developer Associate) le 31 juillet 2026. Il est remplacé par l'AI-200 (Azure AI Cloud Developer Associate), qui ajoute aux compétences de développement cloud l'intégration et la supervision de services d'IA.",
        "C'était la certification que je visais en priorité : mon plan de formation était devenu obsolète sans que je m'en aperçoive, et c'est une relecture extérieure qui me l'a signalé. J'ai remplacé l'AZ-204 par l'AI-200 dans mes objectifs, et vérifié au passage les prérequis de l'AZ-305. L'épisode montre que s'adapter ne consiste pas seulement à réagir quand l'environnement change, mais à surveiller activement ce qui peut changer.",
      ],
    },
    evolution: {
      niveauVise: "Continuer à évoluer sur les sujets émergents de la finance et du cloud, en gardant ce réflexe d'apprentissage rapide, et l'appliquer à la compréhension des métiers financiers eux-mêmes.",
      formations: [
        { intitule: "Certification AMF", echeance: "Court terme", pourquoi: "première étape pour maîtriser le cadre réglementaire du secteur dans lequel je souhaite rester." },
        { intitule: "Programme CFA (niveau I)", echeance: "Long terme", pourquoi: "objectif à plus long terme pour comprendre en profondeur la gestion d'actifs, et dialoguer d'égal à égal avec les équipes métier." },
      ],
      miseEnPratique: "Réserver un créneau de veille hebdomadaire (annonces Microsoft, Angular, .NET, publications de l'AMF) et revoir mon plan de formation à chaque trimestre.",
      responsabilites: "Accompagner les autres lors d'un changement d'outil ou d'environnement, comme la reprise des applications AXA IM, en partageant ce que j'ai appris du passage d'un contexte à l'autre.",
      mesure: "Délai pour devenir autonome sur un nouvel outil ; plan de formation à jour à chaque revue trimestrielle ; obtention de la certification AMF.",
    },
    realisationIds: [],
  },
  {
    id: "travail-equipe",
    slug: "travail-en-equipe",
    nom: "Travail en équipe",
    domaine: "humaine",
    niveau: 75,
    definition: [
      "Collaborer efficacement dans des équipes pluridisciplinaires, en Agile comme en mode projet.",
      "La qualité d'un logiciel dépend autant de la dynamique d'équipe que des compétences individuelles : une bonne coordination évite les conflits de code, les doublons de travail et les incompréhensions sur le périmètre de chacun.",
    ],
    preuves: [
      {
        titre: "Une équipe Agile entre développeurs et métier",
        contexte: "Chez BNP Paribas Asset Management, l'équipe réunissait développeurs, analystes et profils métier de deux équipes (conformité et transactions non réglementaires), avec des priorités parfois concurrentes.",
        action: "J'ai participé à toutes les cérémonies des sprints de deux semaines (planification, revue, rétrospective), en signalant tôt les blocages et en présentant mes développements directement aux utilisateurs concernés.",
        resultat: "Livraisons régulières et alignées avec les priorités de l'équipe.",
        valeurAjoutee: "Des échanges plus fluides entre profils techniques et non techniques, avec moins de frictions de coordination.",
        realisationId: "supervision-transactions",
      },
      {
        titre: "Coder à deux sur les mêmes systèmes réseau",
        contexte: "Chez Furious Bounce, nous étions deux développeurs, mon tuteur et moi, à intervenir simultanément sur les systèmes réseau d'un jeu multijoueur, avec des tâches attribuées au jour le jour.",
        action: "Nous avons instauré des points quotidiens informels pour nous répartir les fichiers sensibles et relire le code de l'autre sur les parties touchant à la synchronisation de l'état de jeu.",
        resultat: "Fonctionnalités intégrées sans conflits majeurs dans la base de code partagée.",
        valeurAjoutee: "Une coordination efficace sur la partie la plus fragile du jeu, malgré une équipe technique réduite à deux personnes.",
        realisationId: "multijoueur-competitif",
      },
      {
        titre: "Une relecture croisée obligatoire de chaque pull request",
        contexte: "Chez BNP Paribas Asset Management, je travaille principalement en binôme avec un autre développeur. Sur Azure DevOps, une pull request ne peut pas être fusionnée sans l'approbation de l'autre.",
        action: "Je relis chaque pull request de mon binôme, comme il relit les miennes : cohérence avec l'existant, cas limites, lisibilité du code. Au-delà du code, je donne mon avis sur les fonctionnalités elles-mêmes, en particulier sur l'ergonomie des écrans, en m'appuyant sur ma formation à la conception d'expériences de jeu pour que l'application reste simple à utiliser pour les équipes métier.",
        resultat: "Aucun code n'arrive en production sans avoir été relu par une deuxième personne, et chacun de nous connaît les parties de l'application développées par l'autre.",
        valeurAjoutee: "Des défauts repérés avant la mise en production plutôt qu'après, aucune partie du code qui ne dépende d'une seule personne, et une pratique régulière de la revue de code, compétence centrale du rôle de lead technique que je vise.",
        realisationId: "supervision-transactions",
      },
    ],
    autocritique: {
      maitrise: "À l'aise dans des équipes variées, techniques ou pluridisciplinaires, de 2 à une dizaine de personnes. Je progresse sur la capacité à challenger de façon constructive les choix techniques d'autrui, en particulier ceux de profils plus expérimentés.",
      importance: "Aucun projet complexe ne se mène seul : la capacité à s'intégrer dans une équipe conditionne directement la capacité à livrer.",
      vitesseAcquisition: "Pratiquée dès la formation ISART, où tous les projets se faisaient en équipes pluridisciplinaires, puis adaptée aux cadres Agile plus formels de la finance.",
      recul: "Je communique tôt les blocages plutôt que de chercher à tout résoudre seul, pour éviter qu'un problème individuel ne devienne un retard collectif.",
    },
    actualite: {
      titre: "Rapport DORA 2025 : l'IA amplifie les forces et les faiblesses des équipes",
      date: "23 septembre 2025",
      source: "Google, rapport DORA « State of AI-assisted Software Development »",
      url: "https://blog.google/technology/developers/dora-report-2025/",
      analyse: [
        "Le rapport annuel DORA de Google, fondé sur une enquête auprès de près de 5 000 professionnels du logiciel, indique que 90 % d'entre eux utilisent désormais l'IA dans leur travail. Sa conclusion principale : l'IA agit comme un amplificateur. Elle renforce les équipes qui fonctionnent déjà bien et aggrave les dysfonctionnements des autres.",
        "Pour moi, cela confirme que la qualité du travail collectif compte plus que l'outil : relire le code des autres, signaler tôt un blocage, partager les conventions. Une équipe qui génère du code plus vite sans relecture commune produit surtout plus vite des incohérences.",
      ],
    },
    evolution: {
      niveauVise: "Prendre un rôle de référent technique dans une équipe, en accompagnant davantage la montée en compétence des autres développeurs.",
      formations: [
        { intitule: "Certification Professional Scrum Master I (PSM I)", echeance: "Court terme", pourquoi: "formaliser une pratique Agile acquise sur le terrain et être capable de faciliter les cérémonies de l'équipe." },
        { intitule: "Formation au leadership technique et au mentorat", echeance: "Moyen terme", pourquoi: "préparer le rôle de lead technique visé : accompagner des développeurs moins expérimentés, conduire des revues de code constructives et répartir le travail au sein d'une équipe." },
      ],
      miseEnPratique: "Proposer à l'équipe des règles communes sur l'usage de l'IA (relecture humaine obligatoire du code généré, partage des usages utiles) et étendre la revue de code, que je pratique déjà en binôme sur chaque pull request, au reste de l'équipe.",
      responsabilites: "Accompagner l'intégration d'un nouveau développeur, puis faciliter des cérémonies comme la rétrospective, avant de viser un rôle de lead technique.",
      mesure: "Obtention du PSM I ; nombre de revues de code menées ; délai de prise en main et retours du développeur accompagné.",
    },
    realisationIds: [],
  },
  {
    id: "apprentissage-autonomie",
    slug: "apprentissage-en-autonomie",
    nom: "Apprentissage en autonomie",
    domaine: "humaine",
    niveau: 80,
    definition: [
      "Acquérir de nouvelles compétences par soi-même, sans attendre une formation formelle, à partir de la documentation, du code existant et de la pratique.",
      "Dans un secteur où les technologies évoluent vite, cette capacité est un avantage structurel : elle permet d'être opérationnel sur un nouvel outil sans dépendre du calendrier d'un organisme de formation.",
    ],
    preuves: [
      {
        titre: "Prendre en main Azure, Python et Databricks en entreprise",
        contexte: "En arrivant chez AXA Investment Managers, je ne connaissais ni Azure Functions, ni Databricks, ni l'écosystème de données de l'entreprise.",
        action: "Je me suis appuyé sur la documentation officielle et la lecture du code existant, en commençant par de petits scripts avant de développer des fonctions Azure complètes.",
        resultat: "Premières contributions effectives en quelques semaines, puis 7 à 8 fonctions Azure en production.",
        valeurAjoutee: "Aucune formation externe nécessaire : la montée en compétence s'est faite dans la pratique quotidienne.",
        realisationId: "automatisation-donnees",
      },
      {
        titre: "Angular 21 zoneless pour construire ce portfolio",
        contexte: "Pour ce portfolio, j'ai choisi d'utiliser la version la plus récente d'Angular, en mode zoneless avec les signals, une approche que je n'avais pas encore pratiquée en entreprise.",
        action: "J'ai appris ces nouveautés à partir de la documentation officielle, en les appliquant directement : composants standalone, routing lazy, liaison des paramètres de route aux inputs.",
        resultat: "Application fonctionnelle en une vingtaine d'heures, sans dépendance à zone.js.",
        valeurAjoutee: "Des connaissances à jour, directement transférables aux projets Angular de l'entreprise.",
        realisationId: "portfolio-competences",
      },
    ],
    autocritique: {
      maitrise: "Capacité d'apprentissage rapide et structuré, démontrée sur plusieurs stacks et domaines très différents (jeu vidéo, finance, cloud).",
      importance: "Essentielle dans un métier où les outils évoluent plus vite que les cursus : attendre une formation formelle reviendrait à prendre du retard.",
      vitesseAcquisition: "C'est la compétence qui accélère toutes les autres. Elle s'est construite dès ISART, où les projets imposaient régulièrement de nouveaux moteurs et outils, et s'est confirmée à chaque changement d'entreprise.",
      recul: "La largeur sans la profondeur ne suffit pas à l'expertise. Quand on apprend vite sur beaucoup de sujets, il faut savoir quand s'arrêter pour approfondir, et valider ses acquis par des certifications.",
    },
    actualite: {
      titre: "AI Act : l'obligation de maîtrise de l'IA s'applique aux entreprises",
      date: "2 février 2025",
      source: "Commission européenne, AI Act Service Desk (article 4)",
      url: "https://ai-act-service-desk.ec.europa.eu/fr/ai-act/article-4",
      analyse: [
        "Depuis le 2 février 2025, l'article 4 du règlement européen sur l'intelligence artificielle s'applique : les organisations qui fournissent ou utilisent des systèmes d'IA doivent veiller à ce que leur personnel dispose d'une maîtrise suffisante de ces outils.",
        "La formation continue devient ainsi une attente réglementaire, et plus seulement une qualité personnelle. Les outils d'IA pour le code évoluent de mois en mois, et aucun cursus ne peut suivre ce rythme : apprendre en autonomie, mais avec esprit critique sur ce que ces outils produisent, fait désormais partie du métier.",
      ],
    },
    evolution: {
      niveauVise: "Approfondir les architectures cloud et l'application de l'IA dans les systèmes d'information financiers, deux axes en forte évolution dans le secteur.",
      formations: [
        { intitule: "Certification Microsoft Azure Fundamentals (AZ-900) puis AI-200", echeance: "Court terme", pourquoi: "structurer et valider les connaissances cloud acquises en autonomie." },
        { intitule: "Programme CFA (niveau I)", echeance: "Long terme", pourquoi: "un programme exigeant, préparé en autodidacte, pour acquérir une vraie culture financière." },
      ],
      miseEnPratique: "Transformer chaque sujet appris en petit projet publié sur GitHub, et tenir un journal d'apprentissage qui relie chaque notion à un usage concret.",
      responsabilites: "Partager ce que j'apprends avec l'équipe : courtes présentations internes ou documentation sur les outils que je suis le premier à prendre en main.",
      mesure: "Certifications obtenues dans les délais prévus ; nombre de projets de mise en pratique publiés ; nombre de présentations faites à l'équipe.",
    },
    realisationIds: [],
  },
  {
    id: "design-ux",
    slug: "design-et-ux",
    nom: "Sens du design et de l'UX",
    domaine: "humaine",
    niveau: 70,
    definition: [
      "Concevoir des interfaces en plaçant l'expérience utilisateur au centre des décisions.",
      "Quatre ans de formation à concevoir des expériences de jeu ont ancré ce réflexe : l'interface se pense avant d'être codée, en partant de ce que l'utilisateur cherche à accomplir plutôt que de la structure technique des données à afficher. Une bonne interface se remarque peu ; une mauvaise interface se remarque à chaque clic.",
    ],
    preuves: [
      {
        titre: "Des pages de contrôle pensées pour repérer une anomalie",
        contexte: "Chez BNP Paribas Asset Management, les nouvelles pages internes étaient utilisées quotidiennement par des profils métier non techniques, qui devaient repérer rapidement une anomalie dans de grands tableaux de données.",
        action: "J'ai conçu les pages à partir de leur façon de travailler : filtres les plus utilisés mis en avant, mise en évidence des lignes à vérifier, nombre de clics réduit pour les actions fréquentes. Au quotidien, je donne aussi mon avis à l'équipe sur l'ergonomie des fonctionnalités en cours, y compris celles que je ne développe pas.",
        resultat: "Interfaces adoptées sans demande de modification majeure après livraison.",
        valeurAjoutee: "Meilleure adoption par les utilisateurs finaux et moins de retours après livraison.",
        realisationId: "supervision-transactions",
      },
      {
        titre: "Un tutoriel pour les nouveaux joueurs",
        contexte: "Chez Furious Bounce, le jeu multijoueur devait être compris rapidement par un nouveau joueur, sans quoi il risquait d'abandonner dès sa première partie.",
        action: "J'ai conçu et implémenté la FTUE (First Time User Experience), le tutoriel d'introduction, en présentant les mécaniques une par une, ainsi qu'un travail de finition sur les animations et les retours visuels.",
        resultat: "Tutoriel intégré au jeu et retours visuels améliorés.",
        valeurAjoutee: "Une prise en main plus douce, essentielle pour retenir les joueurs dès leur première session.",
        realisationId: "multijoueur-competitif",
      },
      {
        titre: "La « juiciness » au service du ressenti",
        contexte: "Chez MightyPixel, le jeu en réalité virtuelle devait procurer des sensations fortes, ce qui dépend autant des retours visuels et sonores que des mécaniques.",
        action: "En plus des systèmes de jeu, j'ai travaillé la juiciness générale : effets visuels, réactions des ennemis et retours immédiats à chaque action du joueur.",
        resultat: "Une expérience plus lisible et plus satisfaisante.",
        valeurAjoutee: "En réalité virtuelle, un retour mal calibré peut gêner le joueur : ce travail améliore directement le confort et l'immersion.",
      },
    ],
    autocritique: {
      maitrise: "Bon sens du design appliqué aux interfaces, acquis par la pratique répétée plutôt que par une formation UX formelle. Je suis moins expérimenté sur les tests utilisateurs structurés.",
      importance: "Un logiciel mal conçu côté interface est un logiciel sous-utilisé, quelle que soit la qualité du code qui le fait fonctionner.",
      vitesseAcquisition: "Compétence acquise sur la durée, pendant les quatre années de formation ISART puis dans chaque projet de jeu, où l'expérience joueur est le premier critère de réussite. Son transfert vers les applications métier a été naturel.",
      recul: "Il ne faut pas projeter ses propres préférences sur l'utilisateur final : tester avec les vrais utilisateurs quand c'est possible, plutôt que de se fier uniquement à son intuition.",
    },
    actualite: {
      titre: "L'Acte européen sur l'accessibilité entre en application",
      date: "28 juin 2025",
      source: "DGCCRF, ministère de l'Économie",
      url: "https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/la-nouvelle-directive-europeenne-accessibilite-pour-des-produits-et-des-services-accessibles-aux-personnes-en-situation",
      analyse: [
        "Depuis le 28 juin 2025, la directive européenne sur l'accessibilité (2019/882), transposée en droit français, oblige de nombreux produits et services numériques, dont le commerce en ligne et les services bancaires, à être accessibles aux personnes en situation de handicap. La DGCCRF est chargée des contrôles.",
        "L'accessibilité passe ainsi du statut de bonne pratique à celui d'exigence légale pour une partie du secteur financier. Ce portfolio intègre quelques bases (navigation au clavier, focus visible, respect de la préférence « mouvements réduits »), mais je n'en ai jamais mesuré la conformité de façon complète : c'est précisément le manque que la formation RGAA doit combler.",
      ],
    },
    evolution: {
      niveauVise: "Formaliser une démarche UX avec des méthodes de tests utilisateurs sur des projets d'entreprise, au-delà du réflexe acquis en formation.",
      formations: [
        { intitule: "Google UX Design Professional Certificate (Coursera)", echeance: "Moyen terme", pourquoi: "apprendre les méthodes formelles de recherche et de test utilisateur." },
        { intitule: "Formation à l'accessibilité numérique (RGAA)", echeance: "Court terme", pourquoi: "concevoir des interfaces utilisables par tous, une exigence croissante dans les grandes entreprises." },
      ],
      miseEnPratique: "Réaliser un audit RGAA de ce portfolio et corriger les écarts, puis appliquer la même grille aux écrans que je développe en entreprise (contrastes, navigation au clavier, libellés des champs).",
      responsabilites: "Devenir le référent UX et accessibilité de l'équipe : relire les écrans sous cet angle avant leur mise en production.",
      mesure: "Taux de conformité RGAA mesuré avant et après correction ; retours des utilisateurs après livraison ; obtention du Google UX Design Certificate.",
    },
    realisationIds: ["portfolio-competences"],
  },
];

// =====================================================================
// RÉALISATIONS — 5, noms neutres
// =====================================================================
export const REALISATIONS: Realisation[] = [
  {
    id: "shopwise",
    slug: "shopwise",
    nom: "Digitalisation d'un commerce de proximité",
    descriptifCourt: "De l'étude de cas au backend : cadrage du besoin d'une épicerie de 80 m², benchmark, modélisation UML et ROI à 122 % sur 3 ans, puis API REST sécurisée avec module de recommandation.",
    imageUrl: "assets/img/shopwise.jpg",
    technologies: ["UML (diagramme de composants)", "Étude de faisabilité", "Benchmark SaaS", "Java 21", "Spring Boot", "JWT", "JUnit / Mockito", "Docker"],
    liens: [
      { label: "Étude de cas (GitHub)", url: "https://github.com/WilliamMotaGomes/ShopWise_EtudeDeCas" },
      { label: "Backend (GitHub)", url: "https://github.com/WilliamMotaGomes/shopwise_Bloc4_Entrainement" },
    ],
    presentation: [
      "Projet en deux temps autour d'un même cas : la digitalisation d'une épicerie indépendante de 80 m² en centre-ville, ouverte du lundi au samedi, tenue par Marie et un vendeur, avec environ 300 clients réguliers et un chiffre d'affaires annuel d'environ 300 000 €. La solution envisagée est ShopWise, une plateforme SaaS destinée aux commerces de proximité. Marie, son commerce et ses chiffres sont les données de l'énoncé : l'étude de cas consistait à concevoir la démarche (entretiens, sondage, choix de solution), pas à la mener auprès de vraies personnes.",
      "Le premier temps est une étude de cas : cadrage du besoin auprès d'une interlocutrice non technique, étude de faisabilité de deux pistes, benchmark de trois solutions du marché, modélisation de la solution cible et chiffrage du retour sur investissement.",
      "Le second temps passe de la conception au code : développement du backend de la plateforme (API REST en Java / Spring Boot), avec un module de ventes, une sécurisation par jetons JWT, un module de recommandation de produits et une stratégie de tests complète.",
    ],
    cadre: {
      objectifs: "Répondre à trois problèmes identifiés : la gestion du stock (saisie manuelle, aucune alerte de rupture), la gestion des clients (commandes sur papier avec risque d'oubli, carte de fidélité papier, aucune donnée pour cibler des promotions) et la gestion du temps (12 h de tâches administratives par semaine, double saisie, décisions prises « à l'aveugle »). Objectif chiffré : réduire le temps administratif de 30 %.",
      contexte: "Études de cas réalisées dans le cadre de la certification RNCP niveau 7. Marie n'est pas à l'aise avec la technologie ; son équipement se limite à un PC ancien, un smartphone Android personnel et une caisse non connectée, avec le stock et les commandes suivis sur Excel 2016 et dans un agenda papier.",
      enjeu: "Proposer une solution simple à prendre en main pour une utilisatrice peu technophile, dans un budget de 10 000 €, sans dépendance à une équipe technique au quotidien, et dont le socle technique puisse servir à d'autres commerces.",
      risques: "Faible adoption si l'interface est trop complexe (UX/UI déterminante) ; dépassement du budget ; non-conformité RGPD en cas d'hébergement des données hors Union européenne ; côté backend, fuite ou falsification de données de vente si l'API n'est pas correctement sécurisée.",
    },
    etapes: [
      {
        titre: "Recueillir le besoin réel",
        detail: [
          "L'énoncé laissait plusieurs zones d'ombre. J'ai construit un guide d'entretien qui associe à chacune la personne à interroger et la question à poser : le budget de 10 000 € couvre-t-il aussi la maintenance ? Combien de produits en stock et de ventes par jour ? Quelles tâches font réellement perdre du temps ? Quelles demandes sont prioritaires ?",
          "J'ai prévu d'élargir le recueil au-delà de Marie : le vendeur pour les usages quotidiens, les clients via un sondage (questions rédigées sur leur intérêt pour une fidélité numérique et la commande en ligne) et le fournisseur sur ses outils de prise de commande. S'agissant d'une étude de cas, ces entretiens et ce sondage ont été conçus mais pas réalisés : leurs réponses restent des hypothèses. Le guide prévoyait aussi de vérifier la compatibilité du matériel existant, la localisation de l'hébergement des données et le besoin de formation de Marie.",
        ],
      },
      {
        titre: "Étudier la faisabilité de deux pistes",
        detail: [
          "Piste 1 : une plateforme SaaS web et mobile, avec pour la gérante une vue sur les stocks, les ventes et les commandes à préparer, des commandes fournisseur automatiques sous un seuil de stock ; et pour les clients un catalogue, la commande en ligne et des notifications. Piste 2 : un logiciel installé sur une nouvelle caisse, gérant ventes, comptes clients, points de fidélité, commandes et alertes de stock.",
          "Les deux pistes sont réalisables. La piste 2 tient dans le budget et couvre toutes les demandes, mais c'est une solution sur mesure, non réutilisable. La piste 1 présente deux risques (l'adaptation de Marie et de ses clients à une nouvelle interface, et le budget), mais elle peut devenir un modèle proposé à d'autres commerces, ce qui permet d'en amortir le coût.",
        ],
      },
      {
        titre: "Comparer les solutions du marché",
        detail: [
          "J'ai comparé Hiboutik (solution française tout-en-un), Square Point of Sale (encaissement mobile, sans abonnement mais avec une commission d'environ 1,75 % par transaction) et Lightspeed Retail (suite haut de gamme, à partir d'environ 89 € par mois) sur le positionnement, les fonctionnalités, le coût, les avantages et les inconvénients.",
          "Lightspeed est trop coûteuse et trop complexe pour une épicerie de 80 m². Le coût de Square augmente avec l'activité, et son hébergement hors Union européenne demande une vigilance RGPD. Hiboutik ressort comme la référence la mieux adaptée : complète, simple, française et peu chère en entrée de gamme.",
        ],
      },
      {
        titre: "Modéliser la solution cible",
        detail: [
          "J'ai identifié 6 modules : identification et accès, gestion des stocks, commandes, fidélité, notifications et tableau de bord. Je les ai organisés dans un diagramme de composants UML en 4 couches : identification, passerelle API, fonctionnalités métier, données.",
          "Ces choix sont justifiés par trois critères. La scalabilité : un SaaS multi-tenant où une seule instance sert plusieurs commerces, avec des données cloisonnées. La simplicité : une API centrale qui facilite la maintenance. Le RGPD : notifications soumises au consentement, hébergement dans l'Union européenne et minimisation des données collectées.",
        ],
      },
      {
        titre: "Chiffrer et démontrer la rentabilité",
        detail: [
          "Coûts de la première année : 6 240 €. Ils se répartissent entre le paramétrage et la reprise des données (3 000 €), la formation et la conduite du changement (1 500 €), le matériel, c'est-à-dire une tablette et un lecteur de codes-barres (600 €), l'abonnement ShopWise (540 €) et les notifications SMS (600 €). Il reste ainsi 3 760 € sur le budget pour couvrir les coûts récurrents des deux années suivantes, estimés à environ 1 500 € par an.",
          "Gains estimés à 7 900 € par an : 3 850 € de temps administratif (30 % de 12 h, soit 3,6 h, arrondi prudemment à 3,5 h par semaine, sur 50 semaines, à 22 € de l'heure), 1 800 € de pertes de stock évitées (0,6 % du chiffre d'affaires) et 2 250 € de marge liée à la fidélisation (+3 % de chiffre d'affaires, soit 9 000 €, avec un taux de marge de 25 %). La première année, seuls 60 % de ces gains sont retenus (4 740 €), le temps que la solution soit adoptée. Sur 3 ans, les gains atteignent 20 540 € pour 9 240 € de coûts : un gain net cumulé de 11 300 €, soit un ROI de 122 %, avec un retour sur investissement vers le 15ᵉ mois.",
        ],
      },
      {
        titre: "Concevoir l'architecture du backend",
        detail: [
          "Pour passer au code, j'ai retenu un monolithe modulaire plutôt que des microservices : l'équipe est réduite et le budget faible, donc un seul déployable et une seule base suffisent, sans latence réseau ni transactions distribuées. Les frontières entre modules restent strictes (packages, interfaces), pour qu'un module puisse être extrait plus tard.",
          "L'API est sans état : l'authentification se fait par jeton JWT, sans session côté serveur. Elle peut donc être dupliquée derrière un répartiteur de charge. Le schéma de base peut accueillir plusieurs commerces par l'ajout d'un identifiant de commerce, ce qui prépare le multi-tenant prévu dans l'étude.",
        ],
      },
      {
        titre: "Développer le module de ventes",
        detail: [
          "J'ai conçu le schéma relationnel (produits, ventes, lignes de vente) et l'API REST des ventes : création d'une vente, liste triée par date et détail. Plusieurs règles métier protègent les données. Le total est toujours calculé par le serveur et jamais transmis par le client. Le prix unitaire est figé au moment de la vente, pour qu'un changement de tarif ne réécrive pas le chiffre d'affaires passé. Enfin, un produit déjà vendu ne peut pas être supprimé (réponse 409).",
          "Le module reprend volontairement les conventions de l'existant (contrôleur, service, dépôt, DTO), pour qu'un autre développeur retrouve ses repères. Toutes les erreurs de l'API suivent un format JSON unique.",
        ],
      },
      {
        titre: "Sécuriser l'API",
        detail: [
          "J'ai d'abord recensé les opérations sensibles, puis défini une politique d'accès par rôle (administrateur, commerçant, utilisateur), centralisée dans une seule configuration. Par défaut, toute route qui n'est pas listée exige une authentification.",
          "Mots de passe hachés avec BCrypt, jetons JWT d'une heure, même message d'erreur pour un identifiant inconnu et pour un mauvais mot de passe (afin d'empêcher l'énumération des comptes), secrets fournis par variables d'environnement : l'application refuse même de démarrer avec une clé trop faible.",
        ],
      },
      {
        titre: "Ajouter un module de recommandation",
        detail: [
          "J'ai développé un module qui recommande des produits « souvent achetés avec » ceux d'un panier. L'algorithme est hybride : il combine les achats communs observés dans les ventes et la ressemblance entre fiches produits (texte et prix). Les produits encore jamais vendus peuvent ainsi être recommandés.",
          "Le poids entre ces deux composantes n'est pas fixé arbitrairement : il est choisi automatiquement en testant plusieurs valeurs sur les ventes les plus récentes. J'ai préféré cet algorithme simple et explicable à un réseau de neurones, qui demanderait beaucoup plus de données qu'une épicerie n'en produit. Le module est isolé derrière des interfaces : changer d'algorithme revient à ajouter une classe.",
        ],
      },
      {
        titre: "Tester et livrer",
        detail: [
          "La stratégie de tests suit une pyramide à quatre niveaux. Les tests unitaires couvrent les règles métier, l'algorithme et les jetons. Les tests d'intégration couvrent la persistance. Les tests d'API passent par la vraie chaîne de sécurité avec de vrais jetons. Les tests de non-régression vérifient que le catalogue existant garde son contrat.",
          "Couverture mesurée avec JaCoCo : 90 % des instructions et 83 % des branches. L'application est livrée avec une image Docker multi-étapes, qui exécute les tests au build et tourne avec un utilisateur non privilégié.",
        ],
      },
    ],
    arbitrages: [
      {
        question: "Piste SaaS ou logiciel de caisse ?",
        options: "Piste 1 : une plateforme SaaS web et mobile. Piste 2 : un logiciel installé sur une nouvelle caisse, dont Hiboutik est la référence du marché la plus proche.",
        choix: "La piste 1, retenue dans le chiffrage. Elle couvre les mêmes besoins, ajoute la commande en ligne et peut être proposée à d'autres commerces, ce qui permet d'en amortir le coût. La piste 2 était moins risquée, mais restait une solution sur mesure, impossible à réutiliser.",
        risques: "Adoption difficile par une gérante peu technophile et dépassement de budget. Parades : une interface simple, 1 500 € de formation et d'accompagnement et 3 760 € de réserve. Avec le recul, ce choix aurait dû être posé dans un tableau de décision explicite (voir le regard critique).",
      },
      {
        question: "Monolithe modulaire ou microservices ?",
        options: "Un service déployable par module (microservices), ou une seule application découpée en modules aux frontières strictes.",
        choix: "Le monolithe modulaire : l'équipe est réduite, le budget faible et aucun module n'a besoin d'évoluer à un rythme différent des autres. Un seul déploiement, une seule base, pas de latence réseau ni de transaction distribuée à gérer.",
        risques: "Que les modules finissent par dépendre les uns des autres. Parade : des frontières strictes (packages et interfaces), pour pouvoir extraire un module le jour où un commerce plus important l'exigera.",
      },
      {
        question: "Sessions côté serveur ou jetons JWT ?",
        options: "Une session conservée par le serveur, ou un jeton signé conservé par le client.",
        choix: "Les jetons JWT : l'API reste sans état et peut être dupliquée derrière un répartiteur de charge, ce qui prépare le passage à plusieurs commerces.",
        risques: "Un jeton volé reste valable jusqu'à son expiration. Parades : une durée de vie limitée à une heure, une clé secrète fournie par l'environnement et un refus de démarrer si cette clé est trop faible.",
      },
      {
        question: "Quel algorithme de recommandation ?",
        options: "Des règles simples (les produits les plus vendus), un réseau de neurones, ou un algorithme hybride combinant achats communs et ressemblance des fiches produits.",
        choix: "L'algorithme hybride : il est explicable, fonctionne avec peu de données et peut recommander un produit encore jamais vendu grâce à la ressemblance des fiches. Un réseau de neurones demanderait bien plus de ventes qu'une épicerie n'en produit.",
        risques: "Avec 19 ventes de démonstration, la qualité réelle des recommandations ne peut pas être jugée. Parades : le poids entre les deux composantes est réglé automatiquement sur les ventes les plus récentes, et le module est isolé derrière des interfaces pour pouvoir changer d'algorithme.",
      },
    ],
    preuvesTechniques: [
      {
        titre: "Diagramme de composants de la solution cible",
        imageUrl: "assets/img/preuves/shopwise-composants.png",
        legende: "Livrable de l'étude de cas : 4 couches (identification, passerelle API, métier en 6 modules, données et services externes). Les flèches rouges indiquent les interfaces requises vers les services externes.",
      },
      {
        titre: "Schéma de la base de données des ventes",
        imageUrl: "assets/img/preuves/shopwise-schema-bdd.png",
        legende: "Livrable du backend : le prix unitaire est figé dans chaque ligne de vente, les montants sont en décimal exact, et la suppression d'un produit déjà vendu est interdite par la base (ON DELETE RESTRICT).",
      },
      {
        titre: "Création d'une vente : les règles métier dans le code",
        langage: "java",
        code: `@Transactional  // tout ou rien : une vente n'est jamais enregistrée à moitié
public SaleResponse create(CreateSaleRequest request) {
    // Un même produit envoyé deux fois devient une seule ligne
    Map<Long, Integer> quantityByProduct = new LinkedHashMap<>();
    for (SaleItemRequest item : request.items()) {
        quantityByProduct.merge(item.productId(), item.quantity(), Integer::sum);
    }
    // (chargement des produits ; réponse 400 si un identifiant est inconnu)

    Sale sale = new Sale();
    sale.setSaleDate(LocalDateTime.now(clock));  // horloge injectée : testable
    BigDecimal total = BigDecimal.ZERO;           // décimal exact, jamais de double
    for (Map.Entry<Long, Integer> entry : quantityByProduct.entrySet()) {
        Product product = products.get(entry.getKey());
        // Prix figé au moment de la vente : un changement de tarif
        // ne réécrit pas le chiffre d'affaires passé
        BigDecimal unitPrice = product.getPrice().setScale(2, RoundingMode.HALF_UP);
        BigDecimal lineTotal = unitPrice.multiply(BigDecimal.valueOf(entry.getValue()));
        SaleItem line = new SaleItem();
        line.setProduct(product);
        line.setQuantity(entry.getValue());
        line.setUnitPrice(unitPrice);
        line.setLineTotal(lineTotal);
        sale.addItem(line);
        total = total.add(lineTotal);
    }
    sale.setTotalAmount(total);  // calculé par le serveur, jamais reçu du client
    return saleMapper.toResponse(saleRepository.save(sale));
}`,
        legende: "Extrait réel de SaleServiceImpl.java (dépôt du backend) ; seuls les commentaires ont été ajoutés pour le portfolio.",
      },
      {
        titre: "Résultat des tests : rapport de couverture JaCoCo",
        imageUrl: "assets/img/preuves/shopwise-couverture.png",
        legende: "Rapport généré par le build : 90 % des instructions et 83 % des branches couvertes. Le seul paquet à 0 % est le chargeur de données de démonstration, volontairement exclu de l'effort de test.",
      },
    ],
    acteurs: [
      "Marie, gérante du commerce, à la fois cliente du projet et utilisatrice finale ; son vendeur, utilisateur quotidien de la caisse.",
      "Les 300 clients réguliers, à sonder sur la fidélité numérique et la commande en ligne, et le fournisseur, à solliciter sur l'automatisation des commandes. Ces acteurs sont ceux de l'énoncé : les échanges avec eux ont été préparés, pas réalisés.",
      "ShopWise, éditeur de la plateforme SaaS envisagée, interrogé sur le périmètre du budget et la compatibilité du matériel.",
      "De mon côté, j'ai tenu tous les rôles de ce projet individuel : consultant pour le cadrage, analyste pour la faisabilité et le benchmark, architecte pour la modélisation, puis développeur backend pour l'implémentation et les tests.",
    ],
    resultats: [
      "Pour la cliente : un périmètre cadré avant tout développement et un budget respecté (6 240 € sur les 10 000 € alloués la première année, avec 3 760 € de réserve pour les coûts récurrents). Le ROI est estimé à 122 % sur 3 ans, avec un retour sur investissement vers le 15ᵉ mois.",
      "Livrables de l'étude : le guide d'entretien, l'étude de faisabilité, le benchmark, la modélisation UML et le plan financier.",
      "Livrables techniques : une API REST sécurisée (ventes, catalogue, recommandations), documentée (architecture, schéma de base, choix de sécurité) et couverte à 90 % par les tests, avec un déploiement Docker.",
      "Pour moi : un projet suivi de bout en bout, de la question « faut-il développer quelque chose ? » jusqu'à un code testé et déployable.",
    ],
    lendemains: [
      "Le guide d'entretien, la grille de benchmark et le modèle de calcul de ROI sont réutilisables pour la digitalisation d'autres petits commerces. La démarche de cadrage me sert aussi en entreprise pour rédiger les User Stories avec les équipes conformité.",
      "Le backend a été conçu pour évoluer. Il reste à remplacer l'annuaire d'utilisateurs de démonstration par une vraie table ou un fournisseur d'identité, à rendre le ré-entraînement du modèle asynchrone et à activer le multi-commerces. Toutes ces évolutions sont documentées dans le dépôt.",
    ],
    regardCritique: [
      "Ce qui a bien fonctionné : avoir prévu dès le guide d'entretien de consulter le vendeur, les clients et le fournisseur, et le fait d'avoir pu confronter la modélisation de l'étude à une vraie implémentation. Les interfaces prévues entre modules ont effectivement permis d'isoler le module de recommandation.",
      "Ce qui reste fragile : certaines hypothèses financières (+3 % de chiffre d'affaires grâce à la fidélisation, 0,6 % de pertes de stock évitées) sont des estimations, et non un historique observé. Le ROI doit être lu comme un ordre de grandeur, et le sondage prévu serait la première étape pour vérifier l'hypothèse de fidélisation. Le dossier initial contenait aussi une erreur d'addition : un total de 6 600 € annoncé pour 6 240 € de postes, qui faussait le ROI (114 % au lieu de 122 %). Elle m'a été signalée en relecture et je l'ai corrigée ; depuis, je fais recalculer chaque tableau par une formule plutôt que de reporter les totaux à la main. Côté backend, les données de démonstration (19 ventes) sont trop peu nombreuses pour juger la qualité réelle des recommandations.",
      "L'étude laisse aussi un raccourci : le benchmark désigne Hiboutik comme un bon candidat pour la piste 2, alors que le chiffrage final retient l'abonnement ShopWise, donc la piste 1. Le choix entre les deux pistes aurait dû être tranché et argumenté explicitement, avec un tableau de décision, plutôt que de se déduire du chiffrage.",
      "Ce que je ferais différemment : présenter le flux de trésorerie négatif de la première année (-1 500 €) dès les premiers échanges, et non seulement dans le dossier final. Un client qui découvre ce démarrage négatif sans le plan sur 3 ans peut se décourager.",
    ],
    competenceIds: ["archi-logicielle", "communication", "analyse-conception", "automatisation-tests", "sql-donnees"],
  },
  {
    id: "supervision-transactions",
    slug: "supervision-transactions",
    nom: "Plateforme de supervision des transactions",
    descriptifCourt: "Développement de fonctionnalités frontend et backend pour une application interne de conformité dans une institution financière de premier plan.",
    imageUrl: "assets/img/supervision-transactions.jpg",
    technologies: ["Angular 21", ".NET 8", "SQL Server", "Azure DevOps", "Playwright"],
    liens: [],
    presentation: [
      "Développement itératif de fonctionnalités pour l'application web interne des équipes conformité et transactions non réglementaires. L'application permet de contrôler, analyser et reporter les transactions soumises à surveillance.",
      "Elle sert de support quotidien à deux équipes métier, ce qui impose une exigence de fiabilité constante : chaque évolution doit apporter de la valeur sans jamais dégrader ce qui fonctionne déjà.",
    ],
    cadre: {
      objectifs: "Fournir aux équipes de conformité des outils de contrôle fiables, des rapports clairs et des interfaces adaptées à une utilisation quotidienne intensive par des profils non techniques.",
      contexte: "Mission d'alternance chez BNP Paribas Asset Management, de janvier 2026 à mars 2027, au sein de l'équipe de conformité (6 personnes) et de l'équipe transactions non réglementaires (5 personnes), sur une application déjà en production et utilisée activement par les deux équipes métier.",
      enjeu: "Fiabilité absolue des données et des contrôles dans un environnement réglementé : toute erreur sur une page de contrôle peut avoir des conséquences légales ou financières pour l'entreprise.",
      risques: "Régression sur des fonctionnalités existantes lors des ajouts, sur une application déjà utilisée en production ; rupture silencieuse en cas de changement de comportement d'une API interne tierce non communiqué en amont.",
    },
    etapes: [
      {
        titre: "Comprendre le besoin et rédiger les User Stories",
        detail: [
          "Chaque fonctionnalité commençait par des échanges avec les utilisateurs des deux équipes, qui exprimaient souvent un besoin général (« contrôler telle catégorie d'opérations »). Je le traduisais en User Stories, de 1 à 5 par sprint selon la complexité, avec des critères d'acceptation précis et des exemples de données.",
          "La principale difficulté était d'arbitrer entre les demandes des deux équipes, parfois concurrentes : les priorités étaient tranchées avec le product owner en planification de sprint.",
        ],
      },
      {
        titre: "Concevoir et développer le backend",
        detail: [
          "Côté .NET, j'ai modifié une vingtaine d'endpoints existants et en ai créé une dizaine, avec les requêtes SQL Server associées. Pour chaque nouvel endpoint, la question était de savoir s'il devait servir uniquement notre écran ou pouvoir être réutilisé par d'autres équipes.",
          "J'ai privilégié des endpoints génériques et documentés quand le besoin était partagé, ce qui a permis à d'autres équipes de les consommer plutôt que de dupliquer la logique métier.",
        ],
      },
      {
        titre: "Développer les pages de contrôle en Angular",
        detail: [
          "J'ai développé les composants Angular des nouvelles pages : tableaux de données volumineux, filtres combinables, formulaires de saisie et génération de rapports.",
          "L'attention s'est portée sur l'ergonomie pour des utilisateurs qui passent leur journée sur ces écrans : filtres les plus utilisés mis en avant, lignes à vérifier mises en évidence, actions fréquentes accessibles en un minimum de clics.",
        ],
      },
      {
        titre: "Migrer les appels API sans interruption",
        detail: [
          "Lors d'un changement de version de l'API, plusieurs formats de réponse évoluaient. J'ai adapté le backend et les services Angular en maintenant temporairement la compatibilité avec l'ancien format, pour que les écrans basculent progressivement.",
          "Chaque étape de la migration a été vérifiée par les tests E2E avant la mise en production, ce qui a permis une transition invisible pour les utilisateurs.",
        ],
      },
      {
        titre: "Sécuriser par des tests automatisés",
        detail: [
          "J'ai écrit une quinzaine de scénarios Playwright couvrant les parcours critiques : génération de rapport par module, chargement de fichiers et présence des modules attendus. J'ai donné la priorité aux parcours dont une panne bloquerait directement le travail des équipes.",
          "Après l'incident d'une API renvoyant « 0 » au lieu de « null », j'ai complété ces tests par des vérifications du format des données reçues des API partagées.",
        ],
      },
      {
        titre: "Recetter avec le métier et livrer",
        detail: [
          "Chaque fonctionnalité était présentée en revue de sprint, toutes les deux semaines, directement aux utilisateurs, puis ajustée si nécessaire avant la mise en production via Azure DevOps.",
          "Ce rythme court a permis de détecter les écarts d'interprétation très tôt, avant qu'ils ne deviennent coûteux.",
        ],
      },
      {
        titre: "Reconstruire les modules AXA IM dans l'application BNP",
        detail: [
          "Depuis août 2026, avec le rapprochement des deux sociétés de gestion, je reconstruis dans l'application BNP des modules qui existaient dans l'application AXA IM. Plutôt que de transposer le code tel quel, je repars du besoin et des défauts connus de la première version, que j'avais moi-même rencontrés chez AXA IM.",
          "Pendant cette transition, chaque entité produit encore ses propres rapports : je maintiens en parallèle les anciennes applications AXA IM, ce qui demande de jongler entre deux bases de code et deux environnements sans laisser l'un se dégrader au profit de l'autre.",
        ],
      },
    ],
    arbitrages: [
      {
        question: "Un endpoint dédié à notre écran ou un endpoint générique ?",
        options: "Un endpoint taillé pour chaque page, plus rapide à écrire, ou un endpoint générique et documenté, utilisable par d'autres équipes.",
        choix: "Un endpoint générique dès que le besoin était partagé : la règle métier n'est implémentée qu'une fois, au lieu d'être recodée par d'autres équipes et de diverger d'une équipe à l'autre.",
        risques: "Un endpoint utilisé par d'autres ne peut plus évoluer librement. Parades : rétrocompatibilité systématique et documentation tenue à jour.",
      },
      {
        question: "Migrer l'API d'un coup ou progressivement ?",
        options: "Basculer tous les écrans en une seule mise en production, ou maintenir temporairement l'ancien et le nouveau format.",
        choix: "La migration progressive : chaque écran a basculé à son rythme, vérifié par les tests E2E, sans interruption pour des équipes qui utilisent l'application tous les jours.",
        risques: "Deux formats à maintenir en parallèle, donc du code temporaire à ne pas oublier de retirer une fois tous les écrans migrés.",
      },
      {
        question: "Modules AXA IM : transposer le code ou repartir du besoin ?",
        options: "Porter le code de l'application AXA IM dans l'application BNP, ou reconstruire chaque module à partir du besoin.",
        choix: "Reconstruire : les deux applications n'ont pas la même architecture, et je connaissais les défauts de la première version pour les avoir rencontrés chez AXA IM. Repartir du besoin permet de les corriger au lieu de les reproduire.",
        risques: "Oublier une règle métier implicite de l'ancien module. Parade : l'ancienne application reste maintenue tant que les deux entités produisent leurs propres rapports, ce qui laisse un point de comparaison.",
      },
    ],
    preuvesTechniques: [
      {
        titre: "Architecture simplifiée de la plateforme",
        imageUrl: "assets/img/preuves/supervision-architecture.svg",
        legende: "Schéma reconstitué : l'interface Angular appelle l'API .NET, qui s'appuie sur SQL Server et sur une API interne gérée par une autre équipe. C'est ce point de dépendance qui a cassé lors de l'incident « null / 0 ».",
      },
      {
        titre: "Test de contrat ajouté après l'incident « null / 0 »",
        langage: "csharp",
        code: `// Le filtre « opérations à contrôler » repose sur l'absence de valeur.
// Si l'API partagée renvoie 0 au lieu de null, ces lignes disparaissent
// de l'écran sans aucune erreur : ce test le détecte avant les utilisateurs.
[Fact]
public async Task ApiReferentiel_OperationNonValidee_RenvoieNullEtPasZero()
{
    var operations = await _clientApiPartagee
        .GetFromJsonAsync<OperationDto[]>("/operations?statut=EN_ATTENTE");

    Assert.NotEmpty(operations!);
    Assert.All(operations!, o => Assert.Null(o.MontantValide));
}`,
        legende: "Exemple reconstitué : les noms, l'URL et le langage du test sont fictifs. Le principe est celui appliqué après l'incident : vérifier le format des données reçues d'une autre équipe, et pas seulement notre propre code.",
        reconstitution: true,
      },
    ],
    acteurs: [
      "L'équipe de développement (développeurs et lead technique), responsable de la conception et de l'implémentation. Je travaille principalement en binôme avec un autre développeur : chacune de nos pull requests doit être relue et approuvée par l'autre avant d'être fusionnée.",
      "L'équipe conformité (6 personnes) et l'équipe transactions non réglementaires (5 personnes), utilisatrices finales et principales sources de l'expression du besoin.",
      "Le product owner, qui arbitrait les priorités entre les sprints ; et d'autres équipes de l'entreprise, consommatrices de certains endpoints de notre API.",
    ],
    resultats: [
      "Pour les équipes métier : plusieurs pages de contrôle livrées et adoptées, qui servent désormais à produire entre 10 et 20 rapports par trimestre via l'application.",
      "Pour l'application : une migration d'API réalisée sans interruption de service, une quinzaine de parcours critiques couverts par des tests automatisés, et des endpoints réutilisés par d'autres équipes.",
      "Pour l'équipe : des User Stories validées en revue de sprint sans retouche majeure dans la grande majorité des cas.",
    ],
    lendemains: [
      "Les fonctionnalités livrées sont utilisées quotidiennement par les deux équipes, et l'alternance se poursuit jusqu'en mars 2027.",
      "Depuis août 2026, le projet a pris une nouvelle dimension avec le rapprochement entre BNP Paribas Asset Management et AXA Investment Managers. Je reconstruis dans l'application BNP, en partant de zéro, des modules qui existaient dans l'application AXA IM que je connaissais, en profitant de l'occasion pour corriger leurs défauts plutôt que de les copier. Les deux entités n'ayant pas encore totalement fusionné, chacune produit encore ses propres rapports : je maintiens donc en parallèle les anciennes applications AXA IM.",
      "L'incident de l'API a fait émerger un chantier plus large : mieux encadrer la communication avec les équipes propriétaires des API partagées, pour être prévenu des changements de comportement.",
    ],
    regardCritique: [
      "Ce qui a bien fonctionné : la responsabilité de fonctionnalités complètes, de la User Story à la mise en production, qui m'a permis de livrer rapidement et de garder une cohérence entre l'API et l'écran.",
      "Ce qui a montré ses limites : la couverture de tests. Un filtre reposant sur un champ « null » a cessé de fonctionner le jour où une API interne s'est mise à renvoyer « 0 » sans préavis. Le bug, invisible dans nos tests, a dû être corrigé en urgence en production. Nos tests vérifiaient notre code, mais pas nos dépendances.",
      "Ce que je ferais différemment : mettre en place dès le départ des tests sur le format des données reçues des autres équipes, et demander à être inscrit aux annonces de changement de ces API.",
    ],
    competenceIds: ["fullstack", "archi-logicielle", "analyse-conception", "communication", "travail-equipe", "automatisation-tests", "design-ux"],
  },
  {
    id: "automatisation-donnees",
    slug: "automatisation-donnees",
    nom: "Automatisation des flux de données et rapports",
    descriptifCourt: "Pipeline d'automatisation pour la génération de rapports récurrents et l'analyse de données de conformité sur la plateforme Azure.",
    imageUrl: "assets/img/automatisation-donnees.jpg",
    technologies: ["Azure Functions", "Python", "Databricks", "SQL Server", "Azure Data Platform"],
    liens: [],
    presentation: [
      "Développement d'un ensemble de 7 à 8 fonctions Azure éliminant des tâches manuelles récurrentes de l'équipe conformité : génération de rapports, récupération de données et analyse d'incidents via SQL et Python sur Azure.",
      "Ces traitements remplacent des opérations auparavant réalisées à la main, longues et sources d'erreurs de saisie, par des exécutions automatiques, planifiées et traçables.",
    ],
    cadre: {
      objectifs: "Automatiser la génération et la récupération de rapports récurrents, réduire les erreurs de traitement manuel et accélérer l'analyse d'incidents sur les données de transactions.",
      contexte: "Mission d'alternance chez AXA Investment Managers (octobre 2024 à décembre 2025), dans une équipe de 2 développeurs, 1 tech lead, 1 business analyst et 1 product owner, en complément du développement de l'application web de conformité, sur des besoins remontés par l'équipe conformité elle-même.",
      enjeu: "Fiabilité des rapports produits : une erreur dans les données de conformité peut entraîner des décisions incorrectes à impact réglementaire pour l'entreprise.",
      risques: "Mauvaise configuration des fonctions Azure pouvant entraîner des exécutions non désirées ou des rapports incomplets ; rupture silencieuse en cas de migration de schéma (renommage de champs) côté Databricks.",
    },
    etapes: [
      {
        titre: "Identifier ce qui mérite d'être automatisé",
        detail: [
          "Avec l'équipe conformité, j'ai listé les tâches manuelles récurrentes et estimé, pour chacune, le temps passé et le risque d'erreur. L'objectif était de commencer par celles qui offraient le meilleur rapport entre gain et effort.",
          "La récupération trimestrielle des positions de fonds de private equity est ressortie en tête : environ une semaine de travail par trimestre pour une personne, et un template rempli à la main propice aux erreurs.",
        ],
      },
      {
        titre: "Automatiser le cas prioritaire",
        detail: [
          "J'ai remplacé le template manuel par une fonction Azure déclenchée en début de trimestre, qui se connecte à une API interne et récupère automatiquement l'équivalent d'environ 2 000 lignes de données.",
          "La difficulté principale était de garantir que le résultat soit identique à ce que l'équipe produisait à la main : les premières exécutions ont été comparées ligne à ligne avec le fichier manuel avant de supprimer l'ancien processus.",
        ],
      },
      {
        titre: "Étendre à d'autres rapports",
        detail: [
          "Sur le même modèle, j'ai développé 6 à 7 autres fonctions Azure, de trois types : la récupération de données via des API à la place d'autres templates Excel remplis à la main, l'alimentation automatique de nos tables de données chaque mois, et le lancement automatique des rapports récurrents.",
          "En mutualisant les parties communes (connexion aux sources, mise en forme, dépôt du résultat), chaque nouvelle automatisation est devenue plus rapide à développer que la précédente.",
        ],
      },
      {
        titre: "Traiter les données avec Python et SQL",
        detail: [
          "J'ai écrit des scripts Python sur Azure Data Platform (Databricks) pour transformer les données, ainsi que les requêtes SQL qui alimentent les rapports, en vérifiant la cohérence des jointures sur des volumes importants.",
          "Ces mêmes outils m'ont servi à analyser les incidents : remonter d'un rapport incorrect jusqu'à la table ou au script en cause.",
        ],
      },
      {
        titre: "Mettre en production et suivre",
        detail: [
          "Chaque fonction a été testée de bout en bout avant sa mise en production, puis ses premières exécutions réelles ont été suivies de près avec l'équipe conformité pour valider les résultats.",
        ],
      },
    ],
    arbitrages: [
      {
        question: "Pourquoi Azure Functions ?",
        options: "Azure Functions, déjà utilisées dans le projet et proposées par l'équipe. D'autres services existaient pour ce type de besoin, comme Azure Data Factory pour orchestrer des flux de données ou des jobs planifiés dans Databricks, mais je ne les connaissais pas à l'époque.",
        choix: "Azure Functions, sur proposition de l'équipe : c'était cohérent avec l'existant, et chaque automatisation restait un petit traitement planifié, bien adapté à une fonction serverless.",
        risques: "Un choix hérité plutôt que comparé : je n'aurais pas su le défendre face à une alternative. Aujourd'hui, je comparerais au moins Data Factory pour les flux de données purs, et je consignerais la décision et ses raisons pour l'équipe suivante.",
      },
      {
        question: "Que faut-il automatiser en premier ?",
        options: "Traiter les demandes dans leur ordre d'arrivée, ou classer les tâches manuelles selon le temps qu'elles coûtent et l'effort nécessaire pour les automatiser.",
        choix: "Commencer par le cas le plus coûteux, les positions de private equity (environ une semaine de travail par trimestre), pour obtenir vite un résultat visible et gagner la confiance de l'équipe.",
        risques: "Laisser de côté des tâches plus fréquentes mais moins coûteuses. Elles ont été reprises ensuite, sur le même modèle.",
      },
      {
        question: "Quand supprimer l'ancien processus manuel ?",
        options: "Dès la mise en production de la fonction, ou après une période où les deux circuits coexistent.",
        choix: "Après comparaison ligne à ligne des premières exécutions avec le fichier manuel : l'équipe conformité ne pouvait pas accepter une donnée différente de celle qu'elle produisait elle-même.",
        risques: "Un double travail temporaire pour l'équipe, accepté parce qu'une erreur dans un rapport réglementaire coûte bien plus cher.",
      },
      {
        question: "Des fonctions indépendantes ou une base commune ?",
        options: "Écrire chaque fonction de A à Z, ou mutualiser la connexion aux sources, la mise en forme et le dépôt du résultat.",
        choix: "Mutualiser : chaque nouvelle automatisation est devenue plus rapide à écrire que la précédente.",
        risques: "Une modification de la partie commune touche toutes les fonctions à la fois, ce qui rend les alertes et le contrôle du schéma attendu d'autant plus nécessaires. C'est précisément ce qui a manqué lors de la migration de schéma (voir le regard critique).",
      },
    ],
    preuvesTechniques: [
      {
        titre: "Chaîne de traitement automatisée",
        imageUrl: "assets/img/preuves/automatisation-architecture.svg",
        legende: "Schéma reconstitué : un déclencheur planifié lance les fonctions Azure, qui récupèrent les données par API, alimentent les tables puis lancent les rapports, validés par l'équipe conformité.",
      },
      {
        titre: "Requête de rapprochement avant de supprimer la saisie manuelle",
        langage: "sql",
        code: `-- Compare, fonds par fonds, l'import automatique et l'ancien fichier
-- saisi à la main pour le même trimestre. Aucune ligne = aucun écart.
WITH auto AS (
    SELECT code_fonds, COUNT(*) AS nb_lignes, SUM(valorisation) AS total
    FROM positions_import_api
    WHERE trimestre = '2025-T2'
    GROUP BY code_fonds
), manuel AS (
    SELECT code_fonds, COUNT(*) AS nb_lignes, SUM(valorisation) AS total
    FROM positions_saisie_manuelle
    WHERE trimestre = '2025-T2'
    GROUP BY code_fonds
)
SELECT COALESCE(a.code_fonds, m.code_fonds) AS code_fonds,
       a.nb_lignes AS lignes_auto,
       m.nb_lignes AS lignes_manuelles,
       a.total - m.total AS ecart
FROM auto a
FULL OUTER JOIN manuel m ON m.code_fonds = a.code_fonds
-- Un fonds présent d'un seul côté ressort aussi (valeurs NULL)
WHERE a.code_fonds IS NULL
   OR m.code_fonds IS NULL
   OR a.nb_lignes <> m.nb_lignes
   OR ABS(a.total - m.total) > 0.01;`,
        legende: "Exemple reconstitué : les tables et les colonnes sont fictives. Agréger chaque source séparément avant la jointure évite de multiplier les lignes, et la jointure complète fait apparaître les fonds manquants d'un côté ou de l'autre.",
        reconstitution: true,
      },
    ],
    acteurs: [
      "L'équipe de développement de 5 personnes : 2 développeurs, dont moi, un tech lead garant des choix techniques et de la revue de code, un business analyst qui faisait le lien avec le métier et un product owner qui priorisait les automatisations.",
      "L'équipe data, sollicitée sur la structure des données et les évolutions de schéma côté Databricks.",
      "L'équipe conformité, à l'origine des besoins, bénéficiaire directe des automatisations et chargée de valider les résultats.",
    ],
    resultats: [
      "Pour l'équipe conformité : le cas des positions de private equity, à lui seul, faisait perdre environ une semaine de travail par trimestre à une personne. Cette tâche est désormais éliminée.",
      "Pour la qualité des données : des rapports disponibles automatiquement aux horaires définis, avec une fiabilité et une traçabilité accrues par rapport à la saisie manuelle.",
      "Pour moi : une maîtrise opérationnelle d'Azure Functions, de Databricks et de Python en contexte d'entreprise, acquise en autonomie.",
    ],
    lendemains: [
      "Les fonctions sont restées en production et font l'objet d'une maintenance continue. La démarche d'automatisation a ensuite été étendue à d'autres processus récurrents de l'équipe, au-delà du périmètre initial.",
      "Cette expérience a directement nourri la mission suivante, chez BNP Paribas Asset Management, notamment le réflexe de fiabiliser les dépendances aux données externes.",
    ],
    regardCritique: [
      "Ce qui a bien fonctionné : la priorisation par le gain. Commencer par la tâche la plus coûteuse a produit un résultat visible très vite, ce qui a donné confiance à l'équipe pour la suite.",
      "Ce qui a montré ses limites : une migration de schéma côté Databricks a renommé certains champs sans préavis, cassant silencieusement une partie du traitement jusqu'à ce que l'anomalie soit repérée. Les fonctions ne disposaient pas d'alertes suffisantes pour détecter ce type de rupture immédiatement.",
      "Ce que je ferais différemment : intégrer dès le départ une gestion d'erreurs plus robuste (alertes, nouvelles tentatives automatiques, contrôle du schéma attendu) et prendre le temps de refactoriser certains scripts Python écrits rapidement, pour faciliter leur maintenance par d'autres.",
    ],
    competenceIds: ["automatisation-tests", "sql-donnees", "apprentissage-autonomie", "adaptabilite"],
  },
  {
    id: "multijoueur-competitif",
    slug: "multijoueur-competitif",
    nom: "Système de jeu multijoueur compétitif",
    descriptifCourt: "Développement de fonctionnalités gameplay et réseau pour un jeu 3D multijoueur en temps réel (mode 1v1v1v1), avec Unity DOTS ECS.",
    imageUrl: "assets/img/multijoueur-competitif.jpg",
    technologies: ["C#", "Unity", "DOTS ECS", "Netcode for Entities"],
    liens: [],
    presentation: [
      "Développement de fonctionnalités de gameplay, de réseau et de méta-jeu pour un jeu vidéo multijoueur 3D compétitif en 1v1v1v1, avec la technologie Unity DOTS ECS.",
      "Le projet impliquait la gestion d'états de jeu partagés entre quatre clients et un serveur, dans un contexte où la moindre désynchronisation est immédiatement visible par les joueurs.",
    ],
    cadre: {
      objectifs: "Développer des fonctionnalités de gameplay et de réseau stables, des fonctionnalités de méta-jeu (récompenses, quêtes) et corriger les bugs multijoueurs existants avant les échéances du studio.",
      contexte: "Stage de fin d'études de 6 mois à temps plein dans un studio indépendant de jeux vidéo, de juin à novembre 2023, au sein d'une petite équipe (2 développeurs dont mon tuteur, et un game designer peu disponible), sur un projet déjà en développement utilisant une architecture ECS, avec des tâches attribuées au jour le jour.",
      enjeu: "Stabilité et synchronisation en réseau : toute désynchronisation d'état de jeu entre les quatre joueurs et le serveur se traduit immédiatement par une expérience dégradée.",
      risques: "Complexité élevée de Unity DOTS ECS, une technologie peu répandue avec peu de documentation communautaire ; bugs multijoueurs difficiles à reproduire en local ; charge de travail concentrée sur une équipe technique très réduite.",
    },
    etapes: [
      {
        titre: "Prendre en main DOTS ECS et la codebase",
        detail: [
          "DOTS ECS sépare les données (composants) des traitements (systèmes), à l'opposé de la programmation orientée objet habituelle sous Unity. J'ai commencé par étudier les systèmes existants du jeu et reproduire leurs patterns sur de petites tâches, en sollicitant mon tuteur sur les points bloquants.",
          "La rareté de la documentation communautaire a rendu cette phase plus longue que prévu : la lecture du code existant a souvent été la meilleure source d'information.",
        ],
      },
      {
        titre: "Développer des fonctionnalités client et serveur",
        detail: [
          "J'ai développé des fonctionnalités de gameplay pour le mode 1v1v1v1, en séparant ce qui est calculé par le serveur (source de vérité) de ce qui est seulement affiché par les clients.",
          "Exemple représentatif : le pouvoir d'un personnage qui lance un projectile en cloche (tir en lob) et fait apparaître un élément de terrain sur la carte, qui modifie ensuite la trajectoire des balles. J'ai développé la prévisualisation de la trajectoire pour le joueur qui vise, puis l'apparition de l'élément et son effet sur les trajectoires.",
          "La difficulté était double : la prévisualisation est purement locale, mais l'élément de terrain et ses effets doivent être identiques pour les quatre joueurs. Chaque fonctionnalité devait donc être testée avec plusieurs clients simultanés, car un comportement correct en solo pouvait se désynchroniser en réseau.",
        ],
      },
      {
        titre: "Concevoir la FTUE",
        detail: [
          "J'ai conçu et implémenté la FTUE (First Time User Experience), le tutoriel qui introduit le jeu aux nouveaux joueurs, en présentant les mécaniques une par une plutôt que toutes en même temps.",
          "L'enjeu était de rendre le jeu compréhensible avant la première vraie partie, sans frustrer les joueurs expérimentés.",
        ],
      },
      {
        titre: "Implémenter le méta-jeu",
        detail: [
          "J'ai développé le système de récompenses : une centaine de récompenses au total, combinant des bonus journaliers et des points cumulés en jouant, qui débloquent un coffre tous les 30 points, ainsi que des trophées et des quêtes.",
          "Ce système devait être sauvegardé et vérifié côté serveur, pour éviter qu'un joueur puisse s'attribuer des récompenses.",
        ],
      },
      {
        titre: "Corriger les bugs multijoueurs",
        detail: [
          "Une grande partie du travail a consisté à traquer des bugs d'affichage, de synchronisation réseau, de calculs de gameplay et des crashs, souvent difficiles à reproduire en local.",
          "La méthode consistait à reproduire le bug avec plusieurs clients, isoler le système concerné, puis vérifier la correction avec mon tuteur, qui connaissait l'historique de la codebase.",
        ],
      },
      {
        titre: "Soigner les finitions",
        detail: [
          "En parallèle, j'ai amélioré des animations et des retours visuels déjà en place, pour rendre chaque action du joueur plus lisible et plus satisfaisante.",
        ],
      },
    ],
    arbitrages: [
      {
        question: "Où calculer la prévisualisation du tir en lob ?",
        options: "Sur le serveur, comme le reste du tir, ou uniquement sur le client du joueur qui vise.",
        choix: "Sur le client : la prévisualisation ne concerne que ce joueur et doit suivre sa visée instantanément. La faire passer par le serveur ajouterait la latence du réseau sans rien apporter aux autres joueurs.",
        risques: "Un écart entre la courbe affichée et le tir réel calculé par le serveur tromperait le joueur. Parade : tester chaque version avec plusieurs clients simultanés.",
      },
      {
        question: "Qui fait apparaître l'élément de terrain ?",
        options: "Chaque client, à partir du tir qu'il reçoit, ou le serveur seul, qui transmet ensuite l'état aux clients.",
        choix: "Le serveur, source de vérité : l'élément modifie la trajectoire des balles pour les quatre joueurs, il doit donc être strictement identique pour tous.",
        risques: "Un léger décalage d'affichage chez les autres joueurs, dû à la latence, est préférable à une partie désynchronisée où chacun voit un terrain différent.",
      },
    ],
    preuvesTechniques: [
      {
        titre: "Répartition client / serveur du pouvoir de tir en lob",
        imageUrl: "assets/img/preuves/multijoueur-architecture.svg",
        legende: "Schéma reconstitué : seule la prévisualisation est locale ; le tir, l'élément de terrain et la déviation des balles sont calculés par le serveur puis répliqués aux quatre clients.",
      },
    ],
    acteurs: [
      "Mon tuteur, second développeur du studio et référent technique sur l'architecture ECS, avec qui je travaillais en binôme sur la même codebase.",
      "Un game designer, peu présent au quotidien, avec qui les fonctionnalités étaient conçues et testées.",
      "De mon côté, développeur gameplay et réseau, responsable des fonctionnalités qui m'étaient attribuées de leur conception jusqu'à leur intégration.",
    ],
    resultats: [
      "Pour le jeu : fonctionnalités de gameplay, FTUE et méta-jeu (une centaine de récompenses, coffres, trophées et quêtes) livrées dans les délais du studio.",
      "Pour la stabilité : de nombreux bugs multijoueurs corrigés (affichage, synchronisation, calculs, crashs).",
      "Pour moi : une maîtrise de DOTS ECS, une technologie rare, et une compréhension concrète des problématiques d'état partagé entre client et serveur, que je retrouve aujourd'hui dans les applications web.",
    ],
    lendemains: [
      "Les fonctionnalités développées ont été intégrées dans la version finale du jeu.",
      "L'expérience DOTS ECS est transférable à tout contexte nécessitant des performances élevées, et la logique « le serveur est la source de vérité » est devenue un réflexe dans mes projets suivants.",
    ],
    regardCritique: [
      "Ce qui a bien fonctionné : le binôme avec mon tuteur, qui a permis de livrer sur une codebase sensible malgré une équipe réduite.",
      "Ce qui a été difficile : la montée en compétence sur DOTS ECS a été plus longue que prévu, faute de documentation. L'absence de sprints formalisés a aussi rendu la priorisation difficile face au volume de bugs et de fonctionnalités à traiter en parallèle.",
      "Ce que je ferais différemment : proposer dès le départ une liste de tâches priorisée partagée avec l'équipe, même légère, et documenter les conventions de code découvertes au fil de l'eau pour accélérer l'intégration des développeurs suivants.",
    ],
    competenceIds: ["adaptabilite", "travail-equipe", "apprentissage-autonomie", "design-ux", "archi-logicielle"],
  },
  {
    id: "portfolio-competences",
    slug: "portfolio-competences",
    nom: "Portfolio de compétences interactif",
    descriptifCourt: "Application web Angular 21 servant de portfolio pour la certification RNCP niveau 7, avec design system centralisé et navigation circulaire compétences-réalisations.",
    imageUrl: "assets/img/portfolio-competences.jpg",
    technologies: ["Angular 21", "TypeScript", "CSS", "GitHub Pages"],
    liens: [{ label: "Code source", url: "https://github.com/WilliamMotaGomes/portfolioWilliamMotaGomes" }],
    presentation: [
      "Conception et développement d'une application monopage (SPA) Angular 21 pour la certification RNCP niveau 7. L'application met en œuvre le mode zoneless, les signals, les composants standalone et un design system entièrement centralisé.",
      "Elle doit respecter une grille d'évaluation officielle qui impose sa propre structure de contenu : le défi a été de faire de cette contrainte un modèle de données, plutôt qu'une série de pages écrites à la main.",
    ],
    cadre: {
      objectifs: "Produire un portfolio certifiable répondant à une grille d'évaluation officielle, tout en démontrant une maîtrise de l'architecture frontend moderne plutôt qu'un simple site vitrine.",
      contexte: "Projet personnel réalisé dans le cadre de la certification RNCP niveau 7 Expert en ingénierie du logiciel, avec déploiement sur GitHub Pages en hébergement statique.",
      enjeu: "Satisfaire simultanément une grille d'évaluation stricte, qui impose la structure et les sections de chaque page, et les contraintes techniques d'une SPA sur hébergement statique.",
      risques: "Structure de contenu rigide imposée par la grille : tout choix d'architecture doit rester compatible avec les exigences du jury plutôt qu'avec une structure UX idéale. Contraintes SEO et accessibilité propres aux SPA sur hébergement statique.",
    },
    etapes: [
      {
        titre: "Traduire la grille en modèle de données",
        detail: [
          "J'ai analysé la grille d'évaluation et traduit chaque exigence en interface TypeScript : une compétence doit avoir une définition, des preuves, une autocritique et une évolution ; une réalisation doit avoir ses sept notions.",
          "Ce choix rend la grille vérifiable par le compilateur : un contenu incomplet ne compile pas.",
        ],
      },
      {
        titre: "Concevoir l'architecture",
        detail: [
          "Tout le contenu vit dans un fichier unique (source unique de vérité), dont découlent les pages, le menu, le schéma des compétences et la frise du parcours. Les pages sont chargées à la demande (routing lazy).",
          "Pour la navigation circulaire entre compétences et réalisations, un service construit un graphe bidirectionnel : un lien déclaré d'un seul côté apparaît automatiquement des deux côtés, ce qui évite les incohérences.",
        ],
      },
      {
        titre: "Construire le design system",
        detail: [
          "J'ai centralisé couleurs, typographies et composants visuels dans une seule feuille de style (tokens CSS et classes sémantiques), pour que les templates ne portent que des classes.",
          "J'ai intégré dès le départ le responsive, la navigation au clavier (focus visible) et le respect de la préférence « mouvements réduits ».",
        ],
      },
      {
        titre: "Générer les pages par template",
        detail: [
          "Les 15 pages de détail (10 compétences et 5 réalisations) sont générées par seulement 2 composants, qui lisent le paramètre de l'URL et affichent l'entrée correspondante.",
          "Ajouter une compétence ou une réalisation revient à ajouter un objet dans le fichier de données, sans écrire de nouveau composant.",
        ],
      },
      {
        titre: "Déployer automatiquement",
        detail: [
          "J'ai mis en place le déploiement continu sur GitHub Pages via GitHub Actions : chaque modification du contenu est publiée automatiquement.",
        ],
      },
      {
        titre: "Retravailler après la première évaluation",
        detail: [
          "La première évaluation a montré que le contenu était trop peu développé : étapes de réalisation en une ligne, anecdotes trop courtes, parcours sans liens vers les compétences.",
          "J'ai fait évoluer le modèle de données pour imposer cette profondeur : étapes avec titre et développement, anecdotes en quatre temps (contexte, action, résultat, valeur ajoutée), vitesse d'acquisition et formations envisagées obligatoires, logos et compétences dans le parcours.",
        ],
      },
    ],
    arbitrages: [
      {
        question: "Écrire les pages à la main ou générer le contenu ?",
        options: "Quinze pages écrites à la main, un CMS, ou un fichier de données typé dont toutes les pages découlent.",
        choix: "Un fichier TypeScript unique, typé par des interfaces : pas de serveur à héberger, et le compilateur refuse tout contenu qui ne respecte pas la structure de la grille.",
        risques: "Modifier le contenu demande de toucher au code : acceptable pour un auteur développeur, pas pour une équipe éditoriale.",
      },
      {
        question: "Héberger sur GitHub Pages ou sur un serveur ?",
        options: "Un hébergement statique gratuit (GitHub Pages), ou un serveur applicatif (Azure App Service, par exemple).",
        choix: "GitHub Pages : gratuit, déployé automatiquement à chaque push, suffisant pour un site sans données dynamiques.",
        risques: "GitHub Pages ne sait pas servir une application monopage : une adresse directe comme /parcours renvoie une erreur 404. Parade : copier index.html en 404.html au moment du build. La page s'affiche correctement, mais avec un statut 404 qui pénalise le référencement.",
      },
      {
        question: "Mode zoneless ou zone.js ?",
        options: "Le mode historique d'Angular avec zone.js, ou le mode zoneless reposant sur les signals.",
        choix: "Le mode zoneless : c'est la direction prise par Angular, devenue le comportement par défaut avec la version 21, et un projet neuf est le meilleur moment pour l'adopter.",
        risques: "Moins d'exemples disponibles au moment du choix. Parade : s'en tenir à la documentation officielle comme référence.",
      },
    ],
    preuvesTechniques: [
      {
        titre: "Architecture du portfolio",
        imageUrl: "assets/img/preuves/portfolio-architecture.svg",
        legende: "Les modèles imposent la structure de la grille, le fichier de données porte tout le contenu, et le service en déduit la navigation entre compétences et réalisations.",
      },
      {
        titre: "Le graphe bidirectionnel compétences ↔ réalisations",
        langage: "typescript",
        code: `private buildRelationGraph(): void {
  // Un lien déclaré d'un seul côté est enregistré dans les deux sens
  const link = (compId: string, realId: string) => {
    if (!this.compToReal.has(compId)) this.compToReal.set(compId, new Set());
    if (!this.realToComp.has(realId)) this.realToComp.set(realId, new Set());
    this.compToReal.get(compId)!.add(realId);  // Set : pas de doublon
    this.realToComp.get(realId)!.add(compId);
  };

  // Trois sources de liens, déclarées une seule fois dans les données
  for (const c of this.competences) {
    c.realisationIds.forEach(realId => link(c.id, realId));
    c.preuves.forEach(p => p.realisationId && link(c.id, p.realisationId));
  }
  for (const r of this.realisations) {
    r.competenceIds.forEach((compId: string) => link(compId, r.id));
  }
}`,
        legende: "Extrait réel de portfolio.service.ts, commentaires compris. Une anecdote rattachée à une réalisation suffit pour que le lien apparaisse sur les deux pages.",
      },
    ],
    acteurs: [
      "Développement en solo, avec la grille d'évaluation RNCP comme cahier des charges tout au long du projet.",
      "Le jury de certification, destinataire final, dont les retours sur la première version ont orienté la refonte du contenu.",
    ],
    resultats: [
      "Application fonctionnelle avec routing lazy, mode zoneless, design system complet, responsive mobile et accessibilité de base. Bundle initial d'environ 343 Ko (94 Ko compressés), les 8 pages étant chargées à la demande dans des chunks séparés.",
      "Déploiement automatisé opérationnel sur GitHub Pages.",
      "Une architecture qui a prouvé sa valeur lors de la refonte : enrichir les 15 pages de détail n'a demandé de modifier que 4 composants, la feuille de style et le fichier de données.",
    ],
    lendemains: [
      "Le site est déployé et accessible publiquement sur GitHub Pages, avec mise à jour automatique à chaque évolution du contenu.",
      "Il a vocation à rester mon portfolio professionnel après la certification, enrichi au fil des nouvelles expériences. L'architecture (source unique de vérité, graphe bidirectionnel) est réutilisable pour tout portfolio de même type.",
    ],
    regardCritique: [
      "Ce qui a bien fonctionné : le choix d'un modèle de données strict. Quand il a fallu retravailler le contenu, le compilateur a signalé chaque entrée incomplète.",
      "Ce qui n'a pas suffi : j'ai d'abord concentré l'effort sur la technique, alors que la grille évalue surtout la qualité rédactionnelle. Un modèle qui impose des sections ne garantit pas qu'elles soient assez développées.",
      "Ce que je ferais différemment : faire relire le contenu par une personne extérieure avant le rendu, et confronter chaque page à la grille, critère par critère, plutôt que de vérifier uniquement que chaque section existe.",
    ],
    competenceIds: ["design-ux", "archi-logicielle", "fullstack", "apprentissage-autonomie", "analyse-conception"],
  },
];

// =====================================================================
// PARCOURS — anti-chronologique (le tri est fait par le service)
// =====================================================================
export const EXPERIENCES: Experience[] = [
  {
    id: "exp-bnp",
    type: "entreprise",
    debut: "2026-01",
    logoUrl: "assets/img/supervision-transactions.jpg",
    poste: "Développeur full-stack .NET / Angular",
    societe: "BNP Paribas Asset Management",
    statut: "Alternant",
    resume: "Développement full-stack de l'application interne de conformité et de transactions non réglementaires.",
    contexte: "Société de gestion d'actifs du groupe BNP Paribas, en cours de rapprochement avec AXA Investment Managers. Intégré à deux équipes métier, conformité (6 personnes) et transactions non réglementaires (5 personnes), sur une application en production utilisée quotidiennement, en méthodologie Agile (sprints de deux semaines).",
    missions: [
      "Développement de nouvelles pages de contrôle, de la base SQL Server à l'interface Angular, en passant par une trentaine d'endpoints .NET créés ou modifiés.",
      "Rédaction des User Stories (1 à 5 par sprint) et des critères d'acceptation avec les utilisateurs.",
      "Migration des appels API lors des changements de version, sans interruption de service.",
      "Mise en place d'une quinzaine de scénarios de tests E2E Playwright sur les parcours critiques.",
      "Relecture croisée de toutes les pull requests avec mon binôme (approbation obligatoire avant fusion sur Azure DevOps) et avis sur l'ergonomie des fonctionnalités.",
      "Depuis août 2026 : reconstruction dans l'application BNP de modules issus de l'application AXA IM, dans le cadre du rapprochement des deux sociétés, et maintenance en parallèle des anciennes applications AXA IM.",
    ],
    apports: "La responsabilité de fonctionnalités complètes, de l'expression du besoin à la mise en production, et l'expérience d'un environnement réglementé où la fiabilité prime.",
    realisationIds: ["supervision-transactions"],
    competenceIds: ["fullstack", "archi-logicielle", "analyse-conception", "automatisation-tests", "communication", "travail-equipe", "design-ux"],
  },
  {
    id: "exp-axa",
    type: "entreprise",
    debut: "2024-10",
    fin: "2025-12",
    logoUrl: "assets/img/automatisation-donnees.jpg",
    poste: "Développeur full-stack .NET / Angular",
    societe: "AXA Investment Managers",
    statut: "Alternant",
    resume: "Automatisation de rapports de conformité et traitement de données sur Azure.",
    contexte: "Société de gestion d'actifs, première expérience dans la finance. Équipe de 5 personnes (2 développeurs, 1 tech lead, 1 business analyst, 1 product owner) au service de l'équipe conformité.",
    missions: [
      "Développement de 7 à 8 fonctions Azure : récupération de données via des API à la place de templates Excel remplis à la main, alimentation mensuelle automatique des tables de données, lancement automatique des rapports.",
      "Rédaction de requêtes SQL et de scripts Python sur Azure Data Platform (Databricks).",
      "Analyse de bases de données lors d'incidents pour identifier et corriger les comportements anormaux.",
    ],
    apports: "La transition du jeu vidéo vers la finance : nouvelle stack, nouveau vocabulaire métier, et la découverte de l'exigence de fiabilité propre aux données réglementaires.",
    realisationIds: ["automatisation-donnees"],
    competenceIds: ["sql-donnees", "automatisation-tests", "analyse-conception", "adaptabilite", "apprentissage-autonomie"],
  },
  {
    id: "exp-furious",
    type: "entreprise",
    debut: "2023-06",
    fin: "2023-11",
    logoUrl: "assets/img/multijoueur-competitif.jpg",
    poste: "Développeur C# DOTS ECS & réseau Unity",
    societe: "Furious Bounce",
    statut: "Stagiaire (stage de fin d'études)",
    resume: "Gameplay, réseau et méta-jeu d'un jeu multijoueur compétitif en 1v1v1v1.",
    contexte: "Studio indépendant de jeux vidéo. Équipe de deux développeurs (mon tuteur et moi) et un game designer, sur un jeu multijoueur 3D déjà en développement sous Unity DOTS ECS, avec des tâches attribuées au jour le jour.",
    missions: [
      "Développement de fonctionnalités client et serveur pour le mode 1v1v1v1, par exemple un pouvoir de tir en lob avec prévisualisation de trajectoire, qui fait apparaître un élément de terrain déviant les balles.",
      "Conception et implémentation de la FTUE (tutoriel d'introduction).",
      "Système de méta-jeu : une centaine de récompenses, coffres, trophées et quêtes.",
      "Correction de nombreux bugs multijoueurs (synchronisation, affichage, calculs, crashs) et travail de finition (animations, retours visuels).",
    ],
    apports: "La maîtrise d'une technologie rare (DOTS ECS) et le réflexe « le serveur est la source de vérité », que j'applique aujourd'hui aux applications web.",
    realisationIds: ["multijoueur-competitif"],
    competenceIds: ["adaptabilite", "travail-equipe", "apprentissage-autonomie", "design-ux"],
  },
  {
    id: "exp-apostrophe",
    type: "entreprise",
    debut: "2022-09",
    fin: "2022-12",
    logoUrl: "assets/img/logos/apostrophe.svg",
    poste: "Développeur C# Unity & game designer",
    societe: "Apostrophe",
    statut: "Stagiaire",
    resume: "Sauvegarde cloud, système d'énergie anti-triche et connexion des comptes d'un visual novel mobile.",
    contexte: "Studio de jeu mobile. Équipe de deux développeurs, dont moi, également en charge du game design du système d'énergie, sur un visual novel adapté de différentes œuvres de Shakespeare, où l'énergie fonctionne comme des « vies » permettant de lire les scènes.",
    missions: [
      "Développement d'un système de compte et de sauvegarde cloud de la progression via PlayFab.",
      "Conception et développement du système d'énergie, calculé côté serveur pour empêcher la triche par modification de l'heure de l'appareil.",
      "Intégration de la connexion des comptes via Facebook et Google.",
    ],
    apports: "Une première réflexion d'architecture client-serveur appliquée à la sécurité, et l'expérience d'un double rôle développeur / game designer.",
    realisationIds: [],
    competenceIds: ["fullstack", "archi-logicielle", "travail-equipe", "design-ux"],
  },
  {
    id: "exp-mightypixel",
    type: "entreprise",
    debut: "2022-07",
    fin: "2022-08",
    logoUrl: "assets/img/logos/mightypixel.svg",
    poste: "Développeur C# VR Unity",
    societe: "MightyPixel",
    statut: "Stagiaire",
    resume: "Missions FPS au ralenti et système de recherche policière pour un jeu en réalité virtuelle en monde ouvert.",
    contexte: "Studio de jeux en réalité virtuelle. Équipe de deux développeurs, supervisée par un développeur senior en freelance, sur un jeu en monde ouvert à la troisième personne, avec une caméra omnisciente, dans l'esprit des jeux de type GTA : armes, vol de voitures, police.",
    missions: [
      "Création de missions en vue FPS, inspirées de Superhot, avec un effet de ralenti.",
      "Système de recherche policière à étoiles basé sur des behaviour trees : un témoin qui voit le joueur commettre un délit alerte la police, et des drones rejoignent la poursuite si des policiers sont abattus.",
      "Travail de juiciness (retours visuels et sensoriels) et correction de bugs.",
    ],
    apports: "La découverte de la réalité virtuelle et de l'IA de jeu (behaviour trees), et la capacité à livrer des systèmes complets sur une mission de deux mois.",
    realisationIds: [],
    competenceIds: ["adaptabilite", "apprentissage-autonomie", "design-ux", "travail-equipe"],
  },
  {
    id: "form-rncp",
    type: "formation",
    debut: "2024-09",
    fin: "2027-03",
    logoUrl: "assets/img/portfolio-competences.jpg",
    titre: "Expert en ingénierie du logiciel (RNCP niveau 7)",
    etablissement: "ISCOD",
    urlEtablissement: "https://www.iscod.fr/",
    presentation: "Mastère en alternance axé sur la conception et le développement de systèmes logiciels complexes, l'architecture applicative et le management de projet technique.",
    competenceIds: ["archi-logicielle", "analyse-conception", "communication"],
  },
  {
    id: "form-isart",
    type: "formation",
    debut: "2019-09",
    fin: "2023-06",
    logoUrl: "assets/img/logos/isart.png",
    titre: "Master Lead Concepteur et Développeur de Jeux Vidéo",
    etablissement: "ISART Digital",
    urlEtablissement: "https://www.isart.fr/",
    presentation: "Formation en 4 ans couvrant le développement de jeux vidéo, la conception de gameplay, la programmation C++ et C#, et le travail en équipe pluridisciplinaire.",
    competenceIds: ["design-ux", "travail-equipe", "apprentissage-autonomie"],
  },
  {
    id: "form-bac",
    type: "formation",
    debut: "2019-06",
    logoUrl: "assets/img/logos/lerebours.png",
    titre: "Baccalauréat scientifique, spécialité ISN",
    etablissement: "Lycée Le Rebours",
    urlEtablissement: "https://www.lerebours.fr/",
    presentation: "Spécialité Informatique et sciences du numérique : premiers pas en programmation et en algorithmique.",
  },
  {
    id: "cert-toeic",
    type: "certification",
    debut: "2023-06",
    intitule: "TOEIC — niveau C1",
  },
];
