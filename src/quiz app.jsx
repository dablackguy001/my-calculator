import React, { useState } from "react";

function Quiz() {
  const [q1, setQ1] = useState("");
 const[q2, setQ2]=useState("")
  const[q3, setQ3]=useState("")
  const[q4, setQ4]=useState("")
 const[score,setscore]=useState("0")

  function handleq1change(event){
    setQ1(event.target.value);
  }
    function handleq2change(event){
    setQ2(event.target.value);
    
}
 function handleq3change(event){
    setQ3(event.target.value);
}
function handleq4change(event){
    setQ4(event.target.value);
}
 function handleSubmit() {
    let tempScore = 0;

    if (q1 === "Paris") tempScore += 1;
    if (q2 === "Javascript") tempScore += 1;
    if (q3 === "Mars") tempScore += 1;
     if (q4 === "100°C") tempScore += 1;
 setscore(tempScore);
  }
 



  return (
    <div className="divi">
      <h1>MY QUIZ APP</h1>

      <h2>Question 1</h2>
      <p>What is the capital of France?</p>

      <label>
        <input 
          type="radio"
          name="q1"
          value="Berlin"
          checked={q1 === "Berlin"}
          onChange={handleq1change}
        />
        Berlin <br />
      </label>
       <label>
        <input
          type="radio"
          name="q1"
          value="Madrid"
          checked={q1 === "Madrid"}
          onChange={ handleq1change} />Madrid <br />
        <input
          type="radio"
          name="q1"
          value="Paris"
          checked={q1 === "Paris"}
          onChange={handleq1change}
        />
        Paris
        
      </label>
      <h2>Question 2</h2>
      <p>Which language is used for web apps along with HTML and CSS?</p>

      <label>
        <input
          type="radio"
          name="q2"
          value="python"
          checked={q2 === "python"}
          onChange={handleq2change}
        />
        python <br />
      </label>
       <label>
        <input
          type="radio"
          name="q2"
          value="C++"
          checked={q2 === "C++"}
          onChange={ handleq2change} />C++<br />
        <input
          type="radio"
          name="q2"
          value="Javascript"
          checked={q2 === "Javascript"}
          onChange={handleq2change}
        />
        Javascript
      </label>
      
         <h2>Question 3</h2>
      <p>Which planet is known as the Red Planet?</p>

      <label>
        <input
          type="radio"
          name="q3"
          value="Jupiter"
          checked={q3 === "Jupiter"}
          onChange={handleq3change}
        />
        Jupiter<br />
      </label>
       <label>
        <input
          type="radio"
          name="q3"
          value="Venus"
          checked={q3 === "Venus"}
          onChange={ handleq3change} />
          venus<br />
        <input
          type="radio"
          name="q3"
          value="Mars"
          checked={q3 === "Mars"}
          onChange={handleq3change}
        />
        Mars <br /> <br />
      </label>
 <h2>Question 4</h2>
 <p>What is the boiling point of water at sea level?</p>

      <label>
        <input
          type="radio"
          name="q4"
          value="90°C"
          checked={q4 === "90°C"}
          onChange={handleq4change}
        /> 90°C
        <br />
      </label>
       <label>
        <input
          type="radio"
          name="q4"
          value="110°C"
          checked={q4 === "110°C"}
          onChange={ handleq4change} />110°C

<br />
        <input
          type="radio"
          name="q4"
          value="100°C"
          checked={q4 === "100°C"}
          onChange={handleq4change}
        />
        100°C <br /><br />
      </label>
      

      <button onClick={handleSubmit}>
        Submit</button>
        {score !== null && (
        <h3>Your score: {score} / 4</h3>
      )}
      
</div>

)
};

export default Quiz

