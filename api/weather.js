
export default async function handler(req, res) {
  const city = String(req.query.city || "Cairo").trim();

  if (!city || city.length > 100) {
    return res.status(400).json({ error: "Invalid city" });
  }

  try {
    const geoUrl = new URL(
      "https://geocoding-api.open-meteo.com/v1/search"
    );
    geoUrl.search = new URLSearchParams({
      name: city,
      count: "1",
      language: "en",
      format: "json"
    });

    const geoResponse = await fetch(geoUrl);
    if (!geoResponse.ok) throw new Error("Geocoding unavailable");

    const geo = await geoResponse.json();
    const place = geo.results?.[0];

    if (!place) {
      return res.status(404).json({ error: "City not found" });
    }

    const weatherUrl = new URL(
      "https://api.open-meteo.com/v1/forecast"
    );

    weatherUrl.search = new URLSearchParams({
      latitude: String(place.latitude),
      longitude: String(place.longitude),
      current: "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m",
      daily: "temperature_2m_max,temperature_2m_min,precipitation_probability_max",
      forecast_days: "7",
      timezone: "auto"
    });

    const weatherResponse = await fetch(weatherUrl);
    if (!weatherResponse.ok) throw new Error("Weather unavailable");

    const weather = await weatherResponse.json();

    return res.status(200).json({
      place: {
        name: place.name,
        country: place.country
      },
      weather
    });
  } catch (error) {
    return res.status(502).json({
      error: "Weather service temporarily unavailable"
    });
  }
}
