import type { EndgamePuzzle } from '../types';

const BOARD_SIZE = 15;

function createEmptyBoard(): number[][] {
  return Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(0));
}

function boardFromPlacements(placements: [number, number, number][]): number[][] {
  const board = createEmptyBoard();
  for (const [row, col, player] of placements) {
    board[row][col] = player;
  }
  return board;
}

export const puzzles: EndgamePuzzle[] = [
  {
    id: 'puzzle-1',
    name: '直取五连',
    description: '黑棋已形成活三，一步即可完成四三连击，找到必胜点！',
    difficulty: 'easy',
    type: 'win',
    initialBoard: boardFromPlacements([
      [7, 5, 1], [7, 6, 1], [7, 7, 1],
      [6, 5, 2], [6, 6, 2], [8, 8, 2],
    ]),
    initialPlayer: 1,
    playerColor: 1,
    keyMoves: [
      { row: 7, col: 8, player: 1, label: '关键手：活四成型' },
      { row: 7, col: 4, player: 1, label: '另一侧也可成活四' },
    ],
    hint: '黑棋在第七行已有三连，向哪边扩展能形成无法防守的活四？',
  },
  {
    id: 'puzzle-2',
    name: '双三制胜',
    description: '黑棋同时有两个方向可以成三，一步落子形成双三，白棋无法兼顾！',
    difficulty: 'easy',
    type: 'win',
    initialBoard: boardFromPlacements([
      [7, 6, 1], [7, 7, 1],
      [6, 7, 1], [5, 7, 1],
      [6, 6, 2], [8, 6, 2], [6, 8, 2], [8, 8, 2],
    ]),
    initialPlayer: 1,
    playerColor: 1,
    keyMoves: [
      { row: 7, col: 8, player: 1, label: '关键手：横竖双活三' },
    ],
    hint: '找到同时兼顾横向和纵向的落子点，形成双活三必胜！',
  },
  {
    id: 'puzzle-3',
    name: '四三必杀',
    description: '黑棋一步形成冲四+活三，白棋只能堵冲四而放任活三成五！',
    difficulty: 'medium',
    type: 'win',
    initialBoard: boardFromPlacements([
      [7, 4, 1], [7, 5, 1], [7, 6, 1],
      [5, 7, 1], [6, 7, 1],
      [7, 3, 2], [6, 6, 2], [8, 6, 2], [6, 8, 2],
    ]),
    initialPlayer: 1,
    playerColor: 1,
    keyMoves: [
      { row: 7, col: 7, player: 1, label: '关键手：冲四+活三' },
    ],
    hint: '哪一着能同时形成冲四和活三？白棋必须应冲四，活三无法防守！',
  },
  {
    id: 'puzzle-4',
    name: '死守关键路',
    description: '白棋即将成五，黑棋必须精准堵截唯一活点才能续命！',
    difficulty: 'medium',
    type: 'defend',
    initialBoard: boardFromPlacements([
      [7, 4, 2], [7, 5, 2], [7, 6, 2], [7, 7, 2],
      [6, 5, 1], [6, 6, 1], [8, 8, 1], [5, 7, 1],
    ]),
    initialPlayer: 1,
    playerColor: 1,
    keyMoves: [
      { row: 7, col: 8, player: 1, label: '关键手：堵住白棋活四' },
      { row: 7, col: 3, player: 1, label: '另一侧也需防' },
    ],
    hint: '白棋第七行四连，必须堵住哪一端才能阻止成五？',
  },
  {
    id: 'puzzle-5',
    name: '连续冲四',
    description: '黑棋通过连续冲四的方式取胜，每一步都至关重要！',
    difficulty: 'hard',
    type: 'win',
    initialBoard: boardFromPlacements([
      [7, 5, 1], [7, 6, 1], [7, 7, 1],
      [5, 5, 1], [6, 5, 1],
      [7, 4, 2], [6, 6, 2], [8, 6, 2], [6, 4, 2], [8, 8, 2],
    ]),
    initialPlayer: 1,
    playerColor: 1,
    keyMoves: [
      { row: 7, col: 8, player: 1, label: '第一冲：横向冲四' },
      { row: 8, col: 5, player: 1, label: '第二冲：纵向冲四' },
    ],
    hint: '先冲四逼白棋防守，再从另一个方向形成致命一击！',
  },
  {
    id: 'puzzle-6',
    name: '防守反击',
    description: '白棋有活三威胁，黑棋必须先防再反，找到化险为夷的妙手！',
    difficulty: 'hard',
    type: 'defend',
    initialBoard: boardFromPlacements([
      [5, 6, 2], [6, 6, 2], [7, 6, 2],
      [6, 5, 1], [6, 7, 1], [7, 8, 1], [8, 9, 1],
      [5, 5, 2], [8, 6, 2],
    ]),
    initialPlayer: 1,
    playerColor: 1,
    keyMoves: [
      { row: 4, col: 6, player: 1, label: '关键手：堵住白棋活三上方' },
      { row: 9, col: 10, player: 1, label: '反击手：延伸斜线三连' },
    ],
    hint: '先堵住白棋第六列的活三，再利用斜线形成反击！',
  },
];
