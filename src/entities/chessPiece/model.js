import { PIECE_TYPES, COLORS } from '@/shared/lib/types'

export class ChessPiece {
  constructor(type, color, position, hasMoved = false) {
    this.type = type
    this.color = color
    this.position = position
    this.hasMoved = hasMoved
  }

  clone() {
    return new ChessPiece(this.type, this.color, [...this.position], this.hasMoved)
  }

  getSymbol() {
    const symbols = {
      white: {
        king: '♔', queen: '♕', rook: '♖', bishop: '♗', knight: '♘', pawn: '♙'
      },
      black: {
        king: '♚', queen: '♛', rook: '♜', bishop: '♝', knight: '♞', pawn: '♟'
      }
    }
    return symbols[this.color][this.type]
  }
}