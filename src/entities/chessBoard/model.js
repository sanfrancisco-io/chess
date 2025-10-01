import { BOARD_SIZE } from '@/shared/lib/consts'
import { ChessPiece } from '@/entities/chessPiece'

export class ChessBoard {
  constructor(board = null) {
    this.board = board || this.initializeEmptyBoard()
  }

  initializeEmptyBoard() {
    return Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(null))
  }

  initializeDefaultPosition() {
    const board = this.initializeEmptyBoard()

    // Place pawns
    for (let i = 0; i < BOARD_SIZE; i++) {
      board[1][i] = new ChessPiece('pawn', 'black', [1, i], false)
      board[6][i] = new ChessPiece('pawn', 'white', [6, i], false)
    }

    // Place rooks
    board[0][0] = new ChessPiece('rook', 'black', [0, 0], false)
    board[0][7] = new ChessPiece('rook', 'black', [0, 7], false)
    board[7][0] = new ChessPiece('rook', 'white', [7, 0], false)
    board[7][7] = new ChessPiece('rook', 'white', [7, 7], false)

    // Place knights
    board[0][1] = new ChessPiece('knight', 'black', [0, 1], false)
    board[0][6] = new ChessPiece('knight', 'black', [0, 6], false)
    board[7][1] = new ChessPiece('knight', 'white', [7, 1], false)
    board[7][6] = new ChessPiece('knight', 'white', [7, 6], false)

    // Place bishops
    board[0][2] = new ChessPiece('bishop', 'black', [0, 2], false)
    board[0][5] = new ChessPiece('bishop', 'black', [0, 5], false)
    board[7][2] = new ChessPiece('bishop', 'white', [7, 2], false)
    board[7][5] = new ChessPiece('bishop', 'white', [7, 5], false)

    // Place queens
    board[0][3] = new ChessPiece('queen', 'black', [0, 3], false)
    board[7][3] = new ChessPiece('queen', 'white', [7, 3], false)

    // Place kings
    board[0][4] = new ChessPiece('king', 'black', [0, 4], false)
    board[7][4] = new ChessPiece('king', 'white', [7, 4], false)

    return board
  }

  getPiece(row, col) {
    if (this.isOutOfBounds(row, col)) return null
    return this.board[row][col]
  }

  setPiece(row, col, piece) {
    if (this.isOutOfBounds(row, col)) return false
    this.board[row][col] = piece
    return true
  }

  isOutOfBounds(row, col) {
    return row < 0 || row >= BOARD_SIZE || col < 0 || col >= BOARD_SIZE
  }

  clone() {
    const newBoard = this.initializeEmptyBoard()
    for (let row = 0; row < BOARD_SIZE; row++) {
      for (let col = 0; col < BOARD_SIZE; col++) {
        const piece = this.board[row][col]
        if (piece) {
          newBoard[row][col] = piece.clone()
        }
      }
    }
    return new ChessBoard(newBoard)
  }

  getBoardArray() {
    return this.board
  }

  findKing(color) {
    for (let row = 0; row < BOARD_SIZE; row++) {
      for (let col = 0; col < BOARD_SIZE; col++) {
        const piece = this.board[row][col]
        if (piece && piece.type === 'king' && piece.color === color) {
          return [row, col]
        }
      }
    }
    return null
  }

  isSquareOccupied(row, col) {
    return this.getPiece(row, col) !== null
  }

  isSquareOccupiedByColor(row, col, color) {
    const piece = this.getPiece(row, col)
    return piece && piece.color === color
  }
}