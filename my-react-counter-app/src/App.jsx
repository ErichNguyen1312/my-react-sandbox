import { useState } from "react";
import "./styles.css";

function App() {
  return (
    <>
      {/* <Counter /> */}
      <CounterV2 />
    </>
  );
}

function Counter() {
  const [step, setStep] = useState(0);
  const [count, setCount] = useState(step);
  let today = new Date();
  today.setDate(today.getDate() + count);
  console.log(today.toDateString());

  return (
    <>
      <h1>Test Counter</h1>
      <button onClick={() => setStep((step) => step - 1)}> - </button>
      <span>Step: {step}</span>
      <button onClick={() => setStep((step) => step + 1)}> + </button>
      <br />
      <button onClick={() => setCount(step > 0 ? count - step : count - 1)}>
        {" "}
        -{" "}
      </button>
      <span>Count: {count}</span>
      <button onClick={() => setCount(step > 0 ? count + step : count + 1)}>
        {" "}
        +{" "}
      </button>
      <br />
      <p>
        <span>
          {" "}
          {count === 0
            ? "Today is: "
            : count > 0
              ? `${count} days from today is: `
              : `${Math.abs(count)} days ago was: `}
        </span>
        <span>{today.toDateString()}</span>
      </p>
    </>
  );
}

function CounterV2() {
  const [step, setStep] = useState(0);
  const [count, setCount] = useState(0);
  let today = new Date();
  today.setDate(today.getDate() + count);

  return (
    <>
      <h1>Test Counter V2</h1>
      <input
        type="range"
        value={step}
        min="0"
        max="10"
        onInput={(e) => {
          setStep(+e.target.value);
        }}
      />
      <span>Step: {step}</span>

      <br />

      <button onClick={() => setCount(step > 0 ? count - step : count - 1)}>
        {" "}
        -{" "}
      </button>
      <input
        value={count}
        onChange={(e) => {
          setCount(+e.target.value);
        }}
      />
      <button onClick={() => setCount(step > 0 ? count + step : count + 1)}>
        {" "}
        +{" "}
      </button>
      <br />
      <p>
        <span>
          {" "}
          {count === 0
            ? "Today is: "
            : count > 0
              ? `${count} days from today is: `
              : `${Math.abs(count)} days ago was: `}
        </span>
        <span>{today.toDateString()}</span>
      </p>
    </>
  );
}

export default App;
