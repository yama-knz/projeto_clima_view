import { getCityCoordinates, getWeather } from "./api.js";
import { setTheme } from "./theme.js";
import { getRecommendation } from "./recommendations.js";

import {
    addHistory,
    getFavorites,
    toggleFavorite,
    setLastCity,
    getHistory
} from "./state.js";

import { renderFavorites } from "./ui.js";

// ELEMENTS
const input = document.getElementById("cityInput");
const btn = document.getElementById("searchBtn");
const geoBtn = document.getElementById("geoBtn");
const loading = document.getElementById("loading");

const weatherCard = document.getElementById("weatherCard");
const recommendationCard = document.getElementById("recommendationCard");

const historyList = document.getElementById("historyList");
const favBtn = document.getElementById("favBtn");

// FIELDS
const cityNameEl = document.getElementById("cityName");
const countryNameEl = document.getElementById("countryName");
const temperatureEl = document.getElementById("temperature");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const feelsLikeEl = document.getElementById("feelsLike");
const recommendationTextEl = document.getElementById("recommendationText");
const weatherEmojiEl = document.getElementById("weatherEmoji");
const weatherDescriptionEl = document.getElementById("weatherDescription");

// STATE
let currentCity = null;

// INIT
renderFavoritesUI();
renderHistoryUI();

// EVENTS
btn.addEventListener("click", () => searchWeather(input.value.trim()));

input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") searchWeather(input.value.trim());
});

geoBtn.addEventListener("click", getLocationWeather);

favBtn.addEventListener("click", () => {
    if (!currentCity) return;

    toggleFavorite(currentCity);
    renderFavoritesUI();
    updateFavoriteButton();
});

// SEARCH
async function searchWeather(city) {
    if (!city) return alert("Digite uma cidade.");

    try {
        setLoading(true);

        const cityData = await getCityCoordinates(city);
        const weather = await getWeather(cityData.latitude, cityData.longitude);

        setLastCity(cityData.name);
        addHistory(cityData.name);

        currentCity = cityData.name;

        updateUI(cityData, weather);

    } catch (err) {
        alert(err.message);
    } finally {
        setLoading(false);
    }
}

// GEO
function getLocationWeather() {
    if (!navigator.geolocation) return useIPLocation();

    navigator.geolocation.getCurrentPosition(
        async (pos) => {
            try {
                setLoading(true);

                const weather = await getWeather(
                    pos.coords.latitude,
                    pos.coords.longitude
                );

                currentCity = "Sua localização";

                updateUI(
                    { name: "Sua localização", country: "" },
                    weather
                );

            } finally {
                setLoading(false);
            }
        },
        useIPLocation
    );
}

// IP fallback
async function useIPLocation() {
    try {
        setLoading(true);

        const res = await fetch("https://ipapi.co/json/");
        const data = await res.json();

        const weather = await getWeather(data.latitude, data.longitude);

        currentCity = data.city || null;

        updateUI(
            { name: data.city || "Sua localização", country: data.country_name || "" },
            weather
        );

    } finally {
        setLoading(false);
    }
}

// UI
function updateUI(cityData, weather) {
    const temp = weather.current.temperature_2m;
    const feelsLike = weather.current.apparent_temperature;

    setTheme(weather.current.weather_code, new Date().getHours());

    weatherCard.classList.remove("hidden");
    recommendationCard.classList.remove("hidden");

    cityNameEl.textContent = cityData.name;
    countryNameEl.textContent = cityData.country || "";

    temperatureEl.textContent = Math.round(temp);
    humidityEl.textContent = `${weather.current.relative_humidity_2m}%`;
    windEl.textContent = `${weather.current.wind_speed_10m} km/h`;
    feelsLikeEl.textContent = Math.round(feelsLike);

    weatherEmojiEl.textContent = getEmoji(weather.current.weather_code);
    weatherDescriptionEl.textContent = getDescription(weather.current.weather_code);

    recommendationTextEl.textContent = getRecommendation(temp);

    renderFavoritesUI();
    renderHistoryUI();
    updateFavoriteButton();
}

// FAVORITES
function renderFavoritesUI() {
    renderFavorites(
        document.getElementById("favoritesList"),
        getFavorites(),
        searchWeather
    );
}

// HISTORY
function renderHistoryUI() {
    const history = getHistory();

    historyList.innerHTML = history.map(city => `
        <button class="history-item">${city}</button>
    `).join("");

    historyList.querySelectorAll(".history-item").forEach(btn => {
        btn.addEventListener("click", () => {
            searchWeather(btn.textContent);
        });
    });
}

// FAVORITE UI
function updateFavoriteButton() {
    const favs = getFavorites();
    const isFav = currentCity ? favs.includes(currentCity) : false;

    favBtn.textContent = isFav ? "⭐ Remover favorito" : "⭐ Favoritar";
}

// LOADING
function setLoading(state) {
    loading.classList.toggle("hidden", !state);
    btn.disabled = state;
    geoBtn.disabled = state;

    btn.textContent = state ? "Buscando..." : "Buscar";
}

// HELPERS
function getEmoji(code) {
    if (code === 0) return "☀️";
    if (code <= 3) return "🌤️";
    if (code <= 67) return "🌧️";
    return "⛈️";
}

function getDescription(code) {
    if (code === 0) return "Céu limpo";
    if (code <= 3) return "Parcialmente nublado";
    if (code <= 45) return "Neblina";
    if (code <= 67) return "Chuva";
    if (code <= 99) return "Tempestade";
    return "Condição variável";
}