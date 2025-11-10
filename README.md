# Rick and Morty: Buscador de Personajes

Aplicación web desarrollada con React que permite buscar personajes de la serie Rick and Morty, agregarlos a favoritos, y alternar entre modo claro y oscuro. Incluye persistencia de datos en localStorage, diseño responsivo y notificaciones visuales.

---

## 🌐 Demo en vivo

👉 [Ver en Netlify](https://buscar-personaje-sp4.netlify.app)

---

## 🧭 Cómo usar la app

1. Ingresá el nombre de un personaje (por ejemplo: `Rick`, `Morty`, `Summer`, `Birdperson`, `Meeseeks`).
2. Elegí cuántos resultados querés ver (entre 1 y 50).
3. Hacé clic en **"Buscar"**.
4. Si hay coincidencias, se mostrarán las tarjetas con los personajes.
5. Podés hacer clic en ⭐ para agregar o quitar favoritos.
6. Los favoritos se guardan automáticamente en tu navegador.
7. Usá el botón 🌗 para cambiar entre modo claro y oscuro.

> 💡 *Consejo:* Si buscás un nombre muy general como “Rick”, puede parecer que solo hay un resultado, pero en realidad hay muchas variantes. Para ver más, aumentá la cantidad de resultados o usá un nombre más específico como “Toxic Rick” o “Cop Rick”.

---

### ⚠️ Límite de búsqueda

- La app está configurada para mostrar **hasta 50 personajes como máximo** por búsqueda.
- Este límite está definido en el código (`max = 50`) para evitar sobrecargar la interfaz.
- Si querés aumentar ese límite (por ejemplo, permitir hasta 100), tenés que **modificar el código** y **volver a desplegar la app en Netlify** para que el cambio se refleje.

---

## 🚀 Funcionalidades

- 🔍 Búsqueda de personajes por nombre
- ⭐ Agregar y quitar personajes de favoritos
- 💾 Persistencia de favoritos con `localStorage`
- 🌗 Alternancia entre modo claro y oscuro
- 🔔 Notificaciones con `react-toastify`
- ⏳ Indicador de carga con `react-spinners`
- 📱 Diseño responsivo con TailwindCSS

---

## 🛠️ Tecnologías utilizadas

- **React**
- **Axios**
- **React Toastify**
- **React Spinners**
- **TailwindCSS**
- **Rick and Morty API** (https://rickandmortyapi.com)

---

## 📁 Estructura del proyecto

src/ 
├── components/ 
│ ├── Buscador.jsx 
│ ├── TarjetaPersonaje.jsx 
│ ├── Favoritos.jsx 
│ └── Loader.jsx 
├── hooks/ 
│ └── useFavoritos.js
├── App.jsx 
└── main.jsx