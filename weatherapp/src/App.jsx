import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "33048641a4f26f4d4309eeee310c4e79";

  const getWeather = async () => {
    if (!city) return;

    setLoading(true);
    setError("");
    setData(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!res.ok) throw new Error("City not found");

      const result = await res.json();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h1>🌤️ Weather App</h1>

        <div className="search">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={getWeather}>Search</button>
        </div>

        {loading && <div className="loader"></div>}

        {error && <p className="error">{error}</p>}

        {data && (
          <div className="weather">
            <h2>{data.name}</h2>
            <p className="temp">{data.main.temp}°C</p>
            <p>💧 Humidity: {data.main.humidity}%</p>
            <p>☁ {data.weather[0].description}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;


