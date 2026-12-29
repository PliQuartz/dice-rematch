# La revanche des dés

[**Essayer le plateau**](https://pliquartz.github.io/dice-rematch/) · [**Play in English**](https://pliquartz.github.io/dice-rematch/#en) · [**ZIP hors ligne / Offline ZIP**](https://github.com/PliQuartz/dice-rematch/releases/download/v1.0.0/dice-rematch-1.0.0.zip)

**[Jouer sur deux feuilles](atelier.pdf) · [Play on two sheets](rematch.pdf) · [Version texte / Text version](rubans.txt)**

Un atelier de probabilités pour celles et ceux qui inventent des règles de jeu. Trois dés ont chacun 57 points. En un lancer, A a l’avantage sur B, B sur C et C sur A. On échange quatre nombres. Les trois chances de victoire restent exactement les mêmes.

**Et si chaque joueur additionne deux lancers pour la revanche ?**

Sur le plateau, choisissez **Dé A**, **Autant** ou **Dé B** pour le duel AB. Échangez les deux bandes et choisissez à nouveau. Chaque ticket compare les victoires aux défaites et compte les nuls à part. Pour revoir votre réponse, ouvrez **Relire mes pronostics**.

### Pour jouer sur papier

1. Imprimez les deux feuilles en recto simple ou recopiez les valeurs au crayon. Les deux bandes du bas tiennent dans les emplacements de A et C.
2. Commencez par le duel AB du jeu I. Prédisez le favori si chaque joueur double son résultat sans relancer, puis si chaque joueur additionne deux lancers indépendants.
3. Échangez les bandes et recommencez dans le jeu II. Gardez vos pronostics. Sur la feuille 2, suivez les rubans dans l’ordre **AB I, AB II, BC I, BC II, CA I, CA II**. Reportez chaque lettre ou signe = sur la même ligne dans la dernière colonne de la feuille 1. Cette colonne vérifie la somme de deux jets.

Le premier dé de chaque duel gagne 19 des 36 confrontations en un lancer. Un dé ordinaire équilibré permet de jouer en lisant les colonnes. Les rubans permettent de trancher exactement sans énumérer les 1 296 issues une à une. Une courte partie peut donner une impression trompeuse.

[Voir les résultats, la prévision réfutée et le calcul](COMPTER.md)

## The dice rematch

A pencil-and-paper probability experiment for game designers and classrooms. Each die carries 57 points. On one roll, A has an edge over B, B over C and C over A. Exchange four numbers. All three win rates stay exactly the same.

**What if each player adds two rolls for the rematch?**

On the board, choose **Die A**, **Equal** or **Die B** for match AB. Swap the two strips and choose again. Each ticket compares wins to losses and lists draws separately. Open **Review my predictions** to see both picks.

### On paper

1. Print both sheets single-sided, or copy the numbers in pencil. The two strips at the bottom fit in the gaps on A and C.
2. Start with AB in set I. Predict the favourite when each player doubles one result without rolling again, then when each adds two independent rolls.
3. Swap the strips for set II and predict again. Keep your guesses. Follow the strips on sheet 2 in order, **AB I, AB II, BC I, BC II, CA I, CA II**. Copy each letter or = to the same row in the last column on sheet 1. This column checks the sum of two rolls.

The first die in each match wins 19 of the 36 one-roll outcomes. A fair six-sided die can pick columns if you want to play. Use the strips for an exact check. A short run of rolls can be misleading.

[See the answers, the failed prediction and the calculation](COUNTING.md)

## Vérification hors ligne / Offline check

Décompressez le ZIP en entier et ouvrez [index.html](index.html). Les deux feuilles et la version texte fonctionnent sans JavaScript. Quand vous ouvrez un lien de lecture depuis le plateau, la partie est confiée à l’historique de l’onglet pour le retour. Aucune réponse ne part dans l’adresse ou sur un serveur. Si le navigateur refuse cette reprise, le plateau peut revenir à l’exemple initial. Effacez les pronostics sous **Relire mes pronostics** ou rechargez la page pour tout reprendre.

Extract the whole ZIP and open [index.html](index.html). Both worksheets and the text version work without JavaScript. Following a reading link saves the match in this tab’s history for your return. Your picks stay out of the URL and are never sent to a server. If the browser blocks this feature, the board may start again with the initial example. Clear the picks under **Review my predictions** or reload to start over.

Pour vérifier les 4 331 répartitions depuis le dossier extrait, utilisez Python 3.10 ou plus récent avec les assertions actives. To check all 4,331 partitions, use Python 3.10 or later with assertions enabled. Standard library only.

```text
python -B -I -S -X utf8 count.py
```

[Programme / Program](count.py) · [Répartitions / Partitions](games.csv)

Pour les cinq tests du plateau, avec Node.js 20 ou plus récent, lancez la commande suivante. To run the five board tests, use Node.js 20 or later.

```text
node --test duel.test.cjs
```

Les dés sont équilibrés et les jets indépendants. Un favori gagne plus souvent qu’il ne perd. Les exemples du plateau et de la feuille sont choisis, aucune partie isolée ne mesure une probabilité.

The model uses fair dice and independent rolls. A favourite wins more often than it loses. The examples are deliberately chosen. A single play cannot measure the odds.

[Signaler une erreur / Report an error](https://github.com/PliQuartz/dice-rematch/issues) · Indiquez le duel, le jeu, les colonnes et le résultat attendu. Please include the match, set, columns and expected result.

PliQuartz · Feuilles originales et calculs reproductibles. Original worksheets and reproducible counts. [Licence MIT](LICENSE).
