import { useState } from "react";

import Counter from "./Counter.tsx";
import Elephant from "./Elephant.tsx";
import Congratulations from "./Congratulations.tsx";
import GameOver from "./GameOver.tsx";

function Game() {
  const [activePage, setActivePage] = useState("counter");

  const handleFinish = () => {
    setActivePage("elephant");
  };
  const handleNewGame = () => {
    setActivePage("counter");
  };
  const handleCongratulations = () => {
    setActivePage("congratulations");
  };
  const handleGameOver = () => {
    setActivePage("GameOver");
  };

  return (
    <>
      {activePage === "counter" && <Counter onFinich={handleFinish} />}
      {activePage === "elephant" && (
        <Elephant
          congratulations={handleCongratulations}
          gameOver={handleGameOver}
        />
      )}
      {activePage === "congratulations" && (
        <Congratulations newGame={handleNewGame} />
      )}
      {activePage === "GameOver" && <GameOver newGame={handleNewGame} />}
    </>
  );
}
export default Game;
