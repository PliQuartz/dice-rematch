"use strict";
const {test}=require("node:test");
const assert=require("node:assert/strict");
const game=require("./duel.js");

const sheet=[
  ["AB","I",633,54,609,"A"],["AB","II",603,56,637,"B"],
  ["BC","I",635,42,619,"B"],["BC","II",623,26,647,"C"],
  ["CA","I",591,38,667,"A"],["CA","II",623,26,647,"A"]
];
const sum=xs=>xs.reduce((x,y)=>x+y,0);

test("All eighteen labels once, 57 per die, two strips exchanged",()=>{
  for (const k of game.games) {
    const dice=Object.values(game.faces(k));
    assert.deepEqual(dice.flat().sort((a,b)=>a-b),Array.from({length:18},(_,i)=>i+1));
    assert.deepEqual(dice.map(sum),[57,57,57]);
  }
  const a=game.faces("I"), b=game.faces("II");
  assert.deepEqual(a.B,b.B);
  assert.deepEqual(a.A.slice(0,4),b.A.slice(0,4));
  assert.deepEqual(a.C.slice(0,4),b.C.slice(0,4));
  assert.deepEqual(a.A.slice(4),b.C.slice(4));
  assert.deepEqual(a.C.slice(4),b.A.slice(4));
  a.B[0]=100;
  assert.equal(game.faces("I").B[0],3);
});

test("All matches in the order used by the counting strips",()=>{
  assert.deepEqual(game.duels.flatMap(d=>game.games.map(k=>[d,k])),sheet.map(r=>r.slice(0,2)));
  for (const [d,k,wins,draws,losses,favourite] of sheet) {
    const {once,doubled,twice,blocks}=game.count(k,d);
    assert.deepEqual(once,{wins:19,draws:0,losses:17,favourite:d[0]});
    assert.deepEqual(doubled,once);
    assert.deepEqual(twice,{wins,draws,losses,favourite});
    assert.equal(sum(blocks.map(b=>b.plus)),19);
    assert.equal(sum(blocks.map(b=>b.minus)),17);
    assert.equal(sum(blocks.map(b=>b.points)),wins+draws/2);
    assert.equal(sum(blocks.map(b=>2*b.plus*b.minus)),draws);
    let last=0;
    for(const {start,end,plus,minus} of blocks){
      assert.equal(start,last);
      assert.equal(end-start,plus+minus);
      last=end;
    }
    assert.equal(last,36);
  }
});

test("Two rolls for each side, all ordered outcomes on the playing board",()=>{
  for (const [d,k,wins,draws,losses] of sheet) {
    let counts=[0,0,0];
    for(let x=1;x<=6;x++)for(let y=1;y<=6;y++)
      for(let r=1;r<=6;r++)for(let s=1;s<=6;s++){
        const {left,right,margin,winner}=game.turn(k,d,[x,y,r,s]);
        assert.equal(margin,sum(left)-sum(right));
        assert.equal(winner,margin>0?d[0]:margin<0?d[1]:"=");
        counts[1-Math.sign(margin)]++;
      }
    assert.deepEqual(counts,[wins,draws,losses]);
  }
});

test("Both examples favour the less likely winner. Identical sums can draw.",()=>{
  assert.deepEqual(game.turn("I","AB",[5,3,2,3]),{left:[1,12],right:[7,8],margin:-2,winner:"B"});
  assert.deepEqual(game.turn("II","AB",[5,3,2,3]),{left:[5,12],right:[7,8],margin:2,winner:"A"});
  for(const k of game.games)assert.equal(game.turn(k,"AB",[1,2,2,3]).winner,"=");
});

test("Bad input cannot select the other set or a missing column",()=>{
  for(const x of [1,null,"I ","III"])assert.throws(()=>game.faces(x),RangeError);
  for(const d of ["AC","BA","",null])assert.throws(()=>game.count("I",d),RangeError);
  for(const r of [[1,3,4],[0,3,2,1],[1,2,7,6],[3.1,2,2,4],[1,2,,3],null])
    assert.throws(()=>game.turn("II","CA",r),RangeError);
});
