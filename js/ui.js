export function renderFavorites(listEl, favorites, onClick) {
    listEl.innerHTML = favorites.map(city => `
        <button class="fav-item">${city}</button>
    `).join("");

    listEl.querySelectorAll(".fav-item").forEach(btn => {
        btn.addEventListener("click", () => onClick(btn.textContent));
    });
}