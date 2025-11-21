function GameOver(props) {
  return (
    <>
      <h1>
        "У твоего слоника заболел живот и вместо того чтобы играть со своими
        друзьями он пошел к врачу. В следующий раз корми слона правильной пищей,
        чтобы слоник был здоров"
      </h1>
      <div style={{ fontSize: "200px" }}>🥲</div>
      <button
        onClick={() => {
          props.newGame();
        }}>
        "Но не расстраивайся. Давай сыграем еще раз"
      </button>
    </>
  );
}
export default GameOver;
