# 🌤️ ClimaView

Aplicação web de previsão do tempo em tempo real, desenvolvida com HTML, CSS e JavaScript puro (ES Modules), consumindo a API da Open-Meteo.

O projeto simula uma experiência de produto real com foco em UX, organização modular e consumo de APIs externas.

---

## 🚀 Funcionalidades

-🔍 Busca de clima por cidade
-📍 Geolocalização automática com fallback por IP
-⭐ Sistema de favoritos (persistente via localStorage)
-🕘 Histórico de pesquisas recentes
-🌡️ Exibição de temperatura, vento e umidade em tempo real
-🎨 Tema dinâmico baseado nas condições climáticas
-💡 Recomendação de roupas baseada na temperatura

---

## 🧠 Tecnologias utilizadas

-HTML5 semântico
-CSS3 (Flexbox, Grid, variáveis CSS e animações)
-JavaScript ES6+ (ES Modules)
-Manipulação de DOM
-LocalStorage (persistência de dados)
-Consumo de APIs REST

---

## 🏗️ Arquitetura do projeto

/css
  style.css
  themes.css

/js
  api.js
  app.js
  state.js
  theme.js
  ui.js
  recommendations.js

index.html
README.md

## 🌐 APIs utilizadas

-🌤️ Open-Meteo Weather API
https://open-meteo.com/

-🌍 Open-Meteo Geocoding API
https://open-meteo.com/en/docs/geocoding-api

-📍 IPAPI (fallback de localização)
https://ipapi.co/

## ▶️ Como executar o projeto

1.Clone este repositório:

   ```bash
   git clone <url-do-repositorio>
   ```

2.Abra o projeto no VSCode
3.Instale a extensão Live Server
4.Clique em "Go Live" no arquivo index.html

## 📌 Melhorias futuras

-🌦️ Previsão estendida de 7 dias
-📊 Gráficos dinâmicos de temperatura (Chart.js)
-🌙 Toggle de tema manual (dark/light mode)
-☁️ Persistência em nuvem (Firebase / Supabase)
-📱 Transformação em PWA (instalável como app)
-⚡ Cache inteligente de cidades pesquisadas

## 🧠 Destaques técnicos

-Arquitetura modular com ES Modules
-Separação de responsabilidades (API, UI, estado e lógica)
-Sistema de tema dinâmico via CSS variables
-Persistência local com localStorage
-Integração com múltiplas APIs externas

## 👨‍💻 Autor

Desenvolvido por Igor Kenzo Yamamoto
📅 2026