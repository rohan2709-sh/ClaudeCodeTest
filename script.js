const WINS = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

let board, current, gameOver, scores;
let countdownTimer = null;

function init(resetScores = false) {
  board = Array(9).fill(null);
  current = 'X';
  gameOver = false;
  if (resetScores) scores = { X: 0, O: 0, T: 0 };
  if (!scores) scores = { X: 0, O: 0, T: 0 };
  render();
}

function render() {
  document.querySelectorAll('.cell').forEach(cell => {
    const i = +cell.dataset.i;
    const val = board[i];
    cell.textContent = val || '';
    cell.className = 'cell' + (val ? ` ${val.toLowerCase()}` : '') + (cell.classList.contains('taken') ? ' taken' : '');
    cell.classList.toggle('taken', !!val);
  });
  document.getElementById('status').textContent = gameOver ? '' : `${current}'s turn`;
  document.getElementById('score-x').textContent = scores.X;
  document.getElementById('score-o').textContent = scores.O;
  document.getElementById('score-tie').textContent = scores.T;
}

function checkWin() {
  for (const [a, b, c] of WINS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return [a, b, c];
    }
  }
  return null;
}

function showPopup(message) {
  const popup = document.getElementById('popup');
  const msgEl = document.getElementById('popup-message');
  const countEl = document.getElementById('popup-countdown');

  msgEl.textContent = message;
  popup.classList.remove('hidden');

  let seconds = 3;
  countEl.textContent = `Closing in ${seconds}...`;

  if (countdownTimer) clearInterval(countdownTimer);

  countdownTimer = setInterval(() => {
    seconds--;
    if (seconds > 0) {
      countEl.textContent = `Closing in ${seconds}...`;
    } else {
      clearInterval(countdownTimer);
      countdownTimer = null;
      popup.classList.add('hidden');
      init();
    }
  }, 1000);
}

function handleClick(e) {
  const cell = e.target.closest('.cell');
  if (!cell || gameOver) return;
  const i = +cell.dataset.i;
  if (board[i]) return;

  board[i] = current;
  render();

  const win = checkWin();
  if (win) {
    gameOver = true;
    scores[current]++;
    win.forEach(idx => {
      document.querySelector(`[data-i="${idx}"]`).classList.add('win');
    });
    render();
    showPopup(`${current} is the Winner! 🎉`);
    return;
  }

  if (board.every(Boolean)) {
    gameOver = true;
    scores.T++;
    render();
    showPopup("It's a Draw! 🤝");
    return;
  }

  current = current === 'X' ? 'O' : 'X';
  render();
}

document.getElementById('board').addEventListener('click', handleClick);
document.getElementById('restart').addEventListener('click', () => {
  if (countdownTimer) {
    clearInterval(countdownTimer);
    countdownTimer = null;
    document.getElementById('popup').classList.add('hidden');
  }
  init();
});

init();
