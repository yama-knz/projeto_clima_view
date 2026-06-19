export function setTheme(weatherCode, hour) {
    const body = document.body;

    body.classList.remove(
        "theme-sunny",
        "theme-cloudy",
        "theme-rainy",
        "theme-storm",
        "theme-night"
    );

    const isNight = hour >= 19 || hour <= 5;

    // 🌙 prioridade noite
    if (isNight) {
        body.classList.add("theme-night");
        return;
    }

    // 🌦️ clima (Open-Meteo simplificado)
    if (weatherCode === 0) {
        body.classList.add("theme-sunny");
    } else if (weatherCode <= 3) {
        body.classList.add("theme-cloudy");
    } else if (weatherCode <= 67) {
        body.classList.add("theme-rainy");
    } else {
        body.classList.add("theme-storm");
    }
}