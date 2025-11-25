// main.js
const gameContainer = document.getElementById('gameContainer');
const gameTitle = document.getElementById('gameTitle');
const backBtn = document.getElementById('backBtn');
const menu = document.getElementById('gameMenu');

let currentGame = null;    // string id
let currentModule = null;  // module object with destroy()

// utility: load script dynamically
function loadScript(src){
  return new Promise((resolve, reject) => {
    // if already loaded, resolve
    if(document.querySelector(`script[src="${src}"]`)) return resolve();
    const s = document.createElement('script');
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('Failed to load ' + src));
    document.body.appendChild(s);
  });
}

async function loadGame(gameId){
  if(currentModule && currentModule.destroy) currentModule.destroy();
  gameContainer.innerHTML = '<p class="hint">Loading...</p>';
  gameTitle.textContent = 'Loading...';
  backBtn.hidden = false;

  const scriptPath = `games/${gameId}.js`;
  try{
    await loadScript(scriptPath);
    // each module attaches to window as window.games?.[gameId]
    const mod = window.games && window.games[gameId];
    if(!mod || typeof mod.init !== 'function'){
      gameContainer.innerHTML = '<p class="hint">Game module missing init()</p>';
      gameTitle.textContent = 'Error';
      return;
    }
    currentModule = mod;
    currentGame = gameId;
    gameTitle.textContent = mod.title || gameId;
    gameContainer.innerHTML = ''; // clear
    mod.init(gameContainer);     // module renders UI inside container
  }catch(e){
    console.error(e);
    gameContainer.innerHTML = `<p class="hint">Failed to load module: ${e.message}</p>`;
    gameTitle.textContent = 'Error';
  }
}

// menu click binding
menu.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-game]');
  if(!btn) return;
  const gameId = btn.dataset.game;
  loadGame(gameId);
});

backBtn.addEventListener('click', () => {
  if(currentModule && currentModule.destroy) currentModule.destroy();
  currentModule = null;
  currentGame = null;
  gameTitle.textContent = 'Choose a game';
  backBtn.hidden = true;
  gameContainer.innerHTML = '<p class="hint">Select a game from the menu to start.</p>';
});
