import { useState, useRef } from "react";

function App() {
  const id = useRef(null);
  const [number, setNumber] = useState(0);
  const [isCounting, setIsCounting] = useState(false);
  function handleDec() {
    setNumber((number) => number - 1);
  }
  function handleInc() {
    setNumber((number) => number + 1);
  }
  function handleStart() {
    setIsCounting(true);
    id.current = setInterval(function () {
      setNumber((number) => number + 1);
    }, 1000);
  }

  function handleReset() {
    setIsCounting(false);
    clearInterval(id.current);
    setNumber(0);
  }

  return (
    <>
      <div>
        <button onClick={handleDec} disabled={!isCounting}>
          -
        </button>
        <span>{number}</span>
        <button onClick={handleInc} disabled={!isCounting}>
          +
        </button>
      </div>
      <div>
        <button onClick={handleReset}>reset</button>
      </div>
      <div>
        <button onClick={handleStart}>start</button>
      </div>
    </>
  );
}

export default App;
