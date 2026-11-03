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

Et le coût de ce manque est très déséquilibré. Avant le développement, lever l'ambiguïté prend cinq minutes de discussion. Après la mise en production, c'est un incident, un correctif en urgence et parfois un audit.

## Le trio

Le BDD part de ce constat et réunit trois rôles avant d'écrire du code.

Le métier explique pourquoi la règle existe. Ici, lutter contre la fraude, ce qui rend le cumul évident pour lui.

Le dev demande comment la mettre en œuvre et à quel coût. Calculer un cumul journalier n'a pas le même impact qu'un simple test sur un montant.

Le test ou la QA cherche les cas qui cassent : « et si… ? ». C'est exactement la question qui manquait dans l'histoire.

Ces trois regards ne se croisent pas sur un document, mais sur des exemples concrets. Dans notre histoire, il aurait suffi de poser celui-ci sur la table : trois virements de 9 000 € le même jour. Un exemple, on peut le discuter, le contester, et plus tard l'exécuter.

## Le BDD

## Une stratégie, pas un outil (partie théorique)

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
