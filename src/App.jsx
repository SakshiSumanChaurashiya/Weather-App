import { useState } from "react";
function App() {
  const [city, setCity] = useState("");
  const [Weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "278b3d6a32a2c1f655f6e1231dc66de7";
  const getWeather = async () => {
    if (city === "") {
      setError("please enter city name");
      return;
    }
    try {
      setError("");
      const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error("City not found");
      }
      setWeather(data);
    } catch (err) {
      setError(err.message);
    }
  };
  return (
    <div>
      <h1>Weather App</h1>
      <input
      type="text"
      placeholder="Enter city name"
      value={city}
      onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>
        Search
      </button>

      {error && <p>{error}</p>}
      {Weather && (
        <div>
          <h2>{Weather.name}</h2>
          <h1>{Weather.main.term}Degree C</h1>
          <p>{Weather.Weather[0].description}</p>
          <p>Humidity: {Weather.main.humidity}%</p>
          <p>Wind Speed: {Weather.wind.speed} m/s</p>
      </div>  
      )}
    </div>
  );
}
export default App;


