/**
 * Catalogue des textes fixes de index.html et des composants (header, footer), en français.
 *
 * Le texte reste dans le HTML (affichage immédiat) avec une clé data-i18n / data-i18n-html /
 * data-i18n-<attribut> ; tests/views/static_texts.test.js vérifie que les deux sont identiques.
 * data-i18n-html : texte mêlé de balises (liens, gras), conservé tel quel.
 *
 * Ce fichier n'est PAS chargé par l'application (elle affiche le HTML tel quel, 63 Ko de texte qu'elle
 * ne lit jamais) : il sert aux tests et à une future traduction (js/utils/i18n_dom.js). Les quelques
 * clés que le code lit vraiment sont aussi dans FR.html (js/i18n/fr.js), un test vérifie qu'elles
 * sont identiques.
 */
export const FR_HTML = Object.freeze({
    qcmSetupScreen: Object.freeze({
        theorie: 'THÉORIE',
        vousNEtesPasConnecte: "Vous n'êtes pas connecté",
        vosResultatsDExamensSont:
            'Vos résultats d\'examens sont stockés localement. <a href="#" data-action="FirebaseAuthopenAuthModal" data-prevent-default style="color: var(--accent-orange); text-decoration: underline" >Créez un compte (100% gratuit)</a > pour synchroniser votre progression et ne jamais la perdre.',
        entrainement: 'Entraînement',
        examen: 'Examen',
        revision: 'Révision',
        perfectionnement: 'Perfectionnement',
        modeEntrainementChoisissez:
            'Mode Entraînement : choisissez votre thème et volume. Correction immédiate après chaque question.',
        nombreDeQuestions: 'NOMBRE DE QUESTIONS',
        themeSpecifiqueOptionnel: 'THÈME SPÉCIFIQUE',
        questionsAPiege: 'Questions à piège',
        questionsAPiegeAide:
            'Seulement les questions qui contiennent un piège, en commençant par celles où vous vous êtes déjà trompé.',
        tousLesThemes: 'Tous les thèmes',
        palierObjectif: 'PALIER OBJECTIF',
        commencer: 'COMMENCER',
        consulterLaBanqueDe: 'Consulter la Banque de Questions',
    }),
    qcmScreen: Object.freeze({
        modeExamen: 'MODE EXAMEN',
        chargement: 'Chargement...',
    }),
    statsScreen: Object.freeze({
        statistiques: 'STATISTIQUES',
        vousNEtesPasConnecte: "Vous n'êtes pas connecté",
        vosStatistiquesDeRevision:
            'Vos statistiques de révision sont stockées localement. <a href="#" data-action="FirebaseAuthopenAuthModal" data-prevent-default style="color: var(--accent-orange); text-decoration: underline" >Créez un compte (100% gratuit)</a > pour les synchroniser sur tous vos appareils.',
    }),
    revisionAxesScreen: Object.freeze({
        axesDeRevision: 'AXES DE RÉVISION',
    }),
    qcmBankScreen: Object.freeze({
        banqueDeQuestions: 'BANQUE DE QUESTIONS',
        placeholderRechercherParMotCle: 'Rechercher par mot-clé (ex: cumulus)...',
        tousLesThemes: 'Tous les thèmes',
        meteo: 'Météo',
        mecavol: 'Mécavol',
        materiel: 'Matériel',
        pilotage: 'Pilotage',
        reglementation: 'Réglementation',
        facteursHumains: 'Facteurs humains',
        milieuNaturel: 'Milieu naturel',
    }),
    welcomeScreen: Object.freeze({
        bienvenue: 'Bienvenue',
        preparezVotreBrevet: 'Préparez votre brevet, tenez votre carnet.',
        lesQcmOfficielsLesCours:
            'Les QCM officiels de la FFVL, les cours et votre carnet de vol, réunis au même endroit.',
        quelEstVotreNiveau: 'Quel est votre niveau ?',
        ilAdapteLesQuestions:
            "Il adapte les questions et les cours. Vous pourrez le changer à tout moment en haut de l'écran.",
        ariaLabelNiveauDePilote: 'Niveau de pilote',
        brevetInitial: 'Brevet Initial',
        niveauVert: 'Niveau vert',
        brevetDePilote: 'Brevet de Pilote',
        niveauBleu: 'Niveau bleu',
        piloteConfirme: 'Pilote Confirmé',
        niveauMarron: 'Niveau marron',
        tousLesNiveaux: 'Tous les niveaux',
        toutLeProgramme: 'Tout le programme',
        parOuCommencer: 'Par où commencer ?',
        sitesDeVol: 'Sites de vol',
        meteoEtVolabiliteDes: 'Météo et volabilité des sites de vol autour de vous.',
        carteEtListeDesSites: 'Carte et liste des sites de vol autour de vous.',
        carnetDeVol: 'Carnet de vol',
        vosVolsLImportDe: "Vos vols, l'import de traces .igc et le suivi du matériel.",
        theorie: 'Théorie',
        qcmOfficielsFfvlExamens: 'QCM officiels FFVL, examens blancs et révisions.',
        bibliotheque: 'Bibliothèque',
        lesCoursEtLivrets: 'Les cours et livrets PDF officiels.',
        aucunCompteRequis:
            'Aucun compte requis : vos données restent sur cet appareil, sauf si vous vous connectez pour les synchroniser.',
    }),
    libraryScreen: Object.freeze({
        bibliotheque: 'BIBLIOTHÈQUE',
        placeholderRechercherUnDossier: 'Rechercher un dossier, une affiche...',
        parCategorie: 'PAR CATÉGORIE',
        avisProprieteDocuments:
            'Ces documents appartiennent à la FFVL et à leurs auteurs. Ils sont présentés ici pour faciliter la formation des pilotes.',
    }),
    courseScreen: Object.freeze({
        retourALaBibliotheque: 'Retour à la bibliothèque',
    }),
    sitesScreen: Object.freeze({
        sitesDeVol: 'SITES DE VOL',
        rayonMaximal: 'Rayon maximal :',
        n50Km: '50 km',
        placeholderAdresseOuVille: 'Adresse ou ville (ex: Annecy)...',
        valider: 'Valider',
        titleEnregistrerCeLieu: 'Enregistrer ce lieu',
        gps: 'GPS',
        aucunPointDeReference: 'Aucun point de référence (GPS désactivé).',
        orientation: 'Orientation',
        type: 'Type',
        parametresDeCalculMeteo: 'Paramètres de calcul météo',
        modeleMeteo: 'Modèle Météo :',
        aromeMeteoFrance: 'AROME (Météo-France)',
        iconEuDwd: 'ICON-EU (DWD)',
        iconDwdGlobal: 'ICON (DWD, global)',
        ecmwfIfs: 'ECMWF (IFS)',
        gfsNoaa: 'GFS (NOAA)',
        selectionAutomatiqueOpenMeteoMultiModele: 'Sélection automatique (Open-Meteo, multi-modèles)',
        dureeDesPrevisions: 'Durée des prévisions :',
        n24Heures: '24 Heures',
        n48Heures: '48 Heures',
        n72Heures: '72 Heures',
        n5Jours: '5 Jours',
        n7Jours: '7 Jours',
        modeDeCalculDu: 'Mode de calcul du vent :',
        filtresPersonnelsChampsLibres: 'Filtres Personnels (champs libres)',
        monMaterielPlagesDes: 'Mon Matériel (plages des voiles)',
        aucuneVoileValideConfiguree: 'Aucune voile valide configurée. Retour au mode manuel.',
        limitesDeVentKmH: 'Limites de vent (km/h) :',
        ventMin: 'Vent Min',
        ventMax: 'Vent Max',
        rafalesMax: 'Rafales Max',
        placeholderRechercherUnSite: 'Rechercher un site, ville, code postal...',
        favoris: 'Favoris',
        comparer: 'Comparer',
        titleComparerMesSites: 'Comparer mes sites favoris côte-à-côte',
        heureDeVol: 'Heure de vol :',
        chargementDesPrevisions: 'Chargement des prévisions...',
        masquerLesSitesSans: 'Masquer les sites sans créneau volable dans les',
        titleRemonterEnHaut: 'Remonter en haut',
    }),
    sitesMapView: Object.freeze({
        cartographie: 'Cartographie',
        windy: 'Windy',
        meteoP: 'Météo-P.',
        pgEarth: 'PG Earth',
        paraglidable: 'Paraglidable',
        frontsIsobares: 'Fronts & Isobares',
        plus: 'Plus',
        titleCartesActives: 'Cartes actives',
        windy2: 'Windy :',
        general: 'Général',
        ouvrir: 'Ouvrir',
        meteoParapente: 'Météo-Parapente :',
        general2: 'Général',
        ouvrir2: 'Ouvrir',
        paraglidingEarth: 'Paragliding Earth :',
        general3: 'Général',
        ouvrir3: 'Ouvrir',
        paraglidable2: 'Paraglidable :',
        general4: 'Général',
        ouvrir4: 'Ouvrir',
        frontsIsobares2: 'Fronts & Isobares :',
        meteoFrance: 'Météo-France',
        ouvrir5: 'Ouvrir',
        carteInteractiveDesFronts: 'Carte Interactive des Fronts',
        meteoFranceNAutorisePasLIntegration:
            "Météo-France n'autorise pas l'intégration directe de cette carte interactive.",
        ouvrirLaCarteIsobares: 'Ouvrir la carte Isobares',
    }),
    mapToggleFullscreen: Object.freeze({
        pleinEcran: 'Plein écran',
    }),
    conditionsStrategyPanel: Object.freeze({
        definitionDesMeilleuresConditions: 'Définition des meilleures conditions :',
        meilleuresConditions: 'Meilleures conditions',
        plusProcheGps: 'Plus proche (GPS)',
        nomAZ: 'Nom (A - Z)',
        creneauContinu: 'Créneau continu',
        demiJournee: 'Demi-journée',
        journeeComplete: 'Journée complète',
        volumeTotal: 'Volume total',
    }),
    logbookScreen: Object.freeze({
        carnetDeVol: 'CARNET DE VOL',
        ajouterUneSession: 'Ajouter une session',
        toutRecalculer: 'Tout recalculer',
        importerFfvl: 'Importer un export FFVL',
        exporterEnPdf: 'Exporter en PDF',
        ajouterUnEquipement: 'Ajouter un Équipement',
        type: 'Type :',
        voile: 'Voile',
        sellette: 'Sellette',
        parachuteDeSecours: 'Parachute de Secours',
        accessoire: 'Accessoire',
        linkedRescue: 'Secours monté sur cette sellette :',
        noneOrNotApplicable: 'Aucun / Non applicable',
        marque: 'Marque :',
        choisirOuSaisie: '-- Choisir ou Saisie Libre --',
        autre: 'Autre...',
        placeholderSpecifiezLaMarque: 'Spécifiez la marque...',
        modele: 'Modèle :',
        choisirOuSaisie2: '-- Choisir ou Saisie Libre --',
        autre2: 'Autre...',
        placeholderSpecifiezLeModele: 'Spécifiez le modèle...',
        taille: 'Taille :',
        choisirOuSaisie3: '-- Choisir ou Saisie Libre --',
        autre3: 'Autre...',
        placeholderSpecifiezLaTaille: 'Spécifiez la taille...',
        couleur: 'Couleur :',
        choisirOuSaisie4: '-- Choisir ou Saisie Libre --',
        autre4: 'Autre...',
        placeholderSpecifiezLaCouleur: 'Spécifiez la couleur...',
        nomDuMaterielAuto: 'Nom du matériel (auto) :',
        placeholderExSupairBirdy: 'Ex: Supair Birdy 2 M',
        ventMinKmH: 'Vent min (km/h) :',
        ventMaxKmH: 'Vent max (km/h) :',
        dateDAchat: "Date d'achat :",
        derniereRevision: 'Dernière révision :',
        dernierPliage: 'Dernier pliage :',
        periodiciteTemps: 'Périodicité (Temps) :',
        tousLes12Mois: 'Tous les 12 mois (1 an)',
        tousLes24Mois: 'Tous les 24 mois (2 ans)',
        tousLes6Mois: 'Tous les 6 mois',
        aucunControleRequis: 'Aucun contrôle requis / Jamais',
        periodiciteHeures: 'Périodicité (Heures) :',
        nonApplicable: 'Non applicable',
        toutesLes50Heures: 'Toutes les 50 heures',
        toutesLes100Heures: 'Toutes les 100 heures',
        toutesLes150Heures: 'Toutes les 150 heures',
        toutesLes200Heures: 'Toutes les 200 heures',
        enregistrerLEquipement: "Enregistrer l'équipement",
        annuler: 'Annuler',
    }),
    common: Object.freeze({
        fermer: 'Fermer',
        espaceSynchro: 'ESPACE SYNCHRO',
        theorie: 'Théorie',
        qcm: 'QCM',
        axesDeRevision: 'Axes de révision',
        biblio: 'Biblio',
        stats: 'Stats',
        sites: 'Sites',
        carnet: 'Carnet',
        titleMaterielAReviser: 'Matériel à réviser',
        historique: 'Activités',
        statistiques: 'Statistiques',
        materiel: 'Matériel',
        securite: 'Sécurité',
        urgence: 'Urgence',
        checkLists: 'Check-lists',
        maSigr: 'Ma SIGR',
        ice: 'Fiche ICE',
        manuel: 'Manuel',
    }),
    authSetupRequiredView: Object.freeze({
        laSynchronisationEnLigne: "La synchronisation en ligne n'est pas activée sur ce déploiement.",
        pourActiverLaSynchronisation: 'Pour activer la synchronisation de vos statistiques sur tous vos appareils :',
        creezUnProjetSur: 'Créez un projet sur la console Firebase.',
        activezLAuthentificationParEmailMot:
            "Activez l'authentification par email/mot de passe et la base de données Firestore.",
        renseignezVosClesDans: 'Renseignez vos clés dans le fichier <code>js/firebase_config.js</code>.',
        basculezA: 'Basculez <code>IS_FIREBASE_ENABLED</code> à <code>true</code>.',
        consentementRequisPourLa: 'Consentement requis pour la synchronisation',
        pourCreerUnCompte:
            "Pour créer un compte et synchroniser vos statistiques, vous devez accepter le stockage de vos informations d'authentification et de vos scores sur nos serveurs sécurisés (Firebase).",
        gererMesPreferences: 'Gérer mes préférences',
    }),
    authAnonymousView: Object.freeze({
        connexion: 'Connexion',
        sInscrire: "S'inscrire",
        gratuit: 'Gratuit',
        adresseEmail: 'Adresse Email',
        placeholderPiloteEmailCom: 'pilote@email.com',
        motDePasse: 'Mot de passe',
        resterConnecte: 'Rester connecté',
        motDePasseOublie: 'Mot de passe oublié ?',
        seConnecter: 'Se connecter',
        etSansPubliciteElle: "et sans publicité. Elle vous permet de sauvegarder vos statistiques d'entraînement.",
        lInscriptionEst100Gratuite: "L'inscription est 100% gratuite",
        adresseEmail2: 'Adresse Email',
        placeholderPiloteEmailCom2: 'pilote@email.com',
        motDePasseMin: 'Mot de passe (min 6 car.)',
        confirmerLeMotDe: 'Confirmer le mot de passe',
        resterConnecte2: 'Rester connecté',
        sInscrireGratuitement: "S'inscrire gratuitement",
    }),
    authLoggedInView: Object.freeze({
        emailProtected: '[email protected]',
        compteConnecteSynchronise: 'Compte connecté & synchronisé',
        statut: 'Statut :',
        actif: 'Actif',
        derniereSynchro: 'Dernière synchro :',
        jamais: 'Jamais',
        synchro: 'Synchro',
        deconnexion: 'Déconnexion',
        activerLesAlertesMeteo: 'Activer les alertes météo',
        titleRecevoirUneNotification: 'Recevoir une notification quand un site favori devient volable, même app fermée',
        supprimerMonCompte: 'Supprimer mon compte',
        supprimerMonCompteTitre: 'Supprimer mon compte et mes données en ligne',
        supprimerMonCompteTexte:
            "Votre compte et <strong>toutes vos données en ligne</strong> seront supprimés : carnet de vol et traces GPS, matériel, statistiques du QCM, préférences, fiche d'urgence en ligne et alertes météo. <strong>C'est définitif</strong> : rien ne pourra être récupéré.",
        supprimerMonCompteLocal:
            "Les données de <strong>cet appareil</strong> restent ici. Pour les garder ailleurs, utilisez d'abord <strong>Exporter</strong> ci-dessous ; pour les retirer aussi, effacez les données de ce site dans les réglages de votre navigateur.",
        motDePasseConfirmation: 'Confirmez avec votre mot de passe',
        annuler: 'Annuler',
        supprimerDefinitivement: 'Supprimer définitivement',
    }),
    localBackup: Object.freeze({
        titre: 'Sauvegarde sur cet appareil',
        texte: 'Sans compte ni connexion : enregistrez toutes vos données (carnet de vol, équipement, statistiques, préférences) dans un fichier, puis restaurez-les quand vous voulez.',
        exporter: 'Exporter',
        importer: 'Importer',
    }),
    moreMapsBottomSheet: Object.freeze({
        cartesExternes: 'CARTES EXTERNES',
        selectionnezUneCarteSupplementaire: 'Sélectionnez une carte supplémentaire',
    }),
    gpsBottomSheet: Object.freeze({
        sYRendreAvec: "S'y rendre avec...",
        waze: 'Waze',
        googleMaps: 'Google Maps',
        applePlans: 'Apple Plans',
    }),
    gdprBanner: Object.freeze({
        respectDeVotreVie: 'Respect de votre vie privée',
        nousUtilisonsDesTechnologies:
            'Nous utilisons des technologies de stockage local (comme <code>localStorage</code>) et des services cloud (Firebase) pour assurer le fonctionnement de l\'application, sauvegarder vos thèmes et préférences, conserver vos statistiques d\'entraînement, et synchroniser vos données sur tous vos appareils. Pour en savoir plus, consultez notre <a role="button" tabindex="0" data-action="showModal" data-args="&#39;gdpr-privacy-modal&#39;">Politique de Confidentialité</a >.',
        parametrer: 'Paramétrer',
        toutRefuser: 'Tout refuser',
        toutAccepter: 'Tout accepter',
    }),
    gdprSettingsModal: Object.freeze({
        optionsDeConfidentialite: 'Options de Confidentialité',
        personnalisezVosPreferencesConcernant:
            'Personnalisez vos préférences concernant les données stockées et traitées par cette application.',
        fonctionnementTheme: 'Fonctionnement & Thème',
        essentiel: 'Essentiel',
        permetDeConserverVos:
            "Permet de conserver vos préférences d'affichage (mode sombre/clair) et votre niveau de pilotage sélectionné. Obligatoire pour le bon fonctionnement.",
        statistiquesDEntrainement: "Statistiques d'Entraînement",
        stockeLocalementVosScores:
            "Stocke localement vos scores de QCM et votre historique d'examens afin de suivre votre progression. Si désactivé, l'historique local sera effacé.",
        synchronisationCloudCompte: 'Synchronisation Cloud & Compte',
        permetDeCreerUn:
            "Permet de créer un compte et de sauvegarder vos statistiques d'entraînement dans notre base de données sécurisée (Firebase) pour y accéder depuis vos autres appareils.",
        geolocalisationGps: 'Géolocalisation (GPS)',
        utiliseLeGpsDe:
            'Utilise le GPS de votre appareil pour calculer les distances vous séparant des sites de vol libre de la région et filtrer les spots à proximité.',
        toutRefuser: 'Tout Refuser',
        enregistrer: 'Enregistrer',
    }),
    gdprPrivacyModal: Object.freeze({
        politiqueDeConfidentialite: 'Politique de Confidentialité',
        derniereMiseAJour: 'Dernière mise à jour : 17 octobre 2026',
        cettePolitiqueDecritLa:
            "Cette politique décrit la manière dont vos données personnelles sont traitées dans le cadre de l'application éducative <em>Assistant Parapente</em>.",
        n1ResponsableDuTraitement: '1. Responsable du Traitement',
        leTraitementDesDonnees:
            'Le traitement des données est effectué sous la responsabilité de Maxime Urbaniak, développeur indépendant.',
        n2DonneesCollectees: '2. Données Collectées & Finalités',
        siVousChoisissezDe:
            "Si vous choisissez de créer un compte pour la synchronisation, votre adresse e-mail et votre mot de passe (crypté) sont traités par le service d'authentification Firebase Auth.",
        identifiantsDeConnexion: 'Identifiants de Connexion :',
        vosScoresTauxDe:
            "Vos scores, taux de réussite par thème, et historique d'examens. Ils sont stockés localement sur votre appareil ou synchronisés dans la base Firestore si vous êtes connecté.",
        donneesDeProgressionQcm: 'Données de Progression (QCM) :',
        vosCoordonneesGpsSont:
            "Votre position GPS du moment est traitée temporairement sur votre appareil pour calculer les distances avec les sites de vol. Elle n'est jamais envoyée à nos serveurs.",
        donneesDeGeolocalisation: 'Données de Géolocalisation :',
        vosVolsMaterielEtTraces:
            'Vos vols (dates, sites, durées, notes), votre matériel et vos préférences sont conservés sur votre appareil. Si vous êtes connecté et avez accepté la synchronisation, ils sont aussi enregistrés dans la base Firestore, de même que les traces GPS (fichiers IGC) que vous avez vous-même importées avec un vol, afin de les retrouver sur vos autres appareils. Supprimer un vol supprime aussi sa trace.',
        carnetDeVolEtTraces: 'Carnet de vol et traces GPS (optionnel) :',
        uniquementSiVousLActivez:
            "uniquement si vous l'activez après avoir lu l'avertissement, votre voix est envoyée au service de reconnaissance vocale de votre navigateur (Google pour Chrome et Edge, Apple pour Safari) pour être transcrite. L'application ne conserve aucun enregistrement. Vous pouvez retirer votre accord à tout moment depuis l'écran du QCM. La lecture à voix haute, elle, reste sur votre appareil.",
        reponsesVocalesAuQcm: 'Réponses vocales au QCM (optionnel) :',
        choixDuThemeSombreClair:
            'Choix du thème (sombre/clair) et niveau, conservés uniquement dans votre stockage local.',
        donneesTechniques: 'Données Techniques :',
        signalementsEtSuggestionsOptionnel: 'Signalements et suggestions (optionnel) :',
        uniquementLorsqueVousUtilisez:
            "uniquement lorsque vous envoyez volontairement le formulaire « Signaler un problème / Suggestion », le texte saisi, l'éventuel contact et (si laissé coché) le contexte technique non personnel sont transmis au serveur de l'éditeur puis relayés vers un salon privé Discord (Discord Inc., États-Unis) afin de traiter votre retour. Le brouillon est conservé localement jusqu'à l'envoi ou son effacement.",
        ficheUrgenceIceLabel: "Fiche d'urgence ICE (données de santé, Art. 9 RGPD) :",
        ficheUrgenceIceOptionnel:
            'si vous renseignez votre fiche ICE (groupe sanguin, allergies, traitement, contacts), elle reste stockée uniquement sur votre appareil par défaut et encodée dans le QR code de votre casque (lisible par toute personne qui le scanne). Sa sauvegarde dans Firebase est strictement facultative et nécessite votre consentement explicite.',
        telemetrieCrashLabel: "Télémétrie technique d'erreurs :",
        telemetrieCrashAutomatique:
            "en cas de plantage JavaScript (intérêt légitime, Art. 6(1)(f)), un rapport technique anonymisé (message d'erreur, pile d'exécution, URL nettoyée de ses paramètres et fragments) est envoyé automatiquement via le serveur de l'éditeur vers un salon privé Discord (Discord Inc., États-Unis) pour corriger les pannes.",
        servicesTiersLabel: 'Services tiers à la demande :',
        servicesTiersALaDemande:
            'selon les écrans consultés, votre navigateur interroge directement Open-Meteo (prévisions météo), OpenStreetMap / Nominatim (géocodage), Esri / AWS Terrarium / MapLibre / deck.gl (fonds de carte et relief 3D) ou les cartes externes intégrées (Windy, Météo-Parapente, ParaglidingEarth, Paraglidable, SpotAiR), et peut enregistrer un jeton FCM si vous activez les alertes météo.',
        n3HebergementDesDonnees: '3. Hébergement des Données',
        leSiteWebEst:
            "Le site web est auto-hébergé localement par l'éditeur. Les données de synchronisation optionnelles (comptes et statistiques si consentis) sont hébergées et sécurisées via la plateforme cloud Firebase (Google Ireland Limited, Dublin, Irlande). Les serveurs de Firebase sont situés au sein de l'Union Européenne.",
        n4DureeDeConservation: '4. Durée de Conservation des Données',
        lesDonneesStockeesLocalement:
            "Les données stockées localement (LocalStorage) restent stockées sur votre navigateur jusqu'à ce que vous effaciez les données de votre site ou révoquiez votre consentement (la révocation du consentement « Statistiques » efface les scores QCM, mais conserve votre carnet de vol, matériel et fiche ICE locaux).",
        lesComptesUtilisateursInactifs:
            "Les données synchronisées sur Firebase sont conservées tant que votre compte existe. Vous pouvez supprimer vous-même, à tout moment, votre compte et toutes ses données en ligne : Espace Synchro, puis Supprimer mon compte (c'est définitif). Les données stockées sur votre appareil ne sont pas touchées.",
        n5VosDroitsRgpd: '5. Vos Droits (RGPD)',
        conformementAuReglementGeneral:
            "Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez de droits d'accès, de rectification, de portabilité et de suppression de vos données, ainsi que du droit de retirer votre consentement à tout moment. Vous pouvez également introduire une réclamation auprès de la CNIL (cnil.fr).",
        pourTouteQuestionOu:
            "Pour toute question ou pour exercer vos droits, vous pouvez contacter le responsable via le formulaire « Signaler un problème / Suggestion », par le biais de la page du club-école <em>Le Fil d'Ariane</em> ou directement dans l'Espace Synchro.",
    }),
    gdprLegalModal: Object.freeze({
        mentionsLegales: 'Mentions Légales',
        n1EditeurDeLApplication: "1. Éditeur de l'Application",
        lApplicationEstEditeeEt:
            "L'application <em>Assistant Parapente</em> est éditée et développée de manière bénévole par <strong>Maxime Urbaniak</strong> à titre strictement personnel et indépendant. Ce site est un outil à but éducatif et non commercial.",
        n2ClauseDeNonResponsabilite: '2. Clause de Non-Responsabilité',
        bienQueLEditeurSoit:
            "Bien que l'éditeur soit adhérent du club-école de parapente <strong>Le Fil d'Ariane</strong> (Nord-Pas-de-Calais, France), le club décline toute responsabilité juridique, éditoriale ou opérationnelle quant au contenu, au fonctionnement ou à l'utilisation de cette application. L'application est un projet personnel indépendant et n'engage en aucun cas le club <em>Le Fil d'Ariane</em>.",
        deMemeLesQuestionnaires:
            "De même, les questionnaires QCM et les données relatives aux sites de vol libre sont mis à disposition à titre indicatif et proviennent de la <strong>Fédération Française de Vol Libre (FFVL)</strong>. La FFVL décline toute responsabilité quant à l'exactitude, à l'exhaustivité, à l'utilisation ou au bon fonctionnement de cette application, qui reste sous la seule responsabilité de son éditeur à titre personnel.",
        lesInformationsEtPrevisions:
            "Les informations et prévisions météorologiques affichées dans l'application sont issues de modèles de prévision automatiques externes. Elles sont fournies à titre purement informatif et indicatif. Elles ne peuvent en aucun cas se substituer à une analyse météorologique aérologique approfondie et officielle avant tout vol. L'éditeur ne saurait être tenu responsable d'écarts de prévision, de l'état des conditions réelles sur site, ou des décisions de vol prises par les pilotes.",
        previsionsMeteo: 'Prévisions Météo :',
        cetteApplicationEstUn:
            "Cette application est un outil d'accompagnement à l'apprentissage et aux révisions. La réussite aux examens blancs ou entraînements proposés au sein de cette application ne garantit en aucun cas la réussite aux épreuves réelles des brevets théoriques officiels organisés par la FFVL. L'éditeur (et toute personne ayant contribué au projet) décline toute responsabilité quant aux résultats finaux obtenus par les candidats lors des examens officiels.",
        resultatsAuxExamensOfficiels: 'Résultats aux Examens Officiels :',
        n3HebergeurDuSite: '3. Hébergeur du Site',
        leSiteWebEst:
            "Le site web est auto-hébergé à titre personnel par l'éditeur (<strong>Maxime Urbaniak</strong>) en France.",
        n4ProprieteIntellectuelle: '4. Propriété Intellectuelle',
        leCodeSourceDe:
            "Le code source de l'application et les éléments d'interface sont la propriété de l'éditeur. Les questionnaires QCM et les données relatives aux sites de vol libre proviennent de la <strong>Fédération Française de Vol Libre (FFVL)</strong> et sont mis à disposition à des fins de formation pour la préparation des brevets théoriques de parapente.",
        laBaseDesSites:
            "La base des sites de vol est dérivée des données ouvertes de la <strong>FFVL</strong> (<em >Source : FFVL</em >, Licence Ouverte / Etalab 2.0) complétées par <strong>ParaglidingEarth</strong> (licence Creative Commons BY-SA 3.0). Les prévisions météo proviennent d'<strong>Open-Meteo</strong> (CC BY 4.0) et les fonds cartographiques d'<strong>OpenStreetMap</strong> (ODbL), <strong>Esri World Imagery</strong>, <strong>AWS Terrarium</strong>, <strong>MapLibre GL JS</strong> et <strong>deck.gl</strong>. Ces données sont fournies à titre indicatif et ne remplacent pas les informations officielles des structures gestionnaires.",
        touteReproductionOuUtilisation:
            "Toute reproduction ou utilisation non autorisée des cours et des affiches à des fins commerciales est interdite sans l'accord préalable des auteurs ou de la FFVL.",
        lesCoursAffichesEtDocuments:
            "Les cours, affiches, livrets et questions du QCM présentés ou liés dans cette application ne nous appartiennent pas : ils sont la propriété de la <strong>FFVL</strong> et de leurs auteurs, qui conservent tous leurs droits. Ils ne sont mis à disposition ici que pour faciliter la formation des pilotes, gratuitement et sans but lucratif. Pour toute demande de retrait ou de modification, contactez l'éditeur.",
    }),
    spotairModal: Object.freeze({
        ventEnDirect: 'Vent en direct — SpotAiR',
    }),
    logbookSessionModal: Object.freeze({
        nouvelleSession: 'Nouvelle session',
        ariaLabelFermer: 'Fermer',
        vol: 'Vol',
        gonflage: 'Gonflage',
        enregistrer: 'Enregistrer',
        annuler: 'Annuler',
    }),
    manualModal: Object.freeze({
        modeDEmploi: "Mode d'emploi",
        aPropos: 'À propos',
        general: 'Général',
        sitesDeVol: 'Sites de vol',
        calculVolabilite: 'Calcul Volabilité',
        carnetDeVol: 'Carnet de Vol',
        materielUsure: 'Matériel & Usure',
        securite: 'Sécurité',
        qcm: 'QCM',
        bibliotheque: 'Bibliothèque',
        statistiques: 'Statistiques',
        assistantParapente: 'Assistant Parapente',
        n100Gratuit: '100% Gratuit',
        unProjetBenevoleEntierement:
            "Un projet bénévole, entièrement gratuit et sans publicité, conçu pour les élèves et pilotes du club-école <strong>Le Fil d'Ariane</strong> (Nord-Pas-de-Calais), mais dédié à toute la communauté de vol libre francophone.",
        pourquoiCetteApplication: 'Pourquoi cette application ?',
        laPreparationAuxBrevets:
            'La préparation aux brevets de parapente peut être longue et morcelée : les questions officielles de la FFVL sont dispersées dans des documents PDF peu pratiques sur téléphone, les cours théoriques ne sont pas toujours réunis au même endroit, et la lecture des conditions météo sur un décollage demande de jongler entre plusieurs outils différents (Windy, Météo-Parapente, PiouPiou, les données FFVL...).',
        laPreparationAuxBrevetsSansMeteo:
            'La préparation aux brevets de parapente peut être longue et morcelée : les questions officielles de la FFVL sont dispersées dans des documents PDF peu pratiques sur téléphone, et les cours théoriques ne sont pas toujours réunis au même endroit.',
        lEstNeDe:
            "L'<strong>Assistant Parapente</strong> est né de la volonté de regrouper tout cela en un seul endroit, pensé pour fonctionner parfaitement sur mobile depuis le décollage, et adapté à toutes les étapes du parcours d'un pilote — du tout débutant (BI) au confirmé (BPC).",
        uneApplication100Gratuite: 'Une application 100% gratuite & sans publicité',
        lEstMisA:
            "L'<strong>Assistant Parapente</strong> est mis à disposition de la communauté <strong>entièrement gratuitement</strong>. Il n'y a aucune fonctionnalité payante, aucune collecte de données commerciales, aucun abonnement, et aucune publicité. Il s'agit d'une initiative bénévole et personnelle pour soutenir l'apprentissage théorique et la sécurité des pilotes de vol libre.",
        ceQueLApplicationFait: "Ce que l'application fait concrètement",
        elleCentraliseLesDans:
            'Elle centralise les <strong>questions officielles FFVL</strong> dans un QCM interactif avec correction et explications pédagogiques, accessible à tout moment, même hors ligne.',
        elleCroiseEnTemps:
            'Elle croise en temps réel les <strong>données géographiques des sites de vol</strong> (orientation des décollages, altitude, type) avec les <strong>prévisions météo multi-modèles</strong> (AROME, ICON, GFS…) pour indiquer quels sites sont potentiellement volables et à quelle heure.',
        elleRegroupeLesDu:
            'Elle regroupe les <strong>cours, manuels et fiches synthèse</strong> du brevet de pilote dans une bibliothèque consultable et téléchargeable.',
        elleTientVotreImport:
            "Elle tient votre <strong>carnet de vol</strong> (import de traces .igc, météo du jour enregistrée automatiquement) et suit l'<strong>usure de votre matériel</strong>.",
        elleRassembleSurUn:
            "Elle rassemble sur un écran <strong>Sécurité</strong> la conduite à tenir en cas d'accident, votre position GPS, les check-lists avant le décollage et votre fiche d'urgence (ICE) avec son étiquette casque.",
        elleSuitVotreEt:
            'Elle suit votre <strong>progression dans le temps</strong>, détecte vos <strong>pièges récurrents</strong> et vous guide chapitre par chapitre avec les <strong>Axes de révision</strong> pour orienter vos révisions efficacement.',
        ceQueLApplicationNe: "Ce que l'application ne fait PAS",
        lApplicationEstUn:
            "L'application est un <strong>outil d'accompagnement et d'aide à la décision</strong>, pas un outil de décision. Les prévisions météo affichées proviennent de modèles automatiques et ne remplacent pas une analyse aérologique complète et officielle. <strong>La décision de voler reste toujours et uniquement celle du pilote.</strong>",
        lApplicationEstUnSansMeteo:
            "L'application est un <strong>outil d'accompagnement et d'aide à la décision</strong>, pas un outil de décision. <strong>La décision de voler reste toujours et uniquement celle du pilote.</strong>",
        deMemeLaReussite:
            "De même, la réussite aux QCM de l'application ne garantit pas la réussite aux examens officiels organisés par la FFVL.",
        quiLADeveloppee: "Qui l'a développée ?",
        cetteApplicationAEte:
            "Cette application a été développée bénévolement par <strong>Maxime Urbaniak</strong>, élève pilote du club-école <em>Le Fil d'Ariane</em> (Nord - Pas-de-Calais, France). Elle n'a aucune vocation commerciale. Le club décline toute responsabilité éditoriale sur le contenu de cette application.",
        lesDonneesDeQuestions:
            'Les données de questions QCM et les informations sur les sites de vol libre sont issues de la <strong>FFVL (Fédération Française de Vol Libre)</strong> et sont utilisées à des fins strictement éducatives.',
        bienvenueSurLAssistantParapente: "Bienvenue sur l'Assistant Parapente",
        lAssistantParapenteEstUne:
            "L'Assistant Parapente est une application tout-en-un conçue pour accompagner les pilotes de vol libre, de l'apprentissage théorique jusqu'à la préparation météo de leurs vols. Voici les concepts clés du fonctionnement général :",
        lAssistantParapenteEstUneSansMeteo:
            "L'Assistant Parapente est une application tout-en-un conçue pour accompagner les pilotes de vol libre, de l'apprentissage théorique jusqu'à la préparation de leurs vols. Voici les concepts clés du fonctionnement général :",
        n1ProfilEtNiveau: '1. Profil et Niveau de Pilotage',
        enHautDeLEcran:
            "En haut de l'écran, un menu déroulant vous permet de sélectionner votre niveau actuel (Brevet Initial, Brevet Pilote, Brevet Pilote Confirmé, Treuil, ou Tous les niveaux). Il est proposé dès votre première visite sur l'écran d'accueil, et vous pouvez le changer à tout moment. Ce réglage adapte automatiquement le contenu de l'application : les questions des QCM, les axes de révision et les cours de la bibliothèque sont filtrés selon votre niveau, le nombre de questions de l'examen blanc est ajusté, et la couleur dominante de l'interface change pour refléter votre progression (Vert pour BI, Bleu pour BP, Marron pour BPC). Dès que vous validez l'examen théorique officiel d'un brevet, le QCM passe automatiquement au niveau supérieur, tandis que votre niveau de vol pratique dans le carnet évolue selon vos brevets pratiques validés.",
        n2ThemeVisuelClair: '2. Thème Visuel (Clair / Sombre)',
        lApplicationDisposeDUnBouton:
            "L'application dispose d'un bouton ☀️/🌙 (en haut à droite). Il bascule entre le mode Clair, le mode Sombre, et le mode \"Auto\" (qui suit les réglages de votre système d'exploitation). Le mode sombre est particulièrement recommandé pour réduire la fatigue visuelle et économiser la batterie sur le terrain.",
        n3CreerSonCompte: "3. Créer son compte : pourquoi c'est important",
        sansCompteVousPerdez: "Sans compte, vous perdez tout en changeant d'appareil.",
        vosScoresVotreHistorique:
            "Vos scores, votre historique d'examens, votre carnet de vol et vos préférences sont stockés localement dans votre navigateur. Si vous changez de téléphone, effacez le cache, ou passez de votre mobile à votre PC, tout disparaît. Un compte résout ce problème en 30 secondes.",
        concretementVoiciCeQuUn: "Concrètement, voici ce qu'un compte vous apporte :",
        commencezVotreRevisionQcm:
            'Commencez votre révision QCM sur votre téléphone au décollage, et retrouvez exactement le même état de progression le soir sur votre ordinateur — sans aucune manipulation manuelle.',
        continuiteParfaite: 'Continuité parfaite :',
        leModeRevisionSe:
            "Le mode Révision se base sur l'historique de vos erreurs pour vous reposer les bonnes questions. Sans compte, cet historique ne survit pas à un changement d'appareil. Avec un compte, l'algorithme garde une mémoire complète de toutes vos sessions passées.",
        memoireLongueDureeDu: 'Mémoire longue durée du mode Révision :',
        vosVolsVosSessions:
            "Vos vols (et leurs traces GPS .igc), vos sessions de gonflage, vos brevets FFVL, vos voiles/sellettes enregistrées et l'usure calculée de votre matériel sont sauvegardés de manière sécurisée.",
        carnetDeVol2: 'Carnet de Vol & Équipement :',
        votreNiveauDeBrevet:
            'Votre niveau de brevet sélectionné, vos filtres de recherche météo, votre thème visuel, et vos configurations météo personnalisées (limites de vent, modèle préféré, rayon GPS, tri) sont synchronisés automatiquement.',
        votreNiveauDeBrevetSansMeteo:
            'Votre niveau de brevet sélectionné et votre thème visuel sont synchronisés automatiquement.',
        sauvegardeDeVosPreferences: 'Sauvegarde de vos préférences :',
        unEffacementAccidentelDu:
            "Un effacement accidentel du cache du navigateur, un reset de téléphone, ou un changement d'appareil en urgence ne vous feront plus perdre des semaines de progression.",
        protectionContreLaPerte: 'Protection contre la perte de données :',
        pourCreerVotreCompte:
            "Pour créer votre compte (ce qui est <strong>100% gratuit</strong>), cliquez sur l'icône <strong>👤</strong> en haut à droite de l'application (Espace Synchro). La création prend moins d'une minute : une adresse e-mail et un mot de passe suffisent. Aucune information personnelle supplémentaire n'est requise.",
        ellesSontHebergeesSur:
            "elles sont hébergées sur l'infrastructure Firebase (Google Ireland, serveurs européens) et ne sont jamais partagées ni vendues. Pour supprimer votre compte et toutes vos données en ligne, ouvrez l'Espace Synchro, puis Supprimer mon compte : votre mot de passe est redemandé et c'est définitif. Les données de cet appareil restent : exportez-les avant si vous voulez les garder ailleurs.",
        vosDonneesRestentLes: 'Vos données restent les vôtres :',
        uneFoisConnecteUn:
            "Une fois connecté, un petit point dans l'en-tête indique qu'une synchronisation est en cours ou que des modifications n'ont pas encore pu être envoyées (hors ligne) : l'application réessaie automatiquement. Les boutons <strong>Exporter</strong> et <strong>Importer</strong> de l'Espace Synchro, disponibles aussi sans compte, permettent de garder une copie complète de vos données (y compris vos traces GPS .igc) dans un fichier et de les restaurer plus tard.",
        n4HorsLigneEt: '4. Hors ligne et mises à jour',
        lesQcmLeCarnet:
            "les QCM, le carnet de vol et l'écran Sécurité fonctionnent hors ligne. La dernière prévision météo chargée, les cours déjà ouverts et les zones de carte déjà consultées restent disponibles sur l'appareil.",
        lesQcmLeCarnetSansMeteo:
            "les QCM, le carnet de vol et l'écran Sécurité fonctionnent hors ligne. Les cours déjà ouverts et les zones de carte déjà consultées restent disponibles sur l'appareil.",
        sansReseau: 'Sans réseau :',
        lorsquUneMiseAJour:
            "lorsqu'une nouvelle version de l'application est disponible, un écran s'affiche par-dessus l'application avec un seul bouton, Mettre à jour : la mise à jour est obligatoire et recharge l'application avec ses nouveaux fichiers.",
        nouvelleVersion: 'Nouvelle version :',
        n5InstallerLApplication: "5. Installer l'application",
        installerLApplicationTexte:
            "Installée sur l'écran d'accueil, l'application s'ouvre en plein écran, comme une application classique, et reste disponible hors connexion. Sur Android et sur ordinateur (Chrome, Edge), le bouton <strong>Installer l'application</strong>, en haut à droite ou en bas de page, l'installe en un clic. Sur iPhone et iPad, ce bouton affiche les trois étapes à suivre dans Safari : toucher le bouton de partage, choisir <strong>« Sur l'écran d'accueil »</strong>, puis <strong>« Ajouter »</strong>. Le bouton disparaît une fois l'application installée.",
        n6SignalerUnProbleme: '6. Signaler un problème ou faire une suggestion',
        signalerUnProblemeTexte:
            "Le lien <strong>Signaler un problème / Suggestion</strong>, en bas de page, ouvre un formulaire pour signaler un bug, une erreur dans un QCM ou un cours, ou proposer une amélioration. Aucune adresse e-mail n'est demandée : laissez un contact seulement si vous souhaitez une réponse. Vous pouvez joindre un contexte technique non personnel (écran affiché, version, navigateur), sans aucune donnée de vol ni position GPS. Rien n'est envoyé avant de cliquer sur <strong>Envoyer</strong> ; hors ligne, votre brouillon est gardé et le bouton <strong>Copier le message</strong> permet de le transmettre plus tard.",
        n7LaCommunauteDiscord: '7. La communauté Discord',
        laCommunauteDiscordTexte:
            "Le bouton Discord de l'en-tête, le lien Discord en bas de page et le bouton <strong>Rejoindre le Discord</strong> du formulaire de retours mènent au serveur de la communauté Assistant Parapente : échanges entre pilotes, annonces des mises à jour et mode d'emploi en version courte.",
        preparationDesVolsSites: 'Préparation des Vols (Sites & Météo)',
        preparationDesVolsSitesSeuls: 'Sites de Vol',
        ceModuleCroiseLes:
            'Ce module croise les données géographiques des sites de vol libre (fournies par la FFVL) avec les prévisions de plusieurs modèles météorologiques, pour indiquer quels sites sont potentiellement volables autour de vous et à quelle heure.',
        ceModulePresenteLesSites:
            'Ce module présente les sites de vol libre (données fournies par la FFVL) sur une carte et dans une liste, autour de vous.',
        n1PointDeReference: '1. Point de Référence et Rayon de Recherche',
        autorisezLeGpsBouton:
            'Autorisez le GPS (bouton "GPS") pour centrer la recherche sur vous, ou tapez le nom d\'une ville ou d\'une adresse (ex : Annecy) puis cliquez sur "Valider". Sans GPS ni adresse, la recherche est centrée sur Boulogne-sur-Mer et un message vous le rappelle.',
        leGpsOuUne: 'Le GPS ou une adresse :',
        lEtoileACoteDu:
            "L'étoile à côté du champ d'adresse mémorise le lieu courant pour le recharger en un clic plus tard.",
        lieuxEnregistres: 'Lieux enregistrés :',
        leCurseurRayonMaximal:
            'Le curseur "Rayon maximal" définit la zone de recherche autour de ce point, de 10 à 200 km (50 km par défaut). La météo n\'est demandée que pour les sites de cette zone (et vos favoris) ; la carte suit le rayon choisi.',
        leCurseurRayonMaximalSansMeteo:
            'Le curseur "Rayon maximal" définit la zone de recherche autour de ce point, de 10 à 200 km (50 km par défaut) ; la carte suit le rayon choisi.',
        leRayon: 'Le Rayon :',
        laBarreDeRecherche:
            'La barre de recherche trouve un site par son nom, sa ville ou son code postal. Les menus "Orientation" et "Type" (site naturel, atterrissage, dune, piste de treuil, gonflage…) affinent la liste.',
        rechercheEtFiltres: 'Recherche et filtres :',
        n2ParametresDeCalcul: '2. Paramètres de Calcul Météo',
        aromeMeteoFranceHauteDefinition:
            "AROME (Météo-France, haute définition, très précis à courte échéance en France), ICON-EU et ICON (DWD), ECMWF (IFS), GFS (NOAA, long terme mondial), ou une sélection automatique multi-modèles d'Open-Meteo. Changer de modèle recalcule les prévisions.",
        modeleMeteo: 'Modèle Météo :',
        de24HeuresA: 'De 24 heures à 7 jours. Elle fixe la fenêtre sur laquelle les créneaux volables sont recherchés.',
        dureeDesPrevisions: 'Durée des prévisions :',
        enFiltresPersonnelsVous:
            'En "Filtres Personnels", vous définissez votre plage de vent (Vent Min, Vent Max) et l\'écart maximal toléré entre rafales et vent moyen (Rafales Max). En "Mon Matériel", ce sont les plages de vent des voiles enregistrées dans votre carnet qui servent de limites : un site est volable si au moins une de vos voiles accepte le vent prévu.',
        modeDeCalculDu: 'Mode de calcul du vent :',
        n3TriEtDefinition: '3. Tri et Définition des Meilleures Conditions',
        laListePeutEtre:
            'La liste peut être triée par meilleures conditions, par distance (GPS) ou par nom. Vos sites favoris (étoile ⭐ sur une fiche) restent toujours en tête. En tri "Meilleures conditions", quatre stratégies sont proposées :',
        chercheLaPlusLongue: "Cherche la plus longue période d'heures consécutives volables (idéal pour un long vol).",
        creneauContinu: 'Créneau continu :',
        compteLesHeuresVolables: "Compte les heures volables de l'après-midi (de 12 h à 18 h).",
        demiJournee: 'Demi-journée :',
        verifieQueLeSite:
            "Vérifie que le site est volable le matin, en début d'après-midi et en fin de journée (10 h, 14 h et 18 h).",
        journeeComplete: 'Journée complète :',
        cumuleToutesLesHeures:
            'Cumule toutes les heures volables sur la durée des prévisions, même si elles sont hachées.',
        volumeTotal: 'Volume total :',
        n4HeureDeVol: '4. Heure de Vol et Fiabilité des Prévisions',
        leCurseurHeureDe:
            'Le curseur "Heure de vol" choisit l\'heure affichée pour tous les sites ; chaque site est lu à l\'heure de son propre fuseau horaire (utile pour un site d\'outre-mer). La case "Masquer les sites sans créneau volable" retire ceux qui n\'ont aucune heure volable sur la durée des prévisions.',
        heureDeVol: 'Heure de vol :',
        chaqueAvisIndiqueLe:
            'Chaque avis indique le modèle utilisé, l\'heure à laquelle la prévision a été récupérée et l\'heure de calcul du modèle (run). Au-delà de 3 heures, la prévision est signalée comme ancienne, avec un bouton "Actualiser".',
        contexteDeLaPrevision: 'Contexte de la prévision :',
        pourLHeureAfficheeLApplication:
            "Pour l'heure affichée, l'application compare avec un second modèle (GFS, ou AROME si GFS est déjà choisi) et indique s'il est d'accord ou non.",
        secondAvis: 'Second avis :',
        siUneDonneeManque:
            "Si une donnée manque (vent, rafales, pluie, risque d'orage…), aucun avis n'est donné pour cette heure plutôt que d'inventer une valeur, et les données manquantes sont listées.",
        previsionIncomplete: 'Prévision incomplète :',
        laDernierePrevisionChargee:
            "La dernière prévision chargée reste consultable sans réseau, avec la date de récupération pour rappeler qu'elle peut être dépassée.",
        horsLigne: 'Hors ligne :',
        n5FicheSiteFavoris: '5. Fiche Site, Favoris et Comparateur',
        n2FicheSiteEtFavoris: '2. Fiche Site et Favoris',
        chaqueFicheSiteAffiche:
            "Chaque fiche site affiche l'altitude, les prochains créneaux volables, et donne accès à la fiche officielle FFVL, au vent en direct de la balise la plus proche (SpotAiR), à l'itinéraire (\"S'y rendre\" avec Waze, Google Maps ou Apple Plans) et aux détails du site (praticabilité, dangers signalés, réglementation…). Un <strong>brief pré-vol</strong> rappelle votre niveau et l'état de révision de votre matériel. Le bouton <strong>Comparer</strong> met vos sites favoris côte à côte : météo de l'heure affichée, heures volables, meilleur créneau et accord entre les deux modèles.",
        chaqueFicheSiteAfficheSansMeteo:
            "Chaque fiche site affiche l'altitude et donne accès à la fiche officielle FFVL, au vent en direct de la balise la plus proche (SpotAiR), à l'itinéraire (\"S'y rendre\" avec Waze, Google Maps ou Apple Plans) et aux détails du site (praticabilité, dangers signalés, réglementation…). Un <strong>brief pré-vol</strong> rappelle votre niveau et l'état de révision de votre matériel.",
        n6CartographieCartes: '6. Cartographie & Cartes Externes',
        n3CartographieCartes: '3. Cartographie & Cartes Externes',
        auDessusDeLaListe:
            "Au-dessus de la liste, la carte interactive affiche les sites autour de vous avec les icônes officielles FFVL. Des onglets permettent d'afficher en un clic des services météo externes : <strong>Windy</strong> (vent animé), <strong>Météo-Parapente</strong> (émagrammes &amp; thermiques), <strong>Paragliding Earth</strong>, <strong>Paraglidable</strong>, les cartes <strong>Fronts &amp; Isobares</strong> de Météo-France, et d'autres cartes via le bouton \"Plus\". Le bouton <strong>Spot It</strong> d'une fiche site centre toutes ces cartes sur ce site.",
        calculDeLaVolabilite: 'Calcul de la Volabilité (Scoring météo)',
        lApplicationEvalueEnTemps:
            'L\'application évalue en temps réel la "volabilité" de chaque spot de parapente selon un algorithme qui croise les prévisions météo avec vos filtres personnels. Ce calcul s\'effectue en deux étapes successives.',
        auPrealableChaqueHeure:
            "Au préalable, chaque heure doit disposer de toutes les données nécessaires (vent moyen, rafales, direction du vent, précipitations, risque d'orage, heures de jour). S'il en manque une, l'heure est marquée <strong>\"Prévision incomplète\"</strong> : aucun avis n'est donné et aucune valeur par défaut n'est inventée.",
        n1LesVerrousDe: '1. Les Verrous de Sécurité (Kill Switches)',
        avantDEstimerUnScore:
            "Avant d'estimer un score de vol, l'application vérifie 6 verrous de sécurité fondamentaux.",
        siUnSeulVerrou: 'Si un seul verrou est actif, le spot est déclaré "Non Volable" (0/100) :',
        leVolEstBloque: 'Le vol est bloqué si le soleil est couché.',
        nuit: '🌙 Nuit :',
        bloqueDesLePremier: 'Bloqué dès le premier millimètre de pluie (> 0 mm).',
        pluie: '🌧️ Pluie :',
        bloqueSiLeVent:
            'Bloqué si le vent moyen est inférieur à votre limite minimale (vMin) ou supérieur à votre limite maximale (vMax). En mode "Mon Matériel", bloqué si aucune de vos voiles n\'accepte ce vent.',
        ventMoyenHors: '💨 Vent moyen hors limites :',
        bloqueSiLEcartEntre:
            "Bloqué si l'écart entre les rafales et le vent moyen dépasse votre seuil de rafales toléré.",
        rafalesExcessives: '🌪️ Rafales excessives :',
        bloqueSiLEnergiePotentielle:
            "Bloqué si l'énergie potentielle convective (CAPE) de l'air dépasse 1000 J/kg, signe d'une forte instabilité convective et de danger.",
        risqueOrageux: '⚡ Risque orageux :',
        bloqueSiLaDirection:
            "Bloqué si la direction d'où vient le vent ne correspond pas à l'orientation de décollage enregistrée pour ce site.",
        orientationIncompatible: '🧭 Orientation incompatible :',
        siLOrientationDuDecollage:
            "Si l'orientation du décollage n'est pas connue, l'application ne la suppose jamais idéale : les autres verrous s'appliquent, mais le site est affiché <strong>\"Orientation du décollage inconnue : à vérifier\"</strong>, sans score.",
        n2CalculDuScore: '2. Calcul du Score Continu (de 0 à 100)',
        siTousLesVerrous:
            "Si tous les verrous sont au vert, l'algorithme calcule un score de qualité du vol basé sur deux critères pondérés à 50% chacun :",
        plusLeVentMoyen:
            "Plus le vent moyen est proche du milieu de votre plage idéale, plus la note se rapproche de 100/100. À l'extrême limite (vent égal à vMin ou vMax), la note descend à 0/100.",
        noteDeLaVitesse: 'Note de la Vitesse du Vent (50%) :',
        ventIdealVmin: 'Vent idéal = (vMin + vMax) / 2',
        evalueeSelonLaPrecision: "Évaluée selon la précision de l'alignement face à la pente :",
        noteDeLOrientation50: "Note de l'Orientation (50%) :",
        ventDeFaceA: 'Vent de face à ±11.25° près.',
        parfait100100: 'Parfait (100/100) :',
        ecartEntre1125Et: 'Écart entre 11.25° et 22.5°.',
        bon100A70100: 'Bon (100 à 70/100) :',
        ecartEntre225Et: 'Écart entre 22.5° et 45°.',
        passable70A0100: 'Passable (70 à 0/100) :',
        ecartSuperieurA45: 'Écart supérieur à 45° (ou rejeté par le filtre cardinal).',
        horsJeu0100: 'Hors-jeu (0/100) :',
        scoreFinal: '💡 Score Final = (Note Vent * 0.5) + (Note Orientation * 0.5).',
        unSpotJugeSecuritaire:
            'Un spot jugé sécuritaire (volable) aura son score global pondéré de manière fluide selon la force du vent et son alignement : Excellent à partir de 80/100, Bon de 50 à 79/100, Passable en dessous de 50/100.',
        cetAvisRepose:
            "⚠️ Cet avis repose sur des prévisions et le risque d'orage n'est qu'une estimation : la décision de voler vous appartient, vérifiez toujours les conditions sur place.",
        leCarnetDeVol: 'Le Carnet de Vol (Logbook) & Traces 3D',
        ceModuleVousPermet:
            "Ce module vous permet d'enregistrer et de conserver l'historique complet de vos activités en vol libre et au sol (vols et sessions de gonflage). Le bouton <strong>Carnet</strong> de la barre de navigation ouvre un sous-menu : <strong>Activités</strong>, <strong>Statistiques</strong> et <strong>Matériel</strong>. Le bouton <strong>Ajouter une session</strong>, en haut de la page Activités, ouvre une fenêtre de saisie ; la modification d'une session se fait dans la même fenêtre, fermée par <strong>Annuler</strong>, la croix ou la touche Échap.",
        n1AjouterUnVol: '1. Ajouter un Vol',
        importerTraceIgc:
            "<strong>Importer une trace GPS (.igc) :</strong> Glissez-déposez ou sélectionnez le fichier IGC de votre vario. L'application repère le vrai décollage et le vrai atterrissage (ni le parking, ni la marche du retour, même avec des virages serrés en approche), puis calcule la date, la durée, l'altitude max, le gain, la distance, le vario max et les vitesses. Un <strong>départ au treuil</strong> est reconnu tout seul (montée régulière en ligne droite dès le décollage) : le type de vol passe alors à <strong>Treuil</strong>. Si votre vario était mal calé (par exemple une altitude d'atterrissage négative), elle vous le signale et vous pouvez corriger les altitudes en saisissant l'altitude réelle du décollage ou de l'atterrissage. <strong>Plusieurs vols d'un coup :</strong> sélectionnez ou déposez plusieurs fichiers ensemble (avec leurs fichiers .sdf si vous en avez) : un tableau s'ouvre avec une ligne par vol, rangée par date. Chaque ligne part de la trace et de vos habitudes ; corrigez-la directement (date, site, durée, voile, sellette, type de vol, école et stage, pilotes), ou recopiez une colonne sur les autres lignes avec « Appliquer à toutes ». Un fichier illisible, un doublon ou un vol déjà dans le carnet est signalé et décoché. Rien n'est ajouté avant de cliquer sur « Importer ».",
        importerFfvl:
            "<strong>Importer votre carnet FFVL (Excel) :</strong> Dans l'historique, « Importer un export FFVL » lit le fichier Excel du carnet de vols de l'Intranet FFVL (Passeport, Carnet de vols, Export Excel). Un tableau s'ouvre avec une ligne par vol ; rien n'est ajouté avant de cliquer sur « Importer ». L'export ne donne ni l'heure, ni la voile, ni le type de vol : ils restent vides et le vol s'affiche avec sa date seule ; complétez-les en modifiant le vol. Le dénivelé, l'analyse et le formateur sont recopiés dans le commentaire (le formateur devient moniteur si vous indiquez l'école). Un vol importé porte la mention « Importé FFVL ». Importer le même export une seconde fois ne crée aucun doublon (les vols déjà importés sont signalés et décochés), et « Annuler cet import », en haut de l'historique, retire tous les vols de cet import, et eux seuls.",
        capteursSyride:
            "<strong>Capteurs Syride (.sdf) :</strong> Avec un vario Syride, ajoutez le fichier <strong>.sdf</strong> exporté avec le .igc (sélectionnez ou glissez les deux fichiers ensemble). Il apporte ce que l'IGC ne contient pas : le <strong>facteur de charge</strong> (G) mesuré par l'accéléromètre, y compris au largage du treuil. Vous pouvez aussi l'ajouter plus tard en modifiant le vol. L'application vérifie qu'il s'agit bien du même vol : sa trace doit suivre celle du .igc sur toute sa longueur, sinon il est refusé.",
        uneProposeLesSites:
            "<strong>Site de vol :</strong> Une <strong>autocomplétion</strong> propose les sites de la base officielle FFVL, vos sites habituels en tête. À l'import d'une trace, l'application choisit le site connu le plus proche du décollage, dans un rayon de 120 m ; si plusieurs sites sont possibles, ils s'affichent en boutons sous le champ pour changer d'un clic. Pour un lieu absent de la base, le bouton <strong>\"Placer sur la carte\"</strong> permet de le pointer sur une carte (vue carte ou satellite) ou de coller des coordonnées, y compris un lien Google Maps. La position est ensuite reprise automatiquement lors de vos prochaines sessions à ce lieu. Un vol rattaché à un site de la base FFVL suit son nom : si la FFVL renomme le site, le vol prend automatiquement le nouveau nom ; un lieu saisi librement reste tel que vous l'avez écrit.",
        materielSession:
            '<strong>Matériel :</strong> Associez la voile et la sellette utilisées, choisies parmi vos équipements enregistrés ou saisies librement (les saisies précédentes sont proposées).',
        indiquezLeTypeDe:
            "<strong>Type de vol, décollage et prise de terrain :</strong> Indiquez le type de vol (Plouf, Thermique, Soaring, Restit, Cross, Treuil) et la technique de décollage, obligatoire : <strong>\"Face voile\"</strong>, <strong>\"Dos voile\"</strong> ou une autre technique. Vous pouvez aussi renseigner la <strong>prise de terrain</strong> (Directe, En U, En S, En huit, ou une approche saisie librement et mémorisée) ainsi qu'un éventuel <strong>posé hors terrain (vache)</strong> ; à l'import d'une trace IGC, la prise de terrain est suggérée automatiquement d'après l'approche finale. Pour un vol au treuil, indiquez aussi le <strong>treuilleur</strong> : la liste propose d'abord ceux de la journée sur ce site.",
        sessionEcoleExercices:
            "<strong>Session encadrée par une école :</strong> Cochez cette case et indiquez le <strong>brevet préparé</strong> (BI, BP, BPC, Treuil), le nom de l'école, des moniteurs (plusieurs possibles) et, s'il y en a, des accompagnateurs lorsque la séance a eu lieu en stage (ceux de votre dernière session avec cette école au même endroit sont proposés). Cochez « C'est un stage » pour donner son nom et sa spécialité (choisie dans la liste ou saisie librement via « Autre ») : en choisissant ensuite le nom d'un stage déjà saisi, ou pour une session à moins de 3 h d'une session de stage au même endroit, l'école, la spécialité, le brevet préparé, les moniteurs, les accompagnateurs et les pilotes de ce stage sont repris. Les stages et les brevets préparés sont aussi comptés dans les statistiques. Pour un vol, cochez aussi les <strong>exercices travaillés</strong> ; un exercice absent de la liste s'ajoute avec le bouton <strong>Ajouter</strong> et sera proposé aux sessions suivantes.",
        pilotesSession:
            "<strong>Pilotes :</strong> Choisissez dans la liste déroulante les pilotes présents, en école ou non, ou saisissez un nouveau nom : il rejoint la liste pour les sessions suivantes. Chaque pilote choisi s'affiche en étiquette, retirée d'un clic sur sa croix. Pour un vol à moins de 3 h d'une autre session au même endroit, les pilotes de cette session sont déjà sélectionnés.",
        formulaireQuiApprend:
            "<strong>Un formulaire qui apprend de vous :</strong> Pour une nouvelle session, l'application pré-remplit ce que vous faites d'habitude dans la même situation : type de vol et technique de décollage sur ce site, voile et sellette utilisées la dernière fois à cet endroit, école si vous y volez en stage en ce moment. Vos vols récents comptent davantage, et vos propres vols l'emportent sur les règles générales (par exemple « au treuil, on décolle dos voile »). Une ligne sous le formulaire indique ce qui a été pré-rempli et pourquoi. Tout reste modifiable : un champ que vous changez n'est jamais remplacé, et une session existante n'est jamais complétée. À l'import d'une trace IGC, le type de vol est aussi déduit de la trace (thermiques, distance, départ au treuil) et la ligne le précise ; « Restit » ne se lit pas dans une trace, il reste à choisir vous-même.",
        commentaireSession:
            '<strong>Commentaire :</strong> Notez vos impressions, conditions aérologiques locales, ou faits marquants de votre vol.',
        n2SessionDeGonflage: '2. Session de Gonflage (Jeux de Voile / Groundhandling)',
        leTravailAuSol: 'Le travail au sol est crucial pour la sécurité. Enregistrez vos sessions de gonflage :',
        lieuGonflage:
            "<strong>Lieu &amp; Autocomplétion :</strong> Saisissez le lieu où vous avez gonflé, assisté par l'autocomplétion des sites, ou placez-le sur la carte. Votre lieu habituel est pré-rempli.",
        exercicesGonflage:
            '<strong>Exercices travaillés (Multi-sélection) :</strong> Cochez les exercices de la séance (face voile, dos voile, tangage/roulis, affalage, vent fort, prégonflage/démêlage) ou ajoutez-en un avec le bouton <strong>Ajouter</strong>, pour garder une trace précise de votre progression technique.',
        n3Historique: '3. Activités',
        toutesVosSessionsSont:
            "Toutes vos sessions sont répertoriées chronologiquement sous forme de cartes repliables (affichant d'un coup d'œil la date, le site, la voile, la durée, le dénivelé et les étiquettes) qui se déplient au clic, avec un code couleur clair :",
        sessionsDeVolEn: 'Sessions de vol en conditions réelles.',
        bleuVols: 'Bleu (Vols) :',
        seancesDEntrainementAuSol: "Séances d'entraînement au sol.",
        orangeGonflages: 'Orange (Gonflages) :',
        pourUnVolImporte:
            '<strong>Trace 3D :</strong> Pour un vol importé, le bouton <strong>"Voir la trace"</strong> ouvre un lecteur 3D (propulsé par <strong>MapLibre GL JS</strong>) qui rejoue le vol sur le relief réel.',
        comparerDesVols:
            "<strong>Comparer des vols :</strong> Sur la carte d'un vol avec trace, le bouton <strong>Comparer ce vol</strong> le coche. Une fois un vol coché, seuls les vols du même site peuvent l'être (six au maximum). Dès deux vols cochés, une barre <strong>Comparer</strong> ouvre l'écran de comparaison : les traces superposées sur une carte (une couleur par vol, avec la date et la voile en légende, que l'on peut masquer), un profil par vol (altitude, vitesse, vario et force g estimée) selon le temps écoulé depuis le décollage, un curseur qui donne les valeurs de chaque vol et place un repère sur la carte, une lecture synchronisée (×1, ×5, ×10, avec l'option <strong>Suivre</strong>) et un tableau durée, distance, altitude max, gain et vario max, où la meilleure valeur est en gras.",
        statsDetaillees:
            "<strong>Statistiques détaillées :</strong> Sous chaque vol avec une trace, un bloc repliable détaille le remorquage au treuil (durée, hauteur de largage, montée), les altitudes et le dénivelé cumulé, le vario et le taux de chute, les thermiques enroulés (nombre, montée moyenne, meilleur thermique, tours à gauche et à droite), la finesse en transition, les distances (dont la distance libre à 3 points), ainsi que le facteur de charge mesuré si le .sdf a été ajouté (sinon un facteur de charge estimé d'après les virages), et l'instrument qui a enregistré le vol : marque, modèle, numéro de série et version du logiciel, lus dans le fichier IGC.",
        chaqueEntreePeutEtre:
            "<strong>Modification et Suppression :</strong> Chaque entrée peut être modifiée (le formulaire se préremplit, avec un bouton <strong>Annuler</strong>) ou supprimée. Les heures d'usure de votre matériel sont ajustées automatiquement. En modification, le bouton <strong>Recalculer depuis la trace IGC</strong> refait les calculs à partir de la trace enregistrée (date, durée, altitudes, statistiques, site, et type Treuil si besoin) sans toucher au reste.",
        exporterCarnet:
            "<strong>Exporter :</strong> le bouton <strong>Exporter en PDF</strong> ouvre un bilan A4 paysage détaillé de tout le carnet (synthèse vols et gonflages, heures par voile, suivi des brevets FFVL, puis tableau complet par session : date et heure, type de vol, décollage et prise de terrain, matériel, durée, altitudes/gain/dénivelé, distance/vario/vitesse, formation, météo et commentaire) : choisissez « Enregistrer au format PDF » dans la fenêtre d'impression. Sur une session avec trace, <strong>Télécharger l'IGC</strong> redonne le fichier d'origine, prêt à être déclaré sur CFD ou XContest.",
        n4StatistiquesDuCarnet: '4. Statistiques du Carnet',
        statistiquesEtRecords:
            "La partie Statistiques résume votre activité : nombre et temps de vol, sessions de gonflage, altitude maximale et gain cumulé, utilisation de chaque voile et heures restantes avant révision, lieux les plus fréquentés, part des sessions en école et stages effectués, types de vols, techniques de décollage et exercices de gonflage. L'encart <strong>Brevets FFVL</strong> permet d'enregistrer vos validations officielles (théorie et pratique pour BI, BP, BPC et Treuil), de suivre le volume de séances en école rattachées à chaque brevet (cliquable pour filtrer les activités) et de rattacher en lot vos anciennes séances d'école. La section <strong>Records personnels</strong> donne vos meilleurs vols (plus long, plus haut, distance libre, meilleur thermique, meilleure finesse, plus haut largage au treuil, facteur de charge…) avec leur date et leur site, et les cumuls de vos vols avec trace. Le bouton <strong>Tout recalculer</strong>, à côté d’<strong>Ajouter une session</strong> (ou sous les records), recalcule tous vos vols depuis leur trace : date, durée, altitude max, gain, position du décollage et statistiques. Vos saisies sont gardées : site, type de vol, matériel, école, pilotes, commentaire et correction d’altitude.",
        captureMeteoAutomatiqueOpenMeteo: 'Capture Météo Automatique (Open-Meteo)',
        lorsDeLEnregistrementDUn:
            "Lors de l'enregistrement d'un vol ou d'une session de gonflage, l'application interroge automatiquement le service météorologique <strong>Open-Meteo</strong> (modèles de Météo-France pour les dates récentes, archives pour les plus anciennes). À partir des coordonnées du site et de l'heure de votre activité, elle enregistre les conditions au <strong>décollage et à l'atterrissage</strong> (ou au début et à la fin d'un gonflage) : <strong >vitesse du vent, rafales, direction (en degrés et cardinal), température, et état du ciel</strong >. Lorsque les deux relevés sont identiques, une seule ligne est affichée. Si le site dispose d'une balise FFVL, le graphique du <strong>vent réellement mesuré</strong> ce jour-là est aussi consultable. Pas besoin de saisie manuelle !",
        gestionDuMateriel: "Gestion du Matériel & Suivi d'Usure",
        pourVolerSereinementLApplication:
            "Pour voler sereinement, l'application intègre un suivi complet de la durée de vie et de la périodicité de maintenance de vos équipements (ailes, sellettes, secours, accessoires).",
        n1EnregistrerSonEquipement: '1. Enregistrer son Équipement',
        pourChaqueMaterielCarnet:
            'Pour chaque matériel (Carnet &gt; Matériel), vous pouvez définir : le type (Voile, Sellette, Parachute de Secours, Accessoire), la marque, le modèle, la taille et la couleur (choisis dans une liste ou saisis librement, le nom du matériel est composé automatiquement), la date d\'achat, ainsi que la date de sa dernière révision en atelier certifié. Pour une voile, renseignez aussi sa <strong>plage de vent</strong> (vent min et max) : elle sert au mode de calcul "Mon Matériel" de l\'écran Sites de vol.',
        pourChaqueMaterielCarnetSansMeteo:
            "Pour chaque matériel (Carnet &gt; Matériel), vous pouvez définir : le type (Voile, Sellette, Parachute de Secours, Accessoire), la marque, le modèle, la taille et la couleur (choisis dans une liste ou saisis librement, le nom du matériel est composé automatiquement), la date d'achat, ainsi que la date de sa dernière révision en atelier certifié.",
        n2PeriodiciteCombineeTemps: '2. Périodicité Combinée (Temps et Heures)',
        selectionnezLIntervalleTemporelRecommand:
            "Sélectionnez l'intervalle temporel recommandé par le constructeur (<strong>6 mois</strong>, <strong>12 mois</strong>, <strong>24 mois</strong>, ou aucun contrôle requis) ET la limite d'heures de vol (<strong>50h</strong>, <strong>100h</strong>, <strong>150h</strong>, <strong>200h</strong>, ou non applicable). L'application surveillera les deux compteurs en temps réel grâce au carnet de vol (les heures sont comptées depuis la dernière révision enregistrée), et déclenchera une alerte au premier des deux termes échu. Un badge sur le bouton <strong>Carnet</strong> de la barre de navigation signale le matériel à réviser.",
        n3CodeCouleur: '3. Code Couleur & Alertes Visuelles de Maintenance',
        pourRepererRapidementLe:
            "Pour repérer rapidement le matériel nécessitant votre attention, l'application utilise des indicateurs visuels :",
        materielReviseRecemmentLa:
            "Matériel révisé récemment. La date de prochaine révision est lointaine et le compteur d'heures est dans la norme.",
        vertOk: 'Vert (OK) :',
        dateDeRevisionPrevue:
            '<span style=" display: inline-block; width: 12px; height: 12px; border-radius: 50%; background-color: #f59e0b; margin-right: 8px; vertical-align: middle; " ></span ><strong>Orange (Proche) :</strong> Date de révision prévue dans <strong>moins de 30 jours</strong> OU limite d\'heures de vol approchant à <strong>moins de 15h</strong>. Préparez votre envoi en atelier.',
        dateDeRevisionExpiree:
            "Date de révision expirée OU volume d'heures maximum atteint. Par sécurité, faites contrôler votre équipement.",
        rougeDepassee: 'Rouge (Dépassée) :',
        n4ArchiverOuSupprimer: '4. Archiver ou Supprimer définitivement',
        lorsqueVousChangezDe: 'Lorsque vous changez de matériel, vous avez deux options :',
        masqueLEquipementDesMenus:
            "Masque l'équipement des menus d'ajout (lors de la saisie d'un nouveau vol) et de ses alertes de révision, mais conserve tout son historique d'heures de vol et de gonflage associés. Idéal pour garder des statistiques correctes de vos anciennes ailes.",
        archiver: 'Archiver :',
        effaceCompletementLeMateriel: "Efface complètement le matériel et rompt l'association avec vos vols passés.",
        supprimerDefinitivement: 'Supprimer définitivement :',
        n5UsureEnHeures: "5. Usure en Heures d'Utilisation Réelles",
        leSystemeCroiseAutomatiquement:
            "Le système croise automatiquement chaque équipement avec votre carnet de vol. Pour chaque aile ou sellette, il affiche le <strong>cumul d'heures réelles passées en l'air</strong> ainsi que le nombre de séances de gonflage au sol. Pour un <strong>parachute de secours</strong>, le suivi compte les <strong>ouvertures</strong> : un secours ouvert en vol passe immédiatement en alerte rouge jusqu'à ce qu'une date de repliage postérieure soit enregistrée. Un indicateur fiable et automatisé de l'usure de votre matériel !",
        synchronisationCloudFirebase: 'Synchronisation Cloud (Firebase) & Préférences',
        desQueVousEtes:
            "Dès que vous êtes connecté à votre compte, l'application synchronise instantanément en tâche de fond votre <strong>Carnet de Vol</strong>, votre <strong>Équipement</strong>, et l'intégralité de vos configurations : modèles de prévision météo préférés, rayon GPS, tri des sites, limites de vent moyen et de rafales personnalisées. Retrouvez votre espace de pilotage personnalisé sur n'importe quel ordinateur, tablette ou smartphone sans aucune perte de données.",
        desQueVousEtesSansMeteo:
            "Dès que vous êtes connecté à votre compte, l'application synchronise instantanément en tâche de fond votre <strong>Carnet de Vol</strong>, votre <strong>Équipement</strong>, et vos préférences (niveau de brevet, thème visuel). Retrouvez votre espace de pilotage personnalisé sur n'importe quel ordinateur, tablette ou smartphone sans aucune perte de données.",
        lEcranSecurite: "L'Écran Sécurité",
        cetEcranReprendDes:
            'Les rubriques Urgence, Check-lists et Ma SIGR reprennent des contenus officiels de la FFVL (source indiquée sur chaque rubrique). Le bouton <strong>Sécurité</strong> de la barre de navigation ouvre un sous-menu donnant accès aux quatre rubriques.',
        n1Urgence: '1. Urgence',
        enUnGesteEt: 'en un geste, et la fréquence radio sécurité vol libre de la FFVL (143,9875 MHz).',
        appelerLe112: 'Appeler le 112',
        elleUtiliseLeGps:
            "Elle utilise le GPS du téléphone et fonctionne donc sans réseau mobile. Les coordonnées sont affichées en degrés minutes (format utilisé par les secours aériens), en degrés décimaux et en degrés minutes secondes, avec l'altitude et la précision. Elles peuvent être copiées ou partagées par message.",
        maPositionGps: 'Ma position GPS :',
        lesEtapesDeLAlerte:
            "Les étapes de l'alerte, que faire si vous êtes posé dans un arbre ou bloqué en falaise, les signes YES / NO à faire à l'hélicoptère, les règles lorsqu'un hélicoptère intervient et le contenu du kit de secours personnel.",
        conduiteATenir: 'Conduite à tenir :',
        n2CheckLists: '2. Check-lists',
        les7PointsA:
            'Les 7 points à vérifier avant chaque décollage, à cocher un par un, avec une lecture à voix haute possible.',
        visitePrevol: 'Visite prévol :',
        unCourtQuestionnaireSur:
            'Un court questionnaire sur votre forme, votre matériel et les conditions, à remplir franchement avant de vous équiper. Chaque domaine passe au vert, au jaune ou au rouge ; un rouge invite à renoncer ou à différer.',
        pretPourLeDeco: 'Prêt pour le déco ? :',
        n3MaSigr: '3. Ma SIGR',
        laStrategieIndividuelleDe:
            'La Stratégie Individuelle de Gestion des Risques vous fait évaluer honnêtement sept "plaques" de protection (pilotage, aérologie, accidentologie, matériel, condition physique, rapport à la communauté, mental) comme solides ou à renforcer. L\'application résume celles à travailler en priorité. Votre bilan reste sur cet appareil.',
        n4FicheIceEtEtiquette: '4. Fiche ICE et étiquette casque',
        ficheIceFormulaire:
            "<strong>Fiche d'urgence :</strong> ICE signifie <em>In Case of Emergency</em> (« en cas d'urgence »). Renseignez votre identité, un ou deux contacts d'urgence, vos données médicales vitales (groupe sanguin, allergies, traitements, anticoagulant, dernier rappel antitétanique), votre licence et votre assurance, puis <strong>Enregistrer dans mon profil</strong>.",
        ficheIceEtiquette:
            "<strong>Étiquette casque :</strong> l'application en tire une étiquette avec un QR code, à imprimer avec <strong>Imprimer l'étiquette casque</strong> et à coller sur votre casque ou votre sellette. En cas d'accident, un témoin ou un secouriste la scanne avec l'appareil photo de n'importe quel smartphone, même sans réseau, pour joindre vos proches et lire vos informations médicales. <strong>Tester la vue Secours</strong> montre ce qu'il verra.",
        ficheIceDonneesDeSante:
            "<strong>Vos données de santé :</strong> par défaut, la fiche reste <strong>uniquement sur cet appareil</strong>. Avec un compte connecté, la carte <strong>Sauvegarde en ligne (facultative)</strong> permet de l'enregistrer dans votre profil en ligne pour la retrouver sur vos autres appareils, après votre accord. Cet accord est demandé sur chaque appareil : une fiche déjà en ligne ne vient sur un nouvel appareil qu'avec le bouton <strong>Retrouver ma fiche en ligne sur cet appareil</strong>. <strong>Supprimer ma fiche en ligne</strong> efface la copie en ligne et garde celle de l'appareil.",
        entrainementAuxQcmOfficiels: 'Entraînement aux QCM Officiels',
        ceModuleUtiliseLa:
            'Ce module utilise la base de données officielle des questions de la Fédération Française de Vol Libre (FFVL) pour préparer vos brevets théoriques.',
        n1LesQuatreModes: "1. Les Quatre Modes d'Apprentissage",
        cEstLeModePar:
            "C'est le mode par défaut. Lorsque vous répondez à une question, la correction est affichée immédiatement : chaque proposition peut être dépliée pour lire son explication pédagogique détaillée, avec sous les bonnes réponses un accès direct à la page exacte du manuel officiel. Quand vous vous êtes trompé, un encart « À lire de près » signale en plus, pour de nombreuses questions, ce qui les rend délicates, le mot de l'énoncé ou d'une proposition qui fait basculer la réponse (un « jamais », deux propositions qui ne diffèrent que d'un mot…), et comment le trancher sur cette question. Il n'apparaît qu'après une réponse fausse ou incomplète, jamais pendant un examen blanc. Si vous tombez plusieurs fois dans le même piège, un bandeau Piège récurrent met en évidence la proposition fautive et la question vous est reposée plus loin dans la série. Il n'y a pas de limite de temps.",
        modeEntrainement: 'Mode Entraînement :',
        uneSimulationDeLExamen:
            "Une simulation de l'examen théorique en conditions officielles FFVL (BI, BP et BPC — il n'y a pas d'examen en niveau Treuil ni en Tous les niveaux) : 30 questions tirées dans tous les thèmes (60 pour le BP), sans correction immédiate. Le score est calculé selon le barème officiel en points FFVL (seuil de réussite fixé à 75 % exacts, affiché avec une décimale). Vous pouvez revenir aux questions précédentes pour modifier vos réponses tant que l'examen n'est pas terminé. Seul un examen mené jusqu'au bout et valide (sans quitter l'onglet plus de quelques secondes) est enregistré dans votre historique et comptabilisé dans vos statistiques par question. Un rapport détaillé avec les explications par proposition est fourni à la fin.",
        modeExamen: 'Mode Examen :',
        revisionEspaceeUneQuestion:
            "Révision espacée. Les questions jamais tentées passent en premier, puis celles dont la date de révision est arrivée. Une question réussie revient 1 jour, puis 6 jours plus tard, puis à des intervalles qui s'allongent : chaque intervalle est le précédent multiplié par un facteur de facilité (2,5 au départ), qui augmente à chaque bonne réponse et baisse après une erreur. Une question ratée repart de zéro et revient dès la session suivante. Ce mode est aussi sélectionné automatiquement lorsque vous révisez un niveau dont vous avez déjà validé l'examen théorique officiel.",
        modeRevision: 'Mode Révision :',
        choisissezUnNiveauGlobal:
            "Choisissez un niveau entier ou un thème précis : l'application affiche votre Maîtrise actuelle sur ce périmètre, et le curseur Palier objectif fixe le but, de 1 % au-dessus de cette maîtrise jusqu'à 100 %. La maîtrise d'une question est la part de bonnes réponses sur ses 10 dernières réponses (2 bonnes réponses sur 2 tentatives comptent 20 %) : elle n'atteint 100 % qu'après 10 bonnes réponses de suite. La série pioche vos questions les moins maîtrisées ; après chaque réponse, elle recalcule ce qu'il reste à faire, s'allonge après une erreur et se raccourcit si moins de questions suffisent, avec la progression affichée en direct. Quand tout le périmètre est à 100 %, il n'y a plus rien à perfectionner et la série ne peut pas être lancée.",
        modePerfectionnement: 'Mode Perfectionnement :',
        n2ParametrageAvance: '2. Paramétrage Avancé',
        enModeEntrainementOu:
            "En mode Entraînement ou Révision, le curseur Nombre de questions va de 5 à 50 par pas de 5 (sa dernière position prend toutes les questions), et vous pouvez filtrer sur un thème précis (ex: uniquement la Météo, ou uniquement la Réglementation). En mode Entraînement, l'option « Questions à piège » ne garde que les questions qui contiennent un piège (un « jamais », deux propositions qui ne diffèrent que d'un mot…), en commençant par celles où vous vous êtes déjà trompé, et l'encart « À lire de près » explique le piège après chaque réponse. En mode Perfectionnement, ce nombre est calculé automatiquement selon le périmètre et le palier choisis. Dans tous les modes, l'ordre des réponses est mélangé à chaque session pour retenir la théorie plutôt que la position de la bonne réponse. Sur ordinateur, vous pouvez aussi répondre entièrement au clavier : touches A à F (ou 1 à 6) pour cocher les choix, Entrée pour valider puis passer à la suite, et flèches gauche/droite pour naviguer.",
        n3LectureEtReponses: '3. Lecture et Réponses à la Voix',
        leBoutonLitLa:
            "<strong>Lecture à voix haute :</strong> Le bouton <strong>Lecture auto</strong> lit chaque question et ses réponses. Le bouton <strong>Enchaîner</strong> active la lecture automatique, maintient l'écran allumé et passe tout seul à la question suivante après la lecture de la correction, jusqu'à l'annonce vocale du score final. Après validation, seul le verdict est lu pour une bonne réponse ; en cas d'erreur ou d'oubli, seules les explications des propositions manquées (ainsi que l'alerte de piège récurrent) sont lues.",
        ditesLesLettresDes:
            "Touchez Répondre à la voix (une connexion internet est nécessaire). Pendant la lecture, l'application lit la question puis chaque proposition et attend « oui » ou « non » pour la cocher ou la passer, puis demande de confirmer (« oui » ou « valider », « non » pour reprendre). Vous pouvez aussi, même pendant la lecture, dire directement les lettres (« A », « B et D »), puis « valider », « suivante », « précédente », « répète », « effacer » ou « stop ». Votre navigateur envoie votre voix à son service de reconnaissance vocale (Google pour Chrome et Edge, Apple pour Safari) ; l'application ne conserve aucun enregistrement, et le bouton Retirer l'accord désactive l'écoute à tout moment.",
        repondreALaVoix: 'Répondre à la voix (expérimental) :',
        n4LaBanqueDe: '4. La Banque de Questions',
        accessibleDepuisLeMenu:
            "Accessible depuis l'écran d'accueil du QCM, ce répertoire permet de consulter librement l'intégralité des questions du niveau sélectionné. Une barre de recherche retrouve instantanément une question par mot-clé ou par code (ex: \"Cumulonimbus\", \"Finesse\"), et un menu filtre par thème. Cliquez sur n'importe quelle proposition pour déplier son explication détaillée et ouvrir le manuel officiel à la page correspondante. L'encart « À lire de près », si votre dernière réponse à la question était fausse, y signale le mot qui fait basculer la réponse et comment le trancher.",
        n5LesAxesDeRevision: '5. Les Axes de Révision',
        axesDeRevisionDescription:
            "Accessible depuis le menu <strong>Théorie &gt; Axes de révision</strong>, cet écran commence par la section <strong>Vos pièges</strong>, qui classe, d'après vos réponses, les sortes de pièges où vous tombez le plus souvent (mots absolus, propositions à un mot près, cadre de l'énoncé…) ; son bouton <strong>S'entraîner</strong> lance une série de questions à piège de ce type. Il découpe ensuite les questions en <strong>21 sous-chapitres</strong>, chacun rangé dans une seule priorité selon vos résultats : <strong>Priorité 1 · À retravailler</strong> (un blocage, une hésitation ou une erreur à corriger), <strong>Priorité 2 · À entretenir</strong> (des questions à revoir pour ne pas les oublier, ou un piège ou un oubli encore en consolidation) et <strong>Priorité 3 · À découvrir</strong> (des questions jamais vues). Chaque chapitre tient en une ligne repliée qui dit pourquoi il est dans sa priorité ; le bouton <strong>Ouvrir</strong> affiche son parcours. Les filtres comptent des chapitres et sont rangés en deux lignes : les priorités, qui se partagent les chapitres, puis les chapitres avec erreurs (<strong>À corriger</strong>, <strong>En consolidation</strong>) ; un filtre vide ou qui retiendrait tous les chapitres est masqué. Les chapitres maîtrisés n'apparaissent plus, mais une ligne sous la liste les nomme, et les questions déjà maîtrisées ne figurent pas dans les points clés. Le lien <strong>Comment lire cette page</strong> explique chaque terme. Chaque parcours suit trois étapes contre le bachotage : lire les pages exactes des manuels officiels (celui qui couvre le plus vos erreurs est marqué À lire en premier), comprendre vos pièges, vos oublis et les points clés du cours (rédigés sans dévoiler l'énoncé des questions), puis vérifier sur un atelier ciblé de 6 questions (moins si le chapitre en compte moins). Tant qu'il vous reste un piège ou un oubli à corriger ou en consolidation, le cadre <strong>À revoir</strong> en donne le nombre et les chapitres concernés, et l'<strong>atelier pièges &amp; oublis</strong> reprend, tous chapitres confondus, jusqu'à 8 questions où vous êtes tombé dans un piège ou avez oublié une bonne réponse (les erreurs à corriger d'abord, puis celles en consolidation), complétées si besoin par des questions des mêmes chapitres pour en avoir au moins 5.",
        n6LesSiglesExpliques: '6. Les sigles expliqués',
        lesSiglesExpliquesTexte:
            "Dans les explications (correction, rapport d'examen, banque de questions, axes de révision), les sigles sont repérés : touchez-en un pour afficher sa signification et sa source, avec un bouton qui ouvre la page du document de la bibliothèque d'où elle vient. Les énoncés et les propositions ne sont jamais annotés, pour ne pas souffler la réponse.",
        laBibliothequeDeCours: 'La Bibliothèque de Cours',
        unEspaceCentralisantDe:
            'Un espace centralisant de nombreux supports de cours, manuels de vol libre et affiches pédagogiques pour consolider la théorie.',
        n1NavigationEtTri: '1. Navigation et Tri',
        lesDocumentsSontClasses:
            'Les documents sont classés de manière logique (Mécanique de vol, Météorologie, Matériel, Réglementation...). Utilisez les boutons Par catégorie ou A-Z pour les regrouper par thème ou les classer par ordre alphabétique. Seuls les cours de votre niveau (et les cours généraux) sont affichés.',
        categorisation: 'Catégorisation :',
        laBarreDeRecherche2:
            'La barre de recherche filtre instantanément les documents selon leur titre, leur catégorie ou leurs mots-clés.',
        rechercheRapide: 'Recherche Rapide :',
        textesOfficielsEtDocuments:
            "<strong>Textes officiels et documents publics :</strong> en plus des cours et des affiches, la bibliothèque réunit des textes officiels de la FFVL en libre accès (statuts, règlement intérieur, chartes des écoles et des clubs-écoles, textes du biplace, de l'accompagnateur fédéral et du treuilleur, déclaration d'accident), des documents publics sur la sécurité, le matériel et la météo (dont le guide aviation de Météo-France) et le guide <strong>Le parachute de secours en vol libre</strong> du Syndicat national des moniteurs de vol libre (SNMVL).",
        n2LectureDesCours: '2. Lecture des Cours',
        enCliquantSurUn:
            "En cliquant sur un cours (ou sur un lien de cours depuis une explication du QCM ou un axe de révision), le document PDF s'ouvre à la page demandée. Il s'affiche dans une visionneuse intégrée, avec un bouton Retour et le zoom par pincement, que l'application soit installée ou ouverte dans un navigateur : vous lisez le cours sans quitter votre session (par exemple la question du QCM en cours). Un cours déjà ouvert reste ensuite consultable hors ligne.",
        suiviEtStatistiques: 'Suivi et Statistiques',
        ceTableauDeBord:
            "Ce tableau de bord personnel agrège l'ensemble de vos résultats aux QCM (sessions d'entraînement, de révision et examens blancs terminés) du niveau sélectionné pour vous aider à cibler vos révisions. En haut, une jauge affiche votre taux de réussite global et permet d'enregistrer la validation de votre examen théorique officiel. À côté, vos questions sont réparties par degré de maîtrise (Maîtrisées, Excellentes, Très Bonnes, Satisfaisantes, À travailler, Échecs, Non tentées) : touchez une ou plusieurs de ces tuiles pour filtrer la liste des questions.",
        n1AnalyseParTheme: '1. Analyse par Thème',
        lApplicationCalculeVotrePourcentage:
            "L'application calcule votre pourcentage de réussite exact et le nombre de questions tentées pour chaque grande famille (Météo, Mécavol, Pilotage...), triables par ordre alphabétique ou par taux de réussite. Touchez une ou plusieurs cartes de thème pour filtrer la liste détaillée des questions ci-dessous. Tuiles et thèmes se combinent : les tuiles cochées s'additionnent, les thèmes cochés les restreignent, et chaque groupe montre ce que l'autre garde. Les tuiles ne comptent alors que les questions des thèmes cochés, et chaque thème indique combien de ses questions sont dans la sélection, sans changer son taux. Tout effacer retire les filtres.",
        sEntrainerSurLaSelection:
            "Dès qu'un filtre est actif, le bouton <strong>S'entraîner sur ces N questions</strong> lance une série d'entraînement sur exactement les questions de la liste. À la fin, <strong>Retour aux statistiques</strong> ramène sur cette page avec les filtres effacés, puisque vos réponses ont fait changer des questions de tuile. Le bouton <strong>Travailler mes axes prioritaires</strong> ouvre les axes de révision.",
        n2HistoriqueDesExamens: '2. Historique des Examens',
        vousRetrouverezLHistoriqueDe:
            "Vous retrouverez l'historique complet de vos examens blancs terminés pour le niveau sélectionné, avec la date, le score en points FFVL et le pourcentage exact : cliquez sur un examen pour ouvrir dans une fenêtre le détail de toutes ses questions et leurs explications. En dessous, la liste détaillée de toutes les questions du niveau (triable par taux de réussite, par nombre de tentatives, par série de bonnes réponses, par date de dernière réponse, par nombre d'examens où la question est sortie pour les niveaux qui ont un examen, ou par référence) permet de déplier chaque question pour consulter ses propositions, leurs explications, les liens vers les cours et l'historique daté de vos dernières tentatives.",
        n3Reinitialisation: '3. Sauvegarde et réinitialisation',
        siVousSouhaitezRecommencer:
            "Les boutons Exporter et Importer enregistrent vos statistiques QCM et votre historique d'examens dans un fichier, puis les restaurent. Si vous souhaitez recommencer à zéro (par exemple pour préparer le niveau supérieur l'année suivante), le bouton Réinitialiser efface vos statistiques locales. Attention, cette action est irréversible !",
    }),
    header: Object.freeze({
        altAssistantParapente: 'Assistant Parapente',
        horsLigne: 'Hors ligne',
        tousLesNiveaux: 'Tous les niveaux',
        brevetInitial: 'Brevet Initial',
        brevetPilote: 'Brevet Pilote',
        brevetPiloteConfirme: 'Brevet Pilote Confirmé',
        treuil: 'Treuil',
        titleModeAutoSysteme: 'Mode: Auto (Système)',
        titleEspacePersonnel: 'Espace Personnel / Connexion',
        titleInstallerApp: "Installer l'application sur l'écran d'accueil",
        ariaLabelInstallerApp: "Installer l'application sur l'écran d'accueil",
        titleDiscord: 'Rejoindre la communauté Discord',
        ariaLabelDiscord: 'Rejoindre la communauté Discord',
    }),
    footer: Object.freeze({
        titleVisiterLeSite: "Visiter le site du Club Le Fil d'Ariane",
        altLogoClub: 'Logo Club',
        titleVisiterLeSite2: 'Visiter le site de la FFVL',
        altLogoFfvl: 'Logo FFVL',
        developpeBenevolementATitre:
            'Développé bénévolement à titre personnel par <a href="https://www.facebook.com/maxime.urbaniak/" target="_blank" rel="noopener noreferrer">Maxime Urbaniak</a>, élève pioupiou du club-école <a href="https://parapente62lefildariane.wordpress.com" target="_blank" rel="noopener noreferrer">Le Fil d\'Ariane</a>.',
        baseSurLesDonnees: 'Basé sur les données de la',
        federationFrancaiseDeVol: 'Fédération Française de Vol Libre',
        mentionsLegales: 'Mentions Légales',
        confidentialite: 'Confidentialité',
        gestionDesCookies: 'Gestion des cookies & données',
        signalerProblemeSuggestion: 'Signaler un problème / Suggestion',
        installerApp: "Installer l'application",
        discordTitle: 'Rejoindre la communauté Discord Assistant Parapente',
        discordText: 'Discord',
        leClubEtLa:
            "Le club et la FFVL déclinent toute responsabilité quant à l'édition, au contenu et à l'utilisation de cette application indépendante.",
        proprieteDesCours:
            'Cours, affiches et questions du QCM : propriété de la FFVL et de leurs auteurs, présentés ici pour faciliter la formation.',
    }),
    feedbackModal: Object.freeze({
        title: 'Signaler un problème / Suggestion',
        ariaLabelFermer: 'Fermer',
        intro: "Signalez un bug, une erreur dans un QCM, un cours ou une fiche site, ou proposez une amélioration. Aucune adresse e-mail n'est requise.",
        categoryLabel: 'Type de retour',
        catBug: 'Bug / problème technique',
        catQcmCourse: 'Erreur QCM ou cours',
        catSiteWeather: 'Erreur site ou météo',
        catSuggestion: "Suggestion d'amélioration",
        catOther: 'Autre remarque',
        defaultHelper: "Décrivez ce qui ne s'affiche pas ou ne réagit pas comme prévu (bouton, calcul, écran figé…).",
        subjectLabel: 'Objet',
        optionalTag: '(optionnel)',
        subjectPlaceholder: 'Résumé court en une ligne…',
        descriptionLabel: 'Description détaillée',
        requiredTag: '(obligatoire, 10 car. min.)',
        initialCharCount: '0 / 3000',
        descriptionPlaceholder: 'Ex. : Sur mobile, après avoir ouvert un vol IGC, le bouton de fermeture reste masqué…',
        contactLabel: 'Contact pour une réponse',
        contactPlaceholder: 'E-mail ou pseudo (uniquement si vous souhaitez une réponse)',
        includeContextLabel:
            'Joindre le contexte technique non personnel (écran actif, version, navigateur — aucune donnée de vol ni position GPS)',
        contextPreviewTitle: 'Aperçu des informations techniques jointes :',
        privacyNote:
            "Envoi déclenché uniquement lorsque vous cliquez sur « Envoyer ». Hors ligne ou en cas d'indisponibilité, vous pouvez copier le message pour le transmettre plus tard.",
        resetBtn: 'Effacer le brouillon',
        copyBtn: 'Copier le message',
        submitBtn: 'Envoyer',
        discordLead: 'Échangez également en direct avec la communauté de pilotes :',
        discordBtn: 'Rejoindre le Discord',
    }),
    pwaInstallModal: Object.freeze({
        title: 'Installer Assistant Parapente',
        ariaLabelFermer: 'Fermer',
        altLogo: 'Assistant Parapente',
        leadTitle: "Ajouter à l'écran d'accueil",
        leadDesc:
            "Profitez d'une expérience plein écran, plus fluide et accessible hors connexion comme une véritable application native.",
        step1Title: 'Bouton Partager',
        step1Desc:
            'Touchez le bouton de partage <i class="ri-share-box-line pwa-step-icon" aria-hidden="true"></i> dans la barre de navigation de Safari (en bas sur iPhone, en haut sur iPad).',
        step2Title: "Sur l'écran d'accueil",
        step2Desc:
            'Faites défiler le menu des options et touchez <strong>« Sur l\'écran d\'accueil »</strong> <i class="ri-add-box-line pwa-step-icon" aria-hidden="true"></i>.',
        step3Title: 'Valider',
        step3Desc: "Touchez « Ajouter » en haut à droite pour finaliser l'installation sur votre écran d'accueil.",
        genericTitle: 'Depuis votre navigateur',
        genericDesc:
            "Cliquez sur l'icône d'installation dans la barre d'adresse ou ouvrez le menu de votre navigateur puis sélectionnez « Installer Assistant Parapente ».",
        btnUnderstood: "J'ai compris",
    }),
});
