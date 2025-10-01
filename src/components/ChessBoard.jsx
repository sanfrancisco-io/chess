import { useState, useEffect } from 'react'
import { initializeBoard, isValidMove, movePiece, isKingInCheck, isCheckmate } from '../utils/gameLogic'
import './ChessBoard.css'

const initialBoardState = initializeBoard()

const ChessBoard = () => {
  const [board, setBoard] = useState(initialBoardState)
  const [selectedSquare, setSelectedSquare] = useState(null)
  const [currentPlayer, setCurrentPlayer] = useState('white')
  const [validMoves, setValidMoves] = useState([])
  const [gameStatus, setGameStatus] = useState('')
  const [capturedPieces, setCapturedPieces] = useState({white: [], black: []})

  const checkGameStatus = () => {
    const inCheck = isKingInCheck(board, currentPlayer)
    const checkmate = isCheckmate(board, currentPlayer)

    if (checkmate) {
      setGameStatus(`Checkmate! ${currentPlayer === 'white' ? 'Black' : 'White'} wins!`)
    } else if (inCheck) {
      setGameStatus(`${currentPlayer.charAt(0).toUpperCase() + currentPlayer.slice(1)} is in check!`)
    } else {
      setGameStatus(`${currentPlayer.charAt(0).toUpperCase() + currentPlayer.slice(1)}'s turn`)
    }
  }

  const handleSquareClick = (row, col) => {
    const piece = board[row][col]

    // If a piece is already selected
    if (selectedSquare) {
      const [selectedRow, selectedCol] = selectedSquare

      // Try to move the piece
      if (isValidMove(board, selectedRow, selectedCol, row, col, currentPlayer)) {
        const result = movePiece(board, selectedRow, selectedCol, row, col)

        // Capture piece if exists
        if (board[row][col]) {
          const capturedPiece = board[row][col]
          setCapturedPieces(prev => ({
            ...prev, [currentPlayer]: [...prev[currentPlayer], capturedPiece]
          }))
        }

        setBoard(result.newBoard)
        setCurrentPlayer(currentPlayer === 'white' ? 'black' : 'white')
        setSelectedSquare(null)
        setValidMoves([])
      } else {
        // Select new piece if it belongs to current player
        if (piece && piece.color === currentPlayer) {
          setSelectedSquare([row, col])
          calculateValidMoves(row, col)
        } else {
          setSelectedSquare(null)
          setValidMoves([])
        }
      }
    } else {
      // Select a piece
      if (piece && piece.color === currentPlayer) {
        setSelectedSquare([row, col])
        calculateValidMoves(row, col)
      }
    }
  }

  const calculateValidMoves = (row, col) => {
    const moves = []
    for (let i = 0; i < 8; i++) {
      for (let j = 0; j < 8; j++) {
        if (isValidMove(board, row, col, i, j, currentPlayer)) {
          moves.push([i, j])
        }
      }
    }
    setValidMoves(moves)
  }

  const isSquareSelected = (row, col) => {
    return selectedSquare && selectedSquare[0] === row && selectedSquare[1] === col
  }

  const isValidMoveSquare = (row, col) => {
    return validMoves.some(([r, c]) => r === row && c === col)
  }

  const resetGame = () => {
    setBoard(initialBoardState)
    setSelectedSquare(null)
    setCurrentPlayer('white')
    setValidMoves([])
    setGameStatus('')
    setCapturedPieces({white: [], black: []})
  }

  const getPieceSymbol = (piece) => {
    if (!piece) return ''

    const symbols = {
      white: {
        king: '♔', queen: '♕', rook: '♖', bishop: '♗', knight: '♘', pawn: '♙'
      }, black: {
        king: '♚', queen: '♛', rook: '♜', bishop: '♝', knight: '♞', pawn: '♟'
      }
    }

    return symbols[piece.color][piece.type]
  }

  useEffect(() => {
    checkGameStatus()
  }, [board, currentPlayer])

  return (
    <div className="chess-container">
      <div className="game-info">
        <h2>{gameStatus}</h2>
        <button onClick={resetGame} className="reset-btn">New Game</button>
      </div>

      <div className="captured-pieces">
        <div>
          <h3>Black Captured:</h3>
          <div className="pieces">
            {capturedPieces.white.map((piece, idx) => (<span key={idx}>{getPieceSymbol(piece)}</span>))}
          </div>
        </div>
        <div>
          <h3>White Captured:</h3>
          <div className="pieces">
            {capturedPieces.black.map((piece, idx) => (<span key={idx}>{getPieceSymbol(piece)}</span>))}
          </div>
        </div>
      </div>

      <div className="chessboard">
        {board.map((row, rowIndex) => (<div key={rowIndex} className="board-row">
          {row.map((piece, colIndex) => {
            const isLight = (rowIndex + colIndex) % 2 === 0
            const isSelected = isSquareSelected(rowIndex, colIndex)
            const isValidMove = isValidMoveSquare(rowIndex, colIndex)

            return (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`square ${isLight ? 'light' : 'dark'} ${isSelected ? 'selected' : ''} ${isValidMove ? 'valid-move' : ''}`}
                onClick={() => handleSquareClick(rowIndex, colIndex)}
              >
                {piece && (
                  <span className={`piece ${piece.color}`}>
                  {getPieceSymbol(piece)}
                </span>
                )}
              </div>
            )
          })}
        </div>))}
      </div>
    </div>
  )
}

export default ChessBoard