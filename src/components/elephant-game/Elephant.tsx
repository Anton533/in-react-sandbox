import { useState } from "react";

function Elephant(props) {
  const [size, setSize] = useState(300);

  const handleFeedHealthyFood = () => {
    setSize(size + 20);
    if (size === 360) {
      props.congratulations();
    }
  };
  const handleFeedJunkFood = () => {
    setSize(size - 20);
    if (size === 260) {
      props.gameOver();
    }
  };

  return (
    <>
      <div style={{ fontSize: size }}>🐘</div>
      <div>
        <h1>Покорми слона</h1>
        <button onClick={handleFeedHealthyFood}>
          Кормить слона полезной едой 🥬🍉🍌
        </button>
        <br />
        <button onClick={handleFeedJunkFood}>
          Кормить слона вредной едой 🍔🍬🍕
        </button>
      </div>
    </>
  );
}
export default Elephant;
