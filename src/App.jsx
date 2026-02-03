import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const API_KEYS = [
    "e0fe1cb2fd8db5654a4a33dfeb97618e",
    "c735570a440e4c8bc39128890152d00f",
    "2188f527622f9ea7c9532c939c2f69ff",
    "d8869cac2bc0d50c7886b239512c9b88",
    "d8869cac2bc0d50c7886b239512c9b88",
    "e6efa2fabdc522f1f1f98e31e28324fa",
    "857849eeeb122de981ceb60298bfe095",
    "765d471afc6c40006e236ad77bfab089",
    "e1e430be979e19a2df2c067be2d9b3bb"
  ];
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchWeather(cityName) {
    setLoading(true);
    setError("");
    setWeather(null);

    for (let i = 0; i < API_KEYS.length; i++) {
      try {
        const res = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEYS[i]}&units=metric`
        );
        setWeather(res.data);
        setLoading(false);
        return;
      } catch (err) {
        // Try next key
        if (i === API_KEYS.length - 1) {
          setError("City not found or all API keys failed.");
        }
      }
    }
    setLoading(false);
  }

  useEffect(() => {
    if (city) fetchWeather(city);
    // eslint-disable-next-line
  }, [city]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) setCity(input.trim());
  };
  const handleChange = (e) => {
    setInput(e.target.value);
  };

  return (
    <div className="app">
      <h1>Weather App</h1>
      <form onSubmit={handleSubmit} autoComplete="off">
        <input
          type="text"
          value={input}
          onChange={handleChange}
          placeholder="Enter city name"
          autoFocus
        />
        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Get Weather"}
        </button>
      </form>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p style={{ marginTop: "2rem", color: "#fff", fontWeight: 500 }}>{error}</p>
      ) : weather ? (
        <div className="weather-info">
          <img
            className="weather-icon"
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
            alt={weather.weather[0].description}
          />
          <h2>{weather.name}</h2>
          <p>
            <span style={{ fontSize: "2rem", fontWeight: "bold" }}>
              {Math.round(weather.main.temp)}°C
            </span>
          </p>
          <p>
            <span style={{ textTransform: "capitalize" }}>
              {weather.weather[0].description}
            </span>
          </p>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Wind: {weather.wind.speed} m/s</p>
        </div>
      ) : (
        <p style={{ marginTop: "2rem", color: "#fff", fontWeight: 500 }}>
          No data found
        </p>
      )}
    </div>
  );
}

export default App;