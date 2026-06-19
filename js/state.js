const loadJSON = (key, fallback) => {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
        return fallback;
    }
};

const state = {
    lastCity: localStorage.getItem("lastCity"),
    favorites: loadJSON("favs", []),
    history: loadJSON("history", []),
    unit: "celsius"
};

// FAVORITOS
export function addFavorite(city) {
    if (!state.favorites.includes(city)) {
        state.favorites.push(city);
        sync();
    }
}

export function removeFavorite(city) {
    state.favorites = state.favorites.filter(c => c !== city);
    sync();
}

export function toggleFavorite(city) {
    if (state.favorites.includes(city)) {
        removeFavorite(city);
    } else {
        addFavorite(city);
    }
}

export function getFavorites() {
    return state.favorites;
}

// HISTÓRICO
export function addHistory(city) {
    state.history.unshift(city);
    state.history = [...new Set(state.history)].slice(0, 5);
    sync();
}

export function getHistory() {
    return state.history;
}

// LAST CITY
export function setLastCity(city) {
    state.lastCity = city;
    localStorage.setItem("lastCity", city);
}

export function getLastCity() {
    return state.lastCity;
}

// UNIT
export function toggleUnit() {
    state.unit = state.unit === "celsius" ? "fahrenheit" : "celsius";
    return state.unit;
}

export function getUnit() {
    return state.unit;
}

function sync() {
    localStorage.setItem("favs", JSON.stringify(state.favorites));
    localStorage.setItem("history", JSON.stringify(state.history));
}