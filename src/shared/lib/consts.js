export const BOARD_SIZE = 8
export const INITIAL_PAWN_ROW = {
  white: 6,
  black: 1
}

export const PIECE_SYMBOLS = {
  white: {
    king: '♔',
    queen: '♕',
    rook: '♖',
    bishop: '♗',
    knight: '♘',
    pawn: '♙'
  },
  black: {
    king: '♚',
    queen: '♛',
    rook: '♜',
    bishop: '♝',
    knight: '♞',
    pawn: '♟'
  }
}

export const DEFAULT_POSITIONS = {
  white: {
    king: [7, 4],
    queen: [7, 3],
    rooks: [[7, 0], [7, 7]],
    bishops: [[7, 2], [7, 5]],
    knights: [[7, 1], [7, 6]],
    pawns: Array(8).fill(null).map((_, i) => [6, i])
  },
  black: {
    king: [0, 4],
    queen: [0, 3],
    rooks: [[0, 0], [0, 7]],
    bishops: [[0, 2], [0, 5]],
    knights: [[0, 1], [0, 6]],
    pawns: Array(8).fill(null).map((_, i) => [1, i])
  }
}