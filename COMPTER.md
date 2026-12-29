# La revanche des dés · Corrigé

[Feuilles à essayer d’abord](atelier.pdf) · [Données des rubans](rubans.txt) · [English](COUNTING.md)

**Dans le jeu I, un seul favori s’inverse. Dans le jeu II, les trois s’inversent.** Pourtant chaque dé garde la même moyenne de 9,5 et les trois duels gardent le même bilan initial.

## La partie qui induit en erreur

Rejouez les colonnes proposées en bas de la feuille 1. B lit 7 puis 8. Son total est 15.

- Jeu I. A lit 1 puis 12. Il perd de 6, gagne de 4, puis perd au total avec 13.
- Jeu II. A lit 5 puis 12. Il perd de 2, gagne de 4, puis gagne au total avec 17.

Dans les deux jeux, B gagne le premier jet et A le suivant. **La taille des écarts** décide de la somme. Cette partie a été choisie après calcul pour faire gagner le dé le moins souvent victorieux dans chacun des deux jeux. Voici ce que donnent toutes les issues, avec les nuls conservés dans leur propre colonne.

Pour la dernière colonne de la feuille 1, lisez les six favoris de la **somme de deux jets** dans l’ordre ci-dessous. Le premier dé marque un point par victoire et un demi-point par nul. Pour AB I, les 54 nuls ajoutent 27 points aux 633 victoires. À égalité de points, chaque dé en aurait 648 sur 1 296.

| Duel | Jeu | Victoires | Nuls | Défaites | Total du ruban | Favori à deux jets |
|---|---|---:|---:|---:|---:|---|
| AB | I | 633 | 54 | 609 | 660 | A |
| AB | II | 603 | 56 | 637 | 631 | B |
| BC | I | 635 | 42 | 619 | 656 | B |
| BC | II | 623 | 26 | 647 | 636 | C |
| CA | I | 591 | 38 | 667 | 610 | A |
| CA | II | 623 | 26 | 647 | 636 | A |

Le bilan est celui de la première lettre. Il y a 36 issues équiprobables à un jet et 36 × 36 = 1 296 à deux jets indépendants de chaque côté. Un favori gagne plus souvent qu’il ne perd, même s’il n’atteint pas la moitié des issues à cause des nuls. La plus petite avance des six duels vaut 16 sur 1 296, soit environ 1,23 point de pourcentage entre victoire et défaite.

## Pourquoi le premier tableau ne bouge pas

Les quatre nombres fixes de A battent respectivement 1, 4, 4 et 6 faces de B. Les nombres 1 et 13 ajoutent 0 + 4 victoires. Les nombres 5 et 9 ajoutent 1 + 3 victoires. Les deux résultats valent 19 sur 36.

Considérons un dé quelconque. Sous sa face `x`, il y a `x − 1` nombres plus petits parmi les 18. Sur ses six faces cela en fait `57 − 6 = 51`, dont 15 comparaisons internes au dé, une par paire. Il gagne donc exactement 36 fois contre les deux autres dés réunis. Si A bat B 19 fois, B bat A 17 fois et doit battre C 19 fois. Même raisonnement pour C contre A. Cela explique pourquoi tout avantage strict forme un cycle dans cet univers.

Le témoin consiste à doubler chaque résultat **sans relancer**. Chaque comparaison garde son sens. On retrouve 19 victoires, aucun nul et 17 défaites. En comptant aussi deux faces supplémentaires dont on ignore les valeurs, cela donne 684 victoires et 612 défaites sur 1 296.

## Fabriquer et vérifier un ruban

Pour AB, retirez chaque valeur de B de chacune des six valeurs de A. Conservez les 36 différences, répétitions comprises. Placez un losange pour chaque différence positive et un cercle pour chaque différence négative. Classez-les par taille d’écart, sans tenir compte du signe. Dans le jeu I, les écarts de 1 se lisent directement sur les faces.

- A gagne avec 4 contre 3, 11 contre 10 et 16 contre 15.
- B gagne avec 14 contre 13.

Le premier bloc du ruban va de 0 à 4. Il apporte `3 × (0 + 4) = 12`. Le suivant va de 4 à 9 et rapporte `2 × (4 + 9) = 26`. Pour contrôler toute l’addition de AB dans le jeu I, voici les produits dans l’ordre.

```text
12 + 26 + 46 + 64 + 76 + 88 + 0 + 104 + 114 + 62 + 0 + 68 + 0 = 660
```

**Pourquoi additionner les bornes ?** La différence entre les deux totaux vaut la somme de deux différences tirées indépendamment du ruban. Quand les tailles diffèrent, le signe du plus grand écart l’emporte. Comptons chaque paire ordonnée dans le bloc de son plus grand écart absolu.

Dans un bloc de `v` losanges et `p` cercles, appelons `a` la borne de gauche et `b = a + v + p` celle de droite.

1. Associer un losange du bloc à une marque de taille inférieure donne `2av` victoires, car les deux ordres sont possibles.
2. Deux losanges du bloc donnent `v²` victoires, y compris lorsqu’on reprend la même marque.
3. Un losange et un cercle du même bloc donnent `2vp` nuls. Un demi-point par nul ajoute `vp` au total du ruban. Les autres paires du bloc sont des défaites.

Le bloc apporte donc `2av + v² + vp = v(a + b)`. En sommant, le total `T` vaut victoires + nuls/2. La différence victoires moins défaites est `2T − 1 296`. Le seuil est 648. Pour retrouver les victoires seules, retranchez la somme des `vp`. Pour AB du jeu I, cela donne `660 − 27 = 633`.

**Deux rubans identiques ?** Dans le jeu II, remplacer chaque nombre `x` par `19 − x` échange A avec B et permute les faces de C. Toute différence `b − c` du duel BC s’écrit aussi `(19 − c) − (19 − b)` dans le duel CA. Cela explique leur parfaite correspondance.

## La prévision qui échoue

Avant le calcul, je cherchais deux jeux de même score initial. L’un devait garder ses trois favoris et l’autre les perdre tous. **Aucun des 1 910 cycles ne garde ses trois favoris.** Chacun présente au moins une inversion stricte. Trois inversions se produisent dans 153 cas.

| Victoires initiales sur 36 | Cycles | Une inversion | Deux inversions | Trois inversions | Meilleure marge minimale |
|---|---:|---:|---:|---:|---:|
| 19 | 1 690 | 682 | 874 | 134 | −2 |
| 20 | 212 | 113 | 83 | 16 | −10 |
| 21 | 8 | 0 | 5 | 3 | −66 |
| Ensemble | 1 910 | 795 | 962 | 153 | −2 |

Un duel avec autant de victoires que de défaites ne compte pas comme une inversion. Il y a au moins un tel duel dans 155 cycles. Ils sont inclus dans le tableau. Pour chaque jeu, prendre la plus petite des trois marges en deux jets, calculées pour les anciens favoris. La dernière colonne donne le maximum de ces minima. Même le meilleur cas passe sous zéro. L’enregistrement 335 de [games.csv](games.csv) donne les marges +2, +8 et −2. Son troisième duel donne 623 victoires, 48 nuls et 625 défaites.

Les deux jeux de la feuille ont été choisis **après** ce relevé. Ils montrent le contraste entre une et trois inversions en ne déplaçant que quatre nombres. C’est le minimum pour faire un échange réel en conservant les sommes. Tout dé modifié doit céder au moins deux nombres, car remplacer un seul nombre par un autre changerait sa somme. Il faut modifier au moins deux dés. Le dé B de la feuille reste donc un point de comparaison commode.

## Refaire le décompte

[Le programme](count.py) répartit chacun des nombres de 1 à 18 exactement une fois sur trois dés de six faces, chacun de somme 57. L’ordre des faces et le nom des dés ne créent pas de nouveau jeu. Les faces sont équiprobables et les jets indépendants. On compare les sommes de deux jets par dé. Les conclusions sur les 1 910 cycles sont bornées à ces hypothèses.

Le programme prend toutes les combinaisons de six nombres de somme 57. Il impose que A contienne 1, choisit un dé disjoint puis complète avec les six nombres restants. La somme restante vaut aussi 57 car `1 + … + 18 = 171`. Pour éviter un doublon, il impose d’abord que le plus petit nombre de B précède celui de C. Puis il échange B et C si nécessaire pour orienter le cycle dans le sens AB, BC, CA. Il reste 4 331 jeux, dont 2 421 avec 18 victoires sur 36 partout au départ. Ces derniers restent dans le fichier et sortent de la question sur les favoris.

Chaque ligne du CSV donne A, B et C en ordre croissant, puis `wins_1` et les trois bilans dans l’ordre AB, BC, CA. Chaque bilan donne victoires, nuls, défaites à deux jets. Compter les enregistrements à partir de 1 sans l’en-tête. Le jeu I est le 2 358. Le jeu II est le 130, où les dés du fichier correspondent à C, A, B de la feuille.

Depuis le dossier des fichiers avec Python 3.10 ou ultérieur et les assertions actives, exécuter les commandes suivantes. Elles écrivent uniquement sur la sortie du terminal.

```text
python -B -I -S -X utf8 count.py
python -B -I -S -X utf8 count.py --strips
python -B -I -S -X utf8 count.py --csv
```

La première recalcule les 4 331 lignes et les compare au CSV. Elle vérifie les 12 993 duels par trois méthodes, avec les listes de sommes, les rubans et les 16 838 928 quadruplets ordonnés de faces. Elle affiche ensuite les résultats des six duels de la feuille. La deuxième redonne les blocs des rubans. La troisième reproduit la table entière.

Pour une vérification indépendante sans ruban, écrivez toutes les sommes ordonnées des deux jets de chaque dé, y compris les répétitions. Comparez les 36 nombres d’une liste aux 36 nombres de l’autre. Gardez les scores identiques dans les nuls. Ces calculs portent sur un modèle de dés équitables. Aucune fréquence mesurée avec des dés matériels ni expérience de classe n’est revendiquée.

## Pour comparer les résultats

L’inversion d’un cycle quand on additionne deux jets est connue. Dans cet atelier, on peut changer seulement quatre étiquettes et comparer deux revanches sans faire bouger les trois probabilités de départ.

- Le théorème 3.1 d’Alex Schaefer et Jay Schweig relie l’égalité des sommes des faces à celle des trois probabilités cycliques. [Balanced Non-Transitive Dice, p. 5](https://arxiv.org/pdf/1602.00969#page=5).
- Joe Buhler, Ron Graham et Al Hales donnent un exemple où les trois duels changent de sens après deux jets, avec trois valeurs équiprobables par dé. [Maximally Nontransitive Dice, p. 387](https://mathweb.ucsd.edu/~ronspubs/18_01_nontransitive.pdf#page=2).
- Pour retrouver le premier décompte, lire le tableau à la ligne 3 et la colonne 6, avec indices à partir de zéro. Il donne 4 331 partitions de même somme. [OEIS A203986](https://github.com/oeis/oeisdata/blob/main/seq/A203/A203986.seq#L15-L19).
- Les 1 910 cycles sont aussi dénombrés dans les résultats de [A set of three ‘balanced’ non-transitive dice](https://repiqued-interests.co.uk/blog/balanced-non-transitive-dice), sous le terme « equi-nontransitive » de la définition 6.

Les six rubans, les prédictions et les décomptes du fichier CSV ont été produits pour cet atelier. Le tableau des inversions décrit uniquement les répartitions et les règles définies ici.
