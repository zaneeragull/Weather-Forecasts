export default function WeatherCard({ weather }) {
  const iconUrl = `https://openweathermap.org/img/wn/${weather.weather?.[0]?.icon}@2x.png`;

  return (
    <div className="p-6 border rounded shadow text-center bg-white">
      <h2 className="text-2xl font-bold mb-2">{weather.name}</h2>
      <img src={iconUrl} alt="Weather Icon" className="mx-auto mb-4" />
      <p className="text-xl">🌡 {weather.main?.temp} °C</p>
      <p className="capitalize">{weather.weather?.[0]?.description}</p>
    </div>
  );
}
