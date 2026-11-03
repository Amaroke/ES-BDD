# Script

À REVOIR UNE FOIS TOUT PRÉPARÉ AVEC LES ENTRAÎNEMENTS.

## Page de garde

- Hugo
- Analyste développeur à la BIL
- Présentation BDD
  - Behavior Driven Development
- Explore & Share décembre 2026

## Un problème courant

- Demande
  - "tout virement de plus de 10 000 € validé par un conseiller"
- Dev en TDD
  - montant > 10 000 € → validation
- Tests
  - 9 999 €
  - 10 000 €
  - 10 001 €
  - livré
- -> Réclamer des pouces sur Teams si d'accord avec le dev
- Six mois après
  - 3 virements de 9 000 €
  - même bénéficiaire
  - même jour
- 27 000 € partis sans aucune validation
- Métier
  - cumul
  - évident pour un contrôle anti-fraude
- Dev
  - un seul virement
- Deux lectures défendables
- Manque une question avec un exemple
  - "3 × 9 000 € dans la journée ok ou non ?"
- 5 min de discussion avant vs un incident après

## Le problème que résout le BDD

- Pas un cas isolé
- Trois problèmes courants
- Specs floues
  - phrase précise pour son auteur seulement
  - lue avec son contexte
- Tests illisibles
  - `assertTrue(rule.applies(new Transfer(1_000_001L)))`
  - centimes
  - un seul virement
  - aucun mot métier
  - impossible pour la conformité de voir qu'il manque le cumul
- Doc obsolète
  - wiki à 10 000 €
  - code à 15 000 €
  - seul le code fait foi
- Point commun
  - aucune description partagée et vérifiable du comportement attendu

## Le trio

- Trois rôles réunis avant le code
- Métier
  - pourquoi la règle
  - lutte anti-fraude
  - cumul évident
- Dev
  - comment et à quel coût
  - cumul journalier ≠ simple test de montant
- Test / QA
  - "et si… ?"
  - la question manquante de l'histoire
- Point de rencontre
  - un exemple concret
  - 3 virements de 9 000 € le même jour
- Un exemple se discute
- Un exemple se conteste
- Un exemple s'exécute

## Le BDD

- Évolution du TDD
- TDD
  - test avant le code
  - parle au dev seulement
  - vérifie ce que le dev a compris
  - pas ce que le métier voulait
- BDD
  - "le système se comporte-t-il comme attendu ?"
  - comportement attendu d'abord
  - implémentation ensuite
- Exemples dans la langue du métier
  - lisibles par la conformité
- Collaboration avant technique de test
- Tests automatisés = conséquence de la conversation du trio

## Une stratégie, pas un outil

- Le BDD ne s'installe pas comme une librairie
- Stratégie d'équipe décidée en début de projet
- Décidé dès le début
  - trio réuni à chaque nouvelle règle
  - scénarios avant le code
  - scénarios qui évoluent avec le code
  - seuil 10 000 € → 15 000 € = scénario d'abord puis code
  - scénarios toujours vrais
  - comportement protégé
- Ajouté en cours de route
  - scénarios écrits après le code pour cocher une case
  - abandonnés au premier rush
  - rouges ou désactivés
  - tests de décoration
  - illusion de spec partagée
- Vécu
  - bonne idée sur le papier
  - QA pas impliquée
  - scénarios de devs pour devs
  - sans le comportement attendu
- Gherkin / Cucumber / IA = outils
- Inutiles sans l'engagement du trio

## Gherkin

- Langage des exemples BDD
- Pas un langage de programmation
- Texte structuré par des mots-clés
- Mots-clés en anglais
- Phrases en français
- Feature
  - la fonctionnalité
  - validation des virements
- Scenario
  - un exemple concret
  - cumul > 10 000 €
- Given
  - le contexte
  - 9 000 € déjà virés
  - seuil 10 000 €
- And
  - évite de répéter Given
- When
  - l'action
  - un seul par scénario
  - nouveau virement de 9 000 €
- Then
  - résultat attendu
  - validation d'un conseiller
- But
  - comme And pour un résultat surprenant
  - premier virement toujours exécuté
- Lisible et contestable par le métier
- L'exemple manquant de l'histoire
- Exécutable avec Cucumber juste après

## Gherkin : Background, Outline

- Plusieurs scénarios sur une règle → répétitions
- Background
  - contexte commun à tous les scénarios
  - seuil 10 000 € écrit une fois
  - rejoué avant chaque scénario
- Scenario Outline
  - modèle de scénario
  - phrases fixes
  - valeurs variables
  - variables entre chevrons
  - cumul / montant / statut
- Examples
  - tableau qui alimente le modèle
  - une ligne = un scénario
  - 9 000 € seul → exécuté
  - 9 000 € + 1 000 € → pile 10 000 € → exécuté
  - règle = plus de 10 000 €
  - 9 000 € + 9 000 € → validation
  - table de décision
  - une ligne de plus sans toucher au reste
- Attention
  - Background long ou tableau de 50 lignes = illisible
  - Background de plus de quelques lignes = détails inutiles cachés

## Gherkin : bonnes pratiques

- Gherkin valide ≠ Gherkin utile
- Trois règles avant / après
- Déclaratif plutôt qu'impératif
  - avant = clics / champs / boutons
  - l'écran et pas le système
  - casse au renommage d'un bouton
  - plus aucune trace du cumul
  - après = le quoi
  - le comment va aux step definitions
- Un comportement par scénario
  - avant = fourre-tout
  - plusieurs When / Then
  - titre vide de sens
  - échec = impossible de savoir quelle règle casse
  - après = deux scénarios
  - un When chacun
  - titre = la règle
  - refus du conseiller rouge mais cumul toujours vert
- Le langage du métier
  - avant = centimes / endpoint / code de statut
  - le test illisible du début déguisé en Gherkin
  - après = les mots du métier
  - test = lisible à voix haute en réunion par le trio
  - sinon hors du fichier feature

## Cucumber

- Gherkin seul = lisible mais pas exécutable
- Cucumber = pont entre le fichier feature et le code Java
- Step definition
  - méthode Java annotée Given / When / Then
  - avec le texte du step
- Given
  - même phrase dans l'annotation
  - montant remplacé par un paramètre entre accolades
  - détaillé juste après
  - capturé et passé à la méthode
  - virement enregistré sur le compte
- When
  - même principe
  - virement émis
  - résultat gardé
- Then
  - assertion
  - texte identique mot pour mot
  - vérification JUnit du statut
- Exécution
  - chaque step associé à l'annotation correspondante
  - aucune correspondance → step non défini
  - assertion fausse → scénario rouge
- Scénario validé par le métier = test exécuté à chaque build
- Step definition réutilisable dans tous les scénarios

## Cucumber Expressions

- Accolades = Cucumber Expressions
- Une valeur à capturer et convertir
- Exemple
  - 3 virements de 9 000 € vers le compte "Épargne"
- {int}
  - 3 → int
  - pas de parsing
- {string}
  - "Épargne" → String
  - sans guillemets
- {montant}
  - type maison
  - pas fourni par Cucumber
  - {int} ne lit pas 9 000 € à cause de l'espace et du symbole €
  - écrire 9000 dégraderait le langage métier
  - @ParameterType = regex du montant
  - conversion en BigDecimal
  - nom de la méthode = nom du paramètre
  - réutilisable partout
- Autres
  - {float} décimaux
  - {word} un mot
  - {} n'importe quoi
- Le scénario reste métier
- Le code s'adapte

## Rapports et documentation vivante

- Exécution → rapport
- Plugin html
  - une ligne de config
  - un seul fichier HTML autonome
  - navigateur ou mail
  - sans serveur
- Contenu
  - feature et bilan
  - 3 verts / 1 rouge
  - stats = scénarios / steps / taux de succès / durée
  - chaque scénario avec son statut
  - 3 premiers issus du Scenario Outline
  - une ligne Examples = un scénario
- Le rouge = l'histoire du début
  - 9 000 € + 9 000 €
  - validation attendue
  - virement exécuté
  - step en échec
  - attendu vs obtenu
  - détecté avant livraison
  - pas six mois après en prod
- Documentation vivante
  - trois propriétés absentes d'un wiki
  - lisible = phrases du trio sans Java
  - exécutée = vérifiée à chaque build
  - vraie = écart code / doc → build rouge
  - correction obligée
- Wiki à 10 000 € vs code à 15 000 €
  - écart impossible à manquer
- Publiable à chaque build
- Partageable avec le métier
- Intégrable à un workflow
- Multi-environnement
  - mêmes fichiers feature
  - seule la cible change
  - TST puis UAT pour la recette
  - un rapport par environnement
  - prod sur données réelles avec un user sonde
  - user sonde = compte technique sans client réel
  - règle du cumul vérifiée là où elle compte
- Lecture et résumé du rapport par l'IA dans la démo

## L'IA dans le cycle BDD

- Dernier sujet avant la démo
- Cycle
  - découvrir
  - formuler
  - automatiser
  - analyser
- Question
  - où l'IA aide
  - où elle ne remplace rien
- Découvrir = humain
  - conversation du trio
  - "et si 3 virements de 9 000 € ?"
  - l'IA ignore l'intention de la conformité
  - l'IA ignore la lutte anti-fraude
  - sans cette étape = scénarios propres sur une règle mal comprise
  - retour à l'histoire du début
- Formuler = IA + humain
  - rédaction du Gherkin à partir des exemples de la discussion
  - revue selon les bonnes pratiques
  - repère l'impératif et le fourre-tout
  - relecture par le métier
- Automatiser = IA + humain
  - glue code
  - step definitions
  - code répétitif et structuré
  - le dev relit / corrige / assume
- Analyser = IA + humain
  - résumé et regroupement des échecs
  - règle cassée pointée
  - l'humain tranche entre code / scénario / environnement
- L'IA fait gagner du temps
- Chaque résultat relu par l'équipe
- Transition vers la démo

## Démo Java

## Les skills de la démo

## Ce que l'IA a fait, ce que le dev a validé

## Une stratégie, pas un outil (conclusion)

## Merci
