export default function About() {
  return (
    <div className=" p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-4">About Weather App</h1>
      <p className="text-lg text-center max-w-2xl">
        The Weather App provides real-time weather updates for cities around the world.
        Powered by the OpenWeather API, it delivers accurate temperature, weather conditions,
        and forecasts to help you plan your day.
      </p>
      <p className="text-lg text-center max-w-2xl mt-4">
        This app is designed to be simple, fast, and user-friendly. Whether you are planning a trip
        or just curious about the weather, we have got you covered!
      </p>
    </div>
  );
}
