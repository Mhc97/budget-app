💰 Budget App

Application web de gestion de budget personnel permettant d'enregistrer, consulter, modifier et supprimer ses dépenses.

Ce projet personnel m'a permis de mettre en pratique le développement Full-Stack, la conception d'une API REST, la gestion d'une base de données relationnelle et la conteneurisation avec Docker.


![Capture d'écran de Budget App](Images/BudgetApp.png)

Interface de l'application Budget App.

🛠️ Technologies utilisées
Partie	Technologies
Backend	Python, FastAPI
ORM	SQLAlchemy
Base de données	PostgreSQL
Frontend	React
Conteneurisation	Docker, Docker Compose
Tests	Pytest
✨ Fonctionnalités
Ajouter une dépense.
Consulter la liste des dépenses.
Modifier une dépense.
Supprimer une dépense.
Organiser les dépenses par catégories.
Communiquer avec une API REST.
Persister les données dans une base de données.
📂 Structure du projet
text
budget-app/
│
├── backend/
│   ├── database.py
│   ├── main.py
│   ├── models.py
│   ├── test_connect_api.py
│   └── test_main.py
│
├── front/
│   ├── public/
│   └── src/
│       └── component/
│
├── images/
│   └── budget-app-screenshot.png
│
├── debug-sessionmaker-muet.mp4
├── docker-compose.yml
├── requirements.txt
├── README.md
└── .gitignore


Arborescence simplifiée présentant les principaux éléments du projet.

🐳 Lancer le projet avec Docker
1. Cloner le dépôt
bash
git clone https://github.com/Mhc97/budget-app.git
cd budget-app

1. Démarrer les services
bash
docker compose up --build -d

1. Consulter les journaux du backend
bash
docker compose logs backend --tail=50

1. Arrêter les services
bash
docker compose down

🧪 Tests automatisés

Les tests automatisés sont réalisés avec Pytest afin de vérifier le fonctionnement des différentes routes de l'API.

bash
pytest -v

Dernier résultat obtenu
text
13 tests collected

13 passed, 1 warning in 1.43s


Les tests couvrent notamment :

La lecture des dépenses.
La création d'une dépense.
La modification complète et partielle.
La suppression d'une dépense.
La gestion des identifiants inexistants ou invalides.
La gestion des routes inexistantes.
🐛 Débogage : un exemple concret

Lors du développement, j'ai rencontré une erreur TypeError liée à la configuration de sessionmaker dans SQLAlchemy.

En analysant le message d'erreur, notamment la suggestion :

text
Did you mean 'autoflush'?


J'ai identifié deux paramètres mal écrits dans la configuration de sessionmaker, puis corrigé la ligne 14 de database.py.

J'ai ensuite relancé les tests avec Pytest pour vérifier la correction.

🎥 Démonstration du débogage

<!-- <video controls src="debug-sessionmaker-muet.mp4" title="Title"></video> -->
[Regarder la vidéo : debug-sessionmaker-muet.mp4](front/debug-sessionmaker-muet.mp4)

Cette expérience m'a permis de progresser dans la lecture des traces d'erreur Python, l'analyse des messages d'exception et le débogage avec SQLAlchemy.

🔧 Difficultés techniques rencontrées
Gestion des connexions à la base de données

J'ai rencontré une erreur PostgreSQL :

text
psycopg.errors.AdminShutdown:
terminating connection due to administrator command


J'ai approfondi la gestion du pool de connexions SQLAlchemy, notamment avec :

python
pool_pre_ping=True


Cette option permet de vérifier qu'une connexion est toujours valide avant de la réutiliser. Si elle ne l'est plus, SQLAlchemy peut écarter cette connexion et en établir une nouvelle.

Conteneurisation

J'ai utilisé Docker Compose pour orchestrer les services du backend et de la base de données.

J'ai également appris à consulter les journaux Docker et à vérifier le fonctionnement de l'API à travers les requêtes HTTP.

🎯 Objectifs pédagogiques
Approfondir Python et FastAPI.
Comprendre le fonctionnement d'une API REST.
Pratiquer SQLAlchemy et PostgreSQL.
Apprendre à utiliser Docker et Docker Compose.
Écrire et exécuter des tests automatisés.
Améliorer mes pratiques Git et ma documentation technique.

Projet personnel réalisé dans le cadre de mon apprentissage du développement Python et Full-Stack.






