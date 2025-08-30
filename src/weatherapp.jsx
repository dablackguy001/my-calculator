import React, { useState } from "react";

function WeatherApp() {
  const [city, setCity] = useState("Lagos");  
  const [weatherdata, setWeatherdata] = useState(null);

  function handlecitychange(event) {
    setCity(event.target.value);
  }

  const handleclick = () => {
    if (city === "Lagos") {
      setWeatherdata({
        Name: "Lagos, Nigeria",
        Temperature: "29°C",
        Wind: "15 km/h",
        Condition: "Cloudy",
      });
    } else if (city === "Accra") {
      setWeatherdata({
        Name: "Accra, Ghana",
        Temperature: "30°C",
        Wind: "10 km/h",
        Condition: "Sunny",
      });
    }
  };

  return (
    <div>
      <h1>MY WEATHER APP</h1>
      <label>Select a city</label><br />
      <select value={city} onChange={handlecitychange}>
        <option value="Lagos">Lagos</option>
        <option value="Accra">Accra</option>
      </select>

      <br /><br />
      <button onClick={handleclick}>Show Weather</button>

      {weatherdata && (
        <div style={{ marginTop: "20px" }}>
          <h2> {weatherdata.Name}</h2>
          <p> Temperature: {weatherdata.Temperature}</p>
          <p> Wind: {weatherdata.Wind}</p>
          <p> Condition: {weatherdata.Condition}</p>
        </div>
      )}
    </div>
  );
}

export default WeatherApp;
