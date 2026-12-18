/* =========================================================
   MEDSHOP — i18n (fr / en / ar) + RTL
   ========================================================= */
(function () {
  'use strict';

  var KEY = 'ms_lang';
  var SUPPORTED = ['fr', 'en', 'ar'];

  var DICT = {
  "fr": {
    "meta": {
      "home": {
        "title": "MEDSHOP — Mode & Accessoires à Rabat",
        "desc": "Boutique à Hay Diour Jamâa, Rabat : vêtements, sneakers, lunettes, casquettes, coques et audio. Livraison offerte au Maroc, paiement à la livraison."
      },
      "app": {
        "title": "Installer l’app — MEDSHOP",
        "desc": "Installez MEDSHOP sur iPhone ou Android : gratuit, plein écran, sans App Store."
      },
      "shop": {
        "title": "Boutique — MEDSHOP",
        "desc": "Vêtements, sneakers, accessoires, lunettes, casquettes, coques et audio. Filtrez par univers, saison, taille et couleur."
      },
      "product": {
        "title": "Produit — MEDSHOP",
        "desc": "Détails, options, couleurs et prix."
      },
      "cart": {
        "title": "Panier — MEDSHOP",
        "desc": "Votre panier MEDSHOP : articles, quantités, code promo et livraison offerte partout au Maroc."
      },
      "wish": {
        "title": "Favoris — MEDSHOP",
        "desc": "Les articles que vous avez enregistrés sur cet appareil — disponibles à la boutique MEDSHOP, Rabat."
      },
      "checkout": {
        "title": "Commande — MEDSHOP",
        "desc": "Finalisez votre commande MEDSHOP : livraison offerte partout au Maroc, paiement à la livraison."
      },
      "account": {
        "title": "Mes commandes — MEDSHOP",
        "desc": "Retrouvez vos commandes et suivez votre livraison avec votre numéro de commande et votre téléphone."
      },
      "track": {
        "title": "Suivre ma commande — MEDSHOP",
        "desc": "Suivez l'état de votre commande avec votre numéro et le téléphone utilisé."
      },
      "legal": {
        "title": "Informations — MEDSHOP",
        "desc": "Confidentialité, conditions générales, livraison, retours et FAQ MEDSHOP."
      },
      "contact": {
        "title": "Contact — MEDSHOP",
        "desc": "Contactez MEDSHOP, Hay Diour Jamâa, Rabat : téléphone, WhatsApp. Lun–Sam, 9h–20h."
      },
      "about": {
        "title": "La boutique — MEDSHOP",
        "desc": "MEDSHOP à Hay Diour Jamâa, Rabat : vêtements homme et femme, chaussures, accessoires, lunettes, casquettes, coques et audio. Infos pratiques et contact."
      },
      "reviews": {
        "title": "Avis clients — MEDSHOP",
        "desc": "Les avis enregistrés sur cet appareil et le formulaire pour ajouter le vôtre."
      },
      "request": {
        "title": "Demande de produit — MEDSHOP",
        "desc": "Vous cherchez une pièce précise ? Décrivez-la : taille, couleur, budget."
      },
      "nf": {
        "title": "Page introuvable — MEDSHOP",
        "desc": "Cette page n'existe pas. Retrouvez la boutique MEDSHOP : vêtements, sneakers, accessoires, lunettes, casquettes, coques et audio."
      }
    },
    "nf": {
      "kicker": "Erreur 404",
      "title": "Cette page n'existe pas.",
      "text": "Le lien est peut-être ancien ou mal orthographié. La boutique, elle, est toujours là.",
      "home": "Retour à l'accueil",
      "shop": "Voir la boutique"
    },
    "brand": {
      "tagline": "Shop Smart · Live Better"
    },
    "nav": {
      "home": "Accueil",
      "homme": "Vêtements Homme",
      "femme": "Vêtements Femme",
      "shoes": "Chaussures",
      "acc": "Accessoires",
      "new": "Nouveautés",
      "account": "Mes commandes",
      "wish": "Favoris",
      "lunettes": "Lunettes",
      "caps": "Casquettes"
    },
    "common": {
      "search": "Rechercher",
      "searchLabel": "Rechercher",
      "searchPh": "Robe, sneaker, lunettes, casque…",
      "close": "Fermer",
      "addToCart": "Ajouter au panier",
      "quickView": "Aperçu rapide",
      "details": "Détails",
      "remove": "Retirer",
      "subtotal": "Sous-total",
      "shipping": "Livraison",
      "free": "Offerte",
      "total": "Total",
      "size": "Taille",
      "model": "Modèle",
      "option": "Option",
      "color": "Couleur",
      "qty": "Quantité",
      "reviews": "{n} avis",
      "rating": "{r}",
      "seeAll": "Tout voir",
      "discover": "Découvrir",
      "shopNow": "Shop now",
      "loading": "Chargement…",
      "newBadge": "Nouveau",
      "freeShipNote": "Livraison offerte partout au Maroc · Paiement à la livraison",
      "secureNote": "Livraison offerte · Paiement à la livraison",
      "sizeGuide": "Guide des tailles",
      "cityPick": "Choisir une ville ou commune",
      "citySearch": "Rechercher une ville ou commune…",
      "cities": "communes",
      "cityAll": "Toutes",
      "cityUrban": "Ville",
      "cityRural": "Commune rurale",
      "cityUrbanP": "villes",
      "cityRuralP": "communes rurales",
      "cityMore": "Afficher plus",
      "cityNone": "Aucune commune trouvée",
      "langLabel": "Langue"
    },
    "wa": {
      "cta": "Commander sur WhatsApp",
      "hello": "Bonjour MEDSHOP 👋",
      "order": "Bonjour MEDSHOP 👋 Je souhaite commander : {name} — {price}{variant}. {url}",
      "contact": "Bonjour MEDSHOP 👋 J’ai une question :"
    },
    "drawer": {
      "title": "Panier",
      "empty": "Votre panier est vide.",
      "discover": "Découvrir la boutique",
      "checkout": "Commander",
      "viewCart": "Voir le panier",
      "note": "Livraison offerte partout au Maroc · Paiement à la livraison"
    },
    "wish": {
      "crumb": "Favoris",
      "title": "Vos favoris",
      "sub": "Les pièces que vous gardez à l'œil.",
      "results": "Pièces enregistrées",
      "emptyTitle": "Aucun favori",
      "emptyText": "Cliquez sur le cœur d'une pièce pour la retrouver ici.",
      "btn": "Découvrir la boutique"
    },
    "search": {
      "none": "Aucun résultat pour « {q} »."
    },
    "toast": {
      "added": "{name} · ajouté au panier",
      "wishAdd": "Ajouté aux favoris",
      "wishRemove": "Retiré des favoris",
      "promoOk": "Code MED10 appliqué — −10 % sur le sous-total",
      "promoBad": "Code invalide",
      "promoRemoved": "Code promo retiré",
      "required": "Merci de compléter les champs requis",
      "logout": "Déconnecté",
      "welcome": "Bienvenue",
      "accountCreated": "Compte créé",
      "orderNotFound": "Commande introuvable",
      "sent": "Message envoyé — nous vous répondrons pendant les heures d’ouverture"
    },
    "pwa": {
      "install": "Installer l'app",
      "title": "MEDSHOP sur votre téléphone",
      "text": "Ajoutez MEDSHOP à votre écran d'accueil : ouverture en un tap, plein écran, comme une application.",
      "iosTitle": "Installer sur iPhone",
      "ios1": "Ouvrez cette page dans Safari.",
      "ios2": "Touchez Partager (le carré avec la flèche).",
      "ios3": "Choisissez « Sur l’écran d’accueil », puis « Ajouter ».",
      "hint": "Ouvrez le menu du navigateur, puis « Installer l’application » ou « Ajouter à l’écran d’accueil ».",
      "apk": "Android : télécharger l’APK (1,1 Mo)",
      "ok": "Compris",
      "later": "Plus tard",
      "installed": "Application installée"
    },
    "app": {
      "kicker": "Application MEDSHOP",
      "crumb": "Application",
      "title": "Installez l’app,<br>gardez la boutique à portée.",
      "sub": "Deux façons d’avoir MEDSHOP sur votre téléphone — les deux gratuites.",
      "link": "Installer l’app",
      "iosKicker": "iPhone & iPad",
      "iosBadge": "Safari · gratuit",
      "iosTitle": "Sans App Store",
      "iosText": "Ajoutez MEDSHOP à votre écran d’accueil : elle s’ouvre en plein écran, comme une vraie application.",
      "ios1": "Ouvrez cette page dans Safari.",
      "ios2": "Touchez Partager (le carré avec la flèche).",
      "ios3": "Choisissez « Sur l’écran d’accueil », puis « Ajouter ».",
      "iosNote": "L’APK est un fichier Android : iOS ne peut pas l’installer.",
      "openSite": "Ouvrir la boutique",
      "androidBadge": "Chrome · gratuit",
      "androidTitle": "Installer sur Android",
      "androidText": "Installez l’app directement depuis Chrome — ou téléchargez le fichier APK si vous préférez.",
      "installBtn": "Installer l’application",
      "installMeta": "Sans fichier · plein écran · mises à jour automatiques",
      "installHint": "Ouvrez le menu ⋮ de Chrome, puis « Installer l’application » (ou « Ajouter à l’écran d’accueil »).",
      "or": "ou",
      "apkBtn": "Télécharger l’APK (1,1 Mo)",
      "apkMeta": "Fichier APK signé",
      "and1": "Téléchargez le fichier APK.",
      "and2": "Ouvrez-le depuis les notifications ou « Téléchargements ».",
      "and3": "Autorisez l’installation si demandé, puis touchez « Installer ».",
      "qrKicker": "Depuis un ordinateur",
      "qrTitle": "Scannez, c’est tout",
      "qrText": "Ouvrez l’appareil photo du téléphone et scannez le code correspondant.",
      "qrSite": "Page d’installation",
      "qrApk": "Fichier APK",
      "note": "L’application affiche le site en direct : une connexion est nécessaire. Les pages déjà visitées restent disponibles hors-ligne."
    },
    "footer": {
      "about": "Boutique à Hay Diour Jamâa, Rabat. Vêtements homme et femme, sneakers, accessoires, lunettes, casquettes, coques et audio. Livraison offerte partout au Maroc, paiement à la livraison.",
      "shop": "Univers",
      "help": "Aide",
      "house": "La boutique",
      "homme": "Vêtements Homme",
      "femme": "Vêtements Femme",
      "shoes": "Chaussures",
      "acc": "Accessoires",
      "contact": "Contact",
      "reviews": "Avis clients",
      "request": "Demande de produit",
      "faq": "FAQ",
      "shipping": "Livraison",
      "returns": "Retours & échanges",
      "track": "Suivre ma commande",
      "aboutLink": "À propos",
      "newLink": "Nouveautés",
      "account": "Mes commandes",
      "privacy": "Confidentialité",
      "terms": "Conditions générales",
      "rights": "© {year} MEDSHOP — Tous droits réservés",
      "city": "Hay Diour Jamâa, Rabat · Maroc",
      "cod": "Paiement à la livraison",
      "map": "Voir sur la carte",
      "lunettes": "Lunettes",
      "caps": "Casquettes",
      "coques": "Coques",
      "audio": "Audio"
    },
    "home": {
      "kicker": "Boutique — Rabat",
      "title": "ELEVATE<br>YOUR <em>STYLE</em>",
      "heroText": "Vêtements, sneakers, accessoires, lunettes, casquettes, coques et audio — à découvrir sur le site et à la boutique, Hay Diour Jamâa, Rabat.",
      "shopMen": "Vêtements Homme",
      "shopWomen": "Vêtements Femme",
      "scroll": "Défiler",
      "usp1t": "Livraison offerte",
      "usp1s": "Partout au Maroc",
      "usp2t": "Paiement à la livraison",
      "usp2s": "Aucun paiement en ligne",
      "usp3t": "Commande par WhatsApp",
      "usp3s": "ou directement sur le site",
      "usp4t": "Service client",
      "usp4s": "Lun–Sam, 9h — 20h",
      "s1kicker": "01 — Nouveautés",
      "s1title": "Le nouvel arrivage",
      "sneakKicker": "Sneakers — Sélection",
      "sneakTitle": "Le prix, en image",
      "sneakAll": "Tous les sneakers",
      "s4kicker": "02 — Sélection",
      "s4title": "Le détail qui signe",
      "storyKicker": "La boutique",
      "storyTitle": "MEDSHOP, à Rabat.",
      "storyP1": "MEDSHOP est une boutique située à Hay Diour Jamâa, Rabat. Vêtements homme et femme, sneakers, accessoires, lunettes, casquettes, coques et audio : le catalogue et les prix en dirhams sont en ligne.",
      "storyP2": "Commande directe sur le site ou par WhatsApp, livraison offerte partout au Maroc et paiement à la livraison. Une question ? Écrivez-nous au +212 658 905 255.",
      "storyBtn": "La boutique",
      "s6kicker": "03 — Votre avis",
      "s6title": "Ce que vous en pensez"
    },
    "cats": {
      "homme": {
        "kicker": "VÊTEMENTS HOMME",
        "title": "Vêtements Homme",
        "text": "T-shirts et maillots de bain."
      },
      "femme": {
        "kicker": "VÊTEMENTS FEMME",
        "title": "Vêtements Femme",
        "text": "Robes, ensembles, chemises et mailles."
      },
      "shoes": {
        "kicker": "CHAUSSURES",
        "title": "Chaussures",
        "text": "Sneakers homme et femme, du 39 au 43."
      },
      "accessories": {
        "kicker": "ACCESSOIRES",
        "title": "Accessoires",
        "text": "Bracelets et montres."
      },
      "lunettes": {
        "kicker": "LUNETTES",
        "title": "Lunettes",
        "text": "Montures carrées, cat-eye et rectangulaires."
      },
      "casquettes": {
        "kicker": "CASQUETTES",
        "title": "Casquettes",
        "text": "Snapbacks, casquettes à visière plate et bob."
      },
      "coques": {
        "kicker": "COQUES",
        "title": "Coques",
        "text": "Coques pour Xiaomi, Oppo, Samsung et iPhone."
      },
      "audio": {
        "kicker": "AUDIO",
        "title": "Audio",
        "text": "Écouteurs sans fil et casques."
      }
    },
    "shop": {
      "crumb": "Boutique",
      "title": "La boutique",
      "results": "Produits",
      "sub": "Homme, femme, chaussures, accessoires, lunettes, casquettes, coques et audio. Les vêtements se filtrent par saison.",
      "season": "Saison",
      "allSeasons": "Toutes les saisons",
      "filters": "Filtres",
      "sortRating": "Mieux notés",
      "sortNew": "Nouveautés",
      "collection": "Univers",
      "reset": "Réinitialiser",
      "count": "{n} article(s)",
      "empty": "Aucun article ne correspond à ces filtres.",
      "clear": "Tout effacer",
      "tagPrefix": "Tag : {t}",
      "searchTitle": "Recherche",
      "searchSub": "Résultats pour « {q} »",
      "titleHomme": "Vêtements Homme",
      "titleFemme": "Vêtements Femme",
      "titleShoes": "Chaussures",
      "titleAcc": "Accessoires",
      "subHomme": "T-shirts et maillots de bain.",
      "subFemme": "Robes, ensembles, chemises et mailles.",
      "subShoes": "Sneakers homme et femme — tailles 39 à 43.",
      "subAcc": "Bracelets et montres.",
      "tagNew": "Nouveautés",
      "tagSub": "Les derniers articles ajoutés à la boutique.",
      "titleLunettes": "Lunettes",
      "subLunettes": "Lunettes de soleil — montures carrées, cat-eye et rectangulaires.",
      "titleCasquettes": "Casquettes",
      "subCasquettes": "Snapbacks, casquettes à visière plate et bob.",
      "titleCoques": "Coques",
      "subCoques": "Coques pour Xiaomi, Oppo, Samsung et iPhone.",
      "titleAudio": "Audio",
      "subAudio": "Écouteurs sans fil et casques."
    },
    "pd": {
      "details": "Informations produit",
      "detailsBody": "Pour toute question sur la matière, la coupe ou l'entretien de ce produit, écrivez-nous sur WhatsApp au +212 658 905 255 avant de commander.",
      "detailsAcc": "Pour connaître la matière exacte ou les dimensions de cet accessoire, écrivez-nous sur WhatsApp au +212 658 905 255.",
      "detailsTech": "Pour toute question technique sur ce produit, écrivez-nous sur WhatsApp au +212 658 905 255.",
      "detailsSport": "Choisissez votre taille habituelle. En cas de doute, consultez le guide des tailles ou écrivez-nous sur WhatsApp au +212 658 905 255.",
      "shipping": "Livraison",
      "shippingBody": "Livraison offerte partout au Maroc, paiement à la livraison. Nous vous contactons par téléphone ou WhatsApp pour confirmer la commande et le délai de livraison.",
      "returns": "Retours",
      "returnsBody": "Pour un retour ou un échange, contactez-nous sur WhatsApp au +212 658 905 255 avec votre numéro de commande avant de renvoyer l'article.",
      "relatedKicker": "Vous aimerez aussi",
      "relatedTitle": "Complétez votre sélection",
      "all": "Toute la boutique",
      "reviewsN": "{n} avis",
      "home": "Accueil"
    },
    "cart": {
      "crumb": "Panier",
      "title": "Votre panier",
      "emptyTitle": "Votre panier est vide",
      "emptyText": "Les pièces que vous ajoutez apparaîtront ici.",
      "discover": "Découvrir la boutique",
      "summary": "Récapitulatif",
      "promo": "Code promo",
      "promoBtn": "OK",
      "order": "Passer la commande",
      "discount": "Réduction MED10 (−10 %)",
      "promoOn": "Code MED10 appliqué",
      "promoOff": "Retirer",
      "secure": "Livraison offerte · Paiement à la livraison",
      "continue": "← Continuer mes achats"
    },
    "co": {
      "crumb": "Commande",
      "title": "Finaliser la commande",
      "sub": "Commandez en quelques étapes. Livraison offerte partout au Maroc.",
      "step1": "01 · Livraison",
      "step2": "02 · Paiement",
      "step3": "03 · Confirmation",
      "address": "Adresse de livraison",
      "first": "Prénom *",
      "last": "Nom *",
      "email": "E-mail *",
      "emailOpt": "E-mail (optionnel)",
      "phone": "Téléphone / WhatsApp *",
      "addressLbl": "Adresse *",
      "address2": "Complément d'adresse (optionnel)",
      "notes": "Notes (optionnel)",
      "notesPh": "Ex. : appelez-moi après 18h",
      "city": "Ville / Commune *",
      "zip": "Code postal",
      "country": "Pays",
      "next": "Continuer",
      "backCart": "Retour au panier",
      "pay": "Paiement",
      "card": "Carte bancaire",
      "cod": "Paiement à la livraison",
      "transfer": "Virement bancaire",
      "cardNum": "Numéro de carte",
      "exp": "Expiration",
      "cvc": "CVC",
      "demo": "",
      "back": "Retour",
      "payNow": "Confirmer la commande",
      "codTitle": "Paiement à la livraison",
      "codNote": "",
      "confirmNote": "Nous vous contactons pour confirmer",
      "confirmSub": "Aucun paiement maintenant. Livraison offerte partout au Maroc.",
      "confirm": "Confirmer la commande",
      "sending": "Envoi…",
      "retry": "Réessayer",
      "saveFail": "La commande n'a pas pu être envoyée. Vérifiez votre connexion puis réessayez — votre panier est conservé.",
      "orderTitle": "Votre commande",
      "freeFrom": "Offerte",
      "discount": "Réduction MED10 (−10 %)",
      "note": "Livraison offerte · Paiement à la livraison · Service client Lun–Sam, 9h–20h",
      "okKicker": "Commande reçue",
      "okTitle": "Merci, {name}.",
      "okText": "Nous vous contacterons au {phone} pour confirmer la livraison.",
      "track": "Suivre ma commande",
      "continue": "Continuer mes achats",
      "emptyTitle": "Panier vide",
      "emptyText": "Ajoutez une pièce avant de passer commande.",
      "shop": "Voir la boutique",
      "countries": [
        "Maroc"
      ]
    },
    "acc": {
      "crumb": "Mes commandes",
      "title": "Mes commandes",
      "sub": "Retrouvez vos commandes et suivez votre livraison.",
      "local": "Commandes enregistrées sur cet appareil",
      "lookupTitle": "Retrouver une commande",
      "lookupSub": "Entrez votre numéro de commande et le téléphone utilisé lors de la commande.",
      "no": "Numéro de commande",
      "phone": "Téléphone / WhatsApp",
      "lookupBtn": "Retrouver ma commande",
      "lookupNotFound": "Commande introuvable. Vérifiez le numéro et le téléphone.",
      "lookupFail": "Connexion impossible. Vérifiez votre réseau puis réessayez.",
      "lookupHint": "Le téléphone sert uniquement à vérifier que la commande vous appartient.",
      "orders": "Mes commandes",
      "order": "Commande",
      "items": "{n} article(s)",
      "track": "Suivre",
      "none": "Aucune commande enregistrée sur cet appareil.",
      "discover": "Découvrir la boutique",
      "status": "Statut",
      "total": "Total"
    },
    "tr": {
      "crumb": "Suivi",
      "title": "Suivre ma commande",
      "sub": "Entrez votre numéro de commande et le téléphone utilisé pour la commande.",
      "no": "Numéro de commande",
      "phone": "Téléphone / WhatsApp",
      "btn": "Suivre",
      "hint": "Ces informations servent uniquement à retrouver votre commande.",
      "checking": "Recherche…",
      "notFound": "Commande introuvable. Vérifiez le numéro et le téléphone.",
      "fail": "Connexion impossible. Vérifiez votre réseau puis réessayez.",
      "s1": "Commande reçue",
      "s2": "En préparation",
      "s3": "Expédiée",
      "s4": "Livrée",
      "new": "Commande reçue",
      "preparing": "En préparation",
      "shipped": "Expédiée",
      "delivered": "Livrée",
      "cancelled": "Annulée",
      "cancelledNote": "Cette commande a été annulée. Contactez-nous sur WhatsApp pour toute question.",
      "done": "Complété",
      "todo": "À venir",
      "myOrders": "Mes commandes",
      "contact": "Contacter le service client"
    },
    "ct": {
      "crumb": "Contact",
      "title": "Parlons-en.",
      "sub": "Une question sur une taille, une commande ou un retour ? Écrivez-nous : nous répondons pendant les heures d’ouverture (Lun–Sam, 9h–20h).",
      "formTitle": "Écrivez-nous",
      "name": "Nom",
      "phone": "Téléphone / WhatsApp (optionnel)",
      "email": "E-mail (optionnel)",
      "subject": "Sujet",
      "message": "Message",
      "send": "Envoyer",
      "subj1": "Question sur une commande",
      "subj2": "Conseil produit",
      "subj3": "Retour / échange",
      "subj4": "Partenariat",
      "subj5": "Autre",
      "store": "La boutique",
      "addr": "Hay Diour Jamâa, Rabat — Maroc<br>Lun–Sam · 9h — 20h<br><a href=\"https://maps.google.com/?q=Hay+Diour+Jam%C3%A2a+Rabat+Morocco\" target=\"_blank\" rel=\"noopener\">Voir sur Google Maps</a>",
      "service": "Service client",
      "serviceBody": "<a href=\"tel:+212658905255\">+212 658 905 255</a> · <a href=\"https://wa.me/212658905255\" target=\"_blank\" rel=\"noopener\">WhatsApp</a><br><a href=\"tel:+212656222260\">+212 656 222 260</a> · <a href=\"https://wa.me/212656222260\" target=\"_blank\" rel=\"noopener\">WhatsApp</a><br>Lun–Sam · 9h–20h.",
      "socialTitle": "Réseaux sociaux",
      "imgAlt": "Boutique MEDSHOP"
    },
    "ab": {
      "crumb": "La boutique",
      "kicker": "Rabat — Hay Diour Jamâa",
      "title": "La boutique MEDSHOP,<br>à Rabat.",
      "sub": "Vêtements homme et femme, sneakers, accessoires, lunettes, casquettes, coques et audio. Une boutique à Hay Diour Jamâa, Rabat, et un catalogue en ligne avec paiement à la livraison.",
      "originKicker": "01 — La boutique",
      "originTitle": "Hay Diour Jamâa, Rabat",
      "originP1": "MEDSHOP est une boutique située à Hay Diour Jamâa, Rabat. On y trouve des vêtements homme et femme, des sneakers, des accessoires, des lunettes, des casquettes, des coques et de l'audio, également présentés sur cette boutique en ligne.",
      "originP2": "Pour toute question sur un produit, une taille ou une commande, contactez-nous au +212 658 905 255 ou au +212 656 222 260, par appel ou WhatsApp, du lundi au samedi de 9h à 20h.",
      "valKicker": "02 — Infos pratiques",
      "valTitle": "Ce qui est clair dès le départ",
      "val1b": "Livraison offerte",
      "val1p": "Partout au Maroc.",
      "val2b": "Paiement à la livraison",
      "val2p": "Aucun paiement en ligne : vous réglez à la réception de votre commande.",
      "val3b": "Prix en dirhams",
      "val3p": "Les prix affichés sont en DH.",
      "val4b": "Contact direct",
      "val4p": "Par téléphone ou WhatsApp, du lundi au samedi, de 9h à 20h.",
      "wardKicker": "03 — Nos univers",
      "wardTitle": "Huit univers",
      "wardP1": "<b>Homme.</b> T-shirts et maillots de bain.",
      "wardP2": "<b>Femme.</b> Robes, ensembles, chemises et mailles.",
      "wardP3": "<b>Chaussures.</b> Sneakers ASICS et CHAORI, tailles 39 à 43.",
      "wardP4": "<b>Accessoires.</b> Bracelets et montres.",
      "wardBtn": "Voir la boutique",
      "newsKicker": "Nous contacter",
      "newsTitle": "Une question ?",
      "newsText": "Hay Diour Jamâa, Rabat — Maroc · Lun–Sam, 9h–20h",
      "newsBtn": "Nous contacter",
      "imgAlt": "Ensemble MEDSHOP",
      "imgAlt2": "Silhouette MEDSHOP",
      "wardP5": "<b>Lunettes.</b> Montures carrées, cat-eye et rectangulaires.",
      "wardP6": "<b>Casquettes.</b> Snapbacks, casquettes à visière plate et bob.",
      "wardP7": "<b>Coques.</b> Coques pour Xiaomi, Oppo, Samsung et iPhone.",
      "wardP8": "<b>Audio.</b> Écouteurs sans fil et casques."
    },
    "reviews": {
      "crumb": "Avis clients",
      "title": "Vos avis, sans filtre.",
      "sub": "Les avis enregistrés sur cet appareil. Ajoutez le vôtre — il s'affiche immédiatement.",
      "listKicker": "Avis sur cet appareil",
      "listTitle": "Vos avis",
      "formKicker": "Votre expérience",
      "formTitle": "Ajouter un avis",
      "name": "Prénom",
      "city": "Ville",
      "rating": "Note",
      "product": "Produit",
      "text": "Votre avis",
      "send": "Publier mon avis",
      "any": "Un produit en particulier",
      "choose": "Choisir un produit",
      "hint": "Votre avis est conservé uniquement sur cet appareil.",
      "thanks": "Merci — votre avis est enregistré sur cet appareil.",
      "none": "Aucun avis pour le moment.",
      "verified": "Avis local",
      "count": "{n} avis",
      "productTitle": "Avis sur ce produit",
      "first": "Soyez le premier à donner votre avis."
    },
    "request": {
      "crumb": "Demande de produit",
      "title": "Vous cherchez une pièce ?",
      "sub": "Décrivez le produit que vous cherchez : taille, couleur, budget. Nous vous répondons pendant les heures d’ouverture (Lun–Sam, 9h–20h).",
      "formTitle": "Décrivez votre demande",
      "name": "Nom",
      "email": "E-mail",
      "phone": "Téléphone / WhatsApp",
      "category": "Catégorie",
      "budget": "Budget (DH)",
      "product": "Le produit recherché",
      "details": "Détails (taille, couleur, marque…)",
      "send": "Envoyer ma demande",
      "hint": "Aucun engagement. Réponse pendant les heures d’ouverture (Lun–Sam, 9h–20h).",
      "thanks": "Demande envoyée — nous vous répondrons pendant les heures d’ouverture.",
      "any": "Toutes catégories",
      "saveFail": "La demande n'a pas pu être envoyée. Vérifiez votre connexion puis réessayez.",
      "contactHint": "Téléphone/WhatsApp ou e-mail : au moins un moyen de vous répondre.",
      "contactNeeded": "Indiquez un téléphone/WhatsApp ou un e-mail pour que nous puissions vous répondre."
    },
    "legal": {
      "crumb": "Informations",
      "cityData": "Liste des villes et communes : Haut-Commissariat au Plan (HCP), RGPH 2024 — via le jeu de données ouvert morocco-communes (CC BY 4.0).",
      "privacy": {
        "title": "Politique de confidentialité",
        "body": "<p>MEDSHOP collecte les données nécessaires au traitement de vos commandes : nom, téléphone, adresse de livraison, ville et contenu de la commande.</p><h2>Où vont vos données</h2><p>Les commandes, demandes de produit et messages sont enregistrés dans une base en ligne (MantleDB). Une alerte contenant votre nom, téléphone, ville, articles et montant est envoyée au commerçant via le service de notifications ntfy.sh. Les compteurs de visites sont publics (Abacus). La ville et le pays approximatifs des visiteurs sont déduits de l’adresse IP via ipwho.is. Les polices d’écriture sont chargées depuis Google Fonts. Ces services sont hébergés hors du Maroc.</p><h2>Vos données</h2><p>Elles ne sont jamais revendues. Pour demander leur accès, leur correction ou leur suppression, contactez-nous sur WhatsApp au +212 658 905 255 avec votre numéro de commande.</p><h2>Stockage local</h2><p>Le panier, la langue, les favoris, les avis rédigés sur cet appareil et un identifiant technique de visite sont enregistrés dans votre navigateur. Les statistiques de visite enregistrent le type d’appareil, le navigateur, les pages consultées, la provenance et la ville/pays approximatifs — sans nom ni numéro de téléphone.</p><h2>Vos droits</h2><p>Conformément à la loi marocaine 09-08 relative à la protection des données personnelles, vous disposez d’un droit d’accès, de rectification, d’opposition et de suppression.</p><p>Demande via WhatsApp : +212 658 905 255 — MEDSHOP, Hay Diour Jamâa, Rabat, Maroc.</p>"
      },
      "terms": {
        "title": "Conditions générales de vente",
        "body": "<p>Les présentes conditions régissent toute commande passée sur la boutique en ligne MEDSHOP.</p><h2>Vendeur</h2><p>MEDSHOP — Hay Diour Jamâa, Rabat, Maroc. Contact : +212 658 905 255 / +212 656 222 260 (appel ou WhatsApp).</p><h2>Prix</h2><p>Les prix sont indiqués en dirhams marocains (DH). La livraison est offerte partout au Maroc.</p><h2>Commandes</h2><p>Toute commande vaut acceptation des présentes conditions. Nous vous contactons par téléphone ou WhatsApp pour la confirmer.</p><h2>Paiement</h2><p>Aucun paiement en ligne : le règlement se fait à la livraison, après confirmation de la commande.</p><h2>Produits</h2><p>Les photographies illustrent les produits ; de légères variations de teinte peuvent exister.</p>"
      },
      "shipping": {
        "title": "Livraison",
        "body": "<p>La livraison est <b>offerte partout au Maroc</b>.</p><h2>Confirmation</h2><p>Après votre commande, nous vous contactons par téléphone ou WhatsApp pour la confirmer et vous indiquer le délai de livraison.</p><h2>Paiement</h2><p>Le règlement se fait à la livraison. Aucun paiement en ligne n’est demandé.</p><h2>Suivi</h2><p>Vous pouvez suivre votre commande sur la page « Suivre ma commande » avec votre numéro MS-XXXXXX et le téléphone utilisé, ou nous écrire sur WhatsApp au +212 658 905 255.</p><h2>Hors du Maroc</h2><p>Pour toute demande de livraison hors du Maroc, contactez-nous sur WhatsApp au +212 658 905 255.</p>"
      },
      "returns": {
        "title": "Retours & échanges",
        "body": "<p>Pour un retour ou un échange, contactez-nous sur WhatsApp au +212 658 905 255 avec votre numéro de commande <b>avant</b> de renvoyer l’article.</p><h2>Conditions</h2><p>Les conditions applicables (délai, état de l’article, frais éventuels) vous seront confirmées par notre service client au moment de votre demande.</p>"
      },
      "size": {
        "title": "Guide des tailles",
        "body": "<p>Mesures indicatives, à prendre à plat ou autour du corps. Entre deux tailles, choisissez la plus grande.</p><h2>Chaussures (EU)</h2><ul><li>39 — pied 24,5 cm</li><li>40 — pied 25,2 cm</li><li>41 — pied 25,8 cm</li><li>42 — pied 26,5 cm</li><li>43 — pied 27,2 cm</li><li>44 — pied 27,8 cm</li><li>45 — pied 28,5 cm</li></ul><h2>Vêtements</h2><ul><li>S — poitrine 86–91 cm</li><li>M — poitrine 91–97 cm</li><li>L — poitrine 97–102 cm</li><li>XL — poitrine 102–107 cm</li></ul><p>Une hésitation ? Écrivez-nous sur WhatsApp au +212 658 905 255 avec votre taille habituelle : nous vous conseillons.</p>"
      },
      "faq": {
        "title": "Questions fréquentes",
        "body": "<h2>Comment choisir ma taille ?</h2><p>Chaque fiche produit indique les tailles disponibles. Consultez le guide des tailles ; en cas de doute, écrivez-nous sur WhatsApp au +212 658 905 255.</p><h2>Puis-je payer à la livraison ?</h2><p>Oui, partout au Maroc. Aucun paiement en ligne n’est demandé.</p><h2>Comment suivre ma commande ?</h2><p>Sur la page « Suivre ma commande », avec votre numéro MS-XXXXXX et le téléphone utilisé.</p><h2>Livrez-vous hors du Maroc ?</h2><p>La livraison est offerte partout au Maroc. Pour une demande hors du Maroc, contactez-nous sur WhatsApp.</p><h2>Comment vous contacter ?</h2><p>Par téléphone ou WhatsApp au +212 658 905 255 ou +212 656 222 260, du lundi au samedi de 9h à 20h.</p>"
      }
    }
  },
  "en": {
    "meta": {
      "home": {
        "title": "MEDSHOP — Fashion & Accessories in Rabat",
        "desc": "Store in Hay Diour Jamâa, Rabat: clothing, sneakers, sunglasses, caps, phone cases and audio. Free delivery across Morocco, cash on delivery."
      },
      "app": {
        "title": "Install the app — MEDSHOP",
        "desc": "Install MEDSHOP on iPhone or Android: free, full screen, no app store."
      },
      "shop": {
        "title": "Shop — MEDSHOP",
        "desc": "Clothing, sneakers, accessories, sunglasses, caps, phone cases and audio. Filter by world, season, size and colour."
      },
      "product": {
        "title": "Product — MEDSHOP",
        "desc": "Details, options, colours and price."
      },
      "cart": {
        "title": "Cart — MEDSHOP",
        "desc": "Your MEDSHOP cart: items, quantities, promo code and free delivery across Morocco."
      },
      "wish": {
        "title": "Wishlist — MEDSHOP",
        "desc": "The items you saved on this device — available at the MEDSHOP store in Rabat."
      },
      "checkout": {
        "title": "Checkout — MEDSHOP",
        "desc": "Complete your MEDSHOP order: free delivery across Morocco, cash on delivery."
      },
      "account": {
        "title": "My orders — MEDSHOP",
        "desc": "Find your orders and track delivery with your order number and phone."
      },
      "track": {
        "title": "Track my order — MEDSHOP",
        "desc": "Track your order with your order number and the phone used to order."
      },
      "legal": {
        "title": "Information — MEDSHOP",
        "desc": "Privacy, terms, delivery, returns and FAQ — MEDSHOP."
      },
      "contact": {
        "title": "Contact — MEDSHOP",
        "desc": "Contact MEDSHOP, Hay Diour Jamâa, Rabat: phone, WhatsApp. Mon–Sat, 9am–8pm."
      },
      "about": {
        "title": "The store — MEDSHOP",
        "desc": "MEDSHOP in Hay Diour Jamâa, Rabat: men's and women's clothing, shoes, accessories, sunglasses, caps, phone cases and audio. Practical info and contact."
      },
      "reviews": {
        "title": "Reviews — MEDSHOP",
        "desc": "Reviews saved on this device and the form to add yours."
      },
      "request": {
        "title": "Product request — MEDSHOP",
        "desc": "Looking for a specific piece? Describe it: size, colour, budget."
      },
      "nf": {
        "title": "Page not found — MEDSHOP",
        "desc": "This page does not exist. Find the MEDSHOP store: clothing, sneakers, accessories, sunglasses, caps, phone cases and audio."
      }
    },
    "nf": {
      "kicker": "404 error",
      "title": "This page does not exist.",
      "text": "The link may be old or misspelled. The store is still here.",
      "home": "Back home",
      "shop": "See the shop"
    },
    "brand": {
      "tagline": "Shop Smart · Live Better"
    },
    "nav": {
      "home": "Home",
      "homme": "Men's Clothing",
      "femme": "Women's Clothing",
      "shoes": "Shoes",
      "acc": "Accessories",
      "new": "New In",
      "account": "My orders",
      "wish": "Wishlist",
      "lunettes": "Sunglasses",
      "caps": "Caps"
    },
    "common": {
      "search": "Search",
      "searchLabel": "Search",
      "searchPh": "Dress, sneaker, sunglasses, headphones…",
      "close": "Close",
      "addToCart": "Add to cart",
      "quickView": "Quick view",
      "details": "Details",
      "remove": "Remove",
      "subtotal": "Subtotal",
      "shipping": "Shipping",
      "free": "Free",
      "total": "Total",
      "size": "Size",
      "model": "Model",
      "option": "Option",
      "color": "Colour",
      "qty": "Quantity",
      "reviews": "{n} reviews",
      "rating": "{r}",
      "seeAll": "See all",
      "discover": "Discover",
      "shopNow": "Shop now",
      "loading": "Loading…",
      "newBadge": "New",
      "freeShipNote": "Free delivery across Morocco · Cash on delivery",
      "secureNote": "Free delivery · Cash on delivery",
      "sizeGuide": "Size guide",
      "cityPick": "Choose a city or commune",
      "citySearch": "Search a city or commune…",
      "cities": "communes",
      "cityAll": "All",
      "cityUrban": "City",
      "cityRural": "Rural commune",
      "cityUrbanP": "cities",
      "cityRuralP": "rural communes",
      "cityMore": "Show more",
      "cityNone": "No commune found",
      "langLabel": "Language"
    },
    "wa": {
      "cta": "Order on WhatsApp",
      "hello": "Hello MEDSHOP 👋",
      "order": "Hello MEDSHOP 👋 I would like to order: {name} — {price}{variant}. {url}",
      "contact": "Hello MEDSHOP 👋 I have a question:"
    },
    "drawer": {
      "title": "Cart",
      "empty": "Your cart is empty.",
      "discover": "Discover the store",
      "checkout": "Checkout",
      "viewCart": "View cart",
      "note": "Free delivery across Morocco · Cash on delivery"
    },
    "wish": {
      "crumb": "Wishlist",
      "title": "Your wishlist",
      "sub": "The pieces you keep an eye on.",
      "results": "Saved items",
      "emptyTitle": "No favourites yet",
      "emptyText": "Tap the heart on a piece to find it here.",
      "btn": "Discover the store"
    },
    "search": {
      "none": "No results for “{q}”."
    },
    "toast": {
      "added": "{name} · added to cart",
      "wishAdd": "Added to wishlist",
      "wishRemove": "Removed from wishlist",
      "promoOk": "Code MED10 applied — −10% off the subtotal",
      "promoBad": "Invalid code",
      "promoRemoved": "Promo code removed",
      "required": "Please complete the required fields",
      "logout": "Signed out",
      "welcome": "Welcome",
      "accountCreated": "Account created",
      "orderNotFound": "Order not found",
      "sent": "Message sent — we will reply during opening hours"
    },
    "pwa": {
      "install": "Install app",
      "title": "MEDSHOP on your phone",
      "text": "Add MEDSHOP to your home screen: one-tap launch, full screen, just like an app.",
      "iosTitle": "Install on iPhone",
      "ios1": "Open this page in Safari.",
      "ios2": "Tap Share (the square with an arrow).",
      "ios3": "Choose “Add to Home Screen”, then “Add”.",
      "hint": "Open your browser menu, then “Install app” or “Add to Home Screen”.",
      "apk": "Android: download the APK (1.1 MB)",
      "ok": "Got it",
      "later": "Later",
      "installed": "App installed"
    },
    "app": {
      "kicker": "MEDSHOP app",
      "crumb": "App",
      "title": "Install the app,<br>keep the shop within reach.",
      "sub": "Two ways to get MEDSHOP on your phone — both free.",
      "link": "Install the app",
      "iosKicker": "iPhone & iPad",
      "iosBadge": "Safari · free",
      "iosTitle": "No App Store needed",
      "iosText": "Add MEDSHOP to your home screen: it opens full screen, just like a native app.",
      "ios1": "Open this page in Safari.",
      "ios2": "Tap Share (the square with an arrow).",
      "ios3": "Choose “Add to Home Screen”, then “Add”.",
      "iosNote": "The APK is an Android file: iOS cannot install it.",
      "openSite": "Open the shop",
      "androidBadge": "Chrome · free",
      "androidTitle": "Install on Android",
      "androidText": "Install the app straight from Chrome — or download the APK file if you prefer.",
      "installBtn": "Install the app",
      "installMeta": "No file · full screen · automatic updates",
      "installHint": "Open Chrome’s ⋮ menu, then “Install app” (or “Add to Home screen”).",
      "or": "or",
      "apkBtn": "Download the APK (1.1 MB)",
      "apkMeta": "Signed APK file",
      "and1": "Download the APK file.",
      "and2": "Open it from the notification or “Downloads”.",
      "and3": "Allow installation if asked, then tap “Install”.",
      "qrKicker": "From a computer",
      "qrTitle": "Scan and go",
      "qrText": "Open your phone camera and scan the matching code.",
      "qrSite": "Install page",
      "qrApk": "APK file",
      "note": "The app displays the live site: a connection is required. Pages you already visited stay available offline."
    },
    "footer": {
      "about": "Store in Hay Diour Jamâa, Rabat. Men's and women's clothing, sneakers, accessories, sunglasses, caps, phone cases and audio. Free delivery across Morocco, cash on delivery.",
      "shop": "Worlds",
      "help": "Help",
      "house": "The store",
      "homme": "Men's Clothing",
      "femme": "Women's Clothing",
      "shoes": "Shoes",
      "acc": "Accessories",
      "contact": "Contact",
      "reviews": "Reviews",
      "request": "Product request",
      "faq": "FAQ",
      "shipping": "Delivery",
      "returns": "Returns & exchanges",
      "track": "Track my order",
      "aboutLink": "About",
      "newLink": "New arrivals",
      "account": "My orders",
      "privacy": "Privacy",
      "terms": "Terms & conditions",
      "rights": "© {year} MEDSHOP — All rights reserved",
      "city": "Hay Diour Jamâa, Rabat · Morocco",
      "cod": "Cash on delivery",
      "map": "View on the map",
      "lunettes": "Sunglasses",
      "caps": "Caps",
      "coques": "Phone Cases",
      "audio": "Audio"
    },
    "home": {
      "kicker": "Store — Rabat",
      "title": "ELEVATE<br>YOUR <em>STYLE</em>",
      "heroText": "Clothing, sneakers, accessories, sunglasses, caps, phone cases and audio — browse online or visit the store in Hay Diour Jamâa, Rabat.",
      "shopMen": "Men's Clothing",
      "shopWomen": "Women's Clothing",
      "scroll": "Scroll",
      "usp1t": "Free delivery",
      "usp1s": "Across Morocco",
      "usp2t": "Cash on delivery",
      "usp2s": "No online payment",
      "usp3t": "Order via WhatsApp",
      "usp3s": "or directly on the site",
      "usp4t": "Customer service",
      "usp4s": "Mon–Sat, 9am — 8pm",
      "s1kicker": "01 — New arrivals",
      "s1title": "The new drop",
      "sneakKicker": "Sneakers — Selection",
      "sneakTitle": "The price, in the picture",
      "sneakAll": "All sneakers",
      "s4kicker": "02 — Selection",
      "s4title": "The detail that signs",
      "storyKicker": "The store",
      "storyTitle": "MEDSHOP, in Rabat.",
      "storyP1": "MEDSHOP is a store located in Hay Diour Jamâa, Rabat. Men's and women's clothing, sneakers, accessories, sunglasses, caps, phone cases and audio: the catalogue and prices in dirhams are online.",
      "storyP2": "Order directly on the site or via WhatsApp, free delivery across Morocco and cash on delivery. A question? Write to us on +212 658 905 255.",
      "storyBtn": "The store",
      "s6kicker": "03 — Your review",
      "s6title": "What you think"
    },
    "cats": {
      "homme": {
        "kicker": "MEN'S CLOTHING",
        "title": "Men's Clothing",
        "text": "T-shirts and swim shorts."
      },
      "femme": {
        "kicker": "WOMEN'S CLOTHING",
        "title": "Women's Clothing",
        "text": "Dresses, sets, shirts and knitwear."
      },
      "shoes": {
        "kicker": "SHOES",
        "title": "Shoes",
        "text": "Sneakers for men and women, sizes 39 to 43."
      },
      "accessories": {
        "kicker": "ACCESSORIES",
        "title": "Accessories",
        "text": "Bracelets and watches."
      },
      "lunettes": {
        "kicker": "SUNGLASSES",
        "title": "Sunglasses",
        "text": "Square, cat-eye and rectangular frames."
      },
      "casquettes": {
        "kicker": "CAPS",
        "title": "Caps",
        "text": "Snapbacks, flat-brim caps and a bucket hat."
      },
      "coques": {
        "kicker": "PHONE CASES",
        "title": "Phone Cases",
        "text": "Cases for Xiaomi, Oppo, Samsung and iPhone."
      },
      "audio": {
        "kicker": "AUDIO",
        "title": "Audio",
        "text": "Wireless earbuds and headphones."
      }
    },
    "shop": {
      "crumb": "Shop",
      "title": "The shop",
      "results": "Products",
      "sub": "Men, women, shoes, accessories, sunglasses, caps, phone cases and audio. Clothing filters by season.",
      "season": "Season",
      "allSeasons": "All seasons",
      "filters": "Filters",
      "sortRating": "Top rated",
      "sortNew": "Newest",
      "collection": "World",
      "reset": "Reset",
      "count": "{n} item(s)",
      "empty": "No item matches these filters.",
      "clear": "Clear all",
      "tagPrefix": "Tag: {t}",
      "searchTitle": "Search",
      "searchSub": "Results for “{q}”",
      "titleHomme": "Men's Clothing",
      "titleFemme": "Women's Clothing",
      "titleShoes": "Shoes",
      "titleAcc": "Accessories",
      "subHomme": "T-shirts and swim shorts.",
      "subFemme": "Dresses, sets, shirts and knitwear.",
      "subShoes": "Sneakers for men and women — sizes 39 to 43.",
      "subAcc": "Bracelets and watches.",
      "tagNew": "New Arrivals",
      "tagSub": "The latest items added to the store.",
      "titleLunettes": "Sunglasses",
      "subLunettes": "Sunglasses — square, cat-eye and rectangular frames.",
      "titleCasquettes": "Caps",
      "subCasquettes": "Snapbacks, flat-brim caps and a bucket hat.",
      "titleCoques": "Phone Cases",
      "subCoques": "Cases for Xiaomi, Oppo, Samsung and iPhone.",
      "titleAudio": "Audio",
      "subAudio": "Wireless earbuds and headphones."
    },
    "pd": {
      "details": "Product information",
      "detailsBody": "For any question about this product's material, fit or care, message us on WhatsApp at +212 658 905 255 before ordering.",
      "detailsAcc": "To confirm the exact material or dimensions of this accessory, message us on WhatsApp at +212 658 905 255.",
      "detailsTech": "For any technical question about this product, message us on WhatsApp at +212 658 905 255.",
      "detailsSport": "Choose your usual size. If in doubt, check the size guide or message us on WhatsApp at +212 658 905 255.",
      "shipping": "Delivery",
      "shippingBody": "Free delivery across Morocco, cash on delivery. We contact you by phone or WhatsApp to confirm the order and the delivery time.",
      "returns": "Returns",
      "returnsBody": "For a return or exchange, contact us on WhatsApp at +212 658 905 255 with your order number before sending the item back.",
      "relatedKicker": "You may also like",
      "relatedTitle": "Complete your selection",
      "all": "The whole shop",
      "reviewsN": "{n} reviews",
      "home": "Home"
    },
    "cart": {
      "crumb": "Cart",
      "title": "Your cart",
      "emptyTitle": "Your cart is empty",
      "emptyText": "The pieces you add will appear here.",
      "discover": "Discover the store",
      "summary": "Summary",
      "promo": "Promo code",
      "promoBtn": "OK",
      "order": "Checkout",
      "discount": "MED10 discount (−10%)",
      "promoOn": "Code MED10 applied",
      "promoOff": "Remove",
      "secure": "Free delivery · Cash on delivery",
      "continue": "← Continue shopping"
    },
    "co": {
      "crumb": "Checkout",
      "title": "Complete your order",
      "sub": "Order in a few steps. Free delivery across Morocco.",
      "step1": "01 · Delivery",
      "step2": "02 · Payment",
      "step3": "03 · Confirmation",
      "address": "Delivery address",
      "first": "First name *",
      "last": "Last name *",
      "email": "E-mail *",
      "emailOpt": "E-mail (optional)",
      "phone": "Phone / WhatsApp *",
      "addressLbl": "Address *",
      "address2": "Address line 2 (optional)",
      "notes": "Notes (optional)",
      "notesPh": "E.g. call me after 6pm",
      "city": "City / Commune *",
      "zip": "Postcode",
      "country": "Country",
      "next": "Continue",
      "backCart": "Back to cart",
      "pay": "Payment",
      "card": "Card",
      "cod": "Cash on delivery",
      "transfer": "Bank transfer",
      "cardNum": "Card number",
      "exp": "Expiry",
      "cvc": "CVC",
      "demo": "",
      "back": "Back",
      "payNow": "Confirm order",
      "codTitle": "Cash on delivery",
      "codNote": "",
      "confirmNote": "We contact you to confirm",
      "confirmSub": "No payment now. Free shipping across Morocco.",
      "confirm": "Confirm order",
      "sending": "Sending…",
      "retry": "Try again",
      "saveFail": "Your order could not be sent. Check your connection and try again — your cart is saved.",
      "orderTitle": "Your order",
      "freeFrom": "Free",
      "discount": "MED10 discount (−10%)",
      "note": "Free delivery · Cash on delivery · Customer service Mon–Sat, 9am–8pm",
      "okKicker": "Order received",
      "okTitle": "Thank you, {name}.",
      "okText": "We will contact you on {phone} to confirm delivery.",
      "track": "Track my order",
      "continue": "Continue shopping",
      "emptyTitle": "Empty cart",
      "emptyText": "Add a piece before checking out.",
      "shop": "Go to shop",
      "countries": [
        "Morocco"
      ]
    },
    "acc": {
      "crumb": "My orders",
      "title": "My orders",
      "sub": "Find your orders and track your delivery.",
      "local": "Orders saved on this device",
      "lookupTitle": "Find an order",
      "lookupSub": "Enter your order number and the phone used when ordering.",
      "no": "Order number",
      "phone": "Phone / WhatsApp",
      "lookupBtn": "Find my order",
      "lookupNotFound": "Order not found. Check the number and the phone.",
      "lookupFail": "Connection failed. Check your network and try again.",
      "lookupHint": "The phone is only used to confirm the order belongs to you.",
      "orders": "My orders",
      "order": "Order",
      "items": "{n} item(s)",
      "track": "Track",
      "none": "No order saved on this device.",
      "discover": "Discover the shop",
      "status": "Status",
      "total": "Total"
    },
    "tr": {
      "crumb": "Tracking",
      "title": "Track my order",
      "sub": "Enter your order number and the phone used for the order.",
      "no": "Order number",
      "phone": "Phone / WhatsApp",
      "btn": "Track",
      "hint": "This information is only used to find your order.",
      "checking": "Searching…",
      "notFound": "Order not found. Check the number and the phone.",
      "fail": "Connection failed. Check your network and try again.",
      "s1": "Order received",
      "s2": "Preparing",
      "s3": "Shipped",
      "s4": "Delivered",
      "new": "Order received",
      "preparing": "Preparing",
      "shipped": "Shipped",
      "delivered": "Delivered",
      "cancelled": "Cancelled",
      "cancelledNote": "This order was cancelled. Contact us on WhatsApp with any questions.",
      "done": "Completed",
      "todo": "Upcoming",
      "myOrders": "My orders",
      "contact": "Contact customer service"
    },
    "ct": {
      "crumb": "Contact",
      "title": "Let’s talk.",
      "sub": "A question about a size, an order or a return? Write to us: we reply during opening hours (Mon–Sat, 9am–8pm).",
      "formTitle": "Write to us",
      "name": "Name",
      "phone": "Phone / WhatsApp (optional)",
      "email": "E-mail (optional)",
      "subject": "Subject",
      "message": "Message",
      "send": "Send",
      "subj1": "Question about an order",
      "subj2": "Product advice",
      "subj3": "Return / exchange",
      "subj4": "Partnership",
      "subj5": "Other",
      "store": "The store",
      "addr": "Hay Diour Jamâa, Rabat — Morocco<br>Mon–Sat · 9am — 8pm<br><a href=\"https://maps.google.com/?q=Hay+Diour+Jam%C3%A2a+Rabat+Morocco\" target=\"_blank\" rel=\"noopener\">View on Google Maps</a>",
      "service": "Customer service",
      "serviceBody": "<a href=\"tel:+212658905255\">+212 658 905 255</a> · <a href=\"https://wa.me/212658905255\" target=\"_blank\" rel=\"noopener\">WhatsApp</a><br><a href=\"tel:+212656222260\">+212 656 222 260</a> · <a href=\"https://wa.me/212656222260\" target=\"_blank\" rel=\"noopener\">WhatsApp</a><br>Mon–Sat · 9am–8pm.",
      "socialTitle": "Social media",
      "imgAlt": "MEDSHOP store"
    },
    "ab": {
      "crumb": "The store",
      "kicker": "Rabat — Hay Diour Jamâa",
      "title": "The MEDSHOP store,<br>in Rabat.",
      "sub": "Men's and women's clothing, sneakers, accessories, sunglasses, caps, phone cases and audio. A store in Hay Diour Jamâa, Rabat, and an online catalogue with cash on delivery.",
      "originKicker": "01 — The store",
      "originTitle": "Hay Diour Jamâa, Rabat",
      "originP1": "MEDSHOP is a store located in Hay Diour Jamâa, Rabat. It offers men's and women's clothing, sneakers, accessories, sunglasses, caps, phone cases and audio, also shown on this online store.",
      "originP2": "For any question about a product, a size or an order, contact us on +212 658 905 255 or +212 656 222 260, by call or WhatsApp, Monday to Saturday from 9am to 8pm.",
      "valKicker": "02 — Practical info",
      "valTitle": "Clear from the start",
      "val1b": "Free delivery",
      "val1p": "Across Morocco.",
      "val2b": "Cash on delivery",
      "val2p": "No online payment: you pay when your order is delivered.",
      "val3b": "Prices in dirhams",
      "val3p": "All prices are shown in DH.",
      "val4b": "Direct contact",
      "val4p": "By phone or WhatsApp, Monday to Saturday, 9am to 8pm.",
      "wardKicker": "03 — Our worlds",
      "wardTitle": "Eight worlds",
      "wardP1": "<b>Men.</b> T-shirts and swim shorts.",
      "wardP2": "<b>Women.</b> Dresses, sets, shirts and knitwear.",
      "wardP3": "<b>Shoes.</b> ASICS and CHAORI sneakers, sizes 39 to 43.",
      "wardP4": "<b>Accessories.</b> Bracelets and watches.",
      "wardBtn": "See the shop",
      "newsKicker": "Contact us",
      "newsTitle": "A question?",
      "newsText": "Hay Diour Jamâa, Rabat — Morocco · Mon–Sat, 9am–8pm",
      "newsBtn": "Contact us",
      "imgAlt": "MEDSHOP set",
      "imgAlt2": "MEDSHOP silhouette",
      "wardP5": "<b>Sunglasses.</b> Square, cat-eye and rectangular frames.",
      "wardP6": "<b>Caps.</b> Snapbacks, flat-brim caps and a bucket hat.",
      "wardP7": "<b>Phone cases.</b> Cases for Xiaomi, Oppo, Samsung and iPhone.",
      "wardP8": "<b>Audio.</b> Wireless earbuds and headphones."
    },
    "reviews": {
      "crumb": "Reviews",
      "title": "Your reviews, unfiltered.",
      "sub": "Reviews saved on this device. Add yours — it appears right away.",
      "listKicker": "Reviews on this device",
      "listTitle": "Your reviews",
      "formKicker": "Your experience",
      "formTitle": "Add a review",
      "name": "First name",
      "city": "City",
      "rating": "Rating",
      "product": "Product",
      "text": "Your review",
      "send": "Publish my review",
      "any": "A particular product",
      "choose": "Choose a product",
      "hint": "Your review is saved only on this device.",
      "thanks": "Thank you — your review is saved on this device.",
      "none": "No reviews yet.",
      "verified": "Local review",
      "count": "{n} reviews",
      "productTitle": "Reviews for this product",
      "first": "Be the first to leave a review."
    },
    "request": {
      "crumb": "Product request",
      "title": "Looking for a piece?",
      "sub": "Describe the product you are looking for: size, colour, budget. We reply during opening hours (Mon–Sat, 9am–8pm).",
      "formTitle": "Describe your request",
      "name": "Name",
      "email": "E-mail",
      "phone": "Phone / WhatsApp",
      "category": "Category",
      "budget": "Budget (DH)",
      "product": "The product you are looking for",
      "details": "Details (size, colour, brand…)",
      "send": "Send my request",
      "hint": "No commitment. Reply during opening hours (Mon–Sat, 9am–8pm).",
      "thanks": "Request sent — we will reply during opening hours.",
      "any": "All categories",
      "saveFail": "Your request could not be sent. Check your connection and try again.",
      "contactHint": "Phone/WhatsApp or email: at least one way to reply to you.",
      "contactNeeded": "Add a phone/WhatsApp number or an email so we can reply."
    },
    "legal": {
      "crumb": "Information",
      "cityData": "List of cities and communes: Haut-Commissariat au Plan (HCP), RGPH 2024 — via the open dataset morocco-communes (CC BY 4.0).",
      "privacy": {
        "title": "Privacy policy",
        "body": "<p>MEDSHOP collects the data needed to process your orders: name, phone, delivery address, city and order contents.</p><h2>Where your data goes</h2><p>Orders, product requests and messages are stored in an online database (MantleDB). An alert with your name, phone, city, items and total is sent to the shop through the ntfy.sh notification service. Visit counters are public (Abacus). Visitors' approximate city and country are derived from the IP address via ipwho.is. Fonts are loaded from Google Fonts. These services are hosted outside Morocco.</p><h2>Your data</h2><p>It is never resold. To request access, correction or deletion, contact us on WhatsApp at +212 658 905 255 with your order number.</p><h2>Local storage</h2><p>The cart, language, favourites, reviews written on this device and a technical visit ID are stored in your browser. Visit statistics record device type, browser, pages viewed, referrer and approximate city/country — without name or phone number.</p><h2>Your rights</h2><p>Under Moroccan law 09-08 on the protection of personal data, you have the right to access, rectify, object and delete your data.</p><p>Requests via WhatsApp: +212 658 905 255 — MEDSHOP, Hay Diour Jamâa, Rabat, Morocco.</p>"
      },
      "terms": {
        "title": "Terms & conditions",
        "body": "<p>These terms govern any order placed on the MEDSHOP online store.</p><h2>Seller</h2><p>MEDSHOP — Hay Diour Jamâa, Rabat, Morocco. Contact: +212 658 905 255 / +212 656 222 260 (call or WhatsApp).</p><h2>Prices</h2><p>Prices are shown in Moroccan dirhams (DH). Delivery is free across Morocco.</p><h2>Orders</h2><p>Any order implies acceptance of these terms. We contact you by phone or WhatsApp to confirm it.</p><h2>Payment</h2><p>No online payment: payment is made on delivery, after order confirmation.</p><h2>Products</h2><p>Photographs illustrate the products; slight variations in shade may occur.</p>"
      },
      "shipping": {
        "title": "Delivery",
        "body": "<p>Delivery is <b>free across Morocco</b>.</p><h2>Confirmation</h2><p>After you order, we contact you by phone or WhatsApp to confirm it and give you the delivery time.</p><h2>Payment</h2><p>Payment is made on delivery. No online payment is requested.</p><h2>Tracking</h2><p>You can track your order on the “Track my order” page with your MS-XXXXXX number and the phone used, or message us on WhatsApp at +212 658 905 255.</p><h2>Outside Morocco</h2><p>For any delivery request outside Morocco, contact us on WhatsApp at +212 658 905 255.</p>"
      },
      "returns": {
        "title": "Returns & exchanges",
        "body": "<p>For a return or exchange, contact us on WhatsApp at +212 658 905 255 with your order number <b>before</b> sending the item back.</p><h2>Conditions</h2><p>The applicable conditions (time limit, item condition, possible costs) will be confirmed by our customer service when you contact us.</p>"
      },
      "size": {
        "title": "Size guide",
        "body": "<p>Indicative measurements, taken flat or around the body. Between two sizes, choose the larger one.</p><h2>Shoes (EU)</h2><ul><li>39 — foot 24.5 cm</li><li>40 — foot 25.2 cm</li><li>41 — foot 25.8 cm</li><li>42 — foot 26.5 cm</li><li>43 — foot 27.2 cm</li><li>44 — foot 27.8 cm</li><li>45 — foot 28.5 cm</li></ul><h2>Clothing</h2><ul><li>S — chest 86–91 cm</li><li>M — chest 91–97 cm</li><li>L — chest 97–102 cm</li><li>XL — chest 102–107 cm</li></ul><p>Not sure? Message us on WhatsApp at +212 658 905 255 with your usual size and we will advise you.</p>"
      },
      "faq": {
        "title": "Frequently asked questions",
        "body": "<h2>How do I choose my size?</h2><p>Each product page lists the available sizes. Check the size guide; if in doubt, message us on WhatsApp at +212 658 905 255.</p><h2>Can I pay on delivery?</h2><p>Yes, anywhere in Morocco. No online payment is requested.</p><h2>How do I track my order?</h2><p>On the “Track my order” page, with your MS-XXXXXX number and the phone used.</p><h2>Do you deliver outside Morocco?</h2><p>Delivery is free across Morocco. For a request outside Morocco, contact us on WhatsApp.</p><h2>How can I contact you?</h2><p>By phone or WhatsApp at +212 658 905 255 or +212 656 222 260, Monday to Saturday from 9am to 8pm.</p>"
      }
    }
  },
  "ar": {
    "meta": {
      "home": {
        "title": "MEDSHOP — أزياء وإكسسوارات في الرباط",
        "desc": "متجر في حي ديور الجامع، الرباط: ملابس، أحذية رياضية، نظارات شمسية، قبعات، أغطية هواتف وصوتيات. توصيل مجاني في كل المغرب والدفع عند الاستلام."
      },
      "app": {
        "title": "تثبيت التطبيق — MEDSHOP",
        "desc": "ثبّت MEDSHOP على الأيفون أو الأندرويد: مجاناً، بشاشة كاملة، بلا متجر تطبيقات."
      },
      "shop": {
        "title": "المتجر — MEDSHOP",
        "desc": "ملابس، أحذية رياضية، إكسسوارات، نظارات شمسية، قبعات، أغطية هواتف وصوتيات. صفّي حسب العالم والموسم والمقاس واللون."
      },
      "product": {
        "title": "المنتج — MEDSHOP",
        "desc": "التفاصيل والخيارات والألوان والثمن."
      },
      "cart": {
        "title": "السلة — MEDSHOP",
        "desc": "سلة MEDSHOP: المنتجات، الكميات، رمز الخصم والتوصيل المجاني في كل المغرب."
      },
      "wish": {
        "title": "المفضلة — MEDSHOP",
        "desc": "المنتجات التي حفظتها على هذا الجهاز — متوفرة في متجر MEDSHOP بالرباط."
      },
      "checkout": {
        "title": "إتمام الطلب — MEDSHOP",
        "desc": "أكمل طلب MEDSHOP: توصيل مجاني في كل المغرب والدفع عند الاستلام."
      },
      "account": {
        "title": "طلباتي — MEDSHOP",
        "desc": "استرجع طلباتك وتتبّع التوصيل برقم الطلب والهاتف."
      },
      "track": {
        "title": "تتبّع طلبي — MEDSHOP",
        "desc": "تتبّع طلبك برقم الطلب والهاتف المستعمل في الطلب."
      },
      "legal": {
        "title": "معلومات — MEDSHOP",
        "desc": "الخصوصية والشروط والتوصيل والإرجاع والأسئلة الشائعة — MEDSHOP."
      },
      "contact": {
        "title": "اتصل بنا — MEDSHOP",
        "desc": "تواصل مع MEDSHOP، حي ديور الجامع، الرباط: هاتف وواتساب. الاثنين–السبت، 9ص–8م."
      },
      "about": {
        "title": "المتجر — MEDSHOP",
        "desc": "MEDSHOP في حي ديور الجامع، الرباط: ملابس رجال ونساء، أحذية، إكسسوارات، نظارات شمسية، قبعات، أغطية هواتف وصوتيات. معلومات عملية ووسائل التواصل."
      },
      "reviews": {
        "title": "آراء العملاء — MEDSHOP",
        "desc": "الآراء المحفوظة على هذا الجهاز ونموذج لإضافة رأيك."
      },
      "request": {
        "title": "طلب منتج — MEDSHOP",
        "desc": "تبحث عن قطعة معيّنة؟ صفها: المقاس، اللون، الميزانية."
      },
      "nf": {
        "title": "الصفحة غير موجودة — MEDSHOP",
        "desc": "هذه الصفحة غير موجودة. اكتشف متجر MEDSHOP: ملابس، أحذية رياضية، إكسسوارات، نظارات شمسية، قبعات، أغطية هواتف وصوتيات."
      }
    },
    "nf": {
      "kicker": "خطأ 404",
      "title": "هذه الصفحة غير موجودة.",
      "text": "قد يكون الرابط قديماً أو مكتوباً خطأ. المتجر ما زال هنا.",
      "home": "العودة للرئيسية",
      "shop": "شاهد المتجر"
    },
    "brand": {
      "tagline": "تسوّق بذكاء · عش أفضل"
    },
    "nav": {
      "home": "الرئيسية",
      "homme": "ملابس الرجال",
      "femme": "ملابس النساء",
      "shoes": "أحذية",
      "acc": "إكسسوارات",
      "new": "جديد",
      "account": "طلباتي",
      "wish": "المفضلة",
      "lunettes": "نظارات شمسية",
      "caps": "قبعات"
    },
    "common": {
      "search": "ابحث",
      "searchLabel": "ابحث",
      "searchPh": "فستان، حذاء، نظارات، سماعة…",
      "close": "إغلاق",
      "addToCart": "أضف إلى السلة",
      "quickView": "نظرة سريعة",
      "details": "التفاصيل",
      "remove": "إزالة",
      "subtotal": "المجموع الفرعي",
      "shipping": "التوصيل",
      "free": "مجاني",
      "total": "المجموع",
      "size": "المقاس",
      "model": "الطراز",
      "option": "الخيار",
      "color": "اللون",
      "qty": "الكمية",
      "reviews": "{n} تقييم",
      "rating": "{r}",
      "seeAll": "عرض الكل",
      "discover": "اكتشف",
      "shopNow": "تسوّق الآن",
      "loading": "جارٍ التحميل…",
      "newBadge": "جديد",
      "freeShipNote": "توصيل مجاني في كل المغرب · الدفع عند الاستلام",
      "secureNote": "توصيل مجاني · الدفع عند الاستلام",
      "sizeGuide": "دليل المقاسات",
      "cityPick": "اختر مدينة أو جماعة",
      "citySearch": "ابحث عن مدينة أو جماعة…",
      "cities": "جماعة",
      "cityAll": "الكل",
      "cityUrban": "مدينة",
      "cityRural": "جماعة قروية",
      "cityUrbanP": "مدينة",
      "cityRuralP": "جماعة قروية",
      "cityMore": "عرض المزيد",
      "cityNone": "لم يتم العثور على أي جماعة",
      "langLabel": "اللغة"
    },
    "wa": {
      "cta": "اطلب عبر واتساب",
      "hello": "مرحباً MEDSHOP 👋",
      "order": "مرحباً MEDSHOP 👋 بغيت نطلب: {name} — {price}{variant}. {url}",
      "contact": "مرحباً MEDSHOP 👋 عندي سؤال:"
    },
    "drawer": {
      "title": "السلة",
      "empty": "سلتك فارغة.",
      "discover": "اكتشف المتجر",
      "checkout": "إتمام الطلب",
      "viewCart": "عرض السلة",
      "note": "توصيل مجاني في كل المغرب · الدفع عند الاستلام"
    },
    "wish": {
      "crumb": "المفضلة",
      "title": "مفضلتك",
      "sub": "القطع التي تتابعها.",
      "results": "القطع المحفوظة",
      "emptyTitle": "لا مفضلة بعد",
      "emptyText": "اضغط على القلب في أي قطعة لتجدها هنا.",
      "btn": "اكتشف المتجر"
    },
    "search": {
      "none": "لا نتائج لـ «{q}»."
    },
    "toast": {
      "added": "{name} · أُضيف إلى السلة",
      "wishAdd": "أُضيف إلى المفضلة",
      "wishRemove": "أُزيل من المفضلة",
      "promoOk": "تم تطبيق الكود MED10 — خصم 10% على المجموع الفرعي",
      "promoBad": "كود غير صالح",
      "promoRemoved": "تم حذف كود الخصم",
      "required": "يرجى إكمال الحقول المطلوبة",
      "logout": "تم تسجيل الخروج",
      "welcome": "مرحباً",
      "accountCreated": "تم إنشاء الحساب",
      "orderNotFound": "الطلب غير موجود",
      "sent": "تم إرسال الرسالة — سنجيبك خلال ساعات العمل"
    },
    "pwa": {
      "install": "ثبّت التطبيق",
      "title": "MEDSHOP فالهاتف ديالك",
      "text": "زيد MEDSHOP للشاشة الرئيسية: كيتفتح بضغطة وحدة، بشاشة كاملة، بحال شي تطبيق.",
      "iosTitle": "التثبيت فالأيفون",
      "ios1": "حل هاد الصفحة فـSafari.",
      "ios2": "ضغط على المشاركة (المربع بالسهم).",
      "ios3": "اختار «إضافة إلى الشاشة الرئيسية»، ومن بعد «إضافة».",
      "hint": "حل قائمة المتصفح، ومن بعد «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».",
      "apk": "أندرويد: تحميل ملف APK (1.1 ميغا)",
      "ok": "فهمت",
      "later": "من بعد",
      "installed": "تثبت التطبيق"
    },
    "app": {
      "kicker": "تطبيق MEDSHOP",
      "crumb": "التطبيق",
      "title": "ثبّت التطبيق،<br>وخلّي المتجر قريب منك.",
      "sub": "جوج طرق باش يكون MEDSHOP فالهاتف ديالك — بجوج مجاناً.",
      "link": "تثبيت التطبيق",
      "iosKicker": "أيفون وآيباد",
      "iosBadge": "Safari · مجاناً",
      "iosTitle": "بلا App Store",
      "iosText": "زيد MEDSHOP للشاشة الرئيسية: كيتفتح بشاشة كاملة، بحال شي تطبيق حقيقي.",
      "ios1": "حل هاد الصفحة فـSafari.",
      "ios2": "ضغط على المشاركة (المربع بالسهم).",
      "ios3": "اختار «إضافة إلى الشاشة الرئيسية»، ومن بعد «إضافة».",
      "iosNote": "ملف APK ديال الأندرويد: الأيفون ما يقدرش يثبتو.",
      "openSite": "حل المتجر",
      "androidBadge": "Chrome · مجاناً",
      "androidTitle": "التثبيت على أندرويد",
      "androidText": "ثبّت التطبيق مباشرة من Chrome — ولا حمّل ملف APK إلا بغيتي.",
      "installBtn": "ثبّت التطبيق",
      "installMeta": "بلا ملف · شاشة كاملة · تحديثات تلقائية",
      "installHint": "حل قائمة ⋮ فـChrome، ومن بعد «تثبيت التطبيق» (ولا «إضافة إلى الشاشة الرئيسية»).",
      "or": "أو",
      "apkBtn": "تحميل APK (1.1 ميغا)",
      "apkMeta": "ملف APK موقّع",
      "and1": "حمّل ملف APK.",
      "and2": "حلّو من الإشعارات ولا من «التنزيلات».",
      "and3": "سمح بالتثبيت إلا طلب منك، ومن بعد ضغط «تثبيت».",
      "qrKicker": "من الحاسوب",
      "qrTitle": "سكاني وكافي",
      "qrText": "حل كاميرا الهاتف وسكاني الكود المناسب.",
      "qrSite": "صفحة التثبيت",
      "qrApk": "ملف APK",
      "note": "التطبيق كيعرض الموقع مباشرة: خاصو اتصال بالإنترنت. الصفحات اللي زرتي من قبل كيبقاو متاحين بلا شبكة."
    },
    "footer": {
      "about": "متجر في حي ديور الجامع، الرباط. ملابس رجال ونساء، أحذية رياضية، إكسسوارات، نظارات شمسية، قبعات، أغطية هواتف وصوتيات. توصيل مجاني في كل المغرب، والدفع عند الاستلام.",
      "shop": "العوالم",
      "help": "المساعدة",
      "house": "المتجر",
      "homme": "ملابس الرجال",
      "femme": "ملابس النساء",
      "shoes": "أحذية",
      "acc": "إكسسوارات",
      "contact": "اتصل بنا",
      "reviews": "آراء العملاء",
      "request": "طلب منتج",
      "faq": "الأسئلة الشائعة",
      "shipping": "التوصيل",
      "returns": "الإرجاع والاستبدال",
      "track": "تتبّع طلبي",
      "aboutLink": "من نحن",
      "newLink": "وصل حديثاً",
      "account": "طلباتي",
      "privacy": "الخصوصية",
      "terms": "الشروط العامة",
      "rights": "© {year} MEDSHOP — جميع الحقوق محفوظة",
      "city": "حي ديور الجامع، الرباط · المغرب",
      "cod": "الدفع عند الاستلام",
      "map": "شاهد على الخريطة",
      "lunettes": "نظارات شمسية",
      "caps": "قبعات",
      "coques": "أغطية هواتف",
      "audio": "صوتيات"
    },
    "home": {
      "kicker": "المتجر — الرباط",
      "title": "ارتق<br><em>بأناقتك</em>",
      "heroText": "ملابس، أحذية رياضية، إكسسوارات، نظارات شمسية، قبعات، أغطية هواتف وصوتيات — تصفّحها على الموقع أو زر المتجر في حي ديور الجامع، الرباط.",
      "shopMen": "ملابس الرجال",
      "shopWomen": "ملابس النساء",
      "scroll": "مرّر",
      "usp1t": "توصيل مجاني",
      "usp1s": "في كل المغرب",
      "usp2t": "الدفع عند الاستلام",
      "usp2s": "بدون دفع إلكتروني",
      "usp3t": "اطلب عبر واتساب",
      "usp3s": "أو مباشرة من الموقع",
      "usp4t": "خدمة العملاء",
      "usp4s": "الاثنين–السبت، 9ص — 8م",
      "s1kicker": "01 — وصل حديثاً",
      "s1title": "الوصول الجديد",
      "sneakKicker": "أحذية رياضية — مختارات",
      "sneakTitle": "الثمن فالصورة",
      "sneakAll": "كل الأحذية",
      "s4kicker": "02 — مختارات",
      "s4title": "التفصيل الذي يوقّع",
      "storyKicker": "المتجر",
      "storyTitle": "MEDSHOP، في الرباط.",
      "storyP1": "MEDSHOP متجر يوجد في حي ديور الجامع، الرباط. ملابس رجال ونساء، أحذية رياضية، إكسسوارات، نظارات شمسية، قبعات، أغطية هواتف وصوتيات: الكتالوغ والأثمنة بالدرهم متوفرة على الموقع.",
      "storyP2": "اطلب مباشرة من الموقع أو عبر واتساب، التوصيل مجاني في كل المغرب والدفع عند الاستلام. عندك سؤال؟ راسلنا على +212 658 905 255.",
      "storyBtn": "المتجر",
      "s6kicker": "03 — رأيك",
      "s6title": "ما رأيك فيه"
    },
    "cats": {
      "homme": {
        "kicker": "ملابس الرجال",
        "title": "ملابس الرجال",
        "text": "تي شيرت وملابس سباحة."
      },
      "femme": {
        "kicker": "ملابس النساء",
        "title": "ملابس النساء",
        "text": "فساتين، أطقم، قمصان وتريكو."
      },
      "shoes": {
        "kicker": "أحذية",
        "title": "أحذية",
        "text": "أحذية رياضية للرجال والنساء، من 39 إلى 43."
      },
      "accessories": {
        "kicker": "إكسسوارات",
        "title": "إكسسوارات",
        "text": "إسوارات وساعات."
      },
      "lunettes": {
        "kicker": "نظارات شمسية",
        "title": "نظارات شمسية",
        "text": "إطارات مربعة وكات-آي ومستطيلة."
      },
      "casquettes": {
        "kicker": "قبعات",
        "title": "قبعات",
        "text": "سناباك، قبعات بحافة مسطحة وقبعة دلو."
      },
      "coques": {
        "kicker": "أغطية هواتف",
        "title": "أغطية هواتف",
        "text": "أغلفة لـ Xiaomi وOppo وSamsung وiPhone."
      },
      "audio": {
        "kicker": "صوتيات",
        "title": "صوتيات",
        "text": "سماعات لاسلكية وسماعات رأس."
      }
    },
    "shop": {
      "crumb": "المتجر",
      "title": "المتجر",
      "results": "المنتجات",
      "sub": "رجال، نساء، أحذية، إكسسوارات، نظارات شمسية، قبعات، أغطية هواتف وصوتيات. الملابس تُفلتر حسب الفصل.",
      "season": "الفصل",
      "allSeasons": "كل الفصول",
      "filters": "فلترة",
      "sortRating": "الأعلى تقييماً",
      "sortNew": "الأحدث",
      "collection": "العالم",
      "reset": "إعادة تعيين",
      "count": "{n} منتج",
      "empty": "لا يوجد منتج يطابق هذه الفلاتر.",
      "clear": "مسح الكل",
      "tagPrefix": "وسم: {t}",
      "searchTitle": "بحث",
      "searchSub": "نتائج «{q}»",
      "titleHomme": "ملابس الرجال",
      "titleFemme": "ملابس النساء",
      "titleShoes": "أحذية",
      "titleAcc": "إكسسوارات",
      "subHomme": "تي شيرت وملابس سباحة.",
      "subFemme": "فساتين، أطقم، قمصان وتريكو.",
      "subShoes": "أحذية رياضية للرجال والنساء — مقاسات من 39 إلى 43.",
      "subAcc": "إسوارات وساعات.",
      "tagNew": "وصل حديثاً",
      "tagSub": "آخر القطع المضافة إلى المتجر.",
      "titleLunettes": "نظارات شمسية",
      "subLunettes": "نظارات شمسية — إطارات مربعة وكات-آي ومستطيلة.",
      "titleCasquettes": "قبعات",
      "subCasquettes": "سناباك، قبعات بحافة مسطحة وقبعة دلو.",
      "titleCoques": "أغطية هواتف",
      "subCoques": "أغلفة لـ Xiaomi وOppo وSamsung وiPhone.",
      "titleAudio": "صوتيات",
      "subAudio": "سماعات لاسلكية وسماعات رأس."
    },
    "pd": {
      "details": "معلومات المنتج",
      "detailsBody": "لأي سؤال عن مادة هذا المنتج أو قصّته أو العناية به، راسلنا على واتساب +212 658 905 255 قبل الطلب.",
      "detailsAcc": "لمعرفة المادة الدقيقة أو أبعاد هذا الإكسسوار، راسلنا على واتساب +212 658 905 255.",
      "detailsTech": "لأي سؤال تقني حول هذا المنتج، راسلنا على واتساب +212 658 905 255.",
      "detailsSport": "اختر مقاسك المعتاد. عند الشك، راجع دليل المقاسات أو راسلنا على واتساب +212 658 905 255.",
      "shipping": "التوصيل",
      "shippingBody": "توصيل مجاني في كل المغرب، والدفع عند الاستلام. نتواصل معك عبر الهاتف أو واتساب لتأكيد الطلب ومدة التوصيل.",
      "returns": "الإرجاع",
      "returnsBody": "للإرجاع أو الاستبدال، تواصل معنا عبر واتساب +212 658 905 255 مع رقم طلبك قبل إعادة القطعة.",
      "relatedKicker": "قد يعجبك أيضاً",
      "relatedTitle": "أكمل اختيارك",
      "all": "كل المتجر",
      "reviewsN": "{n} تقييم",
      "home": "الرئيسية"
    },
    "cart": {
      "crumb": "السلة",
      "title": "سلتك",
      "emptyTitle": "سلتك فارغة",
      "emptyText": "القطع التي تضيفها ستظهر هنا.",
      "discover": "اكتشف المتجر",
      "summary": "الملخّص",
      "promo": "كود خصم",
      "promoBtn": "موافق",
      "order": "إتمام الطلب",
      "discount": "خصم MED10 (−10%)",
      "promoOn": "تم تطبيق كود MED10",
      "promoOff": "حذف",
      "secure": "توصيل مجاني · الدفع عند الاستلام",
      "continue": "← متابعة التسوّق"
    },
    "co": {
      "crumb": "الطلب",
      "title": "إتمام الطلب",
      "sub": "اطلب في خطوات قليلة. التوصيل مجاني في كل المغرب.",
      "step1": "01 · التوصيل",
      "step2": "02 · الدفع",
      "step3": "03 · التأكيد",
      "address": "عنوان التوصيل",
      "first": "الاسم الشخصي *",
      "last": "الاسم العائلي *",
      "email": "البريد الإلكتروني *",
      "emailOpt": "البريد الإلكتروني (اختياري)",
      "phone": "الهاتف / واتساب *",
      "addressLbl": "العنوان *",
      "address2": "تكملة العنوان (اختياري)",
      "notes": "ملاحظات (اختياري)",
      "notesPh": "مثال: عيّطو ليا من بعد 6",
      "city": "المدينة / الجماعة *",
      "zip": "الرمز البريدي",
      "country": "البلد",
      "next": "المتابعة",
      "backCart": "العودة إلى السلة",
      "pay": "الدفع",
      "card": "بطاقة بنكية",
      "cod": "الدفع عند الاستلام",
      "transfer": "تحويل بنكي",
      "cardNum": "رقم البطاقة",
      "exp": "الانتهاء",
      "cvc": "CVC",
      "demo": "",
      "back": "رجوع",
      "payNow": "تأكيد الطلب",
      "codTitle": "الدفع عند الاستلام",
      "codNote": "",
      "confirmNote": "نتواصل معك للتأكيد",
      "confirmSub": "ما كاين حتى دفع دابا. التوصيل مجاني في كل المغرب.",
      "confirm": "تأكيد الطلب",
      "sending": "جارٍ الإرسال…",
      "retry": "إعادة المحاولة",
      "saveFail": "تعذّر إرسال الطلب. تحقّق من الإنترنت وأعد المحاولة — السلة ديالك محفوظة.",
      "orderTitle": "طلبك",
      "freeFrom": "مجاني",
      "discount": "خصم MED10 (−10%)",
      "note": "توصيل مجاني · الدفع عند الاستلام · خدمة العملاء الاثنين–السبت، 9ص–8م",
      "okKicker": "تم استلام الطلب",
      "okTitle": "شكراً، {name}.",
      "okText": "غادي نتواصلو معك على {phone} باش نأكدو التوصيل.",
      "track": "تتبّع طلبي",
      "continue": "متابعة التسوّق",
      "emptyTitle": "السلة فارغة",
      "emptyText": "أضف قطعة قبل إتمام الطلب.",
      "shop": "إلى المتجر",
      "countries": [
        "المغرب"
      ]
    },
    "acc": {
      "crumb": "طلباتي",
      "title": "طلباتي",
      "sub": "استرجع طلباتك وتتبّع التوصيل.",
      "local": "الطلبات المحفوظة على هذا الجهاز",
      "lookupTitle": "استرجاع طلب",
      "lookupSub": "أدخل رقم الطلب والهاتف المستعمل عند الطلب.",
      "no": "رقم الطلب",
      "phone": "الهاتف / واتساب",
      "lookupBtn": "استرجع طلبي",
      "lookupNotFound": "الطلب غير موجود. تحقّق من الرقم والهاتف.",
      "lookupFail": "تعذّر الاتصال. تحقّق من الشبكة وأعد المحاولة.",
      "lookupHint": "يُستعمل الهاتف فقط للتأكد أن الطلب يخصك.",
      "orders": "طلباتي",
      "order": "طلب",
      "items": "{n} قطعة",
      "track": "تتبّع",
      "none": "لا توجد طلبات محفوظة على هذا الجهاز.",
      "discover": "اكتشف المتجر",
      "status": "الحالة",
      "total": "المجموع"
    },
    "tr": {
      "crumb": "التتبّع",
      "title": "تتبّع طلبي",
      "sub": "أدخل رقم الطلب والهاتف المستعمل في الطلب.",
      "no": "رقم الطلب",
      "phone": "الهاتف / واتساب",
      "btn": "تتبّع",
      "hint": "تُستعمل هذه المعلومات فقط للعثور على طلبك.",
      "checking": "جارٍ البحث…",
      "notFound": "الطلب غير موجود. تحقّق من الرقم والهاتف.",
      "fail": "تعذّر الاتصال. تحقّق من الشبكة وأعد المحاولة.",
      "s1": "تم استلام الطلب",
      "s2": "قيد التحضير",
      "s3": "تم الشحن",
      "s4": "تم التوصيل",
      "new": "تم استلام الطلب",
      "preparing": "قيد التحضير",
      "shipped": "تم الشحن",
      "delivered": "تم التوصيل",
      "cancelled": "ملغى",
      "cancelledNote": "تم إلغاء هذا الطلب. تواصل معنا عبر واتساب لأي سؤال.",
      "done": "مكتمل",
      "todo": "قادم",
      "myOrders": "طلباتي",
      "contact": "تواصل مع خدمة العملاء"
    },
    "ct": {
      "crumb": "اتصل بنا",
      "title": "لنتحدّث.",
      "sub": "سؤال عن مقاس أو طلب أو إرجاع؟ اكتب إلينا: نجيبك خلال ساعات العمل (الاثنين–السبت، 9ص–8م).",
      "formTitle": "اكتب إلينا",
      "name": "الاسم",
      "phone": "الهاتف / واتساب (اختياري)",
      "email": "البريد الإلكتروني (اختياري)",
      "subject": "الموضوع",
      "message": "الرسالة",
      "send": "إرسال",
      "subj1": "سؤال عن طلب",
      "subj2": "نصيحة حول منتج",
      "subj3": "إرجاع / استبدال",
      "subj4": "شراكة",
      "subj5": "أخرى",
      "store": "المتجر",
      "addr": "حي ديور الجامع، الرباط — المغرب<br>الاثنين–السبت · 9ص — 8م<br><a href=\"https://maps.google.com/?q=Hay+Diour+Jam%C3%A2a+Rabat+Morocco\" target=\"_blank\" rel=\"noopener\">شاهد على Google Maps</a>",
      "service": "خدمة العملاء",
      "serviceBody": "<a href=\"tel:+212658905255\">+212 658 905 255</a> · <a href=\"https://wa.me/212658905255\" target=\"_blank\" rel=\"noopener\">واتساب</a><br><a href=\"tel:+212656222260\">+212 656 222 260</a> · <a href=\"https://wa.me/212656222260\" target=\"_blank\" rel=\"noopener\">واتساب</a><br>الاثنين–السبت · 9ص–8م.",
      "socialTitle": "مواقع التواصل الاجتماعي",
      "imgAlt": "متجر MEDSHOP"
    },
    "ab": {
      "crumb": "المتجر",
      "kicker": "الرباط — حي ديور الجامع",
      "title": "متجر MEDSHOP،<br>في الرباط.",
      "sub": "ملابس رجال ونساء، أحذية رياضية، إكسسوارات، نظارات شمسية، قبعات، أغطية هواتف وصوتيات. متجر في حي ديور الجامع، الرباط، وكتالوغ إلكتروني مع الدفع عند الاستلام.",
      "originKicker": "01 — المتجر",
      "originTitle": "حي ديور الجامع، الرباط",
      "originP1": "MEDSHOP متجر يوجد في حي ديور الجامع، الرباط. يوفّر ملابس رجال ونساء، أحذية رياضية، إكسسوارات، نظارات شمسية، قبعات، أغطية هواتف وصوتيات، معروضة أيضاً على هذا المتجر الإلكتروني.",
      "originP2": "لأي سؤال عن منتج أو مقاس أو طلب، تواصل معنا على +212 658 905 255 أو +212 656 222 260، عبر الاتصال أو واتساب، من الاثنين إلى السبت من 9ص إلى 8م.",
      "valKicker": "02 — معلومات عملية",
      "valTitle": "أمور واضحة من البداية",
      "val1b": "توصيل مجاني",
      "val1p": "في كل المغرب.",
      "val2b": "الدفع عند الاستلام",
      "val2p": "بدون دفع إلكتروني: تدفع عند استلام طلبك.",
      "val3b": "الأثمنة بالدرهم",
      "val3p": "جميع الأثمنة المعروضة بالدرهم.",
      "val4b": "تواصل مباشر",
      "val4p": "عبر الهاتف أو واتساب، من الاثنين إلى السبت، من 9ص إلى 8م.",
      "wardKicker": "03 — عوالمنا",
      "wardTitle": "ثمانية عوالم",
      "wardP1": "<b>رجال.</b> تي شيرت وملابس سباحة.",
      "wardP2": "<b>نساء.</b> فساتين، أطقم، قمصان وتريكو.",
      "wardP3": "<b>أحذية.</b> أحذية ASICS وCHAORI الرياضية، مقاسات من 39 إلى 43.",
      "wardP4": "<b>إكسسوارات.</b> إسوارات وساعات.",
      "wardBtn": "شاهد المتجر",
      "newsKicker": "تواصل معنا",
      "newsTitle": "عندك سؤال؟",
      "newsText": "حي ديور الجامع، الرباط — المغرب · الاثنين–السبت، 9ص–8م",
      "newsBtn": "تواصل معنا",
      "imgAlt": "طقم MEDSHOP",
      "imgAlt2": "إطلالة MEDSHOP",
      "wardP5": "<b>نظارات شمسية.</b> إطارات مربعة وكات-آي ومستطيلة.",
      "wardP6": "<b>قبعات.</b> سناباك، قبعات بحافة مسطحة وقبعة دلو.",
      "wardP7": "<b>أغطية هواتف.</b> أغلفة لـ Xiaomi وOppo وSamsung وiPhone.",
      "wardP8": "<b>صوتيات.</b> سماعات لاسلكية وسماعات رأس."
    },
    "reviews": {
      "crumb": "آراء العملاء",
      "title": "آراؤكم، بلا فلترة.",
      "sub": "الآراء المحفوظة على هذا الجهاز. أضف رأيك — يظهر فوراً.",
      "listKicker": "آراء على هذا الجهاز",
      "listTitle": "آراؤكم",
      "formKicker": "تجربتك",
      "formTitle": "أضف رأياً",
      "name": "الاسم",
      "city": "المدينة",
      "rating": "التقييم",
      "product": "المنتج",
      "text": "رأيك",
      "send": "انشر رأيي",
      "any": "منتج معيّن",
      "choose": "اختر منتجاً",
      "hint": "يُحفظ رأيك على هذا الجهاز فقط.",
      "thanks": "شكراً — تم حفظ رأيك على هذا الجهاز.",
      "none": "لا توجد آراء بعد.",
      "verified": "رأي محلي",
      "count": "{n} تقييم",
      "productTitle": "آراء حول هذا المنتج",
      "first": "كن أول من يشارك رأيه."
    },
    "request": {
      "crumb": "طلب منتج",
      "title": "تبحث عن قطعة؟",
      "sub": "صف المنتج الذي تبحث عنه: المقاس، اللون، الميزانية. نجيبك خلال ساعات العمل (الاثنين–السبت، 9ص–8م).",
      "formTitle": "صف طلبك",
      "name": "الاسم",
      "email": "البريد الإلكتروني",
      "phone": "الهاتف / واتساب",
      "category": "الفئة",
      "budget": "الميزانية (درهم)",
      "product": "المنتج الذي تبحث عنه",
      "details": "التفاصيل (المقاس، اللون، العلامة…)",
      "send": "أرسل طلبي",
      "hint": "بدون التزام. الرد خلال ساعات العمل (الاثنين–السبت، 9ص–8م).",
      "thanks": "تم إرسال الطلب — سنجيبك خلال ساعات العمل.",
      "any": "كل الفئات",
      "saveFail": "تعذّر إرسال الطلب. تحقّق من الإنترنت وأعد المحاولة.",
      "contactHint": "الهاتف/واتساب أو الإيميل: على الأقل وسيلة واحدة للرد عليك.",
      "contactNeeded": "زيد الهاتف/واتساب أو الإيميل باش نقدرو نجاوبوك."
    },
    "legal": {
      "crumb": "معلومات",
      "cityData": "لائحة المدن والجماعات: المندوبية السامية للتخطيط (HCP)، الإحصاء العام 2024 — عبر مجموعة البيانات المفتوحة morocco-communes (رخصة CC BY 4.0).",
      "privacy": {
        "title": "سياسة الخصوصية",
        "body": "<p>تجمع MEDSHOP البيانات اللازمة لمعالجة طلباتك: الاسم، الهاتف، عنوان التوصيل، المدينة ومحتوى الطلب.</p><h2>إلى أين تذهب بياناتك</h2><p>تُحفظ الطلبات وطلبات المنتجات والرسائل في قاعدة بيانات على الإنترنت (MantleDB). ويُرسل تنبيه يتضمن اسمك وهاتفك ومدينتك والمنتجات والمبلغ إلى التاجر عبر خدمة الإشعارات ntfy.sh. عدّادات الزيارات عمومية (Abacus). تُستنتج المدينة والبلد التقريبيان للزوار من عنوان IP عبر ipwho.is. وتُحمَّل الخطوط من Google Fonts. هذه الخدمات مستضافة خارج المغرب.</p><h2>بياناتك</h2><p>لا تُباع أبداً. لطلب الاطلاع عليها أو تصحيحها أو حذفها، تواصل معنا عبر واتساب على +212 658 905 255 مع رقم طلبك.</p><h2>التخزين المحلي</h2><p>تُحفظ السلة واللغة والمفضلة والآراء المكتوبة على هذا الجهاز ومعرّف زيارة تقني في متصفحك. إحصائيات الزيارة تسجّل نوع الجهاز والمتصفح والصفحات المُشاهدة ومصدر الزيارة والمدينة/البلد التقريبيين — بدون اسم ولا رقم هاتف.</p><h2>حقوقك</h2><p>وفقاً للقانون المغربي 09-08 المتعلق بحماية المعطيات ذات الطابع الشخصي، لك حق الاطلاع والتصحيح والاعتراض والحذف.</p><p>الطلبات عبر واتساب: +212 658 905 255 — MEDSHOP، حي ديور الجامع، الرباط، المغرب.</p>"
      },
      "terms": {
        "title": "الشروط العامة للبيع",
        "body": "<p>تحكم هذه الشروط كل طلب يُقدّم على متجر MEDSHOP الإلكتروني.</p><h2>البائع</h2><p>MEDSHOP — حي ديور الجامع، الرباط، المغرب. التواصل: +212 658 905 255 / +212 656 222 260 (اتصال أو واتساب).</p><h2>الأسعار</h2><p>الأسعار بالدرهم المغربي (DH). التوصيل مجاني في كل المغرب.</p><h2>الطلبات</h2><p>كل طلب يعني قبول هذه الشروط. نتواصل معك عبر الهاتف أو واتساب لتأكيده.</p><h2>الدفع</h2><p>لا دفع أونلاين: يتم الدفع عند الاستلام، بعد تأكيد الطلب.</p><h2>المنتجات</h2><p>الصور توضّح المنتجات؛ قد توجد اختلافات طفيفة في اللون.</p>"
      },
      "shipping": {
        "title": "التوصيل",
        "body": "<p>التوصيل <b>مجاني في كل المغرب</b>.</p><h2>التأكيد</h2><p>بعد طلبك، نتواصل معك عبر الهاتف أو واتساب لتأكيده وإخبارك بمدة التوصيل.</p><h2>الدفع</h2><p>يتم الدفع عند الاستلام. لا نطلب أي دفع إلكتروني.</p><h2>التتبّع</h2><p>يمكنك تتبّع طلبك من صفحة «تتبّع طلبي» برقم MS-XXXXXX والهاتف المستعمل، أو مراسلتنا على واتساب +212 658 905 255.</p><h2>خارج المغرب</h2><p>لأي طلب توصيل خارج المغرب، تواصل معنا عبر واتساب على +212 658 905 255.</p>"
      },
      "returns": {
        "title": "الإرجاع والاستبدال",
        "body": "<p>للإرجاع أو الاستبدال، تواصل معنا عبر واتساب على +212 658 905 255 مع رقم طلبك <b>قبل</b> إعادة القطعة.</p><h2>الشروط</h2><p>الشروط المطبّقة (المدة، حالة القطعة، المصاريف المحتملة) ستؤكدها لك خدمة العملاء عند تواصلك معنا.</p>"
      },
      "size": {
        "title": "دليل المقاسات",
        "body": "<p>قياسات إرشادية، تُؤخذ مسطّحة أو حول الجسم. بين مقاسين، اختر الأكبر.</p><h2>الأحذية (EU)</h2><ul><li>39 — القدم 24.5 سم</li><li>40 — القدم 25.2 سم</li><li>41 — القدم 25.8 سم</li><li>42 — القدم 26.5 سم</li><li>43 — القدم 27.2 سم</li><li>44 — القدم 27.8 سم</li><li>45 — القدم 28.5 سم</li></ul><h2>الملابس</h2><ul><li>S — الصدر 86–91 سم</li><li>M — الصدر 91–97 سم</li><li>L — الصدر 97–102 سم</li><li>XL — الصدر 102–107 سم</li></ul><p>عند الشك، راسلنا على واتساب +212 658 905 255 بمقاسك المعتاد وسننصحك.</p>"
      },
      "faq": {
        "title": "الأسئلة الشائعة",
        "body": "<h2>كيف أختار مقاسي؟</h2><p>كل صفحة منتج تعرض المقاسات المتوفرة. راجع دليل المقاسات؛ عند الشك راسلنا على واتساب +212 658 905 255.</p><h2>هل يمكن الدفع عند الاستلام؟</h2><p>نعم، في كل المغرب. لا نطلب أي دفع إلكتروني.</p><h2>كيف أتتبّع طلبي؟</h2><p>من صفحة «تتبّع طلبي»، برقم MS-XXXXXX والهاتف المستعمل.</p><h2>هل توصّلون خارج المغرب؟</h2><p>التوصيل مجاني في كل المغرب. لأي طلب خارج المغرب، تواصل معنا عبر واتساب.</p><h2>كيف أتواصل معكم؟</h2><p>عبر الهاتف أو واتساب على +212 658 905 255 أو +212 656 222 260، من الاثنين إلى السبت من 9ص إلى 8م.</p>"
      }
    }
  }
};

  /* ---------------- helpers ---------------- */
  function detect() {
    var q = null;
    try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
    if (q && SUPPORTED.indexOf(q) > -1) {
      try { localStorage.setItem(KEY, q); } catch (e) {}
      return q;
    }
    try {
      var s = localStorage.getItem(KEY);
      if (s && SUPPORTED.indexOf(s) > -1) return s;
    } catch (e) {}
    return 'fr';
  }

  var lang = detect();

  function get(obj, path) {
    var parts = path.split('.'), cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null || typeof cur !== 'object') return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function T(key, vars) {
    var s = get(DICT[lang], key);
    if (s === undefined) s = get(DICT.fr, key);
    if (s === undefined) return key;
    if (typeof s !== 'string') return s;
    if (vars) {
      s = s.replace(/\{(\w+)\}/g, function (m, k) {
        return vars[k] !== undefined ? vars[k] : m;
      });
    }
    return s;
  }

  function L(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[lang] !== undefined ? obj[lang] : (obj.fr !== undefined ? obj.fr : '');
  }

  function apply(root) {
    var r = root || document;
    var els = r.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) els[i].textContent = T(els[i].getAttribute('data-i18n'));
    els = r.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < els.length; j++) els[j].innerHTML = T(els[j].getAttribute('data-i18n-html'));
    els = r.querySelectorAll('[data-i18n-ph]');
    for (var k = 0; k < els.length; k++) els[k].setAttribute('placeholder', T(els[k].getAttribute('data-i18n-ph')));
    els = r.querySelectorAll('[data-i18n-aria]');
    for (var m = 0; m < els.length; m++) els[m].setAttribute('aria-label', T(els[m].getAttribute('data-i18n-aria')));
    els = r.querySelectorAll('[data-i18n-title]');
    for (var n = 0; n < els.length; n++) els[n].setAttribute('title', T(els[n].getAttribute('data-i18n-title')));
    els = r.querySelectorAll('[data-i18n-alt]');
    for (var p = 0; p < els.length; p++) els[p].setAttribute('alt', T(els[p].getAttribute('data-i18n-alt')));
    els = r.querySelectorAll('[data-i18n-content]');
    for (var q2 = 0; q2 < els.length; q2++) els[q2].setAttribute('content', T(els[q2].getAttribute('data-i18n-content')));
    var t = document.querySelector('title[data-i18n]');
    if (t) document.title = T(t.getAttribute('data-i18n'));
  }

  function setLang(l) {
    if (SUPPORTED.indexOf(l) < 0 || l === lang) return;
    try { localStorage.setItem(KEY, l); } catch (e) {}
    try {
      var u = new URL(location.href);
      u.searchParams.set('lang', l);
      location.href = u.toString();
    } catch (e) { location.reload(); }
  }

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.setAttribute('data-lang', lang);

  window.I18N = {
    DICT: DICT, SUPPORTED: SUPPORTED, lang: lang, dir: lang === 'ar' ? 'rtl' : 'ltr',
    T: T, L: L, apply: apply, setLang: setLang
  };
  window.T = T;
  window.L = L;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { apply(document); });
  else apply(document);
})();
