# Script

À REVOIR UNE FOIS TOUT PRÉPARÉ AVEC LES ENTRAÎNEMENTS.

## Page de garde

Pour ceux qui me connaisse pas, Hugo, analyste développeur à la BIL aujourd'hui je vous fais une présentation sur le BDD, le Behavior Driven Development. Dans le cadre de l'Explore & Share.

## Un problème courant

À la Banque, une demande arrive, "tout virement de plus de 10 000 € doit être validé par un conseiller". Difficile de faire plus clair.

Le dev implémente en respectant le principe de TDD, si le montant dépasse 10 000 €, le virement part en validation. Les tests couvrent 9 999 €, 10 000 € et 10 001 €. On livre.

-> Réclamer des pouces sur Teams si on est d'accord avec le dev.

Six mois plus tard, on a un cas qui remonte, un client a envoyé trois virements de 9 000 € au même bénéficiaire, dans la même journée. 27 000 € sont partis aucun conseiller n'a approuvé.

Pour le métier, la règle portait évidemment sur le cumul, c'est tout l'intérêt d'un contrôle anti-fraude. Pour le dev, la phrase parlait d'un virement. Les deux interpretations sont défendables.

Ce qui a manqué, c'est une seule question posée au bon moment, avec un exemple, "trois virements de 9 000 € dans la journée, c'est ok ou non ?". Cinq minutes de discussion avant le développement, contre un incident après.

## Le problème que résout le BDD

Cette histoire n'est pas un accident isolé. Elle combine trois problèmes qu'on retrouve sur la plupart des projets.

Les specs floues. Une phrase en langage naturel paraît précise à celui qui l'écrit, parce qu'il la lit avec son contexte.

Les tests illisibles par le métier. Le dev avait des tests, mais ils ressemblaient à `assertTrue(rule.applies(new Transfer(1_000_001L)))`. Un montant en centimes, un seul virement, aucun mot du métier. La conformité n'aurait jamais pu relire ce test et dire « il manque le cumul ».

La documentation obsolète. Même quand la règle est écrite quelque part, le wiki dérive. Il annonce 10 000 €, le seuil a été relevé à 15 000 € depuis, et seul le code fait foi.

Le point commun, il n'existe pas de description du comportement attendu que le métier, le dev et le test partagent et peuvent tous vérifier.

## Le trio

Le BDD part de ce constat et réunit trois rôles avant d'écrire du code.

Le métier explique pourquoi la règle existe. Ici, lutter contre la fraude, ce qui rend le cumul évident pour lui.

Le dev demande comment la mettre en œuvre et à quel coût. Calculer un cumul journalier n'a pas le même impact qu'un simple test sur un montant.

Le test ou la QA cherche les cas qui cassent : « et si… ? ». C'est exactement la question qui manquait dans l'histoire.

Ces trois perspectives se croisent sur des exemples concrets. Dans notre histoire, il aurait suffi de poser celui-ci sur la table : trois virements de 9 000 € le même jour. Un exemple, on peut le discuter, le contester, et plus tard l'exécuter.

## Le BDD

Le BDD n'est pas né de nulle part, c'est une évolution du TDD. Avec le TDD, on écrit le test avant le code. C'est une très bonne pratique, mais le test parle uniquement pour le développeur comme on a vu dans l'exemple même avec du TDD et des tests solides, on ne vérifie pas que le système se comporte comme on l'attend. Il vérifie que le code fait ce que le dev a compris, pas forcément ce que le métier voulait.

Le BDD déplace la question. On ne se demande plus "est-ce que mon code fonctionne ?" mais "est-ce que le système se comporte comme on l'attend ?". On part du comportement attendu, décrit avec des exemples concrets, et l'implémentation vient après.

Ces exemples sont écrits dans la langue du métier. "Trois virements de 9 000 € le même jour déclenchent une validation", tout le monde peut le lire, le contester et le valider, y compris la conformité.

Et surtout, le BDD est une méthode de collaboration avant d'être une technique de test. Le trio se réunit, discute la règle, s'accorde sur les exemples, et seulement ensuite on écrit le code. Les tests automatisés ne sont qu'une conséquence de cette conversation.

## Une stratégie, pas un outil

Un point avant de passer aux outils. Le BDD ne s'installe pas comme une librairie. C'est une stratégie d'équipe, et elle se décide au début du projet.

Décidé dès le début, le trio se réunit à chaque nouvelle règle, les scénarios sont écrits avant le code et évoluent avec lui. Quand le seuil passe de 10 000 € à 15 000 €, on modifie d'abord le scénario, puis le code. Les scénarios restent vrais et protègent le comportement.

Ajouté en cours de route, ça se passe autrement. On écrit les scénarios après le code, pour cocher une case. Au premier rush, plus personne ne les met à jour, ils échouent ou sont désactivés, et on finit avec des tests de décoration non maintenus. Ils donnent l'illusion d'une spec partagée sans en avoir la valeur. C'est un peu ce qui est arrivé là ou je travaille sur le papier super idée puis les équipes QA n'ont pas été impliquées, et on a fini avec des scénarios écris par les devs, pour les devs, et qui ne reflétaient pas le comportement attendu. Et c'est exactement ce qu'on veut éviter avec le BDD.

Cucumber, Gherkin, l'IA, tout ce qu'on va voir ensuite, ce sont des outils. Sans l'engagement du trio du début à la fin, ils ne servent à rien.

## Gherkin

Pour écrire ces exemples, le BDD s'appuie sur un langage, Gherkin. Ce n'est pas un langage de programmation, c'est du texte structuré par quelques mots-clés. Les mots-clés sont en anglais, les phrases sont dans la langue du métier, ici en français.

Feature, c'est la fonctionnalité qu'on décrit. Ici, la validation des virements par un conseiller.

Scenario, c'est un exemple concret de cette règle. On reprend celui de l'histoire, le cumul de la journée qui dépasse 10 000 €.

Given pose le contexte, ce qui est vrai avant l'action. Le client a déjà viré 9 000 € aujourd'hui, et son seuil est de 10 000 €. Le And évite de répéter Given.

When, c'est l'action, l'événement qu'on teste. Un seul When par scénario, il émet un nouveau virement de 9 000 €.

Then, c'est le résultat attendu, ce que le métier veut vérifier. Le virement attend la validation d'un conseiller.

But fonctionne comme And, il précise un résultat qui pourrait surprendre. Le premier virement, lui, reste exécuté, on ne revient pas en arrière.

Ce scénario, le métier peut le lire et le contester. C'est exactement l'exemple qui manquait dans notre histoire, et on verra avec Cucumber qu'il est aussi exécutable.

## Gherkin : Background, Outline

Avec les mots-clés de base on écrit déjà des scénarios. Mais dès qu'on en a plusieurs sur la même règle, on se répète. Gherkin propose deux outils pour ça.

Background, c'est le contexte commun à tous les scénarios de la feature. Le seuil de 10 000 € est vrai pour tous nos exemples, on l'écrit une seule fois. Il est rejoué avant chaque scénario.

Scenario Outline, c'est un modèle de scénario. Les phrases ne changent pas, seules les valeurs changent. Les valeurs variables sont écrites entre chevrons, cumul, montant, statut.

Examples, c'est le tableau qui alimente le modèle. Chaque ligne devient un scénario à part entière. Ici on retrouve les cas que le trio aurait dû poser sur la table. Un seul virement de 9 000 €, il passe. 9 000 € puis 1 000 €, on atteint pile 10 000 €, il passe aussi puisque la règle dit plus de 10 000 €. 9 000 € puis 9 000 €, il attend un conseiller. Le tableau se lit comme une table de décision, le métier peut ajouter une ligne sans toucher au reste.

Attention quand même, un Background trop long ou un tableau de cinquante lignes rendent le scénario illisible. Si le Background dépasse quelques lignes, c'est souvent qu'il cache des détails qui n'intéressent pas le lecteur.

## Gherkin : bonnes pratiques

Connaître les mots-clés ne suffit pas, on peut écrire du Gherkin parfaitement valide et totalement inutile. Trois règles font la différence, chacune avec un avant et un après.

Première règle, déclaratif plutôt qu'impératif. Le scénario de gauche décrit des clics, des champs, des boutons. Il raconte comment on utilise l'écran, pas ce que fait le système. Il casse dès qu'un bouton est renommé, et surtout on ne voit plus la règle, il n'y a aucune trace du cumul. À droite, on décrit le comportement, le quoi, et on laisse le comment aux step definitions.

Deuxième règle, un comportement par scénario. À gauche, un scénario fourre-tout enchaîne plusieurs When et Then. Quand il échoue, impossible de savoir quelle règle est cassée, et son titre, virements, ne dit rien. À droite, deux scénarios, un When chacun, et un titre qui annonce la règle. Si le refus du conseiller casse, le cumul reste vert et on sait exactement où chercher.

Troisième règle, le langage du métier. À gauche, une table, un montant en centimes, un endpoint, un code de statut. C'est notre test illisible du début, juste déguisé en Gherkin. Personne à la conformité ne peut le relire. À droite, les mots que le métier utilise lui-même. Si le trio ne peut pas lire le scénario à voix haute en réunion, il n'a pas sa place dans le fichier feature.

## Cucumber

Le scénario Gherkin, le métier le lit. Mais tel quel, il ne s'exécute pas. C'est le rôle de Cucumber, faire le pont entre le texte du fichier feature et du code Java.

Le pont, ce sont les step definitions. Une méthode Java annotée avec Given, When ou Then, et dans l'annotation, le texte du step.

Le Given, un client a déjà viré 9 000 € aujourd'hui. Côté Java, la même phrase dans l'annotation. Le montant est remplacé par un paramètre entre accolades, on y revient juste après. Cucumber le capture et le passe en argument à la méthode, qui enregistre le virement sur le compte.

Le When, même principe, il émet un nouveau virement de 9 000 €. La méthode émet le virement et garde le résultat pour la suite.

Le Then, le virement attend un conseiller, c'est l'assertion. Le texte est identique mot pour mot, pas de paramètre, et la méthode vérifie avec JUnit que le virement est en attente.

Au lancement, Cucumber lit chaque step, cherche l'annotation dont le texte correspond, et appelle la méthode. Si aucun texte ne correspond, le step est signalé comme non défini. Si l'assertion échoue, le scénario est rouge. Le scénario que le métier a validé devient un test exécuté à chaque build.

Point important, une step definition est réutilisable. Le même Given sert à tous les scénarios qui parlent d'un cumul déjà viré, on ne réécrit pas le code à chaque fois.

## Cucumber Expressions

Les accolades dans les annotations, ce sont les Cucumber Expressions. C'est la façon de dire à Cucumber, à cet endroit du texte il y a une valeur, capture-la et convertis-la.

Prenons un step un peu plus riche, il émet 3 virements de 9 000 € vers le compte "Épargne".

{int} capture un entier. Le 3 arrive dans la méthode directement sous forme d'int, pas de parsing à écrire.

{string} capture un texte entre guillemets. "Épargne" arrive en String, sans les guillemets.

Et {montant}, ce n'est pas un type fourni par Cucumber. {int} ne sait pas lire 9 000 € avec un espace et un symbole euro. Plutôt que d'écrire 9000 dans le scénario et de dégrader le langage du métier, on déclare notre propre type de paramètre avec ParameterType. Une expression régulière dit à quoi ressemble un montant, la méthode le convertit en BigDecimal. Le nom de la méthode devient le nom du paramètre, et on peut l'utiliser dans toutes les step definitions.

Il en existe d'autres, {float} pour les décimaux, {word} pour un mot sans espace, et {} qui capture n'importe quoi. Ce qu'il faut retenir, c'est que le scénario reste écrit pour le métier, et que c'est le code qui s'adapte, pas l'inverse.

## Rapports et documentation vivante

Quand Cucumber exécute les scénarios, il produit un rapport. Voilà à quoi il ressemble pour notre feature de validation des virements.

Ce rapport, Cucumber le génère tout seul. Une ligne de configuration, le plugin html, et à chaque exécution on obtient un seul fichier HTML, autonome, qu'on peut ouvrir dans un navigateur ou envoyer par mail. Pas de serveur, pas d'outil à installer.

En haut, la feature et le bilan, trois scénarios verts, un rouge. Juste en dessous, les statistiques, le nombre de scénarios et de steps, le taux de succès et la durée d'exécution. En dessous, chaque scénario avec son statut. Les trois premiers viennent de notre Scenario Outline, une ligne du tableau Examples, un scénario dans le rapport.

Le rouge, c'est notre histoire du début. 9 000 € puis 9 000 € dans la journée, le scénario attendait une validation, le code a exécuté le virement. Le rapport dit quel step a échoué, ce qui était attendu et ce qui a été obtenu. Et ce bug est détecté avant la livraison, pas six mois après en production.

C'est là qu'on parle de documentation vivante. Ce rapport, c'est une documentation du comportement du système, avec trois propriétés qu'un wiki n'a pas.

Elle est lisible. Ce sont les phrases écrites par le trio, le métier ou la conformité peuvent la lire sans connaître Java.

Elle est exécutée. Elle n'est pas écrite une fois puis oubliée, elle est vérifiée à chaque build.

Et elle est vraie. Si le code change et que la doc ne correspond plus, le build est rouge. On est obligé de corriger l'un ou l'autre.

Repensez au wiki du début, qui annonçait 10 000 € alors que le code appliquait 15 000 €. Avec des scénarios exécutés, cet écart ne peut pas passer inaperçu. Le rapport ne peut pas mentir sur ce que fait le système.

Ce rapport, on peut le publier à chaque build, en HTML, et le partager avec le métier.

Autre avantage, les scénarios ne sont pas liés à un environnement. Ce sont les mêmes fichiers feature, on change seulement la cible. On génère un rapport en TST, puis en UAT pour la recette, et chaque rapport montre l'état du comportement sur cet environnement. On peut même aller jusqu'à la production, sur les données réelles, à condition d'avoir un user sonde, un compte technique dédié qui ne touche à aucun client réel. On vérifie alors que la règle du cumul tient vraiment là où elle compte. On verra dans la démo comment l'IA peut aussi aider à le lire et à le résumer.

## L'IA dans le cycle BDD

Dernier sujet avant la démo, la place de l'IA. On a vu le cycle du BDD, on découvre la règle avec le trio, on la formule en Gherkin, on l'automatise avec Cucumber, et on analyse les rapports. La question, c'est où l'IA aide vraiment, et où elle ne remplace rien.

Découvrir, c'est la conversation métier. Le trio autour de la table, la question « et si trois virements de 9 000 € le même jour ? ». Ça, l'IA ne le fait pas à notre place. Elle ne connaît pas l'intention de la conformité, elle ne sait pas que la règle sert à lutter contre la fraude. Si on saute cette étape, l'IA produira des scénarios propres sur une règle mal comprise, et on retombe exactement dans l'histoire du début.

Formuler, c'est là que l'IA commence à être utile. À partir des exemples notés pendant la discussion, elle rédige le Gherkin. Elle peut aussi relire un scénario existant et appliquer les bonnes pratiques qu'on a vues, déclaratif, un comportement par scénario, le langage du métier. Elle repère vite un scénario impératif ou fourre-tout.

Automatiser, c'est le glue code, les step definitions. C'est du code répétitif, très structuré, avec les annotations et les Cucumber Expressions. L'IA le génère très bien, mais le dev reste aux commandes, il relit, corrige et assume ce code comme n'importe quel autre.

Analyser, ce sont les rapports. Quand une campagne a des dizaines de scénarios rouges, l'IA peut résumer les échecs, les regrouper, et pointer quelle règle métier est cassée, plutôt que de tout lire ligne par ligne. Mais c'est un humain qui décide si l'échec vient du code, du scénario ou de l'environnement.

Et à chaque étape, une règle ne change pas, la validation est humaine. L'IA propose, le trio décide. Le scénario rédigé par l'IA est relu par le métier, le code généré est relu par le dev, l'analyse du rapport est vérifiée. C'est ce qu'on va voir maintenant dans la démo.

## Démo Java

## Les skills de la démo

## Ce que l'IA a fait, ce que le dev a validé

## Une stratégie, pas un outil (conclusion)

## Merci
