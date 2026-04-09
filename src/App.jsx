import React, { useState } from "react";
import style from "./App.module.css";
import Input from "./Input";
import Button from "./Button";
function App() {
  let btnValue = [
    "1",
    "2",
    "3",
    "+",
    "4",
    "5",
    "6",
    "-",
    "7",
    "8",
    "9",
    "/",
    "0",
    "C",
    "=",
    "*",
    "X",
  ];

  const [shwVal, setShwVal] = useState("");

  const handleCalButton = (value) => {
    if (value === "C") {
      setShwVal("");
    } else if (value === "=") {
      setShwVal(`${eval(shwVal)}`);
    } else if (value === "X") {
      let newValue = shwVal.slice(0, -1);
      setShwVal(newValue);
    } else {
      let newShwVal = shwVal + value;
      setShwVal(newShwVal);
    }
  };

  return (
    <>
      <div className={style.CalContainer}>
        <Input shwVal={shwVal} />
        <Button btnValue={btnValue} calButton={handleCalButton} />
      </div>
    </>
  );
}

export default App;
