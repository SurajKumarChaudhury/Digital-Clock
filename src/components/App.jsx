import React, { useState } from "react";
import Footer from "./Footer.jsx";

//challenge-1
/*function App() {
  const now = new Date().toLocaleTimeString();

  const [time, setTime] = useState(now);

  function updateTime() {
    const newTime = new Date().toLocaleTimeString();
    setTime(newTime);
  }*/

  function App() {
  setInterval(updateTime, 1000);

  const now = new Date().toLocaleTimeString();

  const [time, setTime] = useState(now);

  function updateTime() {
    const newTime = new Date().toLocaleTimeString();
    setTime(newTime);
  }

  return (
    <>
    <div className="container">
      <h1>{time}</h1>
      <button onClick={updateTime}> DIGITAL CLOCK</button>
    </div>
    <div className="quote">
    <br /><br />
    “People like us, who believe in physics, know that the distinction between past, present 
    and future is only a stubbornly persistent illusion.”
    <p id="author">— Albert Einstein</p>
    </div>
    <Footer></Footer>
    </>
  );
}

export default App;
