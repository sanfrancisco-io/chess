// Initialize the chess board
export const initializeBoard = () => {
  const board = Array(8).fill(null).map(() => Array(8).fill(null))

  // Place pawns
  for (let i = 0; i < 8; i++) {
    board[1][i] = {type: 'pawn', color: 'black', hasMoved: false}
    board[6][i] = {type: 'pawn', color: 'white', hasMoved: false}
  }

  // Place rooks
  board[0][0] = board[0][7] = {type: 'rook', color: 'black', hasMoved: false}
  board[7][0] = board[7][7] = {type: 'rook', color: 'white', hasMoved: false}

  // Place knights
  board[0][1] = board[0][6] = {type: 'knight', color: 'black', hasMoved: false}
  board[7][1] = board[7][6] = {type: 'knight', color: 'white', hasMoved: false}

  // Place bishops
  board[0][2] = board[0][5] = {type: 'bishop', color: 'black', hasMoved: false}
  board[7][2] = board[7][5] = {type: 'bishop', color: 'white', hasMoved: false}

  // Place queens
  board[0][3] = {type: 'queen', color: 'black', hasMoved: false}
  board[7][3] = {type: 'queen', color: 'white', hasMoved: false}

  // Place kings
  board[0][4] = {type: 'king', color: 'black', hasMoved: false}
  board[7][4] = {type: 'king', color: 'white', hasMoved: false}

  return board
}

// Check if a move is valid
export const isValidMove = (board, fromRow, fromCol, toRow, toCol, currentPlayer) => {
  // Out of bounds
  if (toRow < 0 || toRow > 7 || toCol < 0 || toCol > 7) return false

  const piece = board[fromRow][fromCol]
  if (!piece || piece.color !== currentPlayer) return false

  const targetSquare = board[toRow][toCol]

  // Can't capture own piece
  if (targetSquare && targetSquare.color === piece.color) return false

  // Can't stay in same place
  if (fromRow === toRow && fromCol === toCol) return false

  // Check piece-specific movement
  let isValidPieceMove = false

  switch (piece.type) {
    case 'pawn':
      isValidPieceMove = isValidPawnMove(board, fromRow, fromCol, toRow, toCol, piece)
      break
    case 'rook':
      isValidPieceMove = isValidRookMove(board, fromRow, fromCol, toRow, toCol)
      break
    case 'knight':
      isValidPieceMove = isValidKnightMove(fromRow, fromCol, toRow, toCol)
      break
    case 'bishop':
      isValidPieceMove = isValidBishopMove(board, fromRow, fromCol, toRow, toCol)
      break
    case 'queen':
      isValidPieceMove = isValidQueenMove(board, fromRow, fromCol, toRow, toCol)
      break
    case 'king':
      isValidPieceMove = isValidKingMove(fromRow, fromCol, toRow, toCol)
      break
    default:
      return false
  }

  if (!isValidPieceMove) return false

  // Check if move would put own king in check
  const tempBoard = JSON.parse(JSON.stringify(board))
  tempBoard[toRow][toCol] = tempBoard[fromRow][fromCol]
  tempBoard[fromRow][fromCol] = null

  if (isKingInCheck(tempBoard, currentPlayer)) {
    return false
  }

  return true
}

// Pawn movement
const isValidPawnMove = (board, fromRow, fromCol, toRow, toCol, piece) => {
  const direction = piece.color === 'white' ? -1 : 1
  const startRow = piece.color === 'white' ? 6 : 1

  // Move forward one square
  if (fromCol === toCol && toRow === fromRow + direction && !board[toRow][toCol]) {
    return true
  }

  // Move forward two squares from start
  if (fromCol === toCol && fromRow === startRow && toRow === fromRow + 2 * direction && !board[toRow][toCol] && !board[fromRow + direction][toCol]) {
    return true
  }

  // Capture diagonally
  return !!(Math.abs(toCol - fromCol) === 1 && toRow === fromRow + direction && board[toRow][toCol] && board[toRow][toCol].color !== piece.color);
}

// Rook movement
const isValidRookMove = (board, fromRow, fromCol, toRow, toCol) => {
  if (fromRow !== toRow && fromCol !== toCol) return false
  return isPathClear(board, fromRow, fromCol, toRow, toCol)
}

// Knight movement
const isValidKnightMove = (fromRow, fromCol, toRow, toCol) => {
  const rowDiff = Math.abs(toRow - fromRow)
  const colDiff = Math.abs(toCol - fromCol)
  return (rowDiff === 2 && colDiff === 1) || (rowDiff === 1 && colDiff === 2)
}

// Bishop movement
const isValidBishopMove = (board, fromRow, fromCol, toRow, toCol) => {
  if (Math.abs(toRow - fromRow) !== Math.abs(toCol - fromCol)) return false
  return isPathClear(board, fromRow, fromCol, toRow, toCol)
}

// Queen movement
const isValidQueenMove = (board, fromRow, fromCol, toRow, toCol) => {
  return isValidRookMove(board, fromRow, fromCol, toRow, toCol) || isValidBishopMove(board, fromRow, fromCol, toRow, toCol)
}

// King movement
const isValidKingMove = (fromRow, fromCol, toRow, toCol) => {
  const rowDiff = Math.abs(toRow - fromRow)
  const colDiff = Math.abs(toCol - fromCol)
  return rowDiff <= 1 && colDiff <= 1
}

// Check if path is clear between two squares
const isPathClear = (board, fromRow, fromCol, toRow, toCol) => {
  const rowStep = toRow > fromRow ? 1 : toRow < fromRow ? -1 : 0
  const colStep = toCol > fromCol ? 1 : toCol < fromCol ? -1 : 0

  let currentRow = fromRow + rowStep
  let currentCol = fromCol + colStep

  while (currentRow !== toRow || currentCol !== toCol) {
    if (board[currentRow][currentCol]) return false
    currentRow += rowStep
    currentCol += colStep
  }

  return true
}

// Move a piece
export const movePiece = (board, fromRow, fromCol, toRow, toCol) => {
  const newBoard = JSON.parse(JSON.stringify(board))
  const piece = newBoard[fromRow][fromCol]

  newBoard[toRow][toCol] = {...piece, hasMoved: true}
  newBoard[fromRow][fromCol] = null

  return {newBoard}
}

// Find king position
const findKing = (board, color) => {
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col]
      if (piece && piece.type === 'king' && piece.color === color) {
        return [row, col]
      }
    }
  }
  return null
}

// Check if king is in check
export const isKingInCheck = (board, color) => {
  const kingPos = findKing(board, color)
  if (!kingPos) return false

  const [kingRow, kingCol] = kingPos
  const opponentColor = color === 'white' ? 'black' : 'white'

  // Check if any opponent piece can attack the king
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const piece = board[row][col]
      if (piece && piece.color === opponentColor) {
        // Temporarily check if this piece can move to king's position
        let canAttack = false

        switch (piece.type) {
          case 'pawn':
            canAttack = isValidPawnMove(board, row, col, kingRow, kingCol, piece)
            break
          case 'rook':
            canAttack = isValidRookMove(board, row, col, kingRow, kingCol)
            break
          case 'knight':
            canAttack = isValidKnightMove(row, col, kingRow, kingCol)
            break
          case 'bishop':
            canAttack = isValidBishopMove(board, row, col, kingRow, kingCol)
            break
          case 'queen':
            canAttack = isValidQueenMove(board, row, col, kingRow, kingCol)
            break
          case 'king':
            canAttack = isValidKingMove(row, col, kingRow, kingCol)
            break
        }

        if (canAttack) return true
      }
    }
  }

  return false
}

// Check if it's checkmate
export const isCheckmate = (board, color) => {
  if (!isKingInCheck(board, color)) return false

  // Check if any move can get out of check
  for (let fromRow = 0; fromRow < 8; fromRow++) {
    for (let fromCol = 0; fromCol < 8; fromCol++) {
      const piece = board[fromRow][fromCol]
      if (piece && piece.color === color) {
        for (let toRow = 0; toRow < 8; toRow++) {
          for (let toCol = 0; toCol < 8; toCol++) {
            if (isValidMove(board, fromRow, fromCol, toRow, toCol, color)) {
              return false // Found a valid move
            }
          }
        }
      }
    }
  }

  return true // No valid moves found
}