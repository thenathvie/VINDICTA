# VINDICTA · 0.2.0

GitHub Pages sert index.html à la racine de main. Aucune installation. Le site statique ne collecte aucune adresse. Le logo est dans public/logo.png.

## Plus tard sur Raspberry Pi

Le serveur utilise public/index.html avec formulaire. Node.js 24 ou supérieur, sans dépendance. Lancer `npm start` puis ouvrir http://localhost:3000. Tests avec `npm test`.

Déployer le serveur Node avec un volume persistant. PORT vaut 3000 par défaut. DB_PATH indique le chemin privé du fichier SQLite (par défaut waitlist.sqlite). Ne jamais le publier. GitHub Pages seul ne traite pas les inscriptions. Le serveur stocke les adresses sans envoyer de mail. Aucune donnée Sites reprise automatiquement.

Dans index.html et public/index.html, renseigner la constante instagram sans @ pour afficher le lien. Avant ouverture publique, prévoir les informations de confidentialité et une protection anti-abus.
