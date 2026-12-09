import "./App.css";
import React, { useState } from "react";
function App() {
  const [input,setInput] = useState("");
  const [text,setText] = useState("New Greeting Message")
  
  return (
    <div className="App">
      <div className="greeting-container">{text}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input id="greeting-message" type="text" onChange={(e)=>setInput(e.target.value)}/>
      </div>

      <div className="buttons">
        <button onClick={()=>setText(input)}>Update text</button>
      </div>
    </div>
  );
}

export default App;
