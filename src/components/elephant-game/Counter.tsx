import { useState } from "react";

function Counter(props) {
  const [value, setValue] = useState(0);

  return (
    <>
      <h1>Нажми на кнопку 5 раз, чтобы увидеть слона</h1>

      <button
        onClick={() => {
          setValue(value + 1);

          if (value === 5 && props.onFinich) {
            props.onFinich();
          }
        }}>
        + {value}
      </button>
    </>
  );
}
export default Counter;
