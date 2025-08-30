import React, { useState } from "react";

function LoginPage() {
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginMessage, setLoginMessage] = useState("");

  const emailRegex = /\S+@\S+\.\S+/;

  function handleUsernameOrEmailChanges(event) {
    setUsernameOrEmail(event.target.value);
  }

  function handlePasswordChanges(event) {
    setPassword(event.target.value);
  }

function handleLoginButton() {
  if (usernameOrEmail === "" || password === "") {
    setLoginMessage("❗Please fill in all fields.");
  } else if (
    (usernameOrEmail === "Tobest240" || emailRegex.test(usernameOrEmail)) &&
    password === "toheeb"
  ) {
    setLoginMessage("✅Logging in...");
  } else {
    setLoginMessage("❌Incorrect username or password.");
  }
}

  

  return (
    <div className="loginpart">
      <h1 className="mylogin">LOGIN</h1>

      <p className="user">
        Username or Email:
        <input
          type="text"
          value={usernameOrEmail}
          onChange={handleUsernameOrEmailChanges}
          placeholder="username or email"
        />
      </p>

      <p className="pass">
        Password:
        <input
          type="password"
          value={password}
          onChange={handlePasswordChanges}
          placeholder="password"
        />
      </p>

      <button className="but" onClick={handleLoginButton}>
        Login
      </button>

      <p className="login-message">{loginMessage}</p>
    </div>
  );
}

export default LoginPage;
