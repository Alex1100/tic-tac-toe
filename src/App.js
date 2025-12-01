import { useState, useEffect } from 'react';

const initialGrid = [
  ['', '', ''],
  ['', '', ''],
  ['', '', ''],
];

export default function App() {
  const [message, setMessage] = useState('');
  const [currentPlayer, setCurrentPlayer] = useState('x');
  const [grid, setGrid] = useState(initialGrid);
  const [numMoves, setNumMoves] = useState(0);

  useEffect(() => {
    if (numMoves === grid.length * grid[0].length) {
      setMessage('Draw!');
    }
  }, grid, numMoves);

  const isInbounds = (g, row, col) => {
    return (row >= 0 && row <= g.length - 1 && col >= 0 && col <= g[row].length - 1);
  }

  const findThreeConsecutive = (g, r, c, t, num, delta) => {
    const target = t;

    // check if in bounds
    let row = delta['row'] + r;
    let col = delta['col'] + c;
    if (isInbounds(g, row, col) && g[row][col] === target) {
      return findThreeConsecutive(g, row, col, target, num + 1, delta);
    }
    if (num === 3) return true;
    return false;
  }

  const checkGameStatus = (g, target) => {
    const gridCopy = structuredClone(g);
    for (let i = 0; i < gridCopy.length; i++) {
      for (let j = 0; j < gridCopy[i].length; j++) {
        const additionalCopy = structuredClone(gridCopy);
        const current = additionalCopy[i][j];
        if (target === current) {
          let num = 1;
          if ((
            (isInbounds(g, i - 1, j) && g[i - 1][j] === target && g[i - 1][j] === target && findThreeConsecutive(g, i - 1, j, target, num + 1, {row: -1, col: 0})) ||
            (isInbounds(g, i + 1, j) && g[i + 1][j] === target && g[i + 1][j] === target && findThreeConsecutive(g, i + 1, j, target, num + 1, {row: 1, col: 0})) ||
            (isInbounds(g, i, j - 1) && g[i][j - 1] === target && g[i][j - 1] === target && findThreeConsecutive(g, i, j - 1, target, num + 1, {row: 0, col: -1})) ||
            (isInbounds(g, i, j + 1) && g[i][j + 1] === target && g[i][j + 1] === target && findThreeConsecutive(g, i, j + 1, target, num + 1, {row: 0, col: 1})) ||
            (isInbounds(g, i - 1, j - 1) && g[i - 1][j - 1] === target && g[i - 1][j - 1] === target && findThreeConsecutive(g, i - 1, j - 1, target, num + 1, {row: -1, col: -1})) ||
            (isInbounds(g, i - 1, j + 1) && g[i - 1][j + 1] === target && g[i - 1][j + 1] === target && findThreeConsecutive(g, i - 1, j + 1, target, num + 1, {row: -1, col: 1})) ||
            (isInbounds(g, i + 1, j - 1) && g[i + 1][j - 1] === target && g[i + 1][j - 1] === target && findThreeConsecutive(g, i + 1, j - 1, target, num + 1, {row: 1, col: -1})) ||
            (isInbounds(g, i + 1, j + 1) && g[i + 1][j + 1] === target && g[i + 1][j + 1] === target && findThreeConsecutive(g, i + 1, j + 1, target, num + 1, {row: 1, col: 1}))
          )) {
            return true;
          }
        }
      }
    }
    return false;
  }

  const playerMove = (e, rowIndex, colIndex) => {
    e.preventDefault();
    if (message) {
      return;
    }
    const gridCopy = structuredClone(grid);
    gridCopy[rowIndex][colIndex] = currentPlayer;
    setGrid(gridCopy);
    const winnerFound = checkGameStatus(gridCopy, currentPlayer);
    if (winnerFound) {
      setMessage(`${currentPlayer} has won!`);
      setCurrentPlayer('x');
      setNumMoves(0);
    } else {
      setCurrentPlayer(currentPlayer === 'x' ? 'o' : 'x');
      setNumMoves(numMoves + 1);
    }
  };

  const handleResetBoardClick = () => {
    setGrid(initialGrid);
    setMessage('');
    setNumMoves(0);
  }

  return (
    <>
      <div style={{width: '150px', textAlign: 'center'}}>{message}</div>
      <div>
        {grid.map((row, rowIndex) => {
          return (
            <div style={{display: 'flex', flexDirection: 'row'}}>
              {row.map((cell, colIndex) => {
                return <button style={{width: '50px', height: '50px', backgroundColor: 'transparent', color: cell ? cell === 'x' ? 'blue' : 'red' : 'white'}} onClick={(e) => playerMove(e, rowIndex, colIndex)}>{cell}</button>
              })}
            </div>
          )})
        }
      </div>
      <div style={{display: 'flex', flexDirection: 'row', justifyContent: 'center', marginTop: '25px', width: '150px'}}>
        <button onClick={handleResetBoardClick} style={{backgroundColor: 'dodgerblue', color: 'white', width: '100px', height: '36px', borderRadius: '4px'}}>Reset</button>
      </div>
    </>
  );
}
