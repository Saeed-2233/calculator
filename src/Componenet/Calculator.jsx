import React from "react";

const Calculator = ({ displayValue, setCalVal }) => {
  let buttonName = [
    "C",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "=",
    "9",
    "0",
    ".",
  ];
  const handleClick = (buttonText) => {
    if (buttonText === "C") {
      setCalVal("");
    } else if (buttonText === "=") {
      const result = eval(displayValue);
      setCalVal(result);
    } else {
      const newDisplayVlaue = displayValue + buttonText;
      setCalVal(newDisplayVlaue);
    }
  };
  return (
    <div className="container">
      <div className="box">
        <input type="text" className="text" value={displayValue} readOnly />
        <div className="btn">
          {buttonName.map((button) => (
            <button
              key={button}
              className="btn1"
              onClick={() => handleClick(button)}
            >
              {button}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Calculator;
