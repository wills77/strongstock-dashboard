# Strongstock pour Android

Application Android autonome construite à partir de l'interface web Strongstock. L'interface, les fonctions de gestion et le stockage local restent propres à chaque téléphone.

## Générer l'APK

La compilation de l'APK est automatisée avec GitHub Actions. Depuis l'onglet **Actions**, lancez le workflow **Build Strongstock Android APK**, puis téléchargez l'artefact `Strongstock-Android-APK` une fois terminé.

Pour compiler en local, Node.js, Android Studio et le SDK Android sont requis. Voir les commandes de Capacitor dans la documentation officielle.

Les produits, le compte administrateur et la devise restent enregistrés localement sur ce téléphone et ne sont pas synchronisés avec les autres appareils.