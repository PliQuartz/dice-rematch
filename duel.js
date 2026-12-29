"use strict";
// All counts refer to the first letter of the duel. Draws are separate.
const Rematch = (() => {
  const letters = "ABC";
  const games = Object.freeze(["I","II"]);
  const duels = Object.freeze(["AB","BC","CA"]);
  const low = Object.freeze([1,13]), high = Object.freeze([5,9]);

  function faces(game) {
    if (!games.includes(game)) throw new RangeError("Choose I or II.");
    return {
      A: [4,11,12,16,...(game === "I" ? low : high)],
      B: [3,7,8,10,14,15],
      C: [2,6,17,18,...(game === "I" ? high : low)]
    };
  }

  function pair(game, duel) {
    if (!duels.includes(duel)) throw new RangeError("Choose AB, BC or CA.");
    const table = faces(game);
    return [table[duel[0]], table[duel[1]]];
  }

  function turn(game, duel, rolls) {
    if (!Array.isArray(rolls) || rolls.length !== 4 ||
        ![0,1,2,3].every(i => Number.isInteger(rolls[i]) && rolls[i]>=1 && rolls[i]<=6)) {
      throw new RangeError("Choose four columns from 1 to 6.");
    }
    const [a,b] = pair(game,duel);
    const left = [a[rolls[0]-1],a[rolls[1]-1]];
    const right = [b[rolls[2]-1],b[rolls[3]-1]];
    const margin = left[0]+left[1]-right[0]-right[1];
    return {left,right,margin,winner:margin===0 ? "=" : duel[margin>0 ? 0 : 1]};
  }

  function totals(gaps,duel) {
    let wins=0,draws=0,losses=0;
    for (const n of gaps) {
      if (n>0) wins++;
      else if (n<0) losses++;
      else draws++;
    }
    const favourite=wins===losses ? "=" : duel[wins>losses ? 0 : 1];
    return {wins,draws,losses,favourite};
  }

  function count(game,duel) {
    const [a,b]=pair(game,duel);
    // 36 ordered face pairs per round, retaining repeated differences.
    const gaps=a.flatMap(x => b.map(y => x-y));
    const once=totals(gaps,duel);
    const doubled=totals(gaps.map(g => 2*g),duel);
    const twice=totals(gaps.flatMap(x => gaps.map(y => x+y)),duel);

    // One block for every nonempty absolute gap in the paper strip.
    const blocks=[];
    let start=0;
    for (let gap=1;gap<=17;gap++) {
      const plus=gaps.filter(g => g===gap).length;
      const minus=gaps.filter(g => g===-gap).length;
      const end=start+plus+minus;
      if (start!==end) blocks.push({gap,plus,minus,start,end,points:plus*(start+end)});
      start=end;
    }
    return {once,doubled,twice,blocks};
  }

  return Object.freeze({letters,games,duels,faces,turn,count});
})();
if (typeof module!=="undefined" && module.exports) module.exports=Rematch;
