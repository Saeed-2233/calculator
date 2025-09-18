import { useState } from "react";
import "./App.css";
import Calculator from "./Componenet/Calculator";

function App() {
  const [calVal, setCalVal] = useState("");
  return (
    <>
      <Calculator displayValue={calVal} setCalVal={setCalVal} />
    </>
  );
}

export default App;
