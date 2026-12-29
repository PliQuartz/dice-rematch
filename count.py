"""PliQuartz · The dice rematch. Python 3.10+, standard library only.

Run without options to check games.csv and both paper games. Use --csv to
print the entire table. Use --strips for the data on the six counting strips.
"""
import csv
import sys
from bisect import bisect_left, bisect_right
from collections import Counter
from functools import lru_cache
from itertools import combinations, product
from pathlib import Path

LABELS = tuple(range(1, 19))
DUELS = ("AB", "BC", "CA")
GAMES = {
    "I": ((4, 11, 12, 16, 1, 13), (3, 7, 8, 10, 14, 15), (2, 6, 17, 18, 5, 9)),
    "II": ((4, 11, 12, 16, 5, 9), (3, 7, 8, 10, 14, 15), (2, 6, 17, 18, 1, 13)),
}
HEADER = ([name + str(i) for name in "ABC" for i in range(1, 7)] + ["wins_1"] +
          [name + "_" + stat for name in DUELS for stat in ("wins", "ties", "losses")])


def check_game(game):
    if len(game) != 3 or any(len(die) != 6 for die in game):
        raise ValueError("Use three dice with six numbers each.")
    if tuple(sorted(x for die in game for x in die)) != LABELS:
        raise ValueError("Use each number from 1 to 18 exactly once.")
    if any(sum(die) != 57 for die in game):
        raise ValueError("The numbers on each die must sum to 57.")


def pairs(game):
    a, b, c = game
    return ((a, b), (b, c), (c, a))


def compare(left, right):
    """Keep equal scores. The right scores are sorted, with duplicates."""
    ordered = sorted(right)
    wins = sum(bisect_left(ordered, v) for v in left)
    losses = sum(len(ordered) - bisect_right(ordered, v) for v in left)
    return wins, len(left) * len(right) - wins - losses, losses


@lru_cache(None)
def sums(die):
    return tuple(x + y for x in die for y in die)


def partitions():
    # A contains 1. For B and C, keep just one ordering until the duel.
    dice = [d for d in combinations(LABELS, 6) if sum(d) == 57]
    for a in dice:
        if a[0] != 1:
            continue
        for b in dice:
            if not set(a).isdisjoint(b):
                continue
            c = tuple(x for x in LABELS if x not in a and x not in b)
            if b[0] > c[0]:
                continue
            if compare(a, b)[0] < 18:
                b, c = c, b
            yield a, b, c


def rows():
    for game in sorted(partitions()):
        check_game(game)
        score = compare(*game[:2])[0]
        assert score >= 18
        row = [x for die in game for x in die] + [score]
        for a, b in pairs(game):
            assert compare(a, b) == (score, 0, 36-score)
            # Same number of outcomes, but the second throw is ignored.
            assert compare([2*x for x in a for _ in a],
                           [2*y for y in b for _ in b]) == (36*score, 0, 36*(36-score))
            row.extend(compare(sums(a), sums(b)))
        yield row


def groups(a, b):
    """Return gap, wins, losses, left tick and right tick for each block."""
    diff = Counter(x-y for x in a for y in b)
    tick = 0
    for gap in range(1, 18):
        wins, losses = diff[gap], diff[-gap]
        stop = tick + wins + losses
        if tick < stop:
            yield gap, wins, losses, tick, stop
        tick = stop
    assert tick == 36


def from_strip(strip):
    credit = sum(w * (left + right) for _, w, _, left, right in strip)
    half_ties = sum(w * l for _, w, l, _, _ in strip)
    return credit - half_ties, 2*half_ties, 1296-credit-half_ties


def literal(a, b):
    wins = ties = losses = 0
    for x1, y1, x2, y2 in product(a, b, a, b):
        left, right = x1+x2, y1+y2
        if left > right:
            wins += 1
        elif left < right:
            losses += 1
        else:
            ties += 1
    return wins, ties, losses


def paper(show_strips=False):
    for index, name in enumerate(DUELS):
        for title, game in GAMES.items():
            check_game(game)
            a, b = pairs(game)[index]
            strip = list(groups(a, b))
            assert compare(a, b) == (19, 0, 17)
            result = compare(sums(a), sums(b))
            assert result == literal(a, b) == from_strip(strip)
            if show_strips:
                print(f"{name} {title}")
                print("   gap   wins losses   left  right")
                for values in strip:
                    print("".join(f"{v:7}" for v in values))
                print()
            else:
                w, t, l = result
                print(f"{name} {title:2}    {w:3} wins  {t:2} ties  {l:3} losses   credit {w+t//2}")


def verify():
    table = list(rows())
    source_file = Path(__file__).with_name("games.csv")
    if not source_file.is_file():
        raise SystemExit("Place games.csv next to count.py to check the records.")
    with source_file.open(encoding="utf-8", newline="") as source:
        reader = csv.reader(source)
        if next(reader, None) != HEADER:
            raise SystemExit("games.csv has an unexpected header.")
        for i, row in enumerate(table, 1):
            if next(reader, None) != [str(v) for v in row]:
                raise SystemExit(f"games.csv differs at data record {i}. Header excluded.")
        if next(reader, None) is not None:
            raise SystemExit("games.csv has extra records.")
    assert len({tuple(r[:18]) for r in table}) == len(table) == 4331
    assert all(sum(row[i:i+3]) == 1296 for row in table for i in (19, 22, 25))
    scores = Counter(r[18] for r in table)
    print("Single wins per 36 outcomes and number of games", sorted(scores.items()))
    # Re-read every duel as ordered quadruples, and again from grouped gaps.
    for index, row in enumerate(table, 1):
        game = row[:6], row[6:12], row[12:18]
        for (a, b), name, i in zip(pairs(game), DUELS, (19, 22, 25)):
            expected = tuple(row[i:i+3])
            assert literal(a, b) == from_strip(list(groups(a, b))) == expected, (index, name)
    print(f"{3*len(table):,} matches checked using {3*len(table)*1296:,} ordered outcomes.")
    counts = Counter()
    ceilings = {}
    for row in table:
        wins = row[18]
        if wins == 18:
            continue
        margins = [row[i]-row[i+2] for i in (19, 22, 25)]
        counts[wins, sum(m < 0 for m in margins), margins.count(0)] += 1
        ceilings[wins] = max(ceilings.get(wins, -1296), min(margins))
    print("Wins  Reversed  Balanced  Games")
    for key, count in sorted(counts.items()):
        print("%4d  %8d  %8d  %5d" % (*key, count))
    print("Largest minimum margin at each score", sorted(ceilings.items()))
    assert scores == {18: 2421, 19: 1690, 20: 212, 21: 8}
    assert ceilings == {19: -2, 20: -10, 21: -66}
    assert sum(counts.values()) == 1910
    assert all(reversed_count > 0 for _, reversed_count, _ in counts)
    paper()


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run with assertions enabled. Remove -O or -OO.")
    if not sys.argv[1:]:
        verify()
    elif sys.argv[1:] == ["--csv"]:
        out = csv.writer(sys.stdout, lineterminator="\n")
        out.writerow(HEADER)
        out.writerows(rows())
    elif sys.argv[1:] == ["--strips"]:
        paper(True)
    else:
        raise SystemExit("Use count.py with no option, --csv or --strips.")
