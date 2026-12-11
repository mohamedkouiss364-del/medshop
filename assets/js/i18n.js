/* =========================================================
   MEDSHOP — i18n (fr / en / ar) + RTL
   ========================================================= */
(function () {
  'use strict';

  var KEY = 'ms_lang';
  var SUPPORTED = ['fr', 'en', 'ar'];

  var DICT = {

    /* ======================= FRANÇAIS ======================= */
    fr: {
      meta: {
        home:     { title: 'MEDSHOP — Mode & Accessoires à Rabat', desc: "MEDSHOP — concept store à Rabat. Vêtements homme et femme, accessoires. Livraison offerte." },
        app:      { title: 'Installer l’app — MEDSHOP', desc: 'Installez MEDSHOP sur iPhone ou Android : gratuit, plein écran, sans App Store.' },
        shop:     { title: 'Boutique — MEDSHOP', desc: 'Vêtements homme et femme, accessoires. Filtrez par catégorie, saison, taille, couleur et prix.' },
        product:  { title: 'Produit — MEDSHOP', desc: 'Détails, options, couleurs et disponibilité.' },
        cart:     { title: 'Panier — MEDSHOP', desc: 'Votre panier MEDSHOP.' },
        wish:     { title: 'Favoris — MEDSHOP', desc: 'Vos articles favoris MEDSHOP.' },
        checkout: { title: 'Commande — MEDSHOP', desc: 'Finalisez votre commande MEDSHOP en quelques étapes.' },
        account:  { title: 'Mon compte — MEDSHOP', desc: 'Connexion, commandes et informations personnelles.' },
        track:    { title: 'Suivre ma commande — MEDSHOP', desc: "Suivez l'état de votre commande MEDSHOP." },
        legal:    { title: 'Informations — MEDSHOP', desc: 'Confidentialité, conditions générales, livraison, retours et FAQ MEDSHOP.' },
        contact:  { title: 'Contact — MEDSHOP', desc: 'Contactez MEDSHOP : service client à Rabat, WhatsApp et téléphone, 9h–20h.' },
        about:    { title: 'La maison — MEDSHOP', desc: 'MEDSHOP, concept store à Rabat : vêtements homme et femme, chaussures et accessoires, avec la même exigence de qualité.' },
        reviews:  { title: 'Avis clients — MEDSHOP', desc: 'Les avis vérifiés des clients MEDSHOP et le formulaire pour ajouter le vôtre.' },
        request:  { title: 'Demande de produit — MEDSHOP', desc: 'Vous cherchez une pièce précise ? Décrivez-la, nous la cherchons pour vous.' }
      },
      brand: { tagline: 'Shop Smart · Live Better' },
      nav: {
        home: 'Accueil', homme: 'Vêtements Homme', femme: 'Vêtements Femme', shoes: 'Chaussures',
        acc: 'Accessoires', new: 'Nouveautés', sale: 'Offres',
        account: 'Mon compte', wish: 'Favoris'
      },
      common: {
        search: 'Rechercher', searchLabel: 'Rechercher', searchPh: 'Vêtement, robe, bracelet…',
        close: 'Fermer', addToCart: 'Ajouter au panier', quickView: 'Aperçu rapide', details: 'Détails',
        remove: 'Retirer', subtotal: 'Sous-total', shipping: 'Livraison', free: 'Offerte', total: 'Total',
        size: 'Taille', model: 'Modèle', option: 'Option', color: 'Couleur', qty: 'Quantité', reviews: '{n} avis', rating: '{r}',
        seeAll: 'Tout voir', discover: 'Découvrir', shopNow: 'Shop now', loading: 'Chargement…',
        newBadge: 'Nouveau', bestBadge: 'Best Seller', saleBadge: 'Offres', exclBadge: 'Exclusif', trendBadge: 'Tendance',
        freeShipNote: 'Livraison offerte partout au Maroc · Retours 30 jours',
        secureNote: 'Livraison offerte · Retours 30 jours', sizeGuide: 'Guide des tailles',
        cityPick: 'Choisir une ville', citySearch: 'Rechercher une ville…', cities: 'villes',
        langLabel: 'Langue'
      },
      wa: {
        cta: 'Commander sur WhatsApp',
        hello: 'Bonjour MEDSHOP 👋',
        order: 'Bonjour MEDSHOP 👋 Je souhaite commander : {name} — {price}{variant}. {url}',
        contact: 'Bonjour MEDSHOP 👋 J’ai une question :'
      },
      drawer: {
        title: 'Panier', empty: 'Votre panier est vide.', discover: 'Découvrir la collection',
        checkout: 'Commander', viewCart: 'Voir le panier',
        note: 'Livraison offerte partout au Maroc · Retours 30 jours'
      },
      wish: {
        crumb: 'Favoris', title: 'Vos favoris', sub: "Les pièces que vous gardez à l'œil.", results: 'Pièces enregistrées',
        emptyTitle: 'Aucun favori', emptyText: "Cliquez sur le cœur d'une pièce pour la retrouver ici.",
        btn: 'Découvrir la collection'
      },
      search: { none: 'Aucun résultat pour « {q} ».' },
      toast: {
        added: '{name} · ajouté au panier', wishAdd: 'Ajouté aux favoris', wishRemove: 'Retiré des favoris',
        news: 'Merci — vous êtes inscrit à la newsletter', promoOk: 'Code MED10 appliqué — −10% au paiement',
        promoBad: 'Code invalide', required: 'Merci de compléter les champs requis', logout: 'Déconnecté',
        welcome: 'Bienvenue', accountCreated: 'Compte créé', orderNotFound: 'Commande introuvable',
        sent: 'Message envoyé — réponse sous 24h'
      },
      pwa: {
        install: "Installer l'app", title: 'MEDSHOP sur votre téléphone',
        text: "Ajoutez MEDSHOP à votre écran d'accueil : ouverture en un tap, plein écran, comme une application.",
        iosTitle: 'Installer sur iPhone',
        ios1: 'Ouvrez cette page dans Safari.',
        ios2: 'Touchez Partager (le carré avec la flèche).',
        ios3: 'Choisissez « Sur l’écran d’accueil », puis « Ajouter ».',
        hint: 'Ouvrez le menu du navigateur, puis « Installer l’application » ou « Ajouter à l’écran d’accueil ».',
        apk: "Android : télécharger l’APK (1,1 Mo)",
        ok: 'Compris', later: 'Plus tard', installed: 'Application installée'
      },
      app: {
        kicker: 'Application MEDSHOP',
        crumb: 'Application',
        title: 'Installez l’app,<br>gardez la boutique à portée.',
        sub: 'Deux façons d’avoir MEDSHOP sur votre téléphone — les deux gratuites.',
        link: 'Installer l’app',
        iosKicker: 'iPhone & iPad',
        iosBadge: 'Safari · gratuit',
        iosTitle: 'Sans App Store',
        iosText: 'Ajoutez MEDSHOP à votre écran d’accueil : elle s’ouvre en plein écran, comme une vraie application.',
        ios1: 'Ouvrez cette page dans Safari.',
        ios2: 'Touchez Partager (le carré avec la flèche).',
        ios3: 'Choisissez « Sur l’écran d’accueil », puis « Ajouter ».',
        iosNote: 'L’APK est un fichier Android : iOS ne peut pas l’installer.',
        openSite: 'Ouvrir la boutique',
        androidBadge: 'Chrome · gratuit',
        androidTitle: 'Installer sur Android',
        androidText: 'Installez l’app directement depuis Chrome — ou téléchargez le fichier APK si vous préférez.',
        installBtn: 'Installer l’application',
        installMeta: 'Sans fichier · plein écran · mises à jour automatiques',
        installHint: 'Ouvrez le menu ⋮ de Chrome, puis « Installer l’application » (ou « Ajouter à l’écran d’accueil »).',
        or: 'ou',
        apkBtn: 'Télécharger l’APK (1,1 Mo)',
        apkMeta: 'Version 1.0 · signée · Android 7+',
        and1: 'Téléchargez le fichier APK.',
        and2: 'Ouvrez-le depuis les notifications ou « Téléchargements ».',
        and3: 'Autorisez l’installation si demandé, puis touchez « Installer ».',
        qrKicker: 'Depuis un ordinateur',
        qrTitle: 'Scannez, c’est tout',
        qrText: 'Ouvrez l’appareil photo du téléphone et scannez le code correspondant.',
        qrSite: 'Page d’installation',
        qrApk: 'Fichier APK',
        note: 'L’application affiche le site en direct : une connexion est nécessaire. Les pages déjà visitées restent disponibles hors-ligne.'
      },
      footer: {
        about: "Concept store à Rabat. Vêtements homme et femme, accessoires — une sélection resserrée, la même exigence de qualité, un prix juste.",
        newsPh: 'Votre e-mail', subscribe: "S'inscrire",        shop: 'Univers', help: 'Aide', house: 'La maison',
        homme: 'Vêtements Homme', femme: 'Vêtements Femme', shoes: 'Chaussures', acc: 'Accessoires', sale: 'Offres',
        contact: 'Contact', reviews: 'Avis clients', request: 'Demande de produit', faq: 'FAQ', shipping: 'Livraison', returns: 'Retours & remboursements', track: 'Suivre ma commande',
        aboutLink: 'À propos', newLink: 'Nouveautés', account: 'Mon compte', privacy: 'Confidentialité', terms: 'Conditions générales',
        rights: '© {year} MEDSHOP — Tous droits réservés', city: 'Rabat · Maroc', cod: 'Paiement à la livraison'
      },
      home: {
        kicker: 'Concept store — Rabat',
        title: 'ELEVATE<br>YOUR <em>STYLE</em>',
        heroText: "Discover Elegance. Experience Luxury. Vêtements et accessoires — une sélection pensée pour chaque instant.",
        shopMen: 'Vêtements Homme', shopWomen: 'Vêtements Femme', scroll: 'Défiler',
        usp1t: 'Livraison offerte', usp1s: 'Partout au Maroc, sans minimum',
        usp2t: 'Retours 30 jours', usp2s: 'Sans justification',
        usp3t: 'Livraison offerte', usp3s: 'Partout au Maroc',
        usp4t: 'Service client', usp4s: '9h — 20h, 7j/7',
        s1kicker: '01 — Nouveautés', s1title: 'Le nouvel arrivage',
        sneakKicker: 'Sneakers — Collection AW27', sneakTitle: 'Le prix, en image', sneakAll: 'Tous les sneakers',
        s2kicker: '02 — Univers', s2title: 'Quatre univers, une exigence',
        s3kicker: '03 — Sélections', s3title: 'Collections à la une',
        s4kicker: '04 — Accessoires', s4title: 'Le détail qui signe',
        techKicker: '05 — Tech', techTitle: "L'électronique, choisie.", techLink: 'Tout voir',
        campKicker: 'Campagne AW27', campTitle: 'Shot in Rabat', campLink: 'Voir la campagne',
        mqNew: 'Nouvelle saison',
        storyKicker: '06 — La maison', storyTitle: 'Un concept store, pas un catalogue.',
        storyP1: "MEDSHOP réunit vêtements homme et femme et accessoires sous une même exigence : des produits utiles, bien faits, à un prix juste.",
        storyP2: "Nous choisissons peu, mais nous choisissons bien. Chaque pièce passe le même filtre — matière, usage, durabilité — pour que vous n'ayez pas à arbitrer.",
        storyBtn: 'Notre histoire',
        s6kicker: '07 — Avis clients', s6title: 'Ils achètent MEDSHOP',
        newsKicker: 'Accès anticipé', newsTitle: 'Entrez dans le cercle',
        newsText: 'Ventes privées, nouveautés en avant-première et invitations. Un e-mail par mois, jamais plus.',
        newsPh: 'Votre adresse e-mail', newsBtn: "S'inscrire", verified: 'Client vérifié',
        campaignImgAlt: 'Campagne MEDSHOP AW27', campaignMenAlt: 'Homme — quiet luxury', campaignWomenAlt: 'Femme — soirée',
        catAltMen: "L'Homme", catAltWomen: 'La Femme', catAltYoung: 'Young Style',
        accKicker: 'Vêtements', accTitle: 'Lignes nettes', accText: 'Le noir, le gris, la ville.',
        menKicker: 'Homme', menTitle: 'Ensembles', womenKicker: 'Femme', womenTitle: 'Robes'
      },
      cats: {
        homme:    { kicker: 'VÊTEMENTS HOMME', title: 'Vêtements Homme', text: 'T-shirts, ensembles, chemises et maillots. Cotons épais, coupes amples.' },
        femme:    { kicker: 'VÊTEMENTS FEMME', title: 'Vêtements Femme', text: 'Robes, ensembles et mailles. Été, mi-saison, hiver.' },
        shoes:    { kicker: 'CHAUSSURES', title: 'Chaussures', text: 'Sneakers homme et femme. Une paire pour chaque jour, du 38 au 45.' },
        accessories: { kicker: 'ACCESSOIRES', title: 'Accessoires', text: 'Bracelets cuir et acier, montres. Le détail qui signe.' },
        sale:  { kicker: 'OFFRES', title: 'Offres spéciales', text: "Jusqu'à −30 % sur une sélection, jusqu'à épuisement." }
      },
      shop: {
        crumb: 'Boutique', title: 'La boutique', results: 'Produits',
        sub: 'Homme, femme, chaussures et accessoires. Les vêtements se filtrent par saison.',
        season: 'Saison', allSeasons: 'Toutes les saisons',
        filters: 'Filtres', sortFeatured: 'Sélection', sortPriceAsc: 'Prix croissant', sortPriceDesc: 'Prix décroissant',
        sortRating: 'Mieux notés', sortNew: 'Nouveautés',
        collection: 'Univers', maxPrice: 'Prix maximum', reset: 'Réinitialiser',
        count: '{n} article(s)', empty: 'Aucun article ne correspond à ces filtres.', clear: 'Tout effacer',
        tagPrefix: 'Tag : {t}', searchTitle: 'Recherche', searchSub: 'Résultats pour « {q} »',
        titleHomme: 'Vêtements Homme', titleFemme: 'Vêtements Femme', titleShoes: 'Chaussures', titleAcc: 'Accessoires',
        subHomme: 'T-shirts, ensembles, chemises et maillots — cotons épais, coupes amples.',
        subFemme: 'Robes, ensembles et mailles — été, mi-saison, hiver.',
        subShoes: 'Sneakers homme et femme — tailles mixtes, semelles amorties, du 38 au 45.',
        subAcc: 'Bracelets cuir et acier, montres. Le détail qui signe.',
        tagNew: 'Nouveautés', tagBest: 'Meilleures ventes', tagTrending: 'Tendances', tagExclusive: 'Exclusivités', tagSale: 'Offres spéciales',
        tagSub: 'Une sélection renouvelée chaque semaine, tous univers confondus.'
      },
      pd: {
        details: 'Détails & matière', detailsBody: 'Coupe ajustée. Doublure complète. Fabriqué en petite série. Entretien : nettoyage à sec.',
        detailsAcc: 'Maroquinerie et accessoires finis à la main. Petites séries. Éviter l’exposition prolongée au soleil et à l’eau.',
        detailsTech: 'Fiche technique. Garantie 24 mois. Livré avec câble et notice. Compatible avec les accessoires de la gamme.',
        detailsSport: 'Conçu pour l\'usage intensif. Matériaux résistants, entretien facile. Garantie 12 mois.',
        shipping: 'Livraison', shippingBody: 'Rabat & Casablanca : 24h. Reste du Maroc : 48–72h. International : sur demande via WhatsApp.',
        returns: 'Retours', returnsBody: "30 jours pour changer d'avis. Article non porté, étiquette intacte. Retour gratuit au Maroc.",
        relatedKicker: 'Vous aimerez aussi', relatedTitle: 'Complétez votre sélection', all: 'Toute la boutique',
        save: '−{n}%', reviewsN: '{n} avis', home: 'Accueil'
      },
      cart: {
        crumb: 'Panier', title: 'Votre panier',
        emptyTitle: 'Votre panier est vide', emptyText: 'Les pièces que vous ajoutez apparaîtront ici.',
        discover: 'Découvrir la collection', summary: 'Récapitulatif', saved: 'Économie',
        tva: 'TVA (incluse)', promo: 'Code promo', promoBtn: 'OK', order: 'Passer la commande',
        secure: 'Commande en 2 minutes · Livraison offerte', continue: '← Continuer mes achats'
      },
      co: {
        crumb: 'Commande', title: 'Finaliser la commande',
        sub: 'Commandez en 1 minute. Livraison offerte partout au Maroc.',
        step1: '01 · Livraison', step2: '02 · Paiement', step3: '03 · Confirmation',
        address: 'Adresse de livraison', first: 'Prénom *', last: 'Nom *', email: 'E-mail *', emailOpt: 'E-mail (optionnel)', phone: 'Téléphone / WhatsApp *',
        addressLbl: 'Adresse *', address2: "Complément d'adresse (optionnel)", notes: 'Notes (optionnel)', notesPh: 'Ex. : appelez-moi après 18h', city: 'Ville *', zip: 'Code postal', country: 'Pays',
        next: 'Continuer', backCart: 'Retour au panier',
        pay: 'Paiement', card: 'Carte bancaire', cod: 'Paiement à la livraison', transfer: 'Virement bancaire',
        cardNum: 'Numéro de carte', exp: 'Expiration', cvc: 'CVC',
        demo: '', back: 'Retour', payNow: 'Confirmer la commande',
        codTitle: 'Paiement à la livraison',
        codNote: '',
        confirmNote: 'Nous vous appelons pour confirmer',
        confirmSub: 'Aucun paiement maintenant. Livraison offerte partout au Maroc.',
        confirm: 'Confirmer la commande', sending: 'Envoi…', retry: 'Réessayer',
        saveFail: "La commande n'a pas pu être envoyée. Vérifiez votre connexion puis réessayez — votre panier est conservé.",
        orderTitle: 'Votre commande', freeFrom: 'Offerte, sans minimum',
        note: 'Commande en 1 minute · Livraison offerte · Service client 9h–20h',
        okKicker: 'Commande reçue', okTitle: 'Merci, {name}.',
        okText: 'Nous vous appellerons au {phone} pour confirmer la livraison.',
        track: 'Suivre ma commande', continue: 'Continuer mes achats',
        emptyTitle: 'Panier vide', emptyText: 'Ajoutez une pièce avant de passer commande.', shop: 'Voir la boutique',
        countries: ['Maroc', 'France', 'Espagne', 'Émirats arabes unis']
      },
      acc: {
        crumb: 'Mon compte', title: 'Mon compte',
        tabLogin: 'Connexion', tabRegister: 'Créer un compte', tabOrders: 'Mes commandes',
        loginTitle: 'Connexion', loginSub: 'Retrouvez vos commandes et vos favoris.',
        email: 'E-mail', pass: 'Mot de passe', signIn: 'Se connecter',
        noAccount: 'Pas de compte ?', create: 'Créer un compte',
        regTitle: 'Créer un compte', regSub: 'Suivi de commande, favoris, accès aux ventes privées.',
        first: 'Prénom', last: 'Nom', createBtn: 'Créer mon compte',
        city: 'Ville', address: 'Adresse', addressPh: 'N°, rue, quartier',
        cities: ['Rabat', 'Salé', 'Témara', 'Skhirat', 'Casablanca', 'Mohammedia', 'Berrechid', 'Settat', 'El Jadida', 'Safi', 'Marrakech', 'Agadir', 'Tiznit', 'Ouarzazate', 'Tinghir', 'Errachidia', 'Béni Mellal', 'Khémisset', 'Kénitra', 'Sidi Kacem', 'Ouezzane', 'Chefchaouen', 'Larache', 'Tanger', 'Tétouan', 'Nador', 'Oujda', 'Fès', 'Meknès', 'Laâyoune', 'Dakhla'],
        haveAccount: 'Déjà client ?', signInLink: 'Se connecter',
        hello: 'Bonjour, {name}', logout: 'Déconnexion', orders: 'Mes commandes',
        order: 'Commande', items: '{n} article(s)', track: 'Suivre',
        none: 'Aucune commande pour le moment.', discover: 'Découvrir la boutique',
        info: 'Mes informations', nameLbl: 'Nom', emailLbl: 'E-mail', cityLbl: 'Ville', addressLbl: 'Adresse', wishLbl: 'Favoris', pieces: '{n} pièce(s)'
      },
      tr: {
        crumb: 'Suivi', title: 'Suivre ma commande',
        sub: 'Entrez votre numéro de commande pour voir où en est votre colis.',
        no: 'Numéro de commande', btn: 'Suivre',
        hint: "Vous trouverez ce numéro dans l'e-mail de confirmation.",
        s1: 'Commande confirmée', s2: 'En préparation', s3: 'Expédiée', s4: 'En livraison', s5: 'Livrée',
        confirmed: 'Commande confirmée', preparing: 'En préparation', shipped: 'Expédiée', delivering: 'En livraison', delivered: 'Livrée',
        done: 'Complété', todo: 'À venir', myOrders: 'Mes commandes', contact: 'Contacter le service client'
      },
      ct: {
        crumb: 'Contact', title: 'Parlons-en.',
        sub: 'Une question sur une taille, une commande, un retour ? Une vraie personne vous répond sous 24h.',
        formTitle: 'Écrivez-nous', name: 'Nom', phone: 'Téléphone / WhatsApp (optionnel)', email: 'E-mail (optionnel)', subject: 'Sujet', message: 'Message', send: 'Envoyer',
        subj1: 'Question sur une commande', subj2: 'Conseil produit', subj3: 'Retour / échange', subj4: 'Partenariat', subj5: 'Autre',
        store: 'La boutique', addr: 'Rabat — Maroc<br>Lun–Sam · 9h — 20h',
        service: 'Service client', serviceBody: '<a href="tel:+212658905255">+212 658 905 255</a> · <a href="https://wa.me/212658905255" target="_blank" rel="noopener">WhatsApp</a><br><a href="tel:+212656222260">+212 656 222 260</a> · <a href="https://wa.me/212656222260" target="_blank" rel="noopener">WhatsApp</a><br>9h–20h · Réponse sous 24h.',
        imgAlt: 'Boutique MEDSHOP'
      },
      ab: {
        crumb: 'La maison', kicker: 'Depuis 2019 — Rabat', title: 'Un concept store,<br>pas un catalogue.',
        sub: "Vêtements homme et femme, chaussures, accessoires : quatre univers, une seule règle — ne garder que ce qui mérite votre quotidien.",
        originKicker: '01 — Origine', originTitle: "Née d'une conviction",
        originP1: "En 2019, nous refusions une évidence : qu'il faille choisir entre la qualité d'un produit et un prix décent. Trop de marques vendent un logo. Trop peu vendent un objet qui dure.",
        originP2: "MEDSHOP est né dans un atelier de 40 m² à Rabat, avec une sélection courte et une règle : si nous ne l'utiliserions pas nous-mêmes pendant trois ans, il ne sort pas.",
        valKicker: '02 — Nos engagements', valTitle: 'Ce qui ne se négocie pas',
        val1b: 'Sélection', val1p: 'Peu de références, mais choisies une par une. Chaque univers passe le même filtre : matière, usage, durabilité.',
        val2b: 'Qualité', val2p: 'Tests réels, retours d\'expérience, contrôle à réception. Un produit qui ne tient pas la distance ne reste pas au catalogue.',
        val3b: 'Prix justes', val3p: 'Pas de marge de théâtre. Nous achetons au plus près, nous vendons au plus juste, nous expliquons le prix.',
        val4b: 'Service', val4p: 'Une vraie personne, en français, arabe ou darija, de 9h à 20h. Réponse en moins de 24h.',
        wardKicker: '03 — Nos univers', wardTitle: 'Quatre univers',
        wardP1: '<b>Homme.</b> T-shirts, ensembles, chemises et maillots — cotons épais, coupes amples.',
        wardP2: '<b>Femme.</b> Robes, ensembles et mailles — été, mi-saison, hiver.',
        wardP3: '<b>Chaussures.</b> Sneakers homme et femme — tailles mixtes, semelles amorties.',
        wardP4: '<b>Accessoires.</b> Bracelets cuir et acier, montres. Le détail qui signe.',
        wardBtn: 'Voir la boutique',
        newsKicker: 'Nous rencontrer', newsTitle: 'La boutique vous attend',
        newsText: 'Rabat — Maroc · Du lundi au samedi, 9h–20h', newsBtn: 'Nous contacter',
        imgAlt: 'Ensemble MEDSHOP', imgAlt2: 'Silhouette MEDSHOP'
      },
      reviews: {
        crumb: 'Avis clients', title: 'Vos avis, sans filtre.',
        sub: "Des retours vérifiés sur les pièces, la coupe et la livraison. Ajoutez le vôtre — il s'affiche immédiatement.",
        listKicker: 'Avis vérifiés', listTitle: 'Ils ont commandé',
        formKicker: 'Votre expérience', formTitle: 'Ajouter un avis',
        name: 'Prénom', city: 'Ville', rating: 'Note', product: 'Produit',
        text: 'Votre avis', send: 'Publier mon avis',
        any: 'Un produit en particulier', choose: 'Choisir un produit',
        hint: 'Votre avis est conservé sur cet appareil (démonstration).',
        thanks: 'Merci — votre avis est publié.', none: 'Aucun avis pour le moment.',
        verified: 'Achat vérifié', count: '{n} avis',
        productTitle: 'Avis sur ce produit', first: 'Soyez le premier à donner votre avis.'
      },
      request: {
        crumb: 'Demande de produit', title: 'Vous cherchez une pièce ?',
        sub: 'Dites-nous ce que vous cherchez : taille, couleur, budget. Nous revenons vers vous sous 24h si nous pouvons la trouver.',
        formTitle: 'Décrivez votre demande',
        name: 'Nom', email: 'E-mail (optionnel)', phone: 'Téléphone (optionnel)', category: 'Catégorie',
        budget: 'Budget (DH)', product: 'Le produit recherché', details: 'Détails (taille, couleur, marque…)',
        send: 'Envoyer ma demande', hint: 'Aucun engagement. Nous répondons sous 24h.',
        thanks: 'Demande envoyée — nous revenons vers vous sous 24h.', any: 'Toutes catégories',
        saveFail: "La demande n'a pas pu être envoyée. Vérifiez votre connexion puis réessayez."
      },
      legal: {
        crumb: 'Informations',
        privacy: {
          title: 'Politique de confidentialité',
          body: "<p>MEDSHOP collecte uniquement les données nécessaires au traitement de vos commandes : identité, coordonnées, historique d'achat.</p><h2>Vos données</h2><p>Elles ne sont jamais revendues. Elles sont conservées 3 ans après votre dernier achat, puis supprimées.</p><h2>Cookies</h2><p>Nous utilisons des cookies strictement nécessaires (panier, session) et des cookies de mesure d'audience anonymisée.</p><h2>Vos droits</h2><ul><li>Accès et rectification</li><li>Suppression (« droit à l'oubli »)</li><li>Portabilité</li><li>Opposition au marketing</li></ul><p>Demande via WhatsApp : +212 658 905 255</p>"
        },
        terms: {
          title: 'Conditions générales de vente',
          body: '<p>Les présentes conditions régissent toute commande passée sur medshop.ma.</p><h2>Prix</h2><p>Les prix sont indiqués en dirhams marocains, toutes taxes comprises. La livraison est offerte partout au Maroc.</p><h2>Commandes</h2><p>Toute commande vaut acceptation des présentes conditions. Une confirmation vous est envoyée par WhatsApp.</p><h2>Paiement</h2><p>Aucun paiement en ligne : règlement à la livraison, après confirmation de la commande par WhatsApp.</p><h2>Responsabilité</h2><p>Les photographies sont les plus fidèles possibles ; de légères variations de teinte peuvent exister.</p>'
        },
        shipping: {
          title: 'Livraison',
          body: "<p>Expédition sous 24h ouvrées pour toute commande passée avant 15h.</p><h2>Délais</h2><ul><li>Rabat &amp; Casablanca — 24h</li><li>Marrakech, Tanger, Agadir — 48h</li><li>Reste du Maroc — 48 à 72h</li><li>International — 5 à 7 jours ouvrés</li></ul><h2>Tarifs</h2><ul><li>Offerte partout au Maroc, sans minimum d'achat</li></ul><h2>Suivi</h2><p>Un numéro de suivi vous est communiqué dès l'expédition.</p>"
        },
        returns: {
          title: 'Retours & remboursements',
          body: "<p>30 jours pour changer d'avis, sans justification.</p><h2>Conditions</h2><ul><li>Article non porté, non lavé</li><li>Étiquettes intactes</li><li>Emballage d'origine</li></ul><h2>Procédure</h2><p>Demandez un retour depuis votre compte ou via WhatsApp. Le retour est gratuit au Maroc.</p><h2>Remboursement</h2><p>Sous 5 jours ouvrés après réception, sur le moyen de paiement d'origine.</p>"
        },
        faq: {
          title: 'Questions fréquentes',
          body: "<h2>Les tailles sont-elles standard ?</h2><p>Nos coupes sont ajustées. En cas de doute, prenez la taille au-dessus.</p><h2>Puis-je payer à la livraison ?</h2><p>Oui, partout au Maroc, après confirmation par WhatsApp.</p><h2>Les articles soldés sont-ils repris ?</h2><p>Oui, dans les mêmes conditions que les autres, sous 14 jours.</p><h2>Comment suivre ma commande ?</h2><p>Via la page Suivre ma commande avec votre numéro MS-XXXXXX.</p><h2>Livrez-vous à l'international ?</h2><p>Nous livrons partout au Maroc. Pour l'international, écrivez-nous sur WhatsApp.</p>"
        }
      }
    },

    /* ========================= ENGLISH ======================== */
    en: {
      meta: {
        home:     { title: 'MEDSHOP — Fashion & Accessories in Rabat', desc: "MEDSHOP — a concept store in Rabat. Men's and women's clothing and accessories. Free delivery." },
        app:      { title: 'Install the app — MEDSHOP', desc: 'Install MEDSHOP on iPhone or Android: free, full screen, no app store.' },
        shop:     { title: 'Shop — MEDSHOP', desc: "Men's and women's clothing, accessories. Filter by category, season, size, colour and price." },
        product:  { title: 'Product — MEDSHOP', desc: 'Details, options, colours and availability.' },
        cart:     { title: 'Cart — MEDSHOP', desc: 'Your MEDSHOP cart.' },
        wish:     { title: 'Wishlist — MEDSHOP', desc: 'Your favourite MEDSHOP items.' },
        checkout: { title: 'Checkout — MEDSHOP', desc: 'Complete your MEDSHOP order in a few steps.' },
        account:  { title: 'My account — MEDSHOP', desc: 'Sign in, orders and personal details.' },
        track:    { title: 'Track my order — MEDSHOP', desc: 'Track the status of your MEDSHOP order.' },
        legal:    { title: 'Information — MEDSHOP', desc: 'Privacy, terms, delivery, returns and FAQ.' },
        contact:  { title: 'Contact — MEDSHOP', desc: 'Contact MEDSHOP: customer service in Rabat, WhatsApp and phone, 9am–8pm.' },
        about:    { title: 'The house — MEDSHOP', desc: "MEDSHOP, a concept store in Rabat: men's and women's clothing, shoes and accessories with the same standard of quality." },
        reviews:  { title: 'Reviews — MEDSHOP', desc: 'Verified MEDSHOP customer reviews and the form to add yours.' },
        request:  { title: 'Product request — MEDSHOP', desc: 'Looking for a specific piece? Describe it and we will search for you.' }
      },
      brand: { tagline: 'Shop Smart · Live Better' },
      nav: {
        home: 'Home', homme: "Men's Clothing", femme: "Women's Clothing", shoes: 'Shoes',
        acc: 'Accessories', new: 'New In', sale: 'Offers',
        account: 'My account', wish: 'Wishlist'
      },
      common: {
        search: 'Search', searchLabel: 'Search', searchPh: 'Clothing, dress, bracelet…',
        close: 'Close', addToCart: 'Add to cart', quickView: 'Quick view', details: 'Details',
        remove: 'Remove', subtotal: 'Subtotal', shipping: 'Shipping', free: 'Free', total: 'Total',
        size: 'Size', model: 'Model', option: 'Option', color: 'Colour', qty: 'Quantity', reviews: '{n} reviews', rating: '{r}',
        seeAll: 'See all', discover: 'Discover', shopNow: 'Shop now', loading: 'Loading…',
        newBadge: 'New', bestBadge: 'Best Seller', saleBadge: 'Sale', exclBadge: 'Exclusive', trendBadge: 'Trending',
        freeShipNote: 'Free delivery across Morocco · 30-day returns',
        secureNote: 'Free delivery · 30-day returns', sizeGuide: 'Size guide',
        cityPick: 'Choose a city', citySearch: 'Search a city…', cities: 'cities',
        langLabel: 'Language'
      },
      wa: {
        cta: 'Order on WhatsApp',
        hello: 'Hello MEDSHOP 👋',
        order: 'Hello MEDSHOP 👋 I would like to order: {name} — {price}{variant}. {url}',
        contact: 'Hello MEDSHOP 👋 I have a question:'
      },
      drawer: {
        title: 'Cart', empty: 'Your cart is empty.', discover: 'Discover the collection',
        checkout: 'Checkout', viewCart: 'View cart',
        note: 'Free delivery across Morocco · 30-day returns'
      },
      wish: {
        crumb: 'Wishlist', title: 'Your wishlist', sub: 'The pieces you keep an eye on.', results: 'Saved items',
        emptyTitle: 'No favourites yet', emptyText: 'Tap the heart on a piece to find it here.',
        btn: 'Discover the collection'
      },
      search: { none: 'No results for “{q}”.' },
      toast: {
        added: '{name} · added to cart', wishAdd: 'Added to wishlist', wishRemove: 'Removed from wishlist',
        news: 'Thank you — you are subscribed to the newsletter', promoOk: 'Code MED10 applied — −10% at checkout',
        promoBad: 'Invalid code', required: 'Please complete the required fields', logout: 'Signed out',
        welcome: 'Welcome', accountCreated: 'Account created', orderNotFound: 'Order not found',
        sent: 'Message sent — reply within 24h'
      },
      pwa: {
        install: 'Install app', title: 'MEDSHOP on your phone',
        text: 'Add MEDSHOP to your home screen: one-tap launch, full screen, just like an app.',
        iosTitle: 'Install on iPhone',
        ios1: 'Open this page in Safari.',
        ios2: 'Tap Share (the square with an arrow).',
        ios3: 'Choose “Add to Home Screen”, then “Add”.',
        hint: 'Open your browser menu, then “Install app” or “Add to Home Screen”.',
        apk: 'Android: download the APK (1.1 MB)',
        ok: 'Got it', later: 'Later', installed: 'App installed'
      },
      app: {
        kicker: 'MEDSHOP app',
        crumb: 'App',
        title: 'Install the app,<br>keep the shop within reach.',
        sub: 'Two ways to get MEDSHOP on your phone — both free.',
        link: 'Install the app',
        iosKicker: 'iPhone & iPad',
        iosBadge: 'Safari · free',
        iosTitle: 'No App Store needed',
        iosText: 'Add MEDSHOP to your home screen: it opens full screen, just like a native app.',
        ios1: 'Open this page in Safari.',
        ios2: 'Tap Share (the square with an arrow).',
        ios3: 'Choose “Add to Home Screen”, then “Add”.',
        iosNote: 'The APK is an Android file: iOS cannot install it.',
        openSite: 'Open the shop',
        androidBadge: 'Chrome · free',
        androidTitle: 'Install on Android',
        androidText: 'Install the app straight from Chrome — or download the APK file if you prefer.',
        installBtn: 'Install the app',
        installMeta: 'No file · full screen · automatic updates',
        installHint: 'Open Chrome’s ⋮ menu, then “Install app” (or “Add to Home screen”).',
        or: 'or',
        apkBtn: 'Download the APK (1.1 MB)',
        apkMeta: 'Version 1.0 · signed · Android 7+',
        and1: 'Download the APK file.',
        and2: 'Open it from the notification or “Downloads”.',
        and3: 'Allow installation if asked, then tap “Install”.',
        qrKicker: 'From a computer',
        qrTitle: 'Scan and go',
        qrText: 'Open your phone camera and scan the matching code.',
        qrSite: 'Install page',
        qrApk: 'APK file',
        note: 'The app displays the live site: a connection is required. Pages you already visited stay available offline.'
      },
      footer: {
        about: "A concept store in Rabat. Men's and women's clothing and accessories — a tight edit, the same standard of quality, a fair price.",
        newsPh: 'Your e-mail', subscribe: 'Subscribe',
        shop: 'Worlds', help: 'Help', house: 'The house',
        homme: "Men's Clothing", femme: "Women's Clothing", shoes: 'Shoes', acc: 'Accessories', sale: 'Offers',
        contact: 'Contact', reviews: 'Reviews', request: 'Product request', faq: 'FAQ', shipping: 'Delivery', returns: 'Returns & refunds', track: 'Track my order',
        aboutLink: 'About', newLink: 'New arrivals', account: 'My account', privacy: 'Privacy', terms: 'Terms & conditions',
        rights: '© {year} MEDSHOP — All rights reserved', city: 'Rabat · Morocco', cod: 'Cash on delivery'
      },
      home: {
        kicker: 'Concept store — Rabat',
        title: 'ELEVATE<br>YOUR <em>STYLE</em>',
        heroText: 'Discover Elegance. Experience Luxury. Clothing and accessories — a selection made for every moment.',
        shopMen: "Men's Clothing", shopWomen: "Women's Clothing", scroll: 'Scroll',
        usp1t: 'Free delivery', usp1s: 'Across Morocco, no minimum',
        usp2t: '30-day returns', usp2s: 'No questions asked',
        usp3t: 'Free delivery', usp3s: 'Across Morocco',
        usp4t: 'Customer service', usp4s: '9am — 8pm, 7 days',
        s1kicker: '01 — New arrivals', s1title: 'The new drop',
        sneakKicker: 'Sneakers — AW27 collection', sneakTitle: 'The price, in the picture', sneakAll: 'All sneakers',
        s2kicker: '02 — Worlds', s2title: 'Four worlds, one standard',
        s3kicker: '03 — Selections', s3title: 'Featured collections',
        s4kicker: '04 — Accessories', s4title: 'The detail that signs',
        techKicker: '05 — Tech', techTitle: 'Electronics, chosen.', techLink: 'See all',
        campKicker: 'AW27 campaign', campTitle: 'Shot in Rabat', campLink: 'See the campaign',
        mqNew: 'New season',
        storyKicker: '06 — The house', storyTitle: 'A concept store, not a catalogue.',
        storyP1: "MEDSHOP brings men's and women's clothing and accessories under one standard: useful products, well made, at a fair price.",
        storyP2: 'We choose little, but we choose well. Every piece passes the same filter — material, use, durability — so you never have to compromise.',
        storyBtn: 'Our story',
        s6kicker: '07 — Reviews', s6title: 'They shop MEDSHOP',
        newsKicker: 'Early access', newsTitle: 'Enter the circle',
        newsText: 'Private sales, previews and invitations. One e-mail a month, never more.',
        newsPh: 'Your e-mail address', newsBtn: 'Subscribe', verified: 'Verified customer',
        campaignImgAlt: 'MEDSHOP AW27 campaign', campaignMenAlt: 'Men — quiet luxury', campaignWomenAlt: 'Women — evening',
        catAltMen: 'Men', catAltWomen: 'Women', catAltYoung: 'Young Style',
        accKicker: 'Clothing', accTitle: 'Clean lines', accText: 'Black, grey, the city.',
        menKicker: 'Men', menTitle: 'Sets', womenKicker: 'Women', womenTitle: 'Dresses'
      },
      cats: {
        homme:    { kicker: "MEN'S CLOTHING", title: "Men's Clothing", text: 'T-shirts, sets, shirts and swim shorts. Heavy cotton, relaxed cuts.' },
        femme:    { kicker: "WOMEN'S CLOTHING", title: "Women's Clothing", text: 'Dresses, sets and knitwear. Summer, mid-season, winter.' },
        shoes:    { kicker: 'SHOES', title: 'Shoes', text: 'Sneakers for men and women. One pair for every day, sizes 38 to 45.' },
        accessories: { kicker: 'ACCESSORIES', title: 'Accessories', text: 'Leather and steel bracelets, watches. The detail that signs.' },
        sale:  { kicker: 'OFFERS', title: 'Special offers', text: 'Up to 30% off a selection, while stock lasts.' }
      },
      shop: {
        crumb: 'Shop', title: 'The shop', results: 'Products',
        sub: "Men's and women's clothing, shoes and accessories. Clothing filters by season.",
        season: 'Season', allSeasons: 'All seasons',
        filters: 'Filters', sortFeatured: 'Featured', sortPriceAsc: 'Price: low to high', sortPriceDesc: 'Price: high to low',
        sortRating: 'Top rated', sortNew: 'Newest',
        collection: 'World', maxPrice: 'Maximum price', reset: 'Reset',
        count: '{n} item(s)', empty: 'No item matches these filters.', clear: 'Clear all',
        tagPrefix: 'Tag: {t}', searchTitle: 'Search', searchSub: 'Results for “{q}”',
        titleHomme: "Men's Clothing", titleFemme: "Women's Clothing", titleShoes: 'Shoes', titleAcc: 'Accessories',
        subHomme: 'T-shirts, sets, shirts and swim shorts — heavy cotton, relaxed cuts.',
        subFemme: 'Dresses, sets and knitwear — summer, mid-season, winter.',
        subShoes: 'Sneakers for men and women — unisex sizing, cushioned soles, sizes 38 to 45.',
        subAcc: 'Leather and steel bracelets, watches. The detail that signs.',
        tagNew: 'New Arrivals', tagBest: 'Best Sellers', tagTrending: 'Trending Now', tagExclusive: 'Exclusives', tagSale: 'Special Offers',
        tagSub: 'A selection refreshed every week, across every world.'
      },
      pd: {
        details: 'Details & material', detailsBody: 'Fitted cut. Full lining. Made in small series. Care: dry clean only.',
        detailsAcc: 'Leather goods and accessories finished by hand. Small series. Avoid prolonged exposure to sun and water.',
        detailsTech: 'Spec sheet. 24-month warranty. Cable and manual included. Compatible with the rest of the range.',
        detailsSport: 'Built for intense use. Resistant materials, easy care. 12-month warranty.',
        shipping: 'Delivery', shippingBody: 'Rabat & Casablanca: 24h. Rest of Morocco: 48–72h. International: on request via WhatsApp.',
        returns: 'Returns', returnsBody: '30 days to change your mind. Unworn item, tags intact. Free returns in Morocco.',
        relatedKicker: 'You may also like', relatedTitle: 'Complete your selection', all: 'The whole shop',
        save: '−{n}%', reviewsN: '{n} reviews', home: 'Home'
      },
      cart: {
        crumb: 'Cart', title: 'Your cart',
        emptyTitle: 'Your cart is empty', emptyText: 'The pieces you add will appear here.',
        discover: 'Discover the collection', summary: 'Summary', saved: 'You save',
        tva: 'VAT (included)', promo: 'Promo code', promoBtn: 'OK', order: 'Checkout',
        secure: 'Checkout in 2 minutes · Free delivery', continue: '← Continue shopping'
      },
      co: {
        crumb: 'Checkout', title: 'Complete your order',
        sub: 'Order in 1 minute. Free shipping across Morocco.',
        step1: '01 · Delivery', step2: '02 · Payment', step3: '03 · Confirmation',
        address: 'Delivery address', first: 'First name *', last: 'Last name *', email: 'E-mail *', emailOpt: 'E-mail (optional)', phone: 'Phone / WhatsApp *',
        addressLbl: 'Address *', address2: 'Address line 2 (optional)', notes: 'Notes (optional)', notesPh: 'E.g. call me after 6pm', city: 'City *', zip: 'Postcode', country: 'Country',
        next: 'Continue', backCart: 'Back to cart',
        pay: 'Payment', card: 'Card', cod: 'Cash on delivery', transfer: 'Bank transfer',
        cardNum: 'Card number', exp: 'Expiry', cvc: 'CVC',
        demo: '', back: 'Back', payNow: 'Confirm order',
        codTitle: 'Cash on delivery',
        codNote: '',
        confirmNote: 'We call you to confirm',
        confirmSub: 'No payment now. Free shipping across Morocco.',
        confirm: 'Confirm order', sending: 'Sending…', retry: 'Try again',
        saveFail: 'Your order could not be sent. Check your connection and try again — your cart is saved.',
        orderTitle: 'Your order', freeFrom: 'Free, no minimum',
        note: 'Order in 1 minute · Free shipping · Customer service 9am–8pm',
        okKicker: 'Order received', okTitle: 'Thank you, {name}.',
        okText: 'We will call you on {phone} to confirm delivery.',
        track: 'Track my order', continue: 'Continue shopping',
        emptyTitle: 'Empty cart', emptyText: 'Add a piece before checking out.', shop: 'Go to shop',
        countries: ['Morocco', 'France', 'Spain', 'United Arab Emirates']
      },
      acc: {
        crumb: 'My account', title: 'My account',
        tabLogin: 'Sign in', tabRegister: 'Create account', tabOrders: 'My orders',
        loginTitle: 'Sign in', loginSub: 'Find your orders and favourites again.',
        email: 'E-mail', pass: 'Password', signIn: 'Sign in',
        noAccount: 'No account?', create: 'Create an account',
        regTitle: 'Create an account', regSub: 'Order tracking, favourites, access to private sales.',
        first: 'First name', last: 'Last name', createBtn: 'Create my account',
        city: 'City', address: 'Address', addressPh: 'No., street, district',
        cities: ['Rabat', 'Salé', 'Temara', 'Skhirat', 'Casablanca', 'Mohammedia', 'Berrechid', 'Settat', 'El Jadida', 'Safi', 'Marrakech', 'Agadir', 'Tiznit', 'Ouarzazate', 'Tinghir', 'Errachidia', 'Beni Mellal', 'Khemisset', 'Kenitra', 'Sidi Kacem', 'Ouezzane', 'Chefchaouen', 'Larache', 'Tangier', 'Tetouan', 'Nador', 'Oujda', 'Fez', 'Meknes', 'Laayoune', 'Dakhla'],
        haveAccount: 'Already a customer?', signInLink: 'Sign in',
        hello: 'Hello, {name}', logout: 'Sign out', orders: 'My orders',
        order: 'Order', items: '{n} item(s)', track: 'Track',
        none: 'No orders yet.', discover: 'Discover the shop',
        info: 'My details', nameLbl: 'Name', emailLbl: 'E-mail', cityLbl: 'City', addressLbl: 'Address', wishLbl: 'Wishlist', pieces: '{n} piece(s)'
      },
      tr: {
        crumb: 'Tracking', title: 'Track my order',
        sub: 'Enter your order number to see where your parcel is.',
        no: 'Order number', btn: 'Track',
        hint: 'You will find this number in the confirmation e-mail.',
        s1: 'Order confirmed', s2: 'Preparing', s3: 'Shipped', s4: 'Out for delivery', s5: 'Delivered',
        confirmed: 'Order confirmed', preparing: 'Preparing', shipped: 'Shipped', delivering: 'Out for delivery', delivered: 'Delivered',
        done: 'Completed', todo: 'Upcoming', myOrders: 'My orders', contact: 'Contact customer service'
      },
      ct: {
        crumb: 'Contact', title: 'Let’s talk.',
        sub: 'A question about a size, an order, a return? A real person replies within 24h.',
        formTitle: 'Write to us', name: 'Name', phone: 'Phone / WhatsApp (optional)', email: 'E-mail (optional)', subject: 'Subject', message: 'Message', send: 'Send',
        subj1: 'Question about an order', subj2: 'Product advice', subj3: 'Return / exchange', subj4: 'Partnership', subj5: 'Other',
        store: 'The store', addr: 'Rabat — Morocco<br>Mon–Sat · 9am — 8pm',
        service: 'Customer service', serviceBody: '<a href="tel:+212658905255">+212 658 905 255</a> · <a href="https://wa.me/212658905255" target="_blank" rel="noopener">WhatsApp</a><br><a href="tel:+212656222260">+212 656 222 260</a> · <a href="https://wa.me/212656222260" target="_blank" rel="noopener">WhatsApp</a><br>9am–8pm · Reply within 24h.',
        imgAlt: 'MEDSHOP store'
      },
      ab: {
        crumb: 'The house', kicker: 'Since 2019 — Rabat', title: 'A concept store,<br>not a catalogue.',
        sub: "Men's and women's clothing, shoes, accessories: four worlds, one rule — keep only what deserves your everyday.",
        originKicker: '01 — Origin', originTitle: 'Born of a conviction',
        originP1: 'In 2019 we refused an obvious thing: that you should have to choose between the quality of a product and a decent price. Too many brands sell a logo. Too few sell an object that lasts.',
        originP2: 'MEDSHOP was born in a 40 m² workshop in Rabat, with a short selection and one rule: if we would not use it ourselves for three years, it does not go out.',
        valKicker: '02 — Our commitments', valTitle: 'What is not negotiable',
        val1b: 'Selection', val1p: 'Few references, chosen one by one. Every world passes the same filter: material, use, durability.',
        val2b: 'Quality', val2p: 'Real tests, feedback, checks on arrival. A product that cannot go the distance does not stay in the catalogue.',
        val3b: 'Fair prices', val3p: 'No theatre margin. We buy as close as possible, sell as fair as possible, and explain the price.',
        val4b: 'Service', val4p: 'A real person, in French, Arabic or English, from 9am to 8pm. Reply within 24h.',
        wardKicker: '03 — Our worlds', wardTitle: 'Four worlds',
        wardP1: '<b>Men.</b> T-shirts, sets, shirts and swim shorts — heavy cotton, relaxed cuts.',
        wardP2: '<b>Women.</b> Dresses, sets and knitwear — summer, mid-season, winter.',
        wardP3: '<b>Shoes.</b> Sneakers for men and women — unisex sizing, cushioned soles.',
        wardP4: '<b>Accessories.</b> Leather and steel bracelets, watches. The detail that signs.',
        wardBtn: 'See the shop',
        newsKicker: 'Meet us', newsTitle: 'The store is waiting',
        newsText: 'Rabat — Morocco · Monday to Saturday, 9am–8pm', newsBtn: 'Contact us',
        imgAlt: 'MEDSHOP set', imgAlt2: 'MEDSHOP silhouette'
      },
      reviews: {
        crumb: 'Reviews', title: 'Your reviews, unfiltered.',
        sub: 'Verified feedback on the pieces, the fit and the delivery. Add yours — it appears right away.',
        listKicker: 'Verified reviews', listTitle: 'They ordered',
        formKicker: 'Your experience', formTitle: 'Add a review',
        name: 'First name', city: 'City', rating: 'Rating', product: 'Product',
        text: 'Your review', send: 'Publish my review',
        any: 'A particular product', choose: 'Choose a product',
        hint: 'Your review is kept on this device (demo).',
        thanks: 'Thank you — your review is published.', none: 'No reviews yet.',
        verified: 'Verified purchase', count: '{n} reviews',
        productTitle: 'Reviews for this product', first: 'Be the first to leave a review.'
      },
      request: {
        crumb: 'Product request', title: 'Looking for a piece?',
        sub: 'Tell us what you are after: size, colour, budget. We get back to you within 24h if we can find it.',
        formTitle: 'Describe your request',
        name: 'Name', email: 'E-mail (optional)', phone: 'Phone (optional)', category: 'Category',
        budget: 'Budget (DH)', product: 'The product you are looking for', details: 'Details (size, colour, brand…)',
        send: 'Send my request', hint: 'No commitment. We reply within 24h.',
        thanks: 'Request sent — we will get back to you within 24h.', any: 'All categories',
        saveFail: 'Your request could not be sent. Check your connection and try again.'
      },
      legal: {
        crumb: 'Information',
        privacy: {
          title: 'Privacy policy',
          body: '<p>MEDSHOP collects only the data needed to process your orders: identity, contact details and purchase history.</p><h2>Your data</h2><p>It is never resold. It is kept for 3 years after your last purchase, then deleted.</p><h2>Cookies</h2><p>We use strictly necessary cookies (cart, session) and anonymised analytics cookies.</p><h2>Your rights</h2><ul><li>Access and rectification</li><li>Deletion (right to be forgotten)</li><li>Portability</li><li>Opt-out of marketing</li></ul><p>Requests via WhatsApp: +212 658 905 255</p>'
        },
        terms: {
          title: 'Terms & conditions',
          body: '<p>These terms govern any order placed on medshop.ma.</p><h2>Prices</h2><p>Prices are shown in Moroccan dirhams, all taxes included. Delivery is free across Morocco.</p><h2>Orders</h2><p>Any order implies acceptance of these terms. A confirmation is sent via WhatsApp.</p><h2>Payment</h2><p>No online payment: cash on delivery, after order confirmation via WhatsApp.</p><h2>Liability</h2><p>Photographs are as faithful as possible; slight variations in shade may occur.</p>'
        },
        shipping: {
          title: 'Delivery',
          body: '<p>Dispatched within 24 working hours for any order placed before 3pm.</p><h2>Times</h2><ul><li>Rabat &amp; Casablanca — 24h</li><li>Marrakech, Tangier, Agadir — 48h</li><li>Rest of Morocco — 48 to 72h</li><li>International — 5 to 7 working days</li></ul><h2>Rates</h2><ul><li>Free across Morocco, no minimum order</li></ul><h2>Tracking</h2><p>A tracking number is sent as soon as your order ships.</p>'
        },
        returns: {
          title: 'Returns & refunds',
          body: '<p>30 days to change your mind, no reason needed.</p><h2>Conditions</h2><ul><li>Item unworn, unwashed</li><li>Tags intact</li><li>Original packaging</li></ul><h2>Process</h2><p>Request a return from your account or via WhatsApp. Returns are free in Morocco.</p><h2>Refund</h2><p>Within 5 working days of receipt, to the original payment method.</p>'
        },
        faq: {
          title: 'Frequently asked questions',
          body: '<h2>Are the sizes standard?</h2><p>Our cuts are fitted. If in doubt, take the size above.</p><h2>Can I pay on delivery?</h2><p>Yes, anywhere in Morocco, after confirmation via WhatsApp.</p><h2>Are sale items returnable?</h2><p>Yes, under the same conditions, within 14 days.</p><h2>How do I track my order?</h2><p>On the Track my order page with your MS-XXXXXX number.</p><h2>Do you ship internationally?</h2><p>We deliver across Morocco. For international orders, contact us on WhatsApp.</p>'
        }
      }
    },

    /* ========================= العربية ======================== */
    ar: {
      meta: {
        home:     { title: 'MEDSHOP — أزياء وإكسسوارات في الرباط', desc: 'MEDSHOP — متجر شامل في الرباط. ملابس رجال ونساء وإكسسوارات. توصيل مجاني.' },
        app:      { title: 'تثبيت التطبيق — MEDSHOP', desc: 'ثبّت MEDSHOP على الأيفون أو الأندرويد: مجاناً، بشاشة كاملة، بلا متجر تطبيقات.' },
        shop:     { title: 'المتجر — MEDSHOP', desc: 'ملابس رجال ونساء وإكسسوارات. فلترة حسب القسم والفصل والمقاس واللون والسعر.' },
        product:  { title: 'المنتج — MEDSHOP', desc: 'التفاصيل والخيارات والألوان والتوفر.' },
        cart:     { title: 'السلة — MEDSHOP', desc: 'سلة MEDSHOP الخاصة بك.' },
        wish:     { title: 'المفضلة — MEDSHOP', desc: 'منتجات MEDSHOP المفضلة لديك.' },
        checkout: { title: 'إتمام الطلب — MEDSHOP', desc: 'أكمل طلبك من MEDSHOP في خطوات قليلة.' },
        account:  { title: 'حسابي — MEDSHOP', desc: 'تسجيل الدخول والطلبات والمعلومات الشخصية.' },
        track:    { title: 'تتبّع طلبي — MEDSHOP', desc: 'تتبّع حالة طلبك من MEDSHOP.' },
        legal:    { title: 'معلومات — MEDSHOP', desc: 'الخصوصية والشروط والتوصيل والإرجاع والأسئلة الشائعة.' },
        contact:  { title: 'اتصل بنا — MEDSHOP', desc: 'تواصل مع MEDSHOP: خدمة العملاء في الرباط، واتساب وهاتف، 9ص–8م.' },
        about:    { title: 'الدار — MEDSHOP', desc: 'MEDSHOP، متجر شامل في الرباط: ملابس رجال ونساء وأحذية وإكسسوارات بنفس معيار الجودة.' },
        reviews:  { title: 'آراء العملاء — MEDSHOP', desc: 'آراء موثّقة لعملاء MEDSHOP ونموذج لإضافة رأيك.' },
        request:  { title: 'طلب منتج — MEDSHOP', desc: 'تبحث عن قطعة معيّنة؟ صفها لنا وسنبحث عنها.' }
      },
      brand: { tagline: 'تسوّق بذكاء · عش أفضل' },
      nav: {
        home: 'الرئيسية', homme: 'ملابس الرجال', femme: 'ملابس النساء', shoes: 'أحذية',
        acc: 'إكسسوارات', new: 'جديد', sale: 'عروض',
        account: 'حسابي', wish: 'المفضلة'
      },
      common: {
        search: 'ابحث', searchLabel: 'ابحث', searchPh: 'ملابس، فستان، إسوارة…',
        close: 'إغلاق', addToCart: 'أضف إلى السلة', quickView: 'نظرة سريعة', details: 'التفاصيل',
        remove: 'إزالة', subtotal: 'المجموع الفرعي', shipping: 'التوصيل', free: 'مجاني', total: 'المجموع',
        size: 'المقاس', model: 'الطراز', option: 'الخيار', color: 'اللون', qty: 'الكمية', reviews: '{n} تقييم', rating: '{r}',
        seeAll: 'عرض الكل', discover: 'اكتشف', shopNow: 'تسوّق الآن', loading: 'جارٍ التحميل…',
        newBadge: 'جديد', bestBadge: 'الأكثر مبيعاً', saleBadge: 'عرض', exclBadge: 'حصري', trendBadge: 'رائج',
        freeShipNote: 'توصيل مجاني في كل المغرب · إرجاع خلال 30 يوماً',
        secureNote: 'توصيل مجاني · إرجاع خلال 30 يوماً', sizeGuide: 'دليل المقاسات',
        cityPick: 'اختر مدينة', citySearch: 'ابحث عن مدينة…', cities: 'مدينة',
        langLabel: 'اللغة'
      },
      wa: {
        cta: 'اطلب عبر واتساب',
        hello: 'مرحباً MEDSHOP 👋',
        order: 'مرحباً MEDSHOP 👋 بغيت نطلب: {name} — {price}{variant}. {url}',
        contact: 'مرحباً MEDSHOP 👋 عندي سؤال:'
      },
      drawer: {
        title: 'السلة', empty: 'سلتك فارغة.', discover: 'اكتشف التشكيلة',
        checkout: 'إتمام الطلب', viewCart: 'عرض السلة',
        note: 'توصيل مجاني في كل المغرب · إرجاع خلال 30 يوماً'
      },
      wish: {
        crumb: 'المفضلة', title: 'مفضلتك', sub: 'القطع التي تتابعها.', results: 'القطع المحفوظة',
        emptyTitle: 'لا مفضلة بعد', emptyText: 'اضغط على القلب في أي قطعة لتجدها هنا.',
        btn: 'اكتشف التشكيلة'
      },
      search: { none: 'لا نتائج لـ «{q}».' },
      toast: {
        added: '{name} · أُضيف إلى السلة', wishAdd: 'أُضيف إلى المفضلة', wishRemove: 'أُزيل من المفضلة',
        news: 'شكراً — تم اشتراكك في النشرة', promoOk: 'تم تطبيق الكود MED10 — خصم 10% عند الدفع',
        promoBad: 'كود غير صالح', required: 'يرجى إكمال الحقول المطلوبة', logout: 'تم تسجيل الخروج',
        welcome: 'مرحباً', accountCreated: 'تم إنشاء الحساب', orderNotFound: 'الطلب غير موجود',
        sent: 'تم إرسال الرسالة — رد خلال 24 ساعة'
      },
      pwa: {
        install: 'ثبّت التطبيق', title: 'MEDSHOP فالهاتف ديالك',
        text: 'زيد MEDSHOP للشاشة الرئيسية: كيتفتح بضغطة وحدة، بشاشة كاملة، بحال شي تطبيق.',
        iosTitle: 'التثبيت فالأيفون',
        ios1: 'حل هاد الصفحة فـSafari.',
        ios2: 'ضغط على المشاركة (المربع بالسهم).',
        ios3: 'اختار «إضافة إلى الشاشة الرئيسية»، ومن بعد «إضافة».',
        hint: 'حل قائمة المتصفح، ومن بعد «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».',
        apk: 'أندرويد: تحميل ملف APK (1.1 ميغا)',
        ok: 'فهمت', later: 'من بعد', installed: 'تثبت التطبيق'
      },
      app: {
        kicker: 'تطبيق MEDSHOP',
        crumb: 'التطبيق',
        title: 'ثبّت التطبيق،<br>وخلّي المتجر قريب منك.',
        sub: 'جوج طرق باش يكون MEDSHOP فالهاتف ديالك — بجوج مجاناً.',
        link: 'تثبيت التطبيق',
        iosKicker: 'أيفون وآيباد',
        iosBadge: 'Safari · مجاناً',
        iosTitle: 'بلا App Store',
        iosText: 'زيد MEDSHOP للشاشة الرئيسية: كيتفتح بشاشة كاملة، بحال شي تطبيق حقيقي.',
        ios1: 'حل هاد الصفحة فـSafari.',
        ios2: 'ضغط على المشاركة (المربع بالسهم).',
        ios3: 'اختار «إضافة إلى الشاشة الرئيسية»، ومن بعد «إضافة».',
        iosNote: 'ملف APK ديال الأندرويد: الأيفون ما يقدرش يثبتو.',
        openSite: 'حل المتجر',
        androidBadge: 'Chrome · مجاناً',
        androidTitle: 'التثبيت على أندرويد',
        androidText: 'ثبّت التطبيق مباشرة من Chrome — ولا حمّل ملف APK إلا بغيتي.',
        installBtn: 'ثبّت التطبيق',
        installMeta: 'بلا ملف · شاشة كاملة · تحديثات تلقائية',
        installHint: 'حل قائمة ⋮ فـChrome، ومن بعد «تثبيت التطبيق» (ولا «إضافة إلى الشاشة الرئيسية»).',
        or: 'أو',
        apkBtn: 'تحميل APK (1.1 ميغا)',
        apkMeta: 'الإصدار 1.0 · موقّع · أندرويد 7+',
        and1: 'حمّل ملف APK.',
        and2: 'حلّو من الإشعارات ولا من «التنزيلات».',
        and3: 'سمح بالتثبيت إلا طلب منك، ومن بعد ضغط «تثبيت».',
        qrKicker: 'من الحاسوب',
        qrTitle: 'سكاني وكافي',
        qrText: 'حل كاميرا الهاتف وسكاني الكود المناسب.',
        qrSite: 'صفحة التثبيت',
        qrApk: 'ملف APK',
        note: 'التطبيق كيعرض الموقع مباشرة: خاصو اتصال بالإنترنت. الصفحات اللي زرتي من قبل كيبقاو متاحين بلا شبكة.'
      },
      footer: {
        about: 'متجر شامل في الرباط. ملابس رجال ونساء وإكسسوارات — اختيار مركّز، نفس معيار الجودة وسعر منصف.',
        newsPh: 'بريدك الإلكتروني', subscribe: 'اشترك',
        shop: 'العوالم', help: 'المساعدة', house: 'الدار',
        homme: 'ملابس الرجال', femme: 'ملابس النساء', shoes: 'أحذية', acc: 'إكسسوارات', sale: 'عروض',
        contact: 'اتصل بنا', reviews: 'آراء العملاء', request: 'طلب منتج', faq: 'الأسئلة الشائعة', shipping: 'التوصيل', returns: 'الإرجاع والاسترداد', track: 'تتبّع طلبي',
        aboutLink: 'من نحن', newLink: 'وصل حديثاً', account: 'حسابي', privacy: 'الخصوصية', terms: 'الشروط العامة',
        rights: '© {year} MEDSHOP — جميع الحقوق محفوظة', city: 'الرباط · المغرب', cod: 'الدفع عند الاستلام'
      },
      home: {
        kicker: 'متجر شامل — الرباط',
        title: 'ارتق<br><em>بأناقتك</em>',
        heroText: 'اكتشف الأناقة. عِش الرفاهية. ملابس وإكسسوارات — اختيار مدروس لكل لحظة.',
        shopMen: 'ملابس الرجال', shopWomen: 'ملابس النساء', scroll: 'مرّر',
        usp1t: 'توصيل مجاني', usp1s: 'في كل المغرب، بدون حد أدنى',
        usp2t: 'إرجاع خلال 30 يوماً', usp2s: 'دون تبرير',
        usp3t: 'توصيل مجاني', usp3s: 'في كل المغرب',
        usp4t: 'خدمة العملاء', usp4s: '9ص — 8م، 7 أيام',
        s1kicker: '01 — وصل حديثاً', s1title: 'الوصول الجديد',
        sneakKicker: 'أحذية رياضية — مجموعة AW27', sneakTitle: 'الثمن فالصورة', sneakAll: 'كل الأحذية',
        s2kicker: '02 — العوالم', s2title: 'أربعة عوالم، معيار واحد',
        s3kicker: '03 — مختارات', s3title: 'مجموعات مميّزة',
        s4kicker: '04 — إكسسوارات', s4title: 'التفصيل الذي يوقّع',
        techKicker: '05 — تقنية', techTitle: 'الإلكترونيات، بانتقاء.', techLink: 'عرض الكل',
        campKicker: 'حملة AW27', campTitle: 'صُوّرت في الرباط', campLink: 'شاهد الحملة',
        mqNew: 'موسم جديد',
        storyKicker: '06 — الدار', storyTitle: 'متجر شامل، لا كتالوغ.',
        storyP1: 'تجمع MEDSHOP ملابس الرجال والنساء والإكسسوارات تحت معيار واحد: منتجات مفيدة، مصنوعة جيداً، بسعر منصف.',
        storyP2: 'نختار القليل، لكن نختاره جيداً. كل قطعة تمرّ عبر نفس الفلتر — المادة، الاستخدام، المتانة — حتى لا تضطر للتنازل.',
        storyBtn: 'قصتنا',
        s6kicker: '07 — آراء العملاء', s6title: 'يشترون من MEDSHOP',
        newsKicker: 'وصول مبكر', newsTitle: 'انضم إلى الدائرة',
        newsText: 'بيع خاص، إصدارات جديدة قبل الجميع ودعوات. رسالة واحدة في الشهر، لا أكثر.',
        newsPh: 'بريدك الإلكتروني', newsBtn: 'اشترك', verified: 'عميل موثّق',
        campaignImgAlt: 'حملة MEDSHOP AW27', campaignMenAlt: 'رجال — رفاهية هادئة', campaignWomenAlt: 'نساء — سهرة',
        catAltMen: 'الرجل', catAltWomen: 'المرأة', catAltYoung: 'ستايل شبابي',
        accKicker: 'ملابس', accTitle: 'خطوط نظيفة', accText: 'الأسود، الرمادي، المدينة.',
        menKicker: 'رجال', menTitle: 'أطقم', womenKicker: 'نساء', womenTitle: 'فساتين'
      },
      cats: {
        homme:    { kicker: 'ملابس الرجال', title: 'ملابس الرجال', text: 'تي شيرت، أطقم، قمصان وشورتات سباحة. قطن ثقيل وقصّات واسعة.' },
        femme:    { kicker: 'ملابس النساء', title: 'ملابس النساء', text: 'فساتين، أطقم وتريكو. صيف، بين المواسم، شتاء.' },
        shoes:    { kicker: 'أحذية', title: 'أحذية', text: 'أحذية رياضية للرجال والنساء. زوج لكل يوم، من 38 إلى 45.' },
        accessories: { kicker: 'إكسسوارات', title: 'إكسسوارات', text: 'إسوارات جلد وفولاذ، ساعات. التفصيل الذي يوقّع.' },
        sale:  { kicker: 'عروض', title: 'عروض خاصة', text: 'حتى 30% خصم على مختارات، حتى نفاد المخزون.' }
      },
      shop: {
        crumb: 'المتجر', title: 'المتجر', results: 'المنتجات',
        sub: 'ملابس رجال ونساء وأحذية وإكسسوارات. الملابس تُفلتر حسب الفصل.',
        season: 'الفصل', allSeasons: 'كل الفصول',
        filters: 'فلترة', sortFeatured: 'مختارة', sortPriceAsc: 'السعر: من الأقل', sortPriceDesc: 'السعر: من الأعلى',
        sortRating: 'الأعلى تقييماً', sortNew: 'الأحدث',
        collection: 'العالم', maxPrice: 'أقصى سعر', reset: 'إعادة تعيين',
        count: '{n} منتج', empty: 'لا يوجد منتج يطابق هذه الفلاتر.', clear: 'مسح الكل',
        tagPrefix: 'وسم: {t}', searchTitle: 'بحث', searchSub: 'نتائج «{q}»',
        titleHomme: 'ملابس الرجال', titleFemme: 'ملابس النساء', titleShoes: 'أحذية', titleAcc: 'إكسسوارات',
        subHomme: 'تي شيرت، أطقم، قمصان وشورتات سباحة — قطن ثقيل وقصّات واسعة.',
        subFemme: 'فساتين، أطقم وتريكو — صيف، بين المواسم، شتاء.',
        subShoes: 'أحذية رياضية للرجال والنساء — مقاسات مشتركة ونعل مبطّن، من 38 إلى 45.',
        subAcc: 'إسوارات جلد وفولاذ، ساعات. التفصيل الذي يوقّع.',
        tagNew: 'وصل حديثاً', tagBest: 'الأكثر مبيعاً', tagTrending: 'رائج الآن', tagExclusive: 'حصري', tagSale: 'عروض خاصة',
        tagSub: 'اختيار يتجدّد كل أسبوع، عبر كل العوالم.'
      },
      pd: {
        details: 'التفاصيل والمواد', detailsBody: 'قصّة مضبوطة. بطانة كاملة. صناعة بكميات صغيرة. العناية: تنظيف جاف.',
        detailsAcc: 'جلديات وإكسسوارات بلمسات يدوية. كميات صغيرة. تجنّب التعرض الطويل للشمس والماء.',
        detailsTech: 'بطاقة تقنية. ضمان 24 شهراً. يُسلّم مع كابل ودليل. متوافق مع بقية المجموعة.',
        detailsSport: 'مصمم للاستخدام المكثف. مواد مقاومة وعناية سهلة. ضمان 12 شهراً.',
        shipping: 'التوصيل', shippingBody: 'الرباط والدار البيضاء: 24 ساعة. باقي المغرب: 48–72 ساعة. دولي: عند الطلب عبر واتساب.',
        returns: 'الإرجاع', returnsBody: '30 يوماً لتغيير رأيك. المنتج غير مستعمل والملصقات سليمة. إرجاع مجاني في المغرب.',
        relatedKicker: 'قد يعجبك أيضاً', relatedTitle: 'أكمل اختيارك', all: 'كل المتجر',
        save: '−{n}%', reviewsN: '{n} تقييم', home: 'الرئيسية'
      },
      cart: {
        crumb: 'السلة', title: 'سلتك',
        emptyTitle: 'سلتك فارغة', emptyText: 'القطع التي تضيفها ستظهر هنا.',
        discover: 'اكتشف التشكيلة', summary: 'الملخّص', saved: 'التوفير',
        tva: 'الضريبة (مشمولة)', promo: 'كود خصم', promoBtn: 'موافق', order: 'إتمام الطلب',
        secure: 'اطلب في دقيقتين · توصيل مجاني', continue: '← متابعة التسوّق'
      },
      co: {
        crumb: 'الطلب', title: 'إتمام الطلب',
        sub: 'اطلب في دقيقة واحدة. التوصيل مجاني في كل المغرب.',
        step1: '01 · التوصيل', step2: '02 · الدفع', step3: '03 · التأكيد',
        address: 'عنوان التوصيل', first: 'الاسم الشخصي *', last: 'الاسم العائلي *', email: 'البريد الإلكتروني *', emailOpt: 'البريد الإلكتروني (اختياري)', phone: 'الهاتف / واتساب *',
        addressLbl: 'العنوان *', address2: 'تكملة العنوان (اختياري)', notes: 'ملاحظات (اختياري)', notesPh: 'مثال: عيّطو ليا من بعد 6', city: 'المدينة *', zip: 'الرمز البريدي', country: 'البلد',
        next: 'المتابعة', backCart: 'العودة إلى السلة',
        pay: 'الدفع', card: 'بطاقة بنكية', cod: 'الدفع عند الاستلام', transfer: 'تحويل بنكي',
        cardNum: 'رقم البطاقة', exp: 'الانتهاء', cvc: 'CVC',
        demo: '', back: 'رجوع', payNow: 'تأكيد الطلب',
        codTitle: 'الدفع عند الاستلام',
        codNote: '',
        confirmNote: 'غادي نتصلو بيك للتأكيد',
        confirmSub: 'ما كاين حتى دفع دابا. التوصيل مجاني في كل المغرب.',
        confirm: 'تأكيد الطلب', sending: 'جارٍ الإرسال…', retry: 'إعادة المحاولة',
        saveFail: 'تعذّر إرسال الطلب. تحقّق من الإنترنت وأعد المحاولة — السلة ديالك محفوظة.',
        orderTitle: 'طلبك', freeFrom: 'مجاني، بدون حد أدنى',
        note: 'اطلب في دقيقة · التوصيل مجاني · خدمة العملاء 9ص–8م',
        okKicker: 'تم استلام الطلب', okTitle: 'شكراً، {name}.',
        okText: 'غادي نتصلو بيك على {phone} باش نأكدو التوصيل.',
        track: 'تتبّع طلبي', continue: 'متابعة التسوّق',
        emptyTitle: 'السلة فارغة', emptyText: 'أضف قطعة قبل إتمام الطلب.', shop: 'إلى المتجر',
        countries: ['المغرب', 'فرنسا', 'إسبانيا', 'الإمارات العربية المتحدة']
      },
      acc: {
        crumb: 'حسابي', title: 'حسابي',
        tabLogin: 'تسجيل الدخول', tabRegister: 'إنشاء حساب', tabOrders: 'طلباتي',
        loginTitle: 'تسجيل الدخول', loginSub: 'استعد طلباتك ومفضلتك.',
        email: 'البريد الإلكتروني', pass: 'كلمة المرور', signIn: 'تسجيل الدخول',
        noAccount: 'لا تملك حساباً؟', create: 'إنشاء حساب',
        regTitle: 'إنشاء حساب', regSub: 'تتبّع الطلبات، المفضلة، والوصول إلى البيع الخاص.',
        first: 'الاسم الشخصي', last: 'الاسم العائلي', createBtn: 'إنشاء حسابي',
        city: 'المدينة', address: 'العنوان', addressPh: 'الرقم، الشارع، الحي',
        cities: ['الرباط', 'سلا', 'تمارة', 'الصخيرات', 'الدار البيضاء', 'المحمدية', 'برشيد', 'سطات', 'الجديدة', 'آسفي', 'مراكش', 'أكادير', 'تيزنيت', 'ورزازات', 'تنغير', 'الراشيدية', 'بني ملال', 'الخميسات', 'القنيطرة', 'سيدي قاسم', 'وزان', 'شفشاون', 'العرائش', 'طنجة', 'تطوان', 'الناظور', 'وجدة', 'فاس', 'مكناس', 'العيون', 'الداخلة'],
        haveAccount: 'عميل بالفعل؟', signInLink: 'تسجيل الدخول',
        hello: 'مرحباً، {name}', logout: 'تسجيل الخروج', orders: 'طلباتي',
        order: 'طلب', items: '{n} قطعة', track: 'تتبّع',
        none: 'لا توجد طلبات حالياً.', discover: 'اكتشف المتجر',
        info: 'معلوماتي', nameLbl: 'الاسم', emailLbl: 'البريد الإلكتروني', cityLbl: 'المدينة', addressLbl: 'العنوان', wishLbl: 'المفضلة', pieces: '{n} قطعة'
      },
      tr: {
        crumb: 'التتبّع', title: 'تتبّع طلبي',
        sub: 'أدخل رقم طلبك لمعرفة مكان شحنتك.',
        no: 'رقم الطلب', btn: 'تتبّع',
        hint: 'ستجد هذا الرقم في رسالة التأكيد.',
        s1: 'تم تأكيد الطلب', s2: 'قيد التحضير', s3: 'تم الشحن', s4: 'قيد التوصيل', s5: 'تم التوصيل',
        confirmed: 'تم تأكيد الطلب', preparing: 'قيد التحضير', shipped: 'تم الشحن', delivering: 'قيد التوصيل', delivered: 'تم التوصيل',
        done: 'مكتمل', todo: 'قادم', myOrders: 'طلباتي', contact: 'تواصل مع خدمة العملاء'
      },
      ct: {
        crumb: 'اتصل بنا', title: 'لنتحدّث.',
        sub: 'سؤال عن مقاس أو طلب أو إرجاع؟ شخص حقيقي يجيبك خلال 24 ساعة.',
        formTitle: 'اكتب إلينا', name: 'الاسم', phone: 'الهاتف / واتساب (اختياري)', email: 'البريد الإلكتروني (اختياري)', subject: 'الموضوع', message: 'الرسالة', send: 'إرسال',
        subj1: 'سؤال عن طلب', subj2: 'نصيحة حول منتج', subj3: 'إرجاع / استبدال', subj4: 'شراكة', subj5: 'أخرى',
        store: 'المتجر', addr: 'الرباط — المغرب<br>الاثنين–السبت · 9ص — 8م',
        service: 'خدمة العملاء', serviceBody: '<a href="tel:+212658905255">+212 658 905 255</a> · <a href="https://wa.me/212658905255" target="_blank" rel="noopener">واتساب</a><br><a href="tel:+212656222260">+212 656 222 260</a> · <a href="https://wa.me/212656222260" target="_blank" rel="noopener">واتساب</a><br>9ص–8م · الرد خلال 24 ساعة.',
        imgAlt: 'متجر MEDSHOP'
      },
      ab: {
        crumb: 'الدار', kicker: 'منذ 2019 — الرباط', title: 'متجر شامل،<br>لا كتالوغ.',
        sub: 'ملابس رجال ونساء، أحذية وإكسسوارات: أربعة عوالم وقاعدة واحدة — لا نحتفظ إلا بما يستحق يومك.',
        originKicker: '01 — البداية', originTitle: 'وُلد من قناعة',
        originP1: 'في 2019 رفضنا أمراً بديهياً: أن تُجبر على الاختيار بين جودة المنتج وسعر منصف. علامات كثيرة تبيع شعاراً، وقليل منها يبيع شيئاً يدوم.',
        originP2: 'وُلد MEDSHOP في ورشة 40 م² بالرباط، باختيار قصير وقاعدة واحدة: ما لا نستخدمه نحن ثلاث سنوات، لا يخرج.',
        valKicker: '02 — التزاماتنا', valTitle: 'ما لا يُتفاوض عليه',
        val1b: 'الاختيار', val1p: 'مراجع قليلة، لكن مختارة واحدة واحدة. كل عالم يمرّ بنفس الفلتر: المادة، الاستخدام، المتانة.',
        val2b: 'الجودة', val2p: 'اختبارات حقيقية، آراء، وفحص عند الاستلام. المنتج الذي لا يصمد لا يبقى في الكتالوغ.',
        val3b: 'أسعار منصفة', val3p: 'لا هوامش مسرحية. نشتري من الأقرب، نبيع بالأنسب، ونشرح السعر.',
        val4b: 'الخدمة', val4p: 'شخص حقيقي، بالعربية أو الفرنسية أو الدارجة، من 9ص إلى 8م. رد خلال أقل من 24 ساعة.',
        wardKicker: '03 — عوالمنا', wardTitle: 'أربعة عوالم',
        wardP1: '<b>رجال.</b> تي شيرت، أطقم، قمصان وشورتات سباحة — قطن ثقيل وقصّات واسعة.',
        wardP2: '<b>نساء.</b> فساتين، أطقم وتريكو — صيف، بين المواسم، شتاء.',
        wardP3: '<b>أحذية.</b> أحذية رياضية للرجال والنساء — مقاسات مشتركة ونعل مبطّن.',
        wardP4: '<b>إكسسوارات.</b> إسوارات جلد وفولاذ، ساعات. التفصيل الذي يوقّع.',
        wardBtn: 'شاهد المتجر',
        newsKicker: 'لقاؤنا', newsTitle: 'المتجر بانتظارك',
        newsText: 'الرباط — المغرب · من الاثنين إلى السبت، 9ص–8م', newsBtn: 'تواصل معنا',
        imgAlt: 'طقم MEDSHOP', imgAlt2: 'إطلالة MEDSHOP'
      },
      reviews: {
        crumb: 'آراء العملاء', title: 'آراؤكم، بلا فلترة.',
        sub: 'تجارب موثّقة حول القطع والقصّة والتوصيل. أضف رأيك — يظهر فوراً.',
        listKicker: 'آراء موثّقة', listTitle: 'لقد طلبوا',
        formKicker: 'تجربتك', formTitle: 'أضف رأياً',
        name: 'الاسم', city: 'المدينة', rating: 'التقييم', product: 'المنتج',
        text: 'رأيك', send: 'انشر رأيي',
        any: 'منتج معيّن', choose: 'اختر منتجاً',
        hint: 'يُحفظ رأيك على هذا الجهاز (عرض تجريبي).',
        thanks: 'شكراً — تم نشر رأيك.', none: 'لا توجد آراء بعد.',
        verified: 'شراء موثّق', count: '{n} تقييم',
        productTitle: 'آراء حول هذا المنتج', first: 'كن أول من يشارك رأيه.'
      },
      request: {
        crumb: 'طلب منتج', title: 'تبحث عن قطعة؟',
        sub: 'أخبرنا بما تبحث عنه: المقاس، اللون، الميزانية. نعود إليك خلال 24 ساعة إن استطعنا إيجاده.',
        formTitle: 'صف طلبك',
        name: 'الاسم', email: 'البريد الإلكتروني (اختياري)', phone: 'الهاتف (اختياري)', category: 'الفئة',
        budget: 'الميزانية (درهم)', product: 'المنتج الذي تبحث عنه', details: 'التفاصيل (المقاس، اللون، العلامة…)',
        send: 'أرسل طلبي', hint: 'بدون التزام. نرد خلال 24 ساعة.',
        thanks: 'تم إرسال الطلب — سنعود إليك خلال 24 ساعة.', any: 'كل الفئات',
        saveFail: 'تعذّر إرسال الطلب. تحقّق من الإنترنت وأعد المحاولة.'
      },
      legal: {
        crumb: 'معلومات',
        privacy: {
          title: 'سياسة الخصوصية',
          body: '<p>تجمع MEDSHOP فقط البيانات اللازمة لمعالجة طلباتك: الهوية ومعلومات الاتصال وسجل الشراء.</p><h2>بياناتك</h2><p>لا تُباع أبداً. تُحفظ 3 سنوات بعد آخر عملية شراء ثم تُحذف.</p><h2>ملفات تعريف الارتباط</h2><p>نستخدم ملفات ضرورية فقط (السلة، الجلسة) وملفات قياس جمهور مجهولة الهوية.</p><h2>حقوقك</h2><ul><li>الاطلاع والتصحيح</li><li>الحذف (حق النسيان)</li><li>نقل البيانات</li><li>الاعتراض على التسويق</li></ul><p>الطلبات عبر واتساب: +212 658 905 255</p>'
        },
        terms: {
          title: 'الشروط العامة للبيع',
          body: '<p>تحكم هذه الشروط كل طلب يُقدّم على medshop.ma.</p><h2>الأسعار</h2><p>الأسعار بالدرهم المغربي، شاملة كل الضرائب. التوصيل مجاني في كل المغرب.</p><h2>الطلبات</h2><p>كل طلب يعني قبول هذه الشروط. يُرسل تأكيد عبر واتساب.</p><h2>الدفع</h2><p>لا دفع أونلاين: الدفع عند الاستلام، بعد تأكيد الطلب عبر واتساب.</p><h2>المسؤولية</h2><p>الصور بأقصى دقة ممكنة؛ قد توجد اختلافات طفيفة في الدرجة.</p>'
        },
        shipping: {
          title: 'التوصيل',
          body: '<p>الشحن خلال 24 ساعة عمل لكل طلب قبل الساعة 3 بعد الزوال.</p><h2>المدد</h2><ul><li>الرباط والدار البيضاء — 24 ساعة</li><li>مراكش، طنجة، أكادير — 48 ساعة</li><li>باقي المغرب — 48 إلى 72 ساعة</li><li>دولي — 5 إلى 7 أيام عمل</li></ul><h2>الأسعار</h2><ul><li>مجاني في كل المغرب، بدون حد أدنى للطلب</li></ul><h2>التتبّع</h2><p>يُرسل رقم تتبّع بمجرد شحن الطلب.</p>'
        },
        returns: {
          title: 'الإرجاع والاسترداد',
          body: '<p>30 يوماً لتغيير رأيك، دون تبرير.</p><h2>الشروط</h2><ul><li>القطعة غير مرتدية وغير مغسولة</li><li>الملصقات سليمة</li><li>التغليف الأصلي</li></ul><h2>الإجراء</h2><p>اطلب الإرجاع من حسابك أو عبر واتساب. الإرجاع مجاني في المغرب.</p><h2>الاسترداد</h2><p>خلال 5 أيام عمل بعد الاستلام، على وسيلة الدفع الأصلية.</p>'
        },
        faq: {
          title: 'الأسئلة الشائعة',
          body: '<h2>هل المقاسات قياسية؟</h2><p>قصّاتنا مضبوطة. عند الشك اختر المقاس الأعلى.</p><h2>هل يمكن الدفع عند الاستلام؟</h2><p>نعم، في كل المغرب، بعد التأكيد عبر واتساب.</p><h2>هل تُرجع القطع المخفّضة؟</h2><p>نعم، بنفس الشروط، خلال 14 يوماً.</p><h2>كيف أتتبّع طلبي؟</h2><p>من صفحة تتبّع طلبي برقم MS-XXXXXX.</p><h2>هل تشحنون دولياً؟</h2><p>نوصّل في كل المغرب. للطلبات الدولية، تواصل معنا عبر واتساب.</p>'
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
