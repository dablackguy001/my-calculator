import { useState } from "react";

function Mycalculator() {
  const [figure, setFigure] = useState(0);
  const [storedValue, setStoredValue] = useState(null);
  const [operator, setOperator] = useState(null);

  

  const handleEquals = () => {
    let result = figure;

    if (operator === "+") {
      result = storedValue + figure;
    } else if (operator === "-") {
      result = storedValue - figure;
    } else if (operator === "*") {
      result = storedValue * figure;
    } else if (operator === "/") {
      result = storedValue / figure;
    } else if (operator === "%") {
      result = storedValue / 100;
    } else if (operator === "sin") {
      const radians = storedValue * (Math.PI / 180);
      result = Math.sin(radians);
    }else if (operator === "cos") {
      const radians = storedValue * (Math.PI / 180);
      result = Math.cos(radians);
    }else if (operator === "tan") {
      const radians = storedValue * (Math.PI / 180);
        result = Math.tan(radians);
    }else if(operator==="square"){
        result=(storedValue*storedValue)
    };



    setFigure(Number(result.toFixed(6))); 
    setStoredValue(null);
    setOperator(null);
  };

  const handleAdd = () => {
    setStoredValue(figure);
    setOperator("+");
    setFigure(0);
  };

  const handleMinus = () => {
    setStoredValue(figure);
    setOperator("-");
    setFigure(0);
  };

  const handleMultiply = () => {
    setStoredValue(figure);
    setOperator("*");
    setFigure(0);
  };

  const handleDivision = () => {
    setStoredValue(figure);
    setOperator("/");
    setFigure(0);
  };

  const handlePercent = () => {
    setStoredValue(figure);
    setOperator("%");
    setFigure(0);
  };

  const handleSine = () => {
    setStoredValue(figure);
    setOperator("sin");
    setFigure(0);
    
  };
   const handlecos = () => {
    setStoredValue(figure);
    setOperator("cos");
    setFigure(0);
   };

   
  const appendDigit = (digit) => {
    setFigure((prev) => Number(String(prev) + digit));
  };
 
  const handletan = () => {
    setStoredValue(figure);
    setOperator("tan");
    setFigure(0);
   };
   const handlesquare = () => {
    setStoredValue(figure);
    setOperator("square");
    setFigure(0);
   };

  const reset = () => {
    setFigure(0);
    setStoredValue(null);
    setOperator(null);
  };

  return (
    
    <div className="calculator">
      <input
        type="number"
        value={figure}
        onChange={(e) => (e.target.value)}
      />
      <br />
      <div className="button-grid">
        
        <button onClick={() => appendDigit(1)}>1</button>
        <button onClick={() => appendDigit(2)}>2</button>
        <button onClick={() => appendDigit(3)}>3</button>
        
        <button onClick={() => appendDigit(4)}>4</button>
        <button onClick={() => appendDigit(5)}>5</button>
        <button onClick={() => appendDigit(6)}>6</button>
        
        <button onClick={() => appendDigit(7)}>7</button>
        <button onClick={() => appendDigit(8)}>8</button>
        <button onClick={() => appendDigit(9)}>9</button>
        
        <button onClick={() => appendDigit(0)}>0</button>
        <button onClick={reset}>Reset</button>
        
        <button onClick={handleMinus}>-</button>
        <button onClick={handleAdd}>+</button>
        <button onClick={handleSine}>sin</button>
        <button onClick={handlecos}>cos</button>
         <button onClick={handletan}>Tan</button>
         <button onClick={handlesquare}>x²</button>
        
        <button onClick={handlePercent}>%</button>
        
        <button onClick={handleDivision}>/</button>
        <button onClick={handleMultiply}>*</button>
        <button onClick={handleEquals}>=</button>
      </div>
    </div>
  );
}

export default Mycalculator;
