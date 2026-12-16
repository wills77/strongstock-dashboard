# Strongstock Desktop

Application Windows installable de Strongstock, basée sur l’interface actuelle. Elle ouvre la page dans une fenêtre Electron native, sans navigateur externe, et embarque les polices et l’icône pour fonctionner hors ligne.

## Installation

Téléchargez `Strongstock Setup 1.0.0.exe`, lancez-le, puis choisissez le dossier d’installation. L’installateur crée les raccourcis du menu Démarrer et du bureau.

La première connexion utilise `gestu` / `gestu123`. Changez le mot de passe depuis le profil administrateur après la première ouverture.

## Générer l’installateur

Prérequis : Node.js 24.

```powershell
npm ci
npm run dist:win
```

Le fichier d’installation est créé dans `dist-installer/`. Le workflow GitHub Actions `Build Windows installer` produit aussi l’installateur comme artefact téléchargeable lors d’une mise à jour de `main`.

## Données et accès

Les produits, préférences et identifiants du compte de démonstration sont enregistrés localement dans le profil Windows de l’utilisateur. Cette version n’a pas de serveur ni de base de données partagée; l’écran de connexion ne sécurise pas des données de production.

