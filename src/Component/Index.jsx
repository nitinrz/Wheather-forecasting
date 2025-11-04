import axios from "axios";
import React, { useState } from "react";

const Index = () => {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);

  const fetchWeather = async () => {
    try {
      const response = await axios.get(
        `https://api.weatherapi.com/v1/current.json?key=0eb54a7dd2194cfbb78121758250411&q=${city}`
      );
      setWeatherData(response.data);
    } catch (error) {
      console.log("Error fetching weather data", error);
    }
  };

  const submitHandler = (e) => {
    e.preventDefault();
    fetchWeather();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-300 p-6">
      <form
        onSubmit={submitHandler}
        className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8 text-center"
      >
        <h1 className="text-2xl font-semibold text-gray-800 mb-6">
          Weather Forecast
        </h1>

        <div className="flex gap-2 mb-8">
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            type="text"
            placeholder="Enter city name..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
          <button className="bg-sky-500 text-white px-4 py-2 rounded-lg hover:bg-sky-600 transition">
            Get Weather
          </button>
        </div>

        {weatherData && weatherData.location ? (
          <div className="bg-sky-50 rounded-xl p-6 text-gray-700">
            <h2 className="text-xl font-semibold">
              {weatherData.location.name}
            </h2>
            <p className="text-4xl font-bold mt-2">
              {weatherData.current.temp_c}°C
            </p>
            <p className="text-sm text-gray-500 mt-1">
              {weatherData.current.condition.text}
            </p>

            <div className="flex justify-center gap-6 mt-4 text-sm">
              <div>
                <p className="font-medium">Humidity</p>
                <p>{weatherData.current.humidity}%</p>
              </div>
              <div>
                <p className="font-medium">Wind</p>
                <p>{weatherData.current.wind_kph} km/h</p>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-gray-500">Enter a city to get the weather data.</p>
        )}
      </form>
    </div>
  );
};

export default Index;
