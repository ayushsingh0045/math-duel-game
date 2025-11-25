// games/math-duel.js
window.games = window.games || {};
window.games['math-duel'] = (function(){
  const title = 'Math Duel (10 rounds)';
  let root, state={};

  function randOp(){
    const ops = ['+','-','*'];
    const a = Math.floor(Math.random()*12)+1;
    const b = Math.floor(Math.random()*12)+1;
    const op = ops[Math.floor(Math.random()*ops.length)];
    let ans;
    if(op==='+') ans=a+b;
    if(op==='-') ans=a-b;
    if(op==='*') ans=a*b;
    return {q:`${a} ${op} ${b}`, ans};
  }

  function initState(){ state={round:1,p1:0,p2:0,current:null}; render(); }

  function render(){
    root.innerHTML = `<div class="card"><p>Round ${state.round}/10</p><p>Score P1:${state.p1} P2:${state.p2}</p></div>`;
    state.current = randOp();
    const prompt = document.createElement('div'); prompt.className='card';
    prompt.innerHTML = `<p>Solve: <strong>${state.current.q}</strong></p>`;
    root.appendChild(prompt);
    const controls = document.createElement('div'); controls.className='controls';
    const i1 = document.createElement('input'); i1.placeholder='Player1 answer';
    const i2 = document.createElement('input'); i2.placeholder='Player2 answer';
    const btn = document.createElement('button'); btn.textContent='Submit';
    btn.onclick = ()=>{
      const a1 = Number(i1.value), a2 = Number(i2.value);
      const correct = state.current.ans;
      // award: correct and faster — but we don't implement timing; if both correct, split point to both
      if(a1===correct && a2===correct){ state.p1++; state.p2++; }
      else if(a1===correct) state.p1++;
      else if(a2===correct) state.p2++;
      state.round++;
      if(state.round>10) finish();
      else render();
    };
    controls.append(i1,i2,btn);
    root.appendChild(controls);
  }

  function finish(){
    const final = document.createElement('div'); final.className='card';
    let winner='Draw';
    if(state.p1>state.p2) winner='Player1';
    else if(state.p2>state.p1) winner='Player2';
    final.innerHTML = `<h3>Finished</h3><p>Final ${state.p1} - ${state.p2}</p><p>Winner: ${winner}</p><button id="again">Play Again</button>`;
    root.appendChild(final);
    document.getElementById('again').onclick = initState;
  }

  function init(container){ root = container; initState(); }
  function destroy(){ if(root) root.innerHTML=''; }

  return { init, destroy, title };
})();
