import React, { useState } from "react";

function Myform() {
  const [firstname, setFirstname] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [phonenumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [terms, setTerms] = useState(false); 

  const handleButton = () => {
    
    if (!firstname || !surname || !email || !phonenumber || !password || !terms) {
      alert("Please fill in all fields and agree to the terms.");
      return;
    }

    
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }
    alert("Form submitted successfully!");
  };

  return (
    <div>
      <h1>MY PERSONAL FORM</h1>

      <p>Firstname:</p>
      <input
        type="text"
        value={firstname}
        onChange={(e) => setFirstname(e.target.value)}
      />

      <p>Surname:</p>
      <input
        type="text"
        value={surname}
        onChange={(e) => setSurname(e.target.value)}
      />

      <p>Email:</p>
      <input 
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <p>Phone Number:</p>
      <input
        type="tel"
        value={phonenumber}
        onChange={(e) => setPhoneNumber(e.target.value)}
      />

      <p>Password:</p>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />
      <label>
        <input
          type="checkbox"
          checked={terms}
          onChange={(e) => setTerms(e.target.checked)}
        />
        I agree to Terms and Conditions
      </label>

      <br />
      <button onClick={handleButton}>Submit</button>
       
    </div>
  );
}

export default Myform;
