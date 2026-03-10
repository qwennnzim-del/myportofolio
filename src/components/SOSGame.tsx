import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trophy, RefreshCw } from 'lucide-react';
import { playClickSound, playUserMoveSound, playAIMoveSound, playScoreSound, playGameOverSound } from '../utils/audio';

const ROWS = 8;
const COLS = 8;

type Player = 'User' | 'AI';
type Letter = 'S' | 'O';

interface CellData {
  letter: Letter;
  player: Player;
}

interface Line {
  start: { r: number; c: number };
  end: { r: number; c: number };
  player: Player;
}

interface SOSGameProps {
  onClose: () => void;
}

export default function SOSGame({ onClose }: SOSGameProps) {
  const [playerName, setPlayerName] = useState('');
  const [gameStarted, setGameStarted] = useState(false);
  
  const [board, setBoard] = useState<(CellData | null)[][]>(
    Array(ROWS).fill(null).map(() => Array(COLS).fill(null))
  );
  const [currentPlayer, setCurrentPlayer] = useState<Player>('User');
  const [scores, setScores] = useState({ User: 0, AI: 0 });
  const [selectedLetter, setSelectedLetter] = useState<Letter>('S');
  const [gameOver, setGameOver] = useState(false);
  const [winningLines, setWinningLines] = useState<Line[]>([]);
  const [aiMessage, setAiMessage] = useState<string>('Mari kita mulai! Aku tidak akan mengalah. 🤖');

  // Check SOS
  const checkSOS = (currentBoard: (CellData | null)[][], r: number, c: number, letter: Letter, player: Player) => {
    let newScore = 0;
    const lines: Line[] = [];
    
    const directions = [
      [-1, -1], [-1, 0], [-1, 1],
      [0, -1],           [0, 1],
      [1, -1],  [1, 0],  [1, 1]
    ];

    if (letter === 'S') {
      directions.forEach(([dr, dc]) => {
        const r1 = r + dr, c1 = c + dc;
        const r2 = r + 2*dr, c2 = c + 2*dc;
        if (
          r1 >= 0 && r1 < ROWS && c1 >= 0 && c1 < COLS &&
          r2 >= 0 && r2 < ROWS && c2 >= 0 && c2 < COLS
        ) {
          if (currentBoard[r1][c1]?.letter === 'O' && currentBoard[r2][c2]?.letter === 'S') {
            newScore++;
            lines.push({ start: { r, c }, end: { r: r2, c: c2 }, player });
          }
        }
      });
    } else if (letter === 'O') {
      const pairs = [
        [[-1, -1], [1, 1]],
        [[-1, 0], [1, 0]],
        [[-1, 1], [1, -1]],
        [[0, -1], [0, 1]]
      ];
      
      pairs.forEach(([d1, d2]) => {
        const r1 = r + d1[0], c1 = c + d1[1];
        const r2 = r + d2[0], c2 = c + d2[1];
        if (
          r1 >= 0 && r1 < ROWS && c1 >= 0 && c1 < COLS &&
          r2 >= 0 && r2 < ROWS && c2 >= 0 && c2 < COLS
        ) {
          if (currentBoard[r1][c1]?.letter === 'S' && currentBoard[r2][c2]?.letter === 'S') {
            newScore++;
            lines.push({ start: { r: r1, c: c1 }, end: { r: r2, c: c2 }, player });
          }
        }
      });
    }
    
    return { score: newScore, lines };
  };

  const handleCellClick = (r: number, c: number) => {
    if (board[r][c] || currentPlayer !== 'User' || gameOver) return;
    playMove(r, c, selectedLetter, 'User');
  };

  const playMove = (r: number, c: number, letter: Letter, player: Player) => {
    const newBoard = board.map(row => [...row]);
    newBoard[r][c] = { letter, player };
    
    const { score, lines } = checkSOS(newBoard, r, c, letter, player);
    
    setBoard(newBoard);
    
    if (score > 0) {
      playScoreSound();
      setScores(prev => ({ ...prev, [player]: prev[player] + score }));
      setWinningLines(prev => [...prev, ...lines]);
      
      if (player === 'AI') {
        const msgs = ["Hahaha, kena kau! 🎯", "Poin untukku! 😎", "Terlalu mudah~", "Satu lagi SOS buat Yun Zhi! 🤖", "Lagi ya giliranku!"];
        setAiMessage(msgs[Math.floor(Math.random() * msgs.length)]);
      } else {
        const msgs = ["Yah ketahuan 😅", "Wah, jago juga kamu!", "Hoki doang itu mah 😒", "Tunggu pembalasanku!", "Curang nih pasti!"];
        setAiMessage(msgs[Math.floor(Math.random() * msgs.length)]);
      }
      // Pemain yang mencetak poin mendapat giliran tambahan
      setCurrentPlayer(player);
    } else {
      if (player === 'User') {
         playUserMoveSound();
         const msgs = ["Hmm, langkah yang menarik...", "Yakin mau taruh di situ? 😏", "Hayolo...", "Giliranku sekarang 🤖", "Jangan sampai lengah ya!"];
         if (Math.random() > 0.3) setAiMessage(msgs[Math.floor(Math.random() * msgs.length)]);
         else setAiMessage("Berpikir...");
      } else {
         playAIMoveSound();
         setAiMessage("Giliranmu! Jangan lama-lama ya ⏱️");
      }
      setCurrentPlayer(player === 'User' ? 'AI' : 'User');
    }
    
    checkGameOver(newBoard);
  };

  const checkGameOver = (currentBoard: (CellData | null)[][]) => {
    const isFull = currentBoard.every(row => row.every(cell => cell !== null));
    if (isFull) {
      setGameOver(true);
      playGameOverSound();
    }
  };

  useEffect(() => {
    if (currentPlayer === 'AI' && !gameOver) {
      const timer = setTimeout(() => {
        const emptyCells: {r: number, c: number}[] = [];
        for(let r=0; r<ROWS; r++) {
          for(let c=0; c<COLS; c++) {
            if(!board[r][c]) emptyCells.push({r, c});
          }
        }
        
        if (emptyCells.length === 0) return;

        let bestMove = null;
        
        // 1. Try to score
        for (const cell of emptyCells) {
          for (const letter of ['S', 'O'] as const) {
            const { score } = checkSOS(board, cell.r, cell.c, letter, 'AI');
            if (score > 0) {
              bestMove = { r: cell.r, c: cell.c, letter };
              break;
            }
          }
          if (bestMove) break;
        }

        // 2. Random move
        if (!bestMove) {
          const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
          const randomLetter = Math.random() > 0.5 ? 'S' : 'O';
          bestMove = { r: randomCell.r, c: randomCell.c, letter: randomLetter as Letter };
        }

        playMove(bestMove.r, bestMove.c, bestMove.letter, 'AI');
      }, 800); // Sedikit jeda agar terlihat lebih natural
      return () => clearTimeout(timer);
    }
  }, [currentPlayer, board, gameOver]);

  const resetGame = () => {
    playClickSound();
    setBoard(Array(ROWS).fill(null).map(() => Array(COLS).fill(null)));
    setScores({ User: 0, AI: 0 });
    setCurrentPlayer('User');
    setGameOver(false);
    setWinningLines([]);
    setAiMessage('Mari kita mulai lagi! 🤖');
  };

  if (!gameStarted) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-slate-900 border border-white/10 rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl relative overflow-hidden text-center"
        >
          <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors">
            <X className="w-4 h-4" />
          </button>
          <h2 className="text-3xl font-bold text-white mb-2">Mini Game SOS</h2>
          <p className="text-slate-400 mb-8">Lawan Yun Zhi dalam permainan klasik SOS.</p>
          
          <div className="text-left mb-6">
            <label className="block text-sm font-medium text-slate-300 mb-2">Nama Pemain</label>
            <input 
              type="text" 
              placeholder="Masukkan nama Anda..." 
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === 'Enter' && playerName.trim()) {
                  setGameStarted(true);
                }
              }}
            />
          </div>
          
          <button 
            onClick={() => {
              playClickSound();
              setGameStarted(true);
            }}
            disabled={!playerName.trim()}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all"
          >
            Mulai Permainan
          </button>
        </motion.div>
      </div>
    );
  }

  const displayName = playerName.trim() || 'Anda';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-slate-900 border border-white/10 rounded-3xl p-6 md:p-8 max-w-2xl w-full shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-blue-500/10 to-transparent pointer-events-none" />
        
        <div className="flex justify-between items-start mb-6 relative z-10">
          <div className="text-left">
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 mb-1">
              SOS vs Yun Zhi
            </h2>
            <p className="text-slate-400 text-sm">Bentuk S-O-S untuk poin. Dapat poin = main lagi!</p>
          </div>
          <button 
            onClick={() => {
              playClickSound();
              onClose();
            }}
            className="px-4 py-2 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-colors flex items-center gap-2 text-sm font-medium"
          >
            🏳️ Menyerah
          </button>
        </div>
        
        {/* AI Message Bubble */}
        <div className="flex justify-center mb-4 h-10 relative z-10">
          <AnimatePresence mode="wait">
            {aiMessage && (
              <motion.div
                key={aiMessage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-slate-800/80 backdrop-blur-md text-slate-200 px-5 py-2 rounded-full text-sm border border-white/10 flex items-center gap-2 shadow-lg"
              >
                <span className="text-lg">🤖</span> {aiMessage}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex justify-between items-center mb-8 bg-white/5 rounded-2xl p-4 border border-white/5 relative z-10">
          <div className={`flex flex-col items-center px-4 py-2 rounded-xl transition-colors ${currentPlayer === 'User' ? 'bg-blue-500/20 border border-blue-500/30' : ''}`}>
            <span className="text-sm text-slate-400 mb-1">{displayName}</span>
            <span className="text-2xl font-bold text-blue-400">{scores.User}</span>
          </div>
          
          <div className="flex flex-col items-center">
            <span className="text-xs text-slate-500 uppercase tracking-widest mb-2">Giliran</span>
            <div className="px-4 py-1 rounded-full bg-white/10 text-sm font-medium text-white">
              {gameOver ? 'Selesai' : currentPlayer === 'User' ? displayName : 'Yun Zhi Berpikir...'}
            </div>
          </div>

          <div className={`flex flex-col items-center px-4 py-2 rounded-xl transition-colors ${currentPlayer === 'AI' ? 'bg-red-500/20 border border-red-500/30' : ''}`}>
            <span className="text-sm text-slate-400 mb-1">Yun Zhi</span>
            <span className="text-2xl font-bold text-red-400">{scores.AI}</span>
          </div>
        </div>

        {currentPlayer === 'User' && !gameOver && (
          <div className="flex justify-center gap-4 mb-6 relative z-10">
            <button 
              onClick={() => {
                playClickSound();
                setSelectedLetter('S');
              }}
              className={`w-12 h-12 rounded-xl font-bold text-xl flex items-center justify-center transition-all ${selectedLetter === 'S' ? 'bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]' : 'bg-white/5 text-slate-400 hover:bg-white/10'}`}
            >
              S
            </button>
            <button 
              onClick={() => {
                playClickSound();
                setSelectedLetter('O');
              }}
              className={`w-12 h-12 rounded-xl font-bold text-xl flex items-center justify-center transition-all ${selectedLetter === 'O' ? 'bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]' : 'bg-white/5 text-slate-400 hover:bg-white/10'}`}
            >
              O
            </button>
          </div>
        )}

        <div className="flex justify-center relative z-10">
          <div className="relative bg-white/5 p-2 md:p-3 rounded-2xl border border-white/10">
            <div className="relative grid grid-cols-8 gap-1 md:gap-2">
              {/* SVG Overlay for Winning Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-20" style={{ overflow: 'visible' }}>
                {winningLines.map((line, i) => {
                  const startX = `${(line.start.c + 0.5) * (100 / COLS)}%`;
                  const startY = `${(line.start.r + 0.5) * (100 / ROWS)}%`;
                  const endX = `${(line.end.c + 0.5) * (100 / COLS)}%`;
                  const endY = `${(line.end.r + 0.5) * (100 / ROWS)}%`;
                  const strokeColor = line.player === 'User' ? '#60a5fa' : '#f87171'; // blue-400 and red-400
                  
                  return (
                    <motion.line 
                      key={i}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      x1={startX} y1={startY} x2={endX} y2={endY} 
                      stroke={strokeColor} 
                      strokeWidth="6" 
                      strokeLinecap="round"
                      className="drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
                    />
                  );
                })}
              </svg>

              {board.map((row, r) => (
                row.map((cell, c) => {
                  const cellClass = cell === null 
                    ? 'bg-white/5 hover:bg-white/15 cursor-pointer text-transparent' 
                    : cell.player === 'User'
                      ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30 shadow-[inset_0_0_10px_rgba(59,130,246,0.2)]'
                      : 'bg-red-500/20 text-red-400 border border-red-500/30 shadow-[inset_0_0_10px_rgba(239,68,68,0.2)]';

                  return (
                    <button
                      key={`${r}-${c}`}
                      onClick={() => handleCellClick(r, c)}
                      disabled={cell !== null || currentPlayer !== 'User' || gameOver}
                      className={`w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl flex items-center justify-center text-lg md:text-xl font-bold transition-all ${cellClass}`}
                    >
                      {cell?.letter}
                    </button>
                  );
                })
              ))}
            </div>
          </div>
        </div>

        {gameOver && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 text-center relative z-10"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 mb-4 shadow-lg">
              <Trophy className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">
              {scores.User > scores.AI ? `${displayName} Menang!` : scores.AI > scores.User ? 'Yun Zhi Menang!' : 'Seri!'}
            </h3>
            <button 
              onClick={resetGame}
              className="mt-4 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium flex items-center gap-2 mx-auto transition-colors"
            >
              <RefreshCw className="w-4 h-4" /> Main Lagi
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
