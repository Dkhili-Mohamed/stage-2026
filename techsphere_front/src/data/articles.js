const articlesData = [
  {
    id: 1,
    title: "Introduction à l'Intelligence Artificielle",
    author: "Ahmed Ben Ali",
    date: "10 Mai 2026",
    readTime: "5 min",
    category: "IA",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    excerpt:
      "Découvrez les bases de l'IA, ses applications concrètes et son impact sur le monde du développement logiciel.",
    content:
      "L'intelligence artificielle (IA) n'est plus réservée aux laboratoires de recherche. Elle s'invite dans nos applications mobiles, nos outils de développement et même dans la façon dont nous écrivons du code. En 2026, ignorer l'IA dans son parcours de développeur, c'est prendre le risque de se retrouver rapidement dépassé.\n\nLes fondements de l'IA reposent sur trois piliers : l'apprentissage automatique (machine learning), les réseaux de neurones profonds (deep learning) et le traitement du langage naturel (NLP). Chacun de ces domaines a connu une explosion ces dernières années, portée par la disponibilité de données massives et la puissance de calcul des GPU.\n\nPour les développeurs, les opportunités sont immenses. Des bibliothèques comme TensorFlow, PyTorch ou encore Hugging Face permettent d'intégrer des modèles pré-entraînés directement dans vos applications. Que ce soit pour la recommandation de contenu, la détection d'anomalies ou la génération de texte, l'IA est devenue un outil accessible à tous.\n\nL'enjeu pour les prochaines années sera d'utiliser ces outils de manière responsable : en respectant la vie privée des utilisateurs, en évitant les biais algorithmiques et en assurant la transparence des décisions prises par les modèles.",
  },
  {
    id: 2,
    title: "Les meilleures pratiques React en 2026",
    author: "Sarra Mejri",
    date: "5 Mai 2026",
    readTime: "8 min",
    category: "Développement",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    excerpt:
      "Hooks, Server Components, optimisation des performances : tout ce qu'il faut savoir pour bien développer en React aujourd'hui.",
    content:
      "React a fêté ses dix ans en grande forme. Si la bibliothèque de Facebook a longtemps été critiquée pour sa courbe d'apprentissage, l'évolution vers les hooks et plus récemment vers les Server Components a considérablement simplifié le développement d'applications modernes.\n\nEn 2026, les bonnes pratiques React se résument à quelques principes clés. Premièrement, préférez les composants fonctionnels aux composants classes — ces derniers sont désormais considérés comme du code legacy. Deuxièmement, maîtrisez les hooks useState, useEffect, useCallback et useMemo, et créez vos propres hooks personnalisés pour encapsuler la logique métier.\n\nLes performances sont au cœur des préoccupations. Le lazy loading des composants avec React.lazy(), la mémoïsation avec React.memo() et l'utilisation judicieuse de useTransition pour les mises à jour non urgentes permettent d'obtenir une expérience utilisateur fluide même sur des applications complexes.\n\nEnfin, l'écosystème s'est stabilisé autour de quelques choix solides : Next.js ou Remix pour le rendu côté serveur, Zustand ou Redux Toolkit pour la gestion d'état, et Tailwind CSS pour le styling. Choisissez ces outils et concentrez-vous sur la valeur métier de votre application.",
  },
  {
    id: 3,
    title: "Cybersécurité : protéger son application web",
    author: "Karim Trabelsi",
    date: "28 Avril 2026",
    readTime: "6 min",
    category: "Cybersécurité",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    excerpt:
      "Les failles XSS, CSRF, injections SQL... apprenez à sécuriser votre application web contre les attaques les plus courantes.",
    content:
      "La sécurité d'une application web ne se traite pas en fin de projet : elle doit être pensée dès la première ligne de code. En Tunisie comme ailleurs, les attaques contre les applications web se multiplient et se sophistiquent. Comprendre les vecteurs d'attaque les plus communs est la première étape pour s'en défendre.\n\nLes injections SQL restent, malgré les années, une des failles les plus exploitées. Elles surviennent quand des données non validées sont insérées directement dans une requête SQL. La parade est simple : utilisez systématiquement des requêtes préparées (prepared statements) et ne faites jamais confiance aux entrées utilisateur.\n\nLe Cross-Site Scripting (XSS) permet à un attaquant d'injecter du JavaScript malveillant dans vos pages. En React, JSX échappe automatiquement les variables — tant que vous n'utilisez pas dangerouslySetInnerHTML. Pour les entrées libres comme les commentaires ou les formulaires, validez et sanitizez toujours côté serveur.\n\nLa protection CSRF, les en-têtes de sécurité HTTP (CSP, HSTS, X-Frame-Options), l'authentification forte via JWT ou OAuth2 et les audits réguliers avec des outils comme OWASP ZAP complètent un arsenal de base que tout développeur web devrait maîtriser.",
  },
  {
    id: 4,
    title: "AWS vs Azure vs GCP : quel cloud choisir ?",
    author: "Mehdi Gharbi",
    date: "22 Avril 2026",
    readTime: "10 min",
    category: "Cloud",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    excerpt:
      "Comparatif détaillé des trois géants du cloud computing : prix, services, performances et cas d'usage.",
    content:
      "Choisir un fournisseur cloud est une décision structurante pour votre infrastructure. AWS, Azure et Google Cloud Platform (GCP) dominent le marché, chacun avec ses forces distinctives. Voici un comparatif pragmatique pour vous aider à faire le bon choix selon votre contexte.\n\nAWS (Amazon Web Services) reste le leader incontesté avec la palette de services la plus large : plus de 200 produits couvrant l'IA, le stockage, les bases de données, le réseau et bien plus. Son écosystème mature et sa documentation exhaustive en font le choix par défaut pour les startups comme pour les grandes entreprises. Son principal inconvénient : une tarification complexe qui peut réserver des surprises en fin de mois.\n\nMicrosoft Azure s'impose naturellement dans les entreprises déjà équipées de licences Microsoft. Son intégration avec Active Directory, Office 365 et les outils DevOps de Microsoft est imbattable. Azure est également très fort sur l'IA avec Azure OpenAI Service qui donne accès aux modèles GPT dans un environnement sécurisé et conforme.\n\nGoogle Cloud Platform brille sur l'analytique et le machine learning — ce qui est logique pour l'entreprise qui a inventé Kubernetes. BigQuery pour l'analyse de données massives et Vertex AI pour le machine learning sont des références du secteur. En résumé : choisissez AWS pour la polyvalence, Azure pour l'intégration Microsoft, GCP pour les workloads data et ML.",
  },
  {
    id: 5,
    title: "Comprendre les LLM et leurs applications",
    author: "Ines Ferchichi",
    date: "15 Avril 2026",
    readTime: "7 min",
    category: "IA",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    excerpt:
      "Les Large Language Models comme Claude ou GPT transforment notre rapport au texte. Voici comment ils fonctionnent.",
    content:
      "Les Large Language Models (LLM) sont des réseaux de neurones entraînés sur des quantités astronomiques de texte — plusieurs milliers de milliards de tokens. Claude, GPT-4, Gemini ou Mistral : ces modèles ont en commun leur architecture Transformer, publiée par Google en 2017, qui a révolutionné le traitement du langage naturel.\n\nLe principe de fonctionnement est à la fois simple et fascinant. Le modèle apprend à prédire le prochain token (mot ou sous-mot) dans une séquence, en s'appuyant sur tout le contexte précédent. Répété des milliards de fois sur des données variées, cet entraînement fait émerger des capacités surprenantes : raisonnement logique, traduction, génération de code, synthèse de documents.\n\nPour les développeurs, les LLM ouvrent des possibilités concrètes. Via des APIs comme celle d'Anthropic ou d'OpenAI, vous pouvez intégrer en quelques lignes de code un assistant de support client, un générateur de résumés automatiques, un outil de revue de code ou encore un chatbot intelligent pour votre application.\n\nLes limites à connaître : les hallucinations (le modèle peut inventer des faits avec assurance), la fenêtre de contexte limitée, et les coûts d'inférence qui s'accumulent à grande échelle. La bonne pratique est de toujours valider les sorties critiques et de ne jamais déléguer de décisions sensibles sans supervision humaine.",
  },
  {
    id: 6,
    title: "Docker et Kubernetes : déployer comme un pro",
    author: "Youssef Hamdi",
    date: "8 Avril 2026",
    readTime: "12 min",
    category: "Tech",
    image:
      "https://images.unsplash.com/photo-1605745341112-85968b19335b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    excerpt:
      "Conteneurisez vos applications et orchestrez-les efficacement avec Docker et Kubernetes en production.",
    content:
      "La conteneurisation a transformé la manière dont les équipes développent et déploient leurs applications. Docker, lancé en 2013, a popularisé le concept : empaqueter une application et toutes ses dépendances dans un conteneur portable, qui tourne de façon identique en local, en staging et en production.\n\nUn conteneur Docker, c'est essentiellement un processus isolé qui partage le noyau Linux de la machine hôte. Contrairement à une machine virtuelle, il démarre en quelques secondes et consomme très peu de ressources. Un Dockerfile décrit comment construire l'image : base OS, installation des dépendances, copie du code, commande de lancement.\n\nKubernetes (K8s) entre en jeu quand vous devez gérer des dizaines ou des centaines de conteneurs en production. C'est un orchestrateur : il décide sur quels nœuds faire tourner vos pods, gère le scaling automatique en fonction de la charge, assure le redémarrage des conteneurs qui plantent et déploie les nouvelles versions sans interruption grâce aux rolling updates.\n\nPour démarrer sur Kubernetes sans infrastructure dédiée, les services managés sont idéaux : Amazon EKS, Google GKE ou Azure AKS gèrent le plan de contrôle à votre place. Localement, Minikube ou Kind (Kubernetes in Docker) permettent de s'entraîner sur sa propre machine. Maîtriser kubectl, le client CLI de Kubernetes, est le premier pas indispensable.",
  },
];

export default articlesData;
