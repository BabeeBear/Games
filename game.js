export class TicTacToe {
  constructor() {
    this.board = ['', '', '', '', '', '', '', '', ''];
    this.currentPlayer = 'X';
    this.gameActive = true;
    this.scores = { X: 0, O: 0, draw: 0 };

    this.winningConditions = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ];

    this.init();
  }

  init() {
    this.squares = document.querySelectorAll('.square');
    this.statusDisplay = document.getElementById('gameStatus');
    this.restartBtn = document.getElementById('restartBtn');
    this.playAgainBtn = document.getElementById('playAgainBtn');
    this.overlay = document.getElementById('gameOverlay');
    this.overlayMessage = document.getElementById('overlayMessage');
    this.scoreXDisplay = document.getElementById('scoreX');
    this.scoreODisplay = document.getElementById('scoreO');
    this.scoreDrawDisplay = document.getElementById('scoreDraw');

    this.squares.forEach(square => {
      square.addEventListener('click', (e) => this.handleSquareClick(e));
    });

    this.restartBtn.addEventListener('click', () => this.resetGame());
    this.playAgainBtn.addEventListener('click', () => this.playAgain());

    this.updateStatus();
  }

  handleSquareClick(e) {
    const square = e.target;
    const index = parseInt(square.getAttribute('data-index'));

    if (this.board[index] !== '' || !this.gameActive) {
      return;
    }

    this.board[index] = this.currentPlayer;
    square.classList.add(this.currentPlayer.toLowerCase());
    square.classList.add('filled');

    this.checkResult();
  }

  checkResult() {
    let roundWon = false;

    for (let i = 0; i < this.winningConditions.length; i++) {
      const [a, b, c] = this.winningConditions[i];
      if (this.board[a] === '' || this.board[b] === '' || this.board[c] === '') {
        continue;
      }
      if (this.board[a] === this.board[b] && this.board[b] === this.board[c]) {
        roundWon = true;
        break;
      }
    }

    if (roundWon) {
      this.gameActive = false;
      this.scores[this.currentPlayer]++;
      this.updateScores();
      this.showOverlay(`PLAYER ${this.currentPlayer} WINS!`);
      return;
    }

    if (!this.board.includes('')) {
      this.gameActive = false;
      this.scores.draw++;
      this.updateScores();
      this.showOverlay("IT'S A DRAW!");
      return;
    }

    this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
    this.updateStatus();
  }

  updateStatus() {
    this.statusDisplay.textContent = `PLAYER ${this.currentPlayer}'S TURN`;
  }

  updateScores() {
    this.scoreXDisplay.textContent = this.scores.X;
    this.scoreODisplay.textContent = this.scores.O;
    this.scoreDrawDisplay.textContent = this.scores.draw;
  }

  showOverlay(message) {
    this.overlayMessage.textContent = message;
    this.overlay.classList.add('active');
  }

  hideOverlay() {
    this.overlay.classList.remove('active');
  }

  resetGame() {
    this.board = ['', '', '', '', '', '', '', '', ''];
    this.currentPlayer = 'X';
    this.gameActive = true;
    this.scores = { X: 0, O: 0, draw: 0 };

    this.squares.forEach(square => {
      square.classList.remove('x', 'o', 'filled');
    });

    this.updateStatus();
    this.updateScores();
    this.hideOverlay();
  }

  playAgain() {
    this.board = ['', '', '', '', '', '', '', '', ''];
    this.currentPlayer = 'X';
    this.gameActive = true;

    this.squares.forEach(square => {
      square.classList.remove('x', 'o', 'filled');
    });

    this.updateStatus();
    this.hideOverlay();
  }
}
