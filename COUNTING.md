# The dice rematch · Answers

[Try both sheets first](rematch.pdf) · [Strip data](rubans.txt) · [Français](COMPTER.md)

**One favourite loses its edge in set I. All three lose it in set II.** Every die still has a mean of 9.5 and all three one-roll win rates stay the same.

## The misleading match

Try the columns at the bottom of sheet 1. B scores 7 then 8 for a total of 15.

- Set I. A scores 1 then 12. A loses by 6, wins by 4 and loses overall with 13.
- Set II. A scores 5 then 12. A loses by 2, wins by 4 and wins overall with 17.

In both sets B wins the first roll and A wins the next one. **The size of the gaps** settles the match. This particular example was chosen after the calculation to give the less likely winner a win in each set. Here are all the outcomes, counted from the first die’s point of view.

For the last column on sheet 1, read the six favourites for the **sum of two rolls** in the order below. The first die earns one point per win and half a point per draw. In AB I, the 54 draws add 27 points to the 633 wins. An even split would give each die 648 out of 1,296 points.

| Match | Set | Wins | Draws | Losses | Strip total | Two-roll favourite |
|---|---|---:|---:|---:|---:|---|
| AB | I | 633 | 54 | 609 | 660 | A |
| AB | II | 603 | 56 | 637 | 631 | B |
| BC | I | 635 | 42 | 619 | 656 | B |
| BC | II | 623 | 26 | 647 | 636 | C |
| CA | I | 591 | 38 | 667 | 610 | A |
| CA | II | 623 | 26 | 647 | 636 | A |

There are 36 equally likely outcomes on one roll per side, and 36 × 36 = 1,296 on two independent rolls per side. A favourite wins more often than it loses. Draws can keep its win rate below half. The smallest edge in the table is 16 out of 1,296, about 1.23 percentage points between winning and losing.

## Why the one-roll results stay the same

The four fixed numbers on A beat 1, 4, 4 and 6 of B’s faces. The pair 1 and 13 adds 0 + 4 wins. The pair 5 and 9 adds 1 + 3. Either way the total is 19 out of 36.

Take any die. Each value `x` beats `x − 1` smaller numbers among the 18 labels. Its six faces therefore account for `57 − 6 = 51` wins, including 15 comparisons within that die, one per pair. That leaves exactly 36 wins against the other two dice combined. If A beats B 19 times, B beats A 17 times and must beat C 19 times. The same reasoning applies to C against A. This explains why any strict one-roll edge produces a cycle in this setting.

For the control, double both values **without rolling again**. All comparisons stay the same. We get 19 wins, no draws and 17 losses. Even if we count two extra rolls and ignore their values, we get the same proportions, 684 wins and 612 losses out of 1,296.

## Make a counting strip

For AB, subtract each value of B from each value of A. Keep all 36 differences, including repeats. Draw a diamond for a positive difference and a circle for a negative one. Group them by absolute size in increasing order. For example, look for gaps of one in set I.

- A wins with 4 against 3, 11 against 10 and 16 against 15.
- B wins with 14 against 13.

The first block runs from 0 to 4 and contributes `3 × (0 + 4) = 12`. The next runs from 4 to 9 and contributes `2 × (4 + 9) = 26`. These are all the products for AB in set I, in order.

```text
12 + 26 + 46 + 64 + 76 + 88 + 0 + 104 + 114 + 62 + 0 + 68 + 0 = 660
```

**Why add the two ticks?** The difference between the two players’ totals is the sum of two differences drawn independently from the strip. When the sizes differ, the larger gap decides the sign. Count each ordered pair in the block of its largest absolute gap.

Consider a block containing `w` diamonds and `l` circles with left tick `a` and right tick `b = a + w + l`.

1. Pairing a diamond in the block with a smaller gap gives `2aw` wins, since either order is possible.
2. Two diamonds in the block give `w²` wins, including pairs where the same mark is drawn twice.
3. A diamond and a circle in this block give `2wl` draws. Half a point per draw contributes `wl`. The remaining pairs assigned to the block are losses.

So this block adds `2aw + w² + wl = w(a + b)`. The strip total `T` equals wins plus half the draws. Wins minus losses equals `2T − 1,296`. That puts the threshold at 648. To recover wins alone, subtract the sum of the `wl` terms. In AB for set I, that gives `660 − 27 = 633`.

**Two identical strips?** In set II, replacing every number `x` with `19 − x` exchanges A and B and permutes the faces of C. Each BC difference `b − c` reappears as the CA difference `(19 − c) − (19 − b)`. This accounts for the exact match.

## The prediction that failed

Before counting, I expected to find two sets with the same one-roll score, one keeping all three favourites and one reversing all three. **None of the 1,910 cycles kept all three.** Every cycle had at least one strict reversal. All three reversed in 153 cases.

| One-roll wins out of 36 | Cycles | One reversal | Two reversals | Three reversals | Best minimum margin |
|---|---:|---:|---:|---:|---:|
| 19 | 1,690 | 682 | 874 | 134 | −2 |
| 20 | 212 | 113 | 83 | 16 | −10 |
| 21 | 8 | 0 | 5 | 3 | −66 |
| All | 1,910 | 795 | 962 | 153 | −2 |

A match with equal win and loss counts is called balanced. It contributes no reversal. The table includes 155 cycles with at least one balanced match. In each cycle, take the smallest of the three two-roll margins from the original favourites’ point of view. The last column reports the largest such minimum. Even the best case falls below zero. Record 335 in [games.csv](games.csv) has margins +2, +8 and −2. Its third match has 623 wins, 48 draws and 625 losses.

The two sets on the worksheet were chosen **after** the count. They contrast one reversal with three by moving only four labels. This is the minimum number needed for a genuine change that preserves the sums. Each altered die must give up at least two labels, as replacing a single number by a different one would change its sum. At least two dice must change. B stays fixed on the worksheet.

## Repeat the count

[The program](count.py) assigns the numbers 1 through 18 exactly once to three six-sided dice, each with a sum of 57. Renaming dice or permuting their faces gives the same partition. Faces are equally likely and rolls are independent. The rematch compares sums of two rolls per side. The conclusion about all 1,910 cycles is limited to this setting.

The code takes every combination of six numbers summing to 57. A must contain 1. Choose a disjoint die and use the remaining numbers for the third die. They also sum to 57 since `1 + … + 18 = 171`. To avoid duplicates, first require the smallest value on B to precede the smallest on C. Then swap B and C if necessary to orient the cycle as AB, BC, CA. This gives 4,331 sets. In 2,421 of them every die wins exactly 18 times out of 36 against either rival. Those sets remain in the file and are excluded from the question about favourites.

Each CSV record lists A, B and C in ascending face order, then `wins_1` and the two-roll results for AB, BC and CA. Each result gives wins, ties and losses. Count data records starting at 1 after the header. Set I is record 2,358. Set II is record 130, where the dice in the file correspond to C, A and B on the sheet.

Use Python 3.10 or later with assertions enabled. Run the commands from the folder containing the files. All output goes to the terminal.

```text
python -B -I -S -X utf8 count.py
python -B -I -S -X utf8 count.py --strips
python -B -I -S -X utf8 count.py --csv
```

The first command recomputes all 4,331 records and compares them with the CSV. It checks all 12,993 matches in three ways, using lists of sums, counting strips and the 16,838,928 ordered quadruples of faces. It then prints results for the six matches on the sheets. The second prints the strip data. The third reproduces the full table.

To check independently without the strips, list the sums of every ordered pair of rolls for each die, keeping duplicates. Compare the 36 entries in one list with the 36 in the other. Record equal scores as draws. These counts describe a model of fair dice. Physical dice and classroom use have not been tested.

## Related results

A cycle can reverse when you add two rolls. This is a known phenomenon. In this workshop you can change just four labels and compare two rematches while keeping all three single-roll win rates fixed.

- Theorem 3.1 by Alex Schaefer and Jay Schweig relates equal face sums to equal win rates round the cycle. [Balanced Non-Transitive Dice, p. 5](https://arxiv.org/pdf/1602.00969#page=5).
- Joe Buhler, Ron Graham and Al Hales give an example where all three matches reverse after two rolls. Their example uses three equally likely values per die. [Maximally Nontransitive Dice, p. 387](https://mathweb.ucsd.edu/~ronspubs/18_01_nontransitive.pdf#page=2).
- Read row 3, column 6 of the table, counting from zero on both axes, to find the 4,331 equal-sum partitions. [OEIS A203986](https://github.com/oeis/oeisdata/blob/main/seq/A203/A203986.seq#L15-L19).
- The results in [A set of three ‘balanced’ non-transitive dice](https://repiqued-interests.co.uk/blog/balanced-non-transitive-dice) also give 1,910 cycles. See “equi-nontransitive” in definition 6.

The six strips, predictions and CSV counts were produced for this workshop. The reversal table applies only to the partitions and rules specified here.
