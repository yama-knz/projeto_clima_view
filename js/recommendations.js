export function getRecommendation(temp) {
    if (temp >= 32) {
        return "🔥 Muito calor! Use roupas leves, evite exposição direta ao sol e mantenha hidratação.";
    }

    if (temp >= 25) {
        return "😎 Clima quente. Camiseta leve e roupas confortáveis são ideais.";
    }

    if (temp >= 18) {
        return "🌤️ Clima agradável. Uma roupa leve com opção de casaco fino.";
    }

    if (temp >= 10) {
        return "🧥 Clima frio moderado. Use casaco leve ou moletom.";
    }

    return "❄️ Muito frio! Casaco pesado, proteção térmica e roupas quentes são recomendadas.";
}