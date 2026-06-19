const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

export async function getCityCoordinates(city) {
    const url = `${GEO_URL}?name=${encodeURIComponent(city)}&count=1&language=pt&format=json`;

    const res = await fetch(url);
    const data = await res.json();

    if (!data.results?.length) {
        throw new Error("Cidade não encontrada");
    }

    return data.results[0];
}

export async function getWeather(lat, lon) {
    const url = `${WEATHER_URL}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,apparent_temperature,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`;

    const res = await fetch(url);
    const data = await res.json();

    if (!data.current) {
        throw new Error("Erro ao buscar clima");
    }

    return data;
}