function Congratulations(props) {
  return (
    <>
      <h1>
        " 🎉 Поздравляю! Твой слон наелся здоровой пищи и с улыбкой побежал
        играть с другими слонами 🎉 "
      </h1>
      <div style={{ fontSize: "200px" }}>😊</div>
      <button
        onClick={() => {
          props.newGame();
        }}>
        "Давай сыграем еще раз и покормим другого слона"
      </button>
    </>
  );
}
export default Congratulations;
