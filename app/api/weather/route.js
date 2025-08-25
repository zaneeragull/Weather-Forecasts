export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const city = searchParams.get("city");

    if (!city) {
      return new Response(
        JSON.stringify({ error: "City parameter is required" }),
        { status: 400 }
      );
    }

    // ✅ Check API key
    const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;
    if (!apiKey || apiKey.trim() === "") {
      return new Response(
        JSON.stringify({ error: "Server misconfigured: OPENWEATHER_KEY is missing or empty" }),
        { status: 500 }
      );
    }

    // ✅ Build OpenWeather API URL
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
      city
    )}&appid=${apiKey}&units=metric`;

    // ✅ Call OpenWeather API
    const res = await fetch(apiUrl);

    if (!res.ok) {
      const errorText = await res.text();
      return new Response(
        JSON.stringify({ error: `OpenWeather API error: ${errorText}` }),
        { status: res.status }
      );
    }

    const data = await res.json();

    // ✅ Success
    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Unexpected server error", details: err.message }),
      { status: 500 }
    );
  }
}
