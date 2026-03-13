import React, { useState } from "react";
import "./App.css";

function App() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const fetchWeather = async () => {
    const response = await fetch(`https://wttr.in/${city}?format=j1`);
    const data = await response.json();
    const current = data.current_condition[0];

    setWeather({
      temp: current.temp_C,
      condition: current.weatherDesc[0].value,
    });
  };

  return (
    <div className="container">

      <h1>Weather App</h1>

      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={fetchWeather}>
        Search
      </button>

      {weather && (
        <div>
          <p>Temperature: {weather.temp}°C</p>
          <p>{weather.condition}</p>
        </div>
      )}

    </div>
  );
}

export default App;