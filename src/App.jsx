import { useState } from 'react'
import "./App.css";
function App() {
  const [value, setValue] = useState("")


  const handleClick = (val) => {
    setValue(value + val)
  }
  const clear = () => {
    setValue("")
  }
  const calculate = () => {
    try {
      setValue(eval(value).toString())
    } catch {
      setValue("error")
    }
  }
  return (
    <>

      <div className="container">
        <div className="calculator">
          <h2>Calculator</h2>
          <input className="display" value={value} readOnly />
          <div className="buttons">
            <button onClick={() => handleClick("7")}>7</button>
            <button onClick={() => handleClick("8")}>8</button>
            <button onClick={() => handleClick("9")}>9</button>
            <button className="op" onClick={() => handleClick("/")}>/</button>
            <button onClick={() => handleClick("4")}>4</button>
            <button onClick={() => handleClick("5")}>5</button>
            <button onClick={() => handleClick("6")}>6</button>
            <button className="op" onClick={() => handleClick("*")}>*</button>
            <button onClick={() => handleClick("1")}>1</button>
            <button onClick={() => handleClick("2")}>2</button>
            <button onClick={() => handleClick("3")}>3</button>
            <button className="op" onClick={() => handleClick("-")}>-</button>
            <button className="clear" onClick={clear}>C</button>
            <button onClick={() => handleClick("0")}>0</button>
            <button className="equal" onClick={calculate}>=</button>
            <button className="op" onClick={() => handleClick("+")}>+</button>
          </div>


        </div>
      </div>
    </>
  )
}

export default App
