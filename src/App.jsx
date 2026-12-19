import { useState } from 'react'

import './App.css'

function App() {

  const [current, setCurrent] = useState("");
  const [stored, setStored] = useState("");
  const [operator, setOperator] = useState("");
  const [flag, setFlag] = useState(false);

  function nextAction(operator) {
    if(flag){return}
    setStored(current);
    setCurrent("");
    setOperator(operator);

  }

  function eq() {
    setFlag(true);
    const num1 = parseInt(stored);
    const num2 = parseInt(current);
    switch (operator) {
      case "+":
        setCurrent(num1 + num2);
        break;

      case "-":
        setCurrent(num1 - num2);
        break;
      case "*":
        setCurrent(num1 * num2);
        break;
      case "/":
        setCurrent(num1 / num2);
        break;
      default:
        setCurrent("");

    }

  }

  function setC() {
    setCurrent("");
    setStored("");
    setOperator("");
    setFlag(false);
  }




  return (

    <div className="something">
      <div className="texts">

        <h1>Calculator</h1>
        <p>Created by Keshav</p>


      </div>

      <div class="calculator">
        <div class="output">

          <span className="result">{current}</span>



        </div>
        <div class="buttons">
          <button className="1" onClick={() => flag == false ? setCurrent(current + "1"): setCurrent(current)}>1</button>
          <button className="2" onClick={() => flag == false ? setCurrent(current + "2"): setCurrent(current)}>2</button>
          <button className="3" onClick={() => flag == false ? setCurrent(current + "3"): setCurrent(current)}>3</button>
          <button className="+" onClick={() => nextAction("+")}>+</button>
          <button className="4" onClick={() => flag == false ? setCurrent(current + "4"): setCurrent(current)}>4</button>
          <button className="5" onClick={() => flag == false ? setCurrent(current + "5"): setCurrent(current)}>5</button>
          <button className="6" onClick={() => flag == false ? setCurrent(current + "6"): setCurrent(current)}>6</button>
          <button className="-" onClick={() => nextAction("-")}>-</button>
          <button className="7" onClick={() => flag == false ? setCurrent(current + "7"): setCurrent(current)}>7</button>
          <button className="8" onClick={() => flag == false ? setCurrent(current + "8"): setCurrent(current)}>8</button>
          <button className="9" onClick={() => flag == false ? setCurrent(current + "9"): setCurrent(current)}>9</button>
          <button className="*" onClick={() => nextAction("*")}>*</button>
          <button className="C" onClick={() => setC()}>C</button>
          <button className="0" onClick={() => flag == false ? setCurrent(current + "0"): setCurrent(current)}>0</button>
          <button className="eq" onClick={() => eq()}>=</button>
          <button onClick={() => nextAction("/")}>/</button>
        </div>
      </div>



    </div>
  )
}


export default App
