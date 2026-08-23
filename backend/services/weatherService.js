async function getCoordinates(destination) {
  const url =
  `https://geocoding-api.open-meteo.com/v1/search` +
  `?name=${encodeURIComponent(destination)}` +
  `&count=10` +
  `&language=en` +
  `&format=json`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Geocoding request failed");
  }

  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error(
      `Destination "${destination}" could not be found`
    );
  }

  const location =
  data.results.find(
    (result) => result.country_code === "IN"
   ) || data.results[0]; 

  return {
    name: location.name,
    country: location.country,
    countryCode: location.country_code,
    latitude: location.latitude,
    longitude: location.longitude,
    timezone: location.timezone,
    elevation: location.elevation,
  };
}


async function getWeather(latitude, longitude, duration) {
  const requestedDays = Number.parseInt(duration, 10) || 4;

  const forecastDays = Math.min(
    Math.max(requestedDays, 1),
    16
  );

  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${latitude}` +
    `&longitude=${longitude}` +
    `&daily=` +
    `weather_code,` +
    `temperature_2m_max,` +
    `temperature_2m_min,` +
    `precipitation_probability_max,` +
    `precipitation_sum,` +
    `wind_speed_10m_max` +
    `&forecast_days=${forecastDays}` +
    `&timezone=auto`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Weather request failed");
  }

  const data = await response.json();

  return data.daily.time.map((date, index) => ({
    date,

    weatherCode:
      data.daily.weather_code[index],

    temperature: {
      max:
        data.daily.temperature_2m_max[index],

      min:
        data.daily.temperature_2m_min[index],

      unit: "°C",
    },

    precipitationProbability:
      data.daily
        .precipitation_probability_max[index],

    precipitation:
      data.daily.precipitation_sum[index],

    windSpeed:
      data.daily.wind_speed_10m_max[index],

    source: "open-meteo",
  }));
}


async function getWeatherForDestination(
  destination,
  duration
) {
  const location =
    await getCoordinates(destination);

  const forecast =
    await getWeather(
      location.latitude,
      location.longitude,
      duration
    );

  return {
    location,
    forecast,
  };
}


module.exports = {
  getCoordinates,
  getWeather,
  getWeatherForDestination,
};