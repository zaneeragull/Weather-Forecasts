"use client";
import { useState } from "react";
import {
  Sun,
  Cloud,
  CloudRain,
  Snowflake,
  CloudLightning,
  CloudFog,
  Thermometer,
} from "lucide-react"; // ✅ lightweight icon library

export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e?.preventDefault?.();
    setError("");
    setWeather(null);

    if (!city.trim()) {
      setError("⚠️ Please enter a city name.");
      return;
    }

    try {
      const res = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
      if (!res.ok) {
        if (res.status === 404) {
          setError("❌ City not found, please try again.");
        } else if (res.status === 401) {
          setError("❌ Invalid API key. Check your OpenWeather key.");
        } else {
          setError(`❌ Error ${res.status}`);
        }
        return;
      }
      const data = await res.json();
      setWeather(data);
    } catch {
      setError("❌ Network error. Please check your internet or server.");
    }
  };

  // 🔥 Pick weather icon based on description
  const getWeatherIcon = (description) => {
    if (!description) return <Thermometer size={48} />;
    description = description.toLowerCase();

    if (description.includes("sun") || description.includes("clear"))
      return <Sun size={48} className="text-yellow-400" />;
    if (description.includes("cloud"))
      return <Cloud size={48} className="text-gray-400" />;
    if (description.includes("rain"))
      return <CloudRain size={48} className="text-blue-500" />;
    if (description.includes("snow"))
      return <Snowflake size={48} className="text-cyan-300" />;
    if (description.includes("thunder"))
      return <CloudLightning size={48} className="text-yellow-600" />;
    if (description.includes("fog") || description.includes("mist"))
      return <CloudFog size={48} className="text-gray-300" />;

    return <Thermometer size={48} />;
  };

  // 🎨 Temperature-based styling
  const getTempColor = (temp) => {
    if (temp <= 10) return "text-blue-500"; // cold
    if (temp > 10 && temp <= 20) return "text-green-500"; // mild
    if (temp > 20 && temp <= 30) return "text-yellow-500"; // warm
    return "text-red-500"; // hot
  };

  return (
    <div className="rounded-2xl shadow-lg my-2.5 p-6 flex flex-col items-center justify-center mt-10 w-2xl m-auto bg-gradient-to-br bg-blue-300-h-150-w-150 bg-blue-400">
      <h1 className="text-3xl font-bold mb-6">🌤️ Weather Forecasts</h1>

      <form onSubmit={handleSearch} className="flex gap-2 w-full max-w-xl">
        <input
          className="border p-2 rounded flex-1"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 rounded"
          type="submit"
        >
          Search
        </button>
      </form>

      {error && <p className="text-red-600 mt-4">{error}</p>}

      {weather && (
        <div className="mt-8 p-6 w-xl rounded-2xl shadow-lg text-center ">
          <h2 className="text-2xl font-semibold">{weather.name}</h2>

          <div className="flex flex-col items-center mt-4">
            {getWeatherIcon(weather.weather?.[0]?.description)}
            <p className={`text-3xl font-bold mt-2 ${getTempColor(weather.main?.temp)}`}>
              🌡 {weather.main?.temp} °C
            </p>
            <p className="capitalize text-lg text-gray-700">
              {weather.weather?.[0]?.description}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
