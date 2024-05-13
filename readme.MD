# IZYLEARN

# Installation

installer nvm https://github.com/nvm-sh/nvm?tab=readme-ov-file#installing-and-updating

installer la version lts de node 20 :

- nvm install 20

puis lancer la migration avec nx :

- nx migrate 17
- yarn
- npx nx migrate --run-migration

# dev

pour limiter les ressources pendant le dev un script a été ajouté pour lancer les api sur lesquelles on ne travaille pas directement avec node et pas avec nx

sur le projet izylearn la commande run-all-dev-dist lance le script run-apps.sh (a la racine du projet)

le script build les api utiles mais sur lesquelles on ne travaille pas.

au besoin rajouter (ou supprimer) les commandes pour build et lancer les apis

(la commande pour lancer en || les apis ne fonctionne pas bien avec une boucle. donc pour l'instant c'est un peu archaïque)

# mise à jour
