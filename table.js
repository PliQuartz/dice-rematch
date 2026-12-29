"use strict";
(() => {
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const put = (selector,text) => { $(selector).textContent=text; };
  function el(name,text=""){
    const node=document.createElement(name);
    node.textContent=text;
    return node;
  }
  const french=all("[data-en]").map(node=>[node,node.textContent]);
  const labels=all("[data-label]").map(node=>[node,node.getAttribute("aria-label")]);
  let en=false, game="I", duel="AB", block=0;
  const t=(a,b)=>en?b:a;
  const setTitle=key=>t("Jeu ","Set ")+key;
  const matchTitle=()=>duel+" · "+setTitle(game);
  const other=()=>game==="I"?"II":"I";
  const key=()=>duel+"-"+game;
  const guesses=new Map();
  const example=[5,3,2,3];
  let rolls=example.slice();
  const current=()=>guesses.get(key());

  // Visible numerals on the board have the same column numbers as the sheet.
  function buildBoard(){
    const eyes=[[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
    eyes.forEach((dots,i)=>{
      const column=el("th"),face=el("span"),number=el("span",i+1);
      column.scope="col";
      number.className="seul";
      face.className="points";
      face.setAttribute("aria-hidden","true");
      for(let j=0;j<9;j++)face.append(el(dots.includes(j)?"i":"span"));
      column.append(number,face);
      $("#colonnes").append(column);
    });
    for(const letter of Rematch.letters){
      const row=el("tr"),th=el("th",letter);
      row.id="de"+letter;
      th.scope="row";
      row.append(th);
      for(let i=0;i<6;i++)row.append(el("td"));
      $("#des tbody").append(row);
    }
    for(let i=0;i<2;i++){
      const row=el("tr"),th=el("th");
      th.scope="row";
      row.append(th);
      for(let j=0;j<2;j++){
        const cell=el("td"),select=el("select"),read=el("strong"),n=2*i+j;
        select.setAttribute("autocomplete","off");
        for(let k=1;k<=6;k++)select.add(new Option(k,k));
        select.addEventListener("change",()=>{rolls[n]=Number(select.value);renderTurn()});
        cell.append(select,read);
        row.append(cell);
      }
      row.append(el("td"));
      $("#jets tbody").append(row);
    }
  }

  function renderBoard(){
    const faces=Rematch.faces(game);
    put("#titreJeu",setTitle(game));
    for(const side of ["a","c"]){
      const pic=$(".enseigne ."+side),file=side+"-"+game.toLowerCase()+".svg";
      if(pic.getAttribute("src")!==file)pic.src=file;
    }
    put("#bandes",t("Chaque dé garde 57 points après l’échange.",
      "Each die still has 57 points after a swap."));
    for(const letter of Rematch.letters){
      const row=$("#de"+letter);
      row.classList.toggle("joue",duel.includes(letter));
      row.querySelectorAll("td").forEach((cell,i)=>{
        cell.textContent=faces[letter][i];
        cell.className=i>=4&&letter!=="B"?(faces[letter][4]===1?"ocre":"lait"):"";
      });
    }
    for(const b of all("[data-paire]"))b.setAttribute("aria-pressed",String(b.dataset.paire===duel));
    $("#echanger").setAttribute("aria-label",t("Échanger les bandes. Passer au jeu ","Swap the strips. Switch to set ")+other());
    put("#comparer",t("Comparer au jeu ","Compare with set ")+other());
    put("#rejouer",t("Rejouer ces colonnes · jeu ","Replay these rolls · set ")+other());
  }

  function renderScore(){
    const a=duel[0],b=duel[1],pick=current();
    const {once,twice}=Rematch.count(game,duel);
    put("#duel",matchTitle());
    put("#progression",t("Choix ","Picks ")+guesses.size+"/6");
    put("#question",t("En un jet, "+a+" bat "+b+" "+once.wins+" fois sur 36. Qui gagne le plus souvent en additionnant deux jets indépendants par dé ?",
      "On one roll, "+a+" beats "+b+" "+once.wins+" times out of 36. Who wins more often if each player adds two independent rolls?"));
    for(const button of all("[data-prono]")){
      const k=button.dataset.prono;
      const letter=k==="="?"=":duel[Number(k)];
      if(k!=="=")button.textContent=t("Dé ","Die ")+letter;
      button.setAttribute("aria-pressed",String(letter===pick));
      button.setAttribute("aria-disabled",String(!!pick));
      button.dataset.guess=letter;
    }
    const result=pick?twice:once;
    put("#etiquetteG",t("Gains de ","Wins for ")+a);
    put("#etiquetteD",t("Gains de ","Wins for ")+b);
    put("#annonce",pick?t("Deux jets chacun · 1 296 issues","Two rolls each · 1,296 outcomes"):
      t("Un jet chacun · 36 issues","One roll each · 36 outcomes"));
    for(const [id,v] of [["vG",result.wins],["vN",result.draws],["vD",result.losses]])put("#"+id,v);
    if(!pick){
      put("#conclusion",t("Choisissez un dé, ou « Autant » (=) si les deux gagnent aussi souvent.",
        "Pick a die, or “Equal” (=) if both dice win equally often."));
    }else{
      const victor=result.favourite,delta=Math.abs(result.wins-result.losses);
      const first=pick===victor?t("Bien vu. ","Right. "):t("Votre choix était ","You picked ")+(pick==="="?t("« Autant » (=)","“Equal” (=)"):pick)+". ";
      put("#conclusion",first+victor+t(" a "," leads by ")+delta+t(" victoires d’avance. "," wins. ")+
        (guesses.has(duel+"-"+other()) ?
          t("Changez de duel ou relisez vos pronostics.","Try another match or review your predictions.") :
          t("Échangez les bandes et comparez.","Swap the strips and compare.")));
    }
    $("#ruban").hidden=!pick;
  }
  function renderTurn(){
    const {left,right,winner}=Rematch.turn(game,duel,rolls);
    put("#duelPartie",matchTitle());
    put("#choisi",duel==="AB"&&rolls.every((x,i)=>x===example[i])?
      t("La feuille propose ces quatre colonnes. Gardez-les en échangeant les bandes. Une seule partie suffit-elle pour prévoir le favori ?",
        "These four columns come from the sheet. Keep them as you swap strips. Is one match enough to predict the favourite?"):
      t("La colonne vient du dé ordinaire. Le nombre à côté est la valeur lue sur le plateau.",
        "The ordinary die picks the column. The number next to it is the value on the board."));
    all("#jets tbody tr").forEach((row,i)=>{
      const values=i===0?left:right;
      row.cells[0].textContent=duel[i];
      row.querySelectorAll("select").forEach((s,j)=>{
        s.value=rolls[2*i+j];
        s.setAttribute("aria-label",t("Dé ","Die ")+duel[i]+t(", jet ",", roll ")+(j+1)+t(", colonne",", column"));
        s.nextElementSibling.textContent=values[j];
      });
      row.cells[3].textContent=values[0]+values[1];
    });
    const end=winner==="="?t("Partie nulle","Draw"):winner+t(" gagne"," wins");
    put("#partieFin",setTitle(game)+" · "+end+" · "+duel[0]+" "+left.join(" + ")+" = "+(left[0]+left[1])+" · "+duel[1]+" "+right.join(" + ")+" = "+(right[0]+right[1]));
    $("#nul").hidden=$("#exemple").hidden=duel!=="AB";
  }

  function renderStrip(){
    if(!current()){
      $("#ecart").replaceChildren();
      $("#symboles").replaceChildren();
      for(const s of ["#duelRuban","#explication","#terme","#somme","#calcul"])put(s,"");
      return;
    }
    const {blocks,twice}=Rematch.count(game,duel),a=duel[0],b=duel[1];
    const selected=blocks[block];
    put("#duelRuban",matchTitle());
    put("#explication",t(
      "Triez les 36 parties à un jet par écart croissant. Un losange marque une victoire de "+a+" et un cercle une victoire de "+b+". Pour chaque bloc, comptez les losanges et multipliez par la somme des deux bornes.",
      "Sort the 36 single-roll matches by the size of the gap. A diamond marks a win for "+a+", a circle a win for "+b+". For each block, multiply its number of diamonds by the sum of the two endpoints."));
    const figures=$("#symboles"),combo=$("#ecart");
    figures.replaceChildren();
    combo.replaceChildren();
    blocks.forEach((row,i)=>{
      for(let j=row.start;j<row.end;j++){
        const mark=el(j<row.start+row.plus?"b":"i");
        if(i===block)mark.classList.add("choisi");
        if(j===row.start)mark.classList.add("debut");
        figures.append(mark);
      }
      combo.add(new Option(row.gap,i));
    });
    combo.value=block;
    put("#terme",t("Écart ","Gap ")+selected.gap+" · "+a+" × "+selected.plus+" · "+b+" × "+selected.minus+" · "+
      t("Du repère ","From tick ")+selected.start+t(" au repère "," to tick ")+selected.end+" · "+
      selected.plus+" × ("+selected.start+" + "+selected.end+") = "+selected.points);
    const total=blocks.reduce((n,q)=>n+q.points,0);
    const subtotal=blocks.slice(0,block+1).reduce((sum,b)=>sum+b.points,0);
    put("#somme",t("Somme jusqu’à ce bloc","Running total")+" · "+blocks.slice(0,block+1).map(x=>x.points).join(" + ")+" = "+subtotal);
    put("#calcul",t("Somme des blocs pour ","Total for ")+a+" · "+twice.wins+" + "+twice.draws+" ÷ 2 = "+total+
      t(" points. Un nul compte pour moitié. À égalité, chacun aurait 648 points sur 1 296. Voir la preuve dans « Sources et calculs ».",
        " points. Each draw counts half. Equal win counts would give each die 648 out of 1,296 points. See the proof under “Source and calculations”."));
  }

  function review(){
    const dest=$("#historique tbody");
    dest.replaceChildren();
    for(const d of Rematch.duels)for(const g of Rematch.games){
      const pick=guesses.get(d+"-"+g);
      const row=el("tr"),th=el("th",d);
      th.scope="row";
      row.append(th,el("td",g),el("td",pick||"—"),el("td",pick?Rematch.count(g,d).twice.favourite:"—"));
      if(g===game&&d===duel)row.className="ici";
      dest.append(row);
    }
    $("#reprendre").setAttribute("aria-disabled",String(!guesses.size));
  }
  function render(){
    renderBoard();
    renderScore();
    renderTurn();
    renderStrip();
    review();
    put("#efface","");
  }
  function language(){
    en=location.hash==="#en";
    document.documentElement.lang=t("fr","en");
    document.title=t("La revanche des dés","The dice rematch")+" · PliQuartz";
    for(const [node,fr] of french)node.textContent=t(fr,node.dataset.en);
    for(const [node,fr] of labels)node.setAttribute("aria-label",t(fr,node.dataset.label));
    for(const a of all(".papier"))a.href=t("atelier.pdf","rematch.pdf");
    $(".nom").href="https://pliquartz.github.io/"+t("","#en/jeu");
    $(t("#francais","#anglais")).setAttribute("aria-current","true");
    $(t("#anglais","#francais")).removeAttribute("aria-current");
    render();
  }
  function reveal(button){
    if(current())return;
    guesses.set(key(),button.dataset.guess);
    block=0;
    renderScore();
    renderStrip();
    review();
    put("#efface","");
    const answer=($("#comparer").offsetHeight?$("#comparer"):$("#conclusion")).getBoundingClientRect();
    const control=button.getBoundingClientRect();
    if(answer.bottom>innerHeight-12&&control.top>16){
      window.scrollBy({top:Math.min(answer.bottom-innerHeight+18,control.top-16),behavior:"instant"});
    }
  }
  function newMatch(){
    block=0;
    $("#ruban").open=false;
    render();
  }
  function setRolls(values){
    rolls=values.slice();
    renderTurn();
  }
  function step(k){
    const n=$("#ecart").length;
    if(!n)return;
    block=(block+n+k)%n;
    renderStrip();
  }
  function swap(event){
    game=other();
    newMatch();
    const button=event.currentTarget;
    if(button.id==="echanger")return;
    const first=$(button.id==="rejouer"?"#jets":"#duel").getBoundingClientRect();
    const last=button.getBoundingClientRect();
    if(last.bottom-first.top>innerHeight-24){
      button.scrollIntoView({block:"nearest",behavior:"instant"});
    }else if(first.top<12||last.bottom>innerHeight-12){
      window.scrollBy({top:first.top<12?first.top-12:last.bottom-innerHeight+12,behavior:"instant"});
    }
  }
  for(const button of all("#echanger,#comparer,#rejouer"))button.addEventListener("click",swap);
  for(const button of all("[data-paire]"))button.addEventListener("click",()=>{
    if(duel===button.dataset.paire)return;
    duel=button.dataset.paire;
    newMatch();
  });
  for(const button of all("[data-prono]"))button.addEventListener("click",()=>reveal(button));
  $("#ecart").addEventListener("change",e=>{block=Number(e.target.value);renderStrip()});
  $("#moins").addEventListener("click",()=>step(-1));
  $("#plus").addEventListener("click",()=>step(1));
  $("#exemple").addEventListener("click",()=>setRolls(example));
  $("#nul").addEventListener("click",()=>setRolls([1,2,2,3]));
  $("#reprendre").addEventListener("click",()=>{
    if(!guesses.size)return;
    guesses.clear();
    block=0;
    $("#ruban").open=false;
    render();
    put("#efface",t("Pronostics effacés.","Predictions cleared."));
  });
  // A browser may rebuild this page and restore only the selects, without
  // firing change. Keep the match together when following a reading link.
  function remember(event){
    if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button!==0)return;
    try{
      const turn={duel,game,rolls,block,picks:[...guesses],open:all("details").map(d=>d.open)};
      history.replaceState({rematch:turn},"");
    }catch{/* The game also works with tab history disabled. */}
  }
  function resume(){
    try{
      const saved=history.state?.rematch;
      if(!saved)return;
      history.replaceState(null,"");
      if(performance.getEntriesByType("navigation")[0]?.type!=="back_forward")return;
      const {duel:d,game:g,rolls:r,block:k,picks,open}=saved;
      if(!Rematch.duels.includes(d)||!Rematch.games.includes(g))return;
      Rematch.turn(g,d,r);
      if(!Number.isInteger(k)||k<0||k>=Rematch.count(g,d).blocks.length)return;
      if(!Array.isArray(open)||open.length!==3||open.some(x=>typeof x!=="boolean"))return;
      const allowed=Rematch.duels.flatMap(pair=>Rematch.games.map(set=>pair+"-"+set));
      if(!Array.isArray(picks)||picks.length>6||!picks.every(([id,p])=>
          allowed.includes(id)&&[id[0],id[1],"="].includes(p)))return;
      duel=d;
      game=g;
      rolls=r;
      block=k;
      for(const [id,p] of picks)guesses.set(id,p);
      all("details").forEach((node,i)=>{node.open=open[i]});
    }catch{/* Invalid or unavailable history starts a fresh match. */}
  }
  function syncControls(){
    // Native control restoration can follow pageshow or popstate.
    const sync=()=>{
      renderTurn();
      if(current())$("#ecart").value=block;
    };
    sync();
    requestAnimationFrame(sync);
  }
  for(const a of all("a[href]:not([href^='#'])"))a.addEventListener("click",remember);
  window.addEventListener("pageshow",event=>{
    if(event.persisted){
      try{if(history.state?.rematch)history.replaceState(null,"")}catch{}
    }
    syncControls();
  });
  window.addEventListener("popstate",syncControls);
  window.addEventListener("hashchange",language);
  buildBoard();
  resume();
  language();
  $("main").hidden=false;
})();
