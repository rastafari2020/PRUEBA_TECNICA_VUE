📦 Proyecto de Tienda con Conversión de Divisas

Aplicación web desarrollada con Vue 3 + Vite que muestra un catálogo de productos, permite filtrarlos por categoría y precio, y convierte los precios de USD a Bolívares (VES) en tiempo real usando la API pública de Dólar API Venezuela

🚀 Tecnologías usadas

Vue 3 con <script setup>

Vite

TypeScript

TailwindCSS + modo oscuro

Axios (para consumir APIs)

⚙️ Instalación y ejecución

Clonar el repositorio:

git clone https://github.com/tuusuario/tu-repo.git

cd tu-repo

Instalar dependencias:

pnpm install

Ejecutar en desarrollo:

pnpm run dev

Compilar para producción:

pnpm build

📊 Fuentes de datos

Productos: Fake Store API

(para catálogo de ejemplo)

Tasa de cambio: Dólar API Venezuela

🔑 Decisiones técnicas relevantes

Composable useProducts: Centraliza la lógica de productos, filtros, paginación y tasa de cambio

API de tasa de cambio: Se reemplazó el mock local por una consulta directa a https://ve.dolarapi.com/v1/dolares/oficial para obtener datos en tiempo real (pyDolarVenezuela NO FUNCIONA)
Componentización:

ProductCard.vue → Tarjetas individuales de producto

Statistics.vue → Métricas generales (productos, categorías, precios, tasa)

Pagination.vue → Control de paginación

Modo oscuro: Implementado con clases dark: de Tailwind para mejorar la experiencia visual.

<img width="1502" height="923" alt="image" src="https://github.com/user-attachments/assets/d35260f4-368b-49f3-8b13-b411425c3122" />

<img width="418" height="857" alt="image" src="https://github.com/user-attachments/assets/f4faf887-737c-4a64-bdd9-14b400cb1798" />

