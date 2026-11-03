# Script

Discours de l'orateur, une section par slide, dans l'ordre du deck.

## Parler le même langage, du besoin au code

## Vous avez sûrement déjà vécu ça

Je vais vous raconter une histoire. Elle s'est passée à la Banque, mais je suis sûr que vous en avez déjà vécu une version chez vous.

Un jour, le métier remonte un besoin simple : « le client doit pouvoir annuler un virement ». La phrase est claire, tout le monde est d'accord, le ticket part en développement.

Le dev fait exactement ce qui est écrit. Il ajoute un bouton « Annuler » sur l'écran de détail de chaque virement. Les tests passent, la recette valide l'écran, on livre.

Quelques jours après la mise en production, les premiers appels arrivent au service client. Des clients ont cliqué sur « Annuler », l'application leur a affiché « Virement annulé », et pourtant l'argent est bien arrivé chez le bénéficiaire. Un virement immédiat, une fois émis, ne se rappelle pas.

En réalité, le métier pensait uniquement aux virements programmés, ceux qui n'ont pas encore été exécutés. Pour lui, c'était évident. Pour le dev, rien dans la phrase ne le disait. Et personne n'a pensé à poser la question avec un exemple concret.

Résultat : un correctif en urgence, le bouton masqué en production, deux sprints pour refaire la fonctionnalité correctement, et des clients mécontents.

Personne n'avait tort. Chacun a fait son travail sérieusement. Simplement, personne ne parlait du même virement. C'est exactement ce problème que le BDD cherche à résoudre.

## Le problème que résout le BDD

Sur un projet, on retrouve souvent les trois mêmes symptômes.

Premier symptôme, des specs floues. Le métier écrit « le virement est plafonné ». Le dev lit la phrase et doit deviner : plafonné à combien, par jour ou par opération, pour tous les comptes ou seulement certains ? Chacun comble les trous avec sa propre interprétation.

Deuxième symptôme, des tests que le métier ne peut pas lire. Le dev a bien testé le plafond, mais son test ressemble à `assertEquals(100000L, transfer.getLimit())`. Personne côté métier ne peut confirmer que c'est la bonne règle, ni même que c'est la règle qui est testée.

Troisième symptôme, une documentation obsolète. Le wiki indique un plafond de 1 000 €, le code applique 1 500 € depuis une évolution l'an dernier. La documentation a été écrite une fois puis oubliée.

Ces trois problèmes ont la même racine : le métier, le dev et le test ne partagent pas une description commune du comportement attendu.

## Le trio

Le BDD répond à ce problème en réunissant trois rôles autour de chaque comportement : c'est le trio.

Le métier apporte le besoin et les règles. Il sait pourquoi le plafond existe et quelle valeur il doit avoir.

Le dev apporte la faisabilité et les choix techniques. Il voit ce qui est simple, ce qui est coûteux, et les contraintes du système existant.

Le test ou la QA apporte les cas limites et les exemples. C'est lui qui demande : et si le virement fait 1 000,01 € ? et si deux virements partent dans la même journée ?

Ensemble, ils définissent le comportement avant de le coder. Pas chacun dans son coin, pas l'un après l'autre, mais autour de la même table et sur les mêmes exemples.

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
