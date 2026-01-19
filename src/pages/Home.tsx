import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Play, RotateCcw, Heart, BookOpen, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ships, type Ship } from "@/data/ships";
import logo from "@/assets/logo.png"; // We'll use the one with bg removed if possible, or fallback
import pattern from "@/assets/pattern.jpg";

// Game State Types
type GameState = "menu" | "playing" | "gameover";

export default function Home() {
  const [gameState, setGameState] = useState<GameState>("menu");
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [history, setHistory] = useState<Ship[]>([]); // To prevent immediate repeats
  
  // Game Play State
  const [leftShip, setLeftShip] = useState<Ship | null>(null);
  const [rightShip, setRightShip] = useState<Ship | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [result, setResult] = useState<"correct" | "wrong" | null>(null);

  // Load High Score
  useEffect(() => {
    const saved = localStorage.getItem("ao3dle-highscore");
    if (saved) setHighScore(parseInt(saved));
  }, []);

  // Pick a random ship distinct from 'exclude'
  const pickRandomShip = (exclude?: Ship): Ship => {
    let candidate = ships[Math.floor(Math.random() * ships.length)];
    // Simple protection against duplicates in pair
    while (candidate.id === exclude?.id) {
      candidate = ships[Math.floor(Math.random() * ships.length)];
    }
    return candidate;
  };

  const startGame = () => {
    const first = pickRandomShip();
    const second = pickRandomShip(first);
    setLeftShip(first);
    setRightShip(second);
    setScore(0);
    setIsRevealed(false);
    setResult(null);
    setGameState("playing");
  };

  const handleGuess = (guess: "left" | "right") => {
    if (isRevealed || !leftShip || !rightShip) return;

    setIsRevealed(true);
    
    const isLeftHigher = leftShip.works >= rightShip.works;
    const isRightHigher = rightShip.works >= leftShip.works;
    
    let correct = false;
    if (guess === "left" && isLeftHigher) correct = true;
    if (guess === "right" && isRightHigher) correct = true;

    if (correct) {
      setResult("correct");
      setScore(s => s + 1);
      setTimeout(() => nextRound(), 2000);
    } else {
      setResult("wrong");
      if (score > highScore) {
        setHighScore(score);
        localStorage.setItem("ao3dle-highscore", score.toString());
      }
      setTimeout(() => setGameState("gameover"), 2500);
    }
  };

  const nextRound = () => {
    if (!rightShip) return;
    // Move Right to Left, Pick new Right
    setLeftShip(rightShip);
    setRightShip(pickRandomShip(rightShip));
    setIsRevealed(false);
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden font-body text-foreground selection:bg-primary selection:text-white">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none" 
        style={{ backgroundImage: `url(${pattern})`, backgroundSize: '300px' }}
      />

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto h-screen flex flex-col">
        
        {/* Header */}
        <header className="flex items-center justify-between p-6">
           <div className="flex items-center gap-2">
             <img src={logo} alt="AO3dle" className="h-10 w-auto object-contain" />
             <span className="font-display font-bold text-2xl tracking-tight hidden sm:block">AO3dle</span>
           </div>
           <div className="flex items-center gap-4 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
             <Trophy className="text-yellow-500 fill-yellow-500 w-5 h-5" />
             <span className="font-bold text-lg">High Score: {highScore}</span>
           </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col items-center justify-center p-4">
          <AnimatePresence mode="wait">
            
            {gameState === "menu" && (
              <motion.div 
                key="menu"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center space-y-8 max-w-lg w-full"
              >
                <div className="relative inline-block">
                  <img src={logo} alt="AO3dle" className="w-64 mx-auto animate-bounce-slow" />
                  <div className="absolute -top-6 -right-6 rotate-12 bg-yellow-400 text-black font-bold px-3 py-1 rounded-full border-2 border-black shadow-[2px_2px_0px_0px_black]">
                    Fandom Pop!
                  </div>
                </div>
                
                <h1 className="text-4xl md:text-5xl font-display font-bold leading-tight">
                  Which ship has more fanfics?
                </h1>
                
                <p className="text-xl text-muted-foreground">
                  Test your fandom intuition against Archive of Our Own stats!
                </p>

                <Button 
                  size="lg" 
                  onClick={startGame}
                  className="text-2xl h-20 px-12 rounded-2xl border-4 border-black bg-primary text-white shadow-[8px_8px_0px_0px_black] hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_black] transition-all active:translate-y-2 active:shadow-none"
                >
                  <Play className="mr-3 w-8 h-8 fill-current" /> Play Now
                </Button>
                
                <div className="flex justify-center gap-4 text-sm text-muted-foreground pt-8">
                  <span className="flex items-center"><BookOpen className="w-4 h-4 mr-1"/> Real AO3 Data</span>
                  <span className="flex items-center"><Heart className="w-4 h-4 mr-1"/> Made with Love</span>
                </div>
              </motion.div>
            )}

            {gameState === "playing" && leftShip && rightShip && (
              <div className="w-full h-full flex flex-col md:flex-row gap-4 md:gap-8 items-stretch justify-center max-h-[80vh]">
                
                {/* Score Badge Mobile */}
                <div className="md:hidden absolute top-20 left-1/2 -translate-x-1/2 z-50 bg-black text-white px-6 py-2 rounded-full font-bold shadow-lg border-2 border-white">
                  Score: {score}
                </div>

                {/* Left Card */}
                <Card 
                  ship={leftShip} 
                  position="left" 
                  onClick={() => handleGuess("left")}
                  showCount={true} // Left is always shown (base)
                  result={result}
                />
                
                {/* VS Badge */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center font-display font-black text-2xl md:text-3xl border-4 border-black shadow-[4px_4px_0px_0px_black]">
                    VS
                  </div>
                </div>

                {/* Right Card */}
                <Card 
                  ship={rightShip} 
                  position="right" 
                  onClick={() => handleGuess("right")}
                  showCount={isRevealed}
                  result={result}
                  highlight={true}
                />
                
              </div>
            )}

            {gameState === "gameover" && (
              <motion.div 
                key="gameover"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center bg-white border-4 border-black p-10 rounded-3xl shadow-[12px_12px_0px_0px_black] max-w-md mx-auto"
              >
                <div className="text-6xl mb-4">💀</div>
                <h2 className="text-4xl font-display font-bold mb-2">Game Over!</h2>
                <p className="text-xl text-muted-foreground mb-8">You predicted {score} ships correctly.</p>
                
                <div className="bg-yellow-50 border-2 border-black rounded-xl p-6 mb-8">
                  <div className="text-sm uppercase tracking-wider font-bold text-muted-foreground">Final Score</div>
                  <div className="text-6xl font-black text-primary">{score}</div>
                </div>

                <div className="flex gap-4 justify-center">
                   <Button 
                    onClick={startGame} 
                    className="h-14 px-8 text-lg rounded-xl border-2 border-black bg-primary hover:bg-primary/90 shadow-[4px_4px_0px_0px_black] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_black] transition-all"
                  >
                    <RotateCcw className="mr-2" /> Play Again
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => setGameState("menu")} 
                    className="h-14 px-8 text-lg rounded-xl border-2 border-black bg-white hover:bg-gray-50 shadow-[4px_4px_0px_0px_black] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_black] transition-all"
                  >
                    Menu
                  </Button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

// Sub-component for Ship Card
function Card({ ship, position, onClick, showCount, result, highlight = false }: { 
  ship: Ship, 
  position: "left" | "right", 
  onClick: () => void, 
  showCount: boolean,
  result: "correct" | "wrong" | null,
  highlight?: boolean
}) {
  const isCorrect = result === "correct";
  const isWrong = result === "wrong";
  
  // Animation for count up could be added here, simplified for now
  
  return (
    <div 
      onClick={onClick}
      className={`
        relative flex-1 w-full h-full rounded-3xl overflow-hidden border-4 border-black cursor-pointer group transition-all duration-300
        ${highlight && !showCount ? 'hover:scale-[1.02] hover:shadow-[8px_8px_0px_0px_black]' : ''}
        ${showCount ? 'bg-black/5' : 'bg-black/5'}
      `}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={ship.image} 
          alt={ship.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-75 group-hover:brightness-90" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 text-white z-10">
        
        <h3 className="text-2xl md:text-4xl font-display font-bold leading-tight drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] mb-2">
          {ship.name}
        </h3>
        
        <div className="text-sm md:text-lg opacity-90 font-bold uppercase tracking-widest bg-black/50 px-3 py-1 rounded-full backdrop-blur-md mb-6">
          {ship.fandom}
        </div>

        {showCount ? (
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center"
          >
            <span className="text-5xl md:text-7xl font-black text-yellow-400 drop-shadow-[0_4px_0_rgba(0,0,0,1)]">
              {ship.works.toLocaleString()}
            </span>
            <span className="text-lg font-bold uppercase tracking-wider">Works</span>
            
            {/* Result Feedback Icon */}
            {highlight && result && (
               <motion.div 
                 initial={{ scale: 0 }}
                 animate={{ scale: 1 }}
                 className={`mt-4 p-2 rounded-full border-4 border-white ${isCorrect ? 'bg-green-500' : 'bg-red-500'}`}
               >
                 {isCorrect ? <Check size={32} /> : <X size={32} />}
               </motion.div>
            )}
          </motion.div>
        ) : (
          <div className="space-y-4">
             <Button className="pointer-events-none bg-white text-black font-bold text-xl px-8 py-6 rounded-xl border-2 border-transparent shadow-lg group-hover:scale-110 transition-transform">
               Tap to Guess
             </Button>
          </div>
        )}
      </div>
    </div>
  );
}
