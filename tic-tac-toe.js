
window.addEventListener('DOMContentLoaded', function() {
  const board = document.getElementById('board');
  const squares = board.querySelectorAll('div');
  
  squares.forEach(function(square) {
    square.classList.add('square');
  });
  
  let gameState = ['', '', '', '', '', '', '', '', ''];
  
  let currentPlayer = 'X';
  
  let gameWon = false;
  
  squares.forEach(function(square, index) {
    square.addEventListener('click', function() {
      
      if (gameState[index] !== '' || gameWon) {
        return; 
      }
    
      square.textContent = currentPlayer;
      
      square.classList.add(currentPlayer);
      
      gameState[index] = currentPlayer;
      
      if (checkWinner()) {
        gameWon = true; 
        
        const statusDiv = document.getElementById('status');
        
        statusDiv.textContent = `Congratulations! ${currentPlayer} is the Winner!`;
        
        
        statusDiv.classList.add('you-won');
        
        return; 
      }
      
      
      currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    });
    
    
    square.addEventListener('mouseenter', function() {
      if (gameState[index] === '' && !gameWon) {
        square.classList.add('hover');
      }
    });
    
  
    square.addEventListener('mouseleave', function() {
      
      square.classList.remove('hover');
    });
  });
  

  function checkWinner() {
    
  
    const winningCombinations = [
      [0, 1, 2], // top row:    X X X | . . . | . . .
      [3, 4, 5], // mid row: . . . | X X X | . . .
      [6, 7, 8], // bot row: . . . | . . . | X X X
      [0, 3, 6], // lft col:   X . . | X . . | X . .
      [1, 4, 7], // mid col: . X . | . X . | . X .
      [2, 5, 8], // rght col:  . . X | . . X | . . X
      [0, 4, 8], // diag1:   X . . | . X . | . . X
      [2, 4, 6]  // diag2:   . . X | . X . | X . .
    ];
  
    for (let i = 0; i < winningCombinations.length; i++) {
      const combination = winningCombinations[i];
      const a = combination[0];
      const b = combination[1];
      const c = combination[2];
      
      if (gameState[a] !== '' &&          
          gameState[a] === gameState[b] && 
          gameState[a] === gameState[c]) {
        return true;
      }
    }
    
    return false;
  }
  

  const newGameButton = document.querySelector('.btn');
  
  
  newGameButton.addEventListener('click', function() {
   
    squares.forEach(function(square, index) {
      square.textContent = ''; 
      square.classList.remove('X', 'O'); 
      gameState[index] = ''; 
    });
    
    
    currentPlayer = 'X'; 
    gameWon = false;    

    
    const statusDiv = document.getElementById('status');
   
    statusDiv.textContent = 'Move your mouse over a square and click to play an X or an O.';
    statusDiv.classList.remove('you-won');
  });

  
}); 