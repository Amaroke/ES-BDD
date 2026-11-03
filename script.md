# Script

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

## Gherkin : Background, Outline, tags

## Gherkin : bonnes pratiques

## Cucumber

## Cucumber Expressions

## Rapports et documentation vivante

## L'IA dans le cycle BDD

## Les skills de la démo

## Démo Java

## Ce que l'IA a fait, ce que le dev a validé

## Une stratégie, pas un outil (conclusion)

## Merci
